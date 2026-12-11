import test from "node:test";
import assert from "node:assert/strict";
import { createGeminiSpecialist } from "../src/ai-orchestration/gemini-adapter.js";

const verified = {
  apiKey: "synthetic-test-key",
  model: "gemini-test-model",
  enabled: true,
  accessVerified: true,
  zeroCostVerified: true,
  noOverageVerified: true,
  privacyReviewed: true,
  dataUseOptOutVerified: true,
  verifiedAt: "2026-12-10T00:00:00.000Z"
};

test("Gemini specialist stays disabled unless every verification gate is true", () => {
  const { provider } = createGeminiSpecialist({ ...verified, zeroCostVerified: false });
  assert.equal(provider.status, "disabled");
  assert.deepEqual(provider.allowedDataClasses, []);
});

test("Gemini specialist stays disabled without verified no-training/data-use opt-out", () => {\n  const { provider } = createGeminiSpecialist({ ...verified, dataUseOptOutVerified: false });\n  assert.equal(provider.status, "disabled");\n  assert.deepEqual(provider.allowedDataClasses, []);\n});\n\ntest("Gemini specialist calls only the pinned Google API host and passes abort signal", async () => {
  let observedUrl = "";
  let observedHeaders: HeadersInit | undefined;
  let observedSignal: AbortSignal | null | undefined;
  const fakeFetch: typeof fetch = async (input, init) => {
    observedUrl = String(input);
    observedHeaders = init?.headers;
    observedSignal = init?.signal as AbortSignal;
    return new Response(JSON.stringify({
      candidates: [{ content: { parts: [{ text: "Synthetic engineering finding." }] } }]
    }), { status: 200, headers: { "content-type": "application/json" } });
  };
  const { provider, adapter } = createGeminiSpecialist(verified, fakeFetch);
  assert.equal(provider.status, "enabled_read_only");
  assert.equal(provider.endpointHost, "generativelanguage.googleapis.com");
  const controller = new AbortController();
  const result = await adapter.analyse({
    task: {
      taskId: "a7a5b2f1-4b24-4f67-8b1d-7e1a6d1f2001",
      objective: "Review a harmless synthetic example.",
      baseCommit: "a".repeat(40),
      scope: ["synthetic/example.ts"],
      acceptanceCriteria: ["Return evidence-backed findings."],
      dataClass: "public",
      maxAgents: 1,
      maxOutputCharacters: 1000,
      requestedRoles: ["engineering-reviewer"]
    },
    role: "engineering-reviewer",
    context: "Synthetic only",
    maxOutputCharacters: 1000,
    timeoutMs: 5000,
    signal: controller.signal
  });
  assert.match(observedUrl, /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/gemini-test-model:generateContent$/);
  assert.equal((observedHeaders as Record<string, string>)["x-goog-api-key"], "synthetic-test-key");
  assert.equal(observedSignal, controller.signal);
  assert.equal(result.model, "gemini-test-model");
  assert.equal(result.text, "Synthetic engineering finding.");
});

test("Gemini adapter redacts API keys from provider error messages", async () => {
  const fakeFetch: typeof fetch = async () => new Response(JSON.stringify({
    error: { message: "Rejected credential synthetic-test-key; check request." }
  }), { status: 401, headers: { "content-type": "application/json" } });
  const { adapter } = createGeminiSpecialist(verified, fakeFetch);
  await assert.rejects(
    () => adapter.analyse({
      task: {
        taskId: "a7a5b2f1-4b24-4f67-8b1d-7e1a6d1f2001",
        objective: "Review a harmless synthetic example.",
        baseCommit: "a".repeat(40),
        scope: ["synthetic/example.ts"],
        acceptanceCriteria: ["Return evidence-backed findings."],
        dataClass: "public",
        maxAgents: 1,
        maxOutputCharacters: 1000,
        requestedRoles: ["security-reviewer"]
      },
      role: "security-reviewer",
      context: "Synthetic only",
      maxOutputCharacters: 1000,
      timeoutMs: 5000,
      signal: new AbortController().signal
    }),
    (error: Error) => {
      assert.match(error.message, /\[redacted\]/);
      assert.doesNotMatch(error.message, /synthetic-test-key/);
      return true;
    }
  );
});

test("Gemini adapter refuses a live request when configuration is not fully verified", async () => {
  const { adapter } = createGeminiSpecialist({ ...verified, noOverageVerified: false });
  await assert.rejects(() => adapter.analyse({
    task: {
      taskId: "a7a5b2f1-4b24-4f67-8b1d-7e1a6d1f2001",
      objective: "Review a harmless synthetic example.",
      baseCommit: "a".repeat(40),
      scope: ["synthetic/example.ts"],
      acceptanceCriteria: ["Return evidence-backed findings."],
      dataClass: "public",
      maxAgents: 1,
      maxOutputCharacters: 1000,
      requestedRoles: ["engineering-reviewer"]
    },
    role: "engineering-reviewer",
    context: "Synthetic only",
    maxOutputCharacters: 1000,
    timeoutMs: 5000,
    signal: new AbortController().signal
  }), /disabled until credentials/i);
});
