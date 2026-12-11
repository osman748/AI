import { z } from "zod";

/**
 * Nova's first orchestration control plane.
 *
 * This module intentionally contains no provider SDKs, network calls, database
 * writes, shell tools, or production actions. Provider adapters are injected by
 * the host only after their access, pricing, quota, privacy and permissions have
 * been verified. Unknown facts fail closed.
 */

export const AgentRoleSchema = z.enum([
  "engineering-reviewer",
  "security-reviewer",
  "academic-reviewer",
  "research-verifier",
  "accessibility-reviewer",
  "red-team-critic"
]);
export type AgentRole = z.infer<typeof AgentRoleSchema>;

export const DataClassSchema = z.enum(["public", "internal", "confidential", "restricted"]);
export type DataClass = z.infer<typeof DataClassSchema>;

export const TaskEnvelopeSchema = z.object({
  taskId: z.string().uuid(),
  objective: z.string().trim().min(8).max(1200),
  baseCommit: z.string().regex(/^[a-f0-9]{40}$/i),
  scope: z.array(z.string().min(1).max(180)).min(1).max(30),
  acceptanceCriteria: z.array(z.string().min(1).max(300)).min(1).max(20),
  dataClass: DataClassSchema,
  maxAgents: z.number().int().min(1).max(3).default(2),
  maxOutputCharacters: z.number().int().min(500).max(12000).default(6000),
  requestedRoles: z.array(AgentRoleSchema).min(1).max(6)
}).strict();
export type TaskEnvelope = z.infer<typeof TaskEnvelopeSchema>;

export type ProviderRecord = {
  id: string;
  provider: string;
  model: string;
  status: "disabled" | "enabled_read_only";
  endpointHost?: string;
  zeroCostVerified: boolean;
  noOverageVerified: boolean;
  accessVerified: boolean;
  privacyReviewed: boolean;
  allowedDataClasses: DataClass[];
  verifiedAt?: string;
  evidenceUrl?: string;
};

export type ProviderAdapter = {
  providerId: string;
  analyse(input: {
    task: TaskEnvelope;
    role: AgentRole;
    context: string;
    maxOutputCharacters: number;
    timeoutMs: number;
    /** Adapters MUST pass this signal to their HTTP client/fetch call. */
    signal: AbortSignal;
  }): Promise<{
    text: string;
    model: string;
    usage?: { inputTokens?: number; outputTokens?: number };
    evidence?: string[];
  }>;
};

export type GateDecision =
  | { allowed: true }
  | { allowed: false; reason: string };

const RESTRICTED_MODEL_CANDIDATES = [
  { id: "anthropic-mythos", provider: "Anthropic", model: "Mythos (exact model/access unverified)" },
  { id: "arthos", provider: "Unverified provider", model: "Arthos (provider and exact model unverified)" }
] as const;

/** All candidates begin disabled. Registry entries are metadata, not proof of availability. */
export const initialProviderRegistry: readonly ProviderRecord[] = Object.freeze([
  ...RESTRICTED_MODEL_CANDIDATES.map((candidate) => ({
    ...candidate,
    status: "disabled" as const,
    zeroCostVerified: false,
    noOverageVerified: false,
    accessVerified: false,
    privacyReviewed: false,
    allowedDataClasses: [] as DataClass[]
  }))
]);

export function validateTaskEnvelope(input: unknown): TaskEnvelope {
  return TaskEnvelopeSchema.parse(input);
}

export function authorizeProviderCall(
  task: TaskEnvelope,
  provider: ProviderRecord,
  ownerApprovedProviderIds: readonly string[]
): GateDecision {
  if (!ownerApprovedProviderIds.includes(provider.id)) {
    return { allowed: false, reason: "Provider has not been explicitly approved by the project owner." };
  }
  if (provider.status !== "enabled_read_only") {
    return { allowed: false, reason: "Provider is disabled." };
  }
  if (!provider.accessVerified) {
    return { allowed: false, reason: "Provider access has not been verified." };
  }
  if (!provider.zeroCostVerified || !provider.noOverageVerified) {
    return { allowed: false, reason: "A guaranteed $0 cost and no-overage entitlement has not been verified." };
  }
  if (!provider.privacyReviewed) {
    return { allowed: false, reason: "Provider privacy and retention terms have not been reviewed." };
  }
  if (!provider.allowedDataClasses.includes(task.dataClass)) {
    return { allowed: false, reason: "This task's data classification is not permitted for the provider." };
  }
  if (task.dataClass === "restricted" || task.dataClass === "confidential") {
    return { allowed: false, reason: "Confidential and restricted data are blocked from external model calls by default." };
  }
  if (!provider.endpointHost || !/^[a-z0-9.-]+$/i.test(provider.endpointHost)) {
    return { allowed: false, reason: "A verified provider endpoint hostname is required." };
  }
  return { allowed: true };
}

export type AgentFinding = {
  providerId: string;
  model: string;
  role: AgentRole;
  text: string;
  evidence: string[];
  usage?: { inputTokens?: number; outputTokens?: number };
};

export type OrchestrationResult = {
  taskId: string;
  status: "completed" | "blocked";
  findings: AgentFinding[];
  denials: Array<{ providerId: string; role: AgentRole; reason: string }>;
};

/**
 * Execute a bounded, read-only review round. This does not expose tools to
 * models, accept model-issued actions, write to GitHub, or touch production.
 * Adapters are called only after the deterministic policy gate allows them.
 */
export async function runReadOnlyReviewRound(input: {
  taskInput: unknown;
  context: string;
  providers: readonly ProviderRecord[];
  adapters: readonly ProviderAdapter[];
  ownerApprovedProviderIds: readonly string[];
  timeoutMs?: number;
}): Promise<OrchestrationResult> {
  const task = validateTaskEnvelope(input.taskInput);
  const safeContext = input.context.slice(0, 20000);
  const timeoutMs = Math.min(Math.max(input.timeoutMs ?? 15000, 1000), 30000);
  const findings: AgentFinding[] = [];
  const denials: OrchestrationResult["denials"] = [];

  const candidates = input.adapters.slice(0, task.maxAgents);
  for (let i = 0; i < candidates.length; i += 1) {
    const adapter = candidates[i];
    const provider = input.providers.find((item) => item.id === adapter.providerId);
    const role = task.requestedRoles[i % task.requestedRoles.length];
    if (!provider) {
      denials.push({ providerId: adapter.providerId, role, reason: "No provider registry entry exists." });
      continue;
    }
    const decision = authorizeProviderCall(task, provider, input.ownerApprovedProviderIds);
    if (!decision.allowed) {
      denials.push({ providerId: adapter.providerId, role, reason: decision.reason });
      continue;
    }

    const abort = new AbortController();
    const timer = setTimeout(() => abort.abort(), timeoutMs);
    try {
      const response = await Promise.race([
        adapter.analyse({
          task,
          role,
          context: safeContext,
          maxOutputCharacters: task.maxOutputCharacters,
          timeoutMs,
          signal: abort.signal
        }),
        new Promise<never>((_, reject) => {
          abort.signal.addEventListener("abort", () => reject(new Error("Provider request timed out.")), { once: true });
        })
      ]);
      findings.push({
        providerId: provider.id,
        model: response.model,
        role,
        text: response.text.slice(0, task.maxOutputCharacters),
        evidence: (response.evidence ?? []).slice(0, 20),
        usage: response.usage
      });
    } catch (error) {
      denials.push({
        providerId: adapter.providerId,
        role,
        reason: error instanceof Error ? error.message : "Provider request failed."
      });
    } finally {
      clearTimeout(timer);
    }
  }

  return {
    taskId: task.taskId,
    status: findings.length ? "completed" : "blocked",
    findings,
    denials
  };
}
