import test from "node:test";
import assert from "node:assert/strict";
import {
  authorizeProviderCall,
  runReadOnlyReviewRound,
  type ProviderAdapter,
  type ProviderRecord
} from "../src/ai-orchestration/policy.js";

const task = {
  taskId: "a7a5b2f1-4b24-4f67-8b1d-7e1a6d1f2001",
  objective: "Review a harmless synthetic example for correctness and security.",
  baseCommit: "a".repeat(40),
  scope: ["synthetic/example.ts"],
  acceptanceCriteria: ["Return evidence-backed findings."],
  dataClass: "public" as const,
  maxAgents: 2,
  maxOutputCharacters: 2000,
  requestedRoles: ["engineering-reviewer", "security-reviewer"] as const
};

const disabledProvider: ProviderRecord = {
  id: "candidate-model",
  provider: "Example",
  model: "example-model",
  status: "disabled",
  zeroCostVerified: false,
  noOverageVerified: false,
  accessVerified: false,
  privacyReviewed: false,
  allowedDataClasses: []
};

test("default-deny: disabled or unverified provider is rejected", () => {
  const decision = authorizeProviderCall(task, disabledProvider, ["candidate-model"]);
  assert.equal(decision.allowed, false);
  if (!decision.allowed) assert.match(decision.reason, /disabled/i);
});

test("owner approval is required even when provider metadata is otherwise verified", () => {
  const provider: ProviderRecord = {
    ...disabledProvider,
    status: "enabled_read_only",
    zeroCostVerified: true,
    noOverageVerified: true,
    accessVerified: true,
    privacyReviewed: true,
    allowedDataClasses: ["public"],
    endpointHost: "api.example.test"
  };
  const decision = authorizeProviderCall(task, provider, []);
  assert.equal(decision.allowed, false);
  if (!decision.allowed) assert.match(decision.reason, /project owner/i);
});

test("restricted data is denied before any adapter is called", async () => {
  let calls = 0;
  const provider: ProviderRecord = {
    ...disabledProvider,
    status: "enabled_read_only",
    zeroCostVerified: true,
    noOverageVerified: true,
    accessVerified: true,
    privacyReviewed: true,
    allowedDataClasses: ["restricted"],
    endpointHost: "api.example.test"
  };
  const adapter: ProviderAdapter = {
    providerId: provider.id,
    async analyse() {
      calls += 1;
      return { text: "must not run", model: "example-model" };
    }
  };
  const result = await runReadOnlyReviewRound({
    taskInput: { ...task, dataClass: "restricted" },
    context: "Synthetic test only",
    providers: [provider],
    adapters: [adapter],
    ownerApprovedProviderIds: [provider.id]
  });
  assert.equal(calls, 0);
  assert.equal(result.status, "blocked");
  assert.equal(result.findings.length, 0);
});

test("approved zero-cost provider can return a bounded read-only finding", async () => {
  const provider: ProviderRecord = {
    ...disabledProvider,
    status: "enabled_read_only",
    zeroCostVerified: true,
    noOverageVerified: true,
    accessVerified: true,
    privacyReviewed: true,
    allowedDataClasses: ["public"],
    endpointHost: "api.example.test"
  };
  const adapter: ProviderAdapter = {
    providerId: provider.id,
    async analyse(input) {
      assert.equal(input.role, "engineering-reviewer");
      assert.ok(input.signal instanceof AbortSignal);
      return { text: "Verified synthetic finding.", model: "example-model", evidence: ["test-fixture"] };
    }
  };
  const result = await runReadOnlyReviewRound({
    taskInput: task,
    context: "Synthetic test only",
    providers: [provider],
    adapters: [adapter],
    ownerApprovedProviderIds: [provider.id]
  });
  assert.equal(result.status, "completed");
  assert.equal(result.findings[0]?.text, "Verified synthetic finding.");
  assert.equal(result.findings[0]?.role, "engineering-reviewer");
});

test("provider timeout aborts the adapter signal and records a denial", async () => {
  const provider: ProviderRecord = {
    ...disabledProvider,
    status: "enabled_read_only",
    zeroCostVerified: true,
    noOverageVerified: true,
    accessVerified: true,
    privacyReviewed: true,
    allowedDataClasses: ["public"],
    endpointHost: "api.example.test"
  };
  let observedAbort = false;
  const adapter: ProviderAdapter = {
    providerId: provider.id,
    analyse({ signal }) {
      return new Promise((_, reject) => {
        signal.addEventListener("abort", () => {
          observedAbort = true;
          reject(new Error("aborted by timeout"));
        }, { once: true });
      });
    }
  };
  const result = await runReadOnlyReviewRound({
    taskInput: task,
    context: "Synthetic timeout test",
    providers: [provider],
    adapters: [adapter],
    ownerApprovedProviderIds: [provider.id],
    timeoutMs: 1000
  });
  assert.equal(observedAbort, true);
  assert.equal(result.status, "blocked");
  assert.match(result.denials[0]?.reason ?? "", /timeout/i);
});
