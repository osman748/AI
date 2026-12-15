import { createHash, randomUUID } from "node:crypto";
import type { NextFunction, Request, RequestHandler, Response } from "express";

type Fetcher = typeof fetch;

const RATE_LIMIT_SCRIPT = [
  "local count = redis.call('INCR', KEYS[1])",
  "if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end",
  "local ttl = redis.call('PTTL', KEYS[1])",
  "return {count, ttl}"
].join("\n");

export interface DistributedRateLimitOptions {
  prefix: string;
  windowMs: number;
  limit: number;
  fallback: RequestHandler;
  url?: string;
  token?: string;
  fetcher?: Fetcher;
}

export function createDistributedRateLimiter(options: DistributedRateLimitOptions): RequestHandler {
  const url = options.url?.replace(/\/$/, "");
  const fetcher = options.fetcher ?? fetch;
  return async (req: Request, res: Response, next: NextFunction) => {
    if (!url || !options.token) return options.fallback(req, res, next);
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const digest = createHash("sha256").update(ip).digest("hex").slice(0, 32);
    const key = options.prefix + ":" + digest;
    try {
      const response = await fetcher(url, {
        method: "POST",
        headers: {
          Authorization: "Bearer " + options.token,
          "Content-Type": "application/json"
        },
        body: JSON.stringify(["EVAL", RATE_LIMIT_SCRIPT, "1", key, String(options.windowMs)]),
        signal: AbortSignal.timeout(1500)
      });
      if (!response.ok) throw new Error("Upstash Redis returned HTTP " + response.status);
      const payload = await response.json() as { result?: unknown; error?: string };
      if (payload.error || !Array.isArray(payload.result) || payload.result.length < 2) {
        throw new Error("Upstash Redis returned an invalid rate-limit response.");
      }
      const count = Number(payload.result[0]);
      const ttlMs = Math.max(0, Number(payload.result[1]));
      if (!Number.isFinite(count) || !Number.isFinite(ttlMs)) {
        throw new Error("Upstash Redis returned non-numeric rate-limit values.");
      }
      const remaining = Math.max(0, options.limit - count);
      res.setHeader("RateLimit-Limit", String(options.limit));
      res.setHeader("RateLimit-Remaining", String(remaining));
      res.setHeader("RateLimit-Reset", String(Math.ceil(ttlMs / 1000)));
      if (count > options.limit) {
        res.setHeader("Retry-After", String(Math.max(1, Math.ceil(ttlMs / 1000))));
        res.status(429).json({ error: "Too many requests. Please try again later." });
        return;
      }
      next();
    } catch {
      // Keep the API available during a Redis outage; the local limiter remains a
      // protective fallback, although it is not shared between service instances.
      options.fallback(req, res, next);
    }
  };
}

function safeErrorText(value: string): string {
  return value
    .replace(/postgres(?:ql)?:\/\/[^\s]+/gi, "[redacted database connection]")
    .replace(/Bearer\s+[A-Za-z0-9._~+/-]+=*/gi, "Bearer [redacted]")
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, "[redacted email]")
    .replace(/(password|secret|token|api[_-]?key)=([^\s&]+)/gi, "$1=[redacted]")
    .slice(0, 1200);
}

function sentryDsnTarget(dsn: string): { endpoint: string; dsn: string } | null {
  try {
    const parsed = new URL(dsn);
    const projectId = parsed.pathname.split("/").filter(Boolean).at(-1);
    if (!["https:", "http:"].includes(parsed.protocol) || !parsed.username || !projectId) return null;
    return {
      endpoint: parsed.protocol + "//" + parsed.host + "/api/" + encodeURIComponent(projectId) + "/envelope/",
      dsn
    };
  } catch {
    return null;
  }
}

export interface SentryCaptureOptions {
  dsn?: string;
  environment?: string;
  release?: string;
  fetcher?: Fetcher;
}

export async function captureSentryException(
  error: unknown,
  req: Pick<Request, "method" | "baseUrl" | "route">,
  options: SentryCaptureOptions
): Promise<boolean> {
  if (!options.dsn) return false;
  const target = sentryDsnTarget(options.dsn);
  if (!target) return false;
  const err = error instanceof Error ? error : new Error(String(error));
  const eventId = randomUUID().replace(/-/g, "");
  const frames = (err.stack || "")
    .split("\n")
    .slice(1)
    .map(line => {
      const match = line.match(/at (.*?) \((.*):(\d+):(\d+)\)$/) || line.match(/at (.*):(\d+):(\d+)$/);
      if (!match) return null;
      if (match.length === 5) return { function: match[1], filename: match[2], lineno: Number(match[3]), colno: Number(match[4]) };
      return { filename: match[1], lineno: Number(match[2]), colno: Number(match[3]) };
    })
    .filter((frame): frame is NonNullable<typeof frame> => Boolean(frame))
    .reverse()
    .slice(0, 40);
  const event = {
    event_id: eventId,
    timestamp: new Date().toISOString(),
    platform: "node",
    level: "error",
    logger: "nova-api",
    environment: options.environment || process.env.NODE_ENV || "production",
    ...(options.release ? { release: options.release } : {}),
    exception: {
      values: [{
        type: safeErrorText(err.name || "Error"),
        value: safeErrorText(err.message || "Unhandled API error"),
        ...(frames.length ? { stacktrace: { frames } } : {})
      }]
    },
    tags: {
      service: "nova-api",
      http_method: req.method,
      route: typeof req.route?.path === "string" ? String(req.route.path).slice(0, 160) : "unmatched"
    }
  };
  const envelope = [
    JSON.stringify({ event_id: eventId, sent_at: new Date().toISOString(), dsn: target.dsn }),
    JSON.stringify({ type: "event" }),
    JSON.stringify(event)
  ].join("\n");
  try {
    const response = await (options.fetcher ?? fetch)(target.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-sentry-envelope" },
      body: envelope,
      signal: AbortSignal.timeout(2000)
    });
    return response.ok;
  } catch {
    return false;
  }
}

export interface UpstashJsonCacheOptions {
  prefix: string;
  ttlSeconds: number;
  url?: string;
  token?: string;
  fetcher?: Fetcher;
}

export function createUpstashJsonCache(options: UpstashJsonCacheOptions): RequestHandler {
  const url = options.url?.replace(/\/$/, "");
  const fetcher = options.fetcher ?? fetch;
  return async (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET" || !url || !options.token || req.headers.authorization) return next();
    const digest = createHash("sha256").update(req.path).digest("hex").slice(0, 40);
    const key = options.prefix + ":" + digest;
    try {
      const cachedResponse = await fetcher(url, {
        method: "POST",
        headers: { Authorization: "Bearer " + options.token, "Content-Type": "application/json" },
        body: JSON.stringify(["GET", key]),
        signal: AbortSignal.timeout(1000)
      });
      if (cachedResponse.ok) {
        const payload = await cachedResponse.json() as { result?: unknown; error?: string };
        if (!payload.error && typeof payload.result === "string") {
          res.setHeader("X-Nova-Cache", "HIT");
          res.setHeader("Cache-Control", "public, max-age=15, stale-while-revalidate=30");
          res.status(200).type("application/json").send(payload.result);
          return;
        }
      }
    } catch {
      // A cache miss or Redis outage must not make public learning content unavailable.
    }
    const originalJson = res.json.bind(res);
    res.json = ((body: unknown) => {
      if (res.statusCode >= 200 && res.statusCode < 300) {
        try {
          const serialized = JSON.stringify(body);
          void fetcher(url, {
            method: "POST",
            headers: { Authorization: "Bearer " + options.token, "Content-Type": "application/json" },
            body: JSON.stringify(["SET", key, serialized, "EX", String(options.ttlSeconds)]),
            signal: AbortSignal.timeout(1000)
          }).catch(() => undefined);
        } catch {
          // Serialization/cache failures are deliberately non-fatal.
        }
      }
      res.setHeader("X-Nova-Cache", "MISS");
      res.setHeader("Cache-Control", "public, max-age=15, stale-while-revalidate=30");
      return originalJson(body);
    }) as Response["json"];
    next();
  };
}
