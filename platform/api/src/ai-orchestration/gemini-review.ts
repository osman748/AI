import { validateTaskEnvelope, runReadOnlyReviewRound } from "./policy.js";
import { createGeminiSpecialistFromEnv } from "./gemini-adapter.js";

/**
 * Run a bounded set of role-specific Gemini reviews.
 * This function performs no work until explicitly called by a trusted coordinator.
 * Every adapter invocation is still subject to the deterministic policy gate.
 */
export async function runGeminiSpecialistReview(input: {
  taskInput: unknown;
  context: string;
  ownerApprovedProviderIds: readonly string[];
  timeoutMs?: number;
}) {
  const task = validateTaskEnvelope(input.taskInput);
  const { provider, adapter } = createGeminiSpecialistFromEnv();
  const count = Math.min(task.maxAgents, task.requestedRoles.length);
  return runReadOnlyReviewRound({
    taskInput: task,
    context: input.context,
    providers: [provider],
    adapters: Array.from({ length: count }, () => adapter),
    ownerApprovedProviderIds: input.ownerApprovedProviderIds,
    timeoutMs: input.timeoutMs
  });
}
