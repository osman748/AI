import assert from "node:assert/strict";
import test from "node:test";
import type { RequestHandler } from "express";
import { captureSentryException, createDistributedRateLimiter, createUpstashJsonCache } from "../src/production-integrations.js";

function responseRecorder() {
  const headers = new Map<string, string>();
  let statusCode = 200;
  let body: unknown;
  const response = {
    headers,
    get statusCode() { return statusCode; },
    get body() { return body; },
    setHeader(name: string, value: string) { headers.set(name, value); return this; },
    status(code: number) { statusCode = code; return this; },
    json(value: unknown) { body = value; return this; },
    type(_value: string) { return this; },
    send(value: unknown) { body = value; return this; }
  };
  return response;
}

const request = {
  ip: "203.0.113.44",
  socket: { remoteAddress: "203.0.113.44" },
  method: "GET",
  baseUrl: "/api",
  route: { path: "/courses" }
} as never;

const noOpFallback: RequestHandler = (_req, _res, next) => next();

test("Upstash limiter uses an atomic Redis script and allows requests below the threshold", async () => {
  let command: unknown;
  let nextCalled = false;
  const limiter = createDistributedRateLimiter({
    prefix: "nova:test",
    windowMs: 60_000,
    limit: 5,
    url: "https://example.upstash.io/",
    token: "test-token",
    fallback: noOpFallback,
    fetcher: async (_url, init) => {
      command = JSON.parse(String(init?.body));
      return new Response(JSON.stringify({ result: [3, 42_000] }), { status: 200 });
    }
  });
  const res = responseRecorder();
  await limiter(request, res as never, (() => { nextCalled = true; }) as never);
  assert.equal(nextCalled, true);
  assert.equal(res.headers.get("RateLimit-Limit"), "5");
  assert.equal(res.headers.get("RateLimit-Remaining"), "2");
  assert.equal((command as unknown[])[0], "EVAL");
  assert.equal(String((command as unknown[])[3]).startsWith("nova:test:"), true);
  assert.equal(String((command as unknown[])[3]).includes("203.0.113.44"), false);
});

test("Upstash limiter returns 429 after the shared threshold is exceeded", async () => {
  let nextCalled = false;
  const limiter = createDistributedRateLimiter({
    prefix: "nova:test",
    windowMs: 60_000,
    limit: 2,
    url: "https://example.upstash.io",
    token: "test-token",
    fallback: noOpFallback,
    fetcher: async () => new Response(JSON.stringify({ result: [3, 15_000] }), { status: 200 })
  });
  const res = responseRecorder();
  await limiter(request, res as never, (() => { nextCalled = true; }) as never);
  assert.equal(nextCalled, false);
  assert.equal(res.statusCode, 429);
  assert.equal(res.headers.get("Retry-After"), "15");
});

test("missing Upstash credentials retain the existing local rate limiter", async () => {
  let fallbackCalled = false;
  const fallback: RequestHandler = (_req, _res, next) => { fallbackCalled = true; next(); };
  const limiter = createDistributedRateLimiter({ prefix: "nova:test", windowMs: 1000, limit: 1, fallback });
  await limiter(request, responseRecorder() as never, (() => undefined) as never);
  assert.equal(fallbackCalled, true);
});

test("Upstash outage fails over to the local limiter rather than taking the API down", async () => {
  let fallbackCalled = false;
  const fallback: RequestHandler = (_req, _res, next) => { fallbackCalled = true; next(); };
  const limiter = createDistributedRateLimiter({
    prefix: "nova:test",
    windowMs: 1000,
    limit: 1,
    url: "https://example.upstash.io",
    token: "test-token",
    fallback,
    fetcher: async () => { throw new Error("network unavailable"); }
  });
  await limiter(request, responseRecorder() as never, (() => undefined) as never);
  assert.equal(fallbackCalled, true);
});

test("Sentry reporter sends a privacy-minimized envelope and redacts common secrets", async () => {
  let endpoint = "";
  let envelope = "";
  const ok = await captureSentryException(
    new Error("password=hunter2 failed for learner@example.org; postgres://user:secret@db.example/nova"),
    request,
    {
      dsn: "https://public-key@o123.ingest.sentry.io/456",
      environment: "test",
      release: "nova-test",
      fetcher: async (url, init) => {
        endpoint = String(url);
        envelope = String(init?.body);
        return new Response("", { status: 200 });
      }
    }
  );
  assert.equal(ok, true);
  assert.equal(endpoint, "https://o123.ingest.sentry.io/api/456/envelope/");
  assert.match(envelope, /nova-api/);
  assert.match(envelope, /GET/);
  assert.doesNotMatch(envelope, /hunter2|learner@example.org|user:secret/);
});

test("Sentry reporter is a no-op when no DSN is configured", async () => {
  const ok = await captureSentryException(new Error("test"), request, {});
  assert.equal(ok, false);
});


test("Upstash cache serves a shared public catalogue hit without querying the database", async () => {
  let nextCalled = false;
  const cached = JSON.stringify({ courses: [{ slug: "cs-year-1" }] });
  const middleware = createUpstashJsonCache({
    prefix: "nova:catalogue:list",
    ttlSeconds: 60,
    url: "https://example.upstash.io",
    token: "test-token",
    fetcher: async () => new Response(JSON.stringify({ result: cached }), { status: 200 })
  });
  const res = responseRecorder();
  await middleware({ ...request, method: "GET", path: "/api/courses", headers: {} } as never, res as never, (() => { nextCalled = true; }) as never);
  assert.equal(nextCalled, false);
  assert.equal(res.body, cached);
  assert.equal(res.headers.get("X-Nova-Cache"), "HIT");
});

test("Upstash cache stores successful public JSON responses after a cache miss", async () => {
  const commands: unknown[][] = [];
  let nextCalled = false;
  const middleware = createUpstashJsonCache({
    prefix: "nova:catalogue:detail",
    ttlSeconds: 60,
    url: "https://example.upstash.io",
    token: "test-token",
    fetcher: async (_url, init) => {
      const command = JSON.parse(String(init?.body)) as unknown[];
      commands.push(command);
      return new Response(JSON.stringify({ result: command[0] === "GET" ? null : "OK" }), { status: 200 });
    }
  });
  const res = responseRecorder();
  await middleware({ ...request, method: "GET", path: "/api/courses/cs-year-1", headers: {} } as never, res as never, (() => { nextCalled = true; }) as never);
  assert.equal(nextCalled, true);
  res.json({ course: { slug: "cs-year-1" } });
  assert.equal(res.headers.get("X-Nova-Cache"), "MISS");
  assert.equal(commands.length, 2);
  assert.equal(commands[0][0], "GET");
  assert.equal(commands[1][0], "SET");
  assert.equal(commands[1][4], "60");
});

test("Upstash public cache is bypassed for requests carrying authorization", async () => {
  let fetchCalled = false;
  let nextCalled = false;
  const middleware = createUpstashJsonCache({
    prefix: "nova:catalogue:list",
    ttlSeconds: 60,
    url: "https://example.upstash.io",
    token: "test-token",
    fetcher: async () => { fetchCalled = true; return new Response("", { status: 200 }); }
  });
  await middleware({ ...request, method: "GET", path: "/api/courses", headers: { authorization: "Bearer private" } } as never, responseRecorder() as never, (() => { nextCalled = true; }) as never);
  assert.equal(fetchCalled, false);
  assert.equal(nextCalled, true);
});
