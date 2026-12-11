# Nova Autonomous Intelligence Network (NAIN)

Status: initial fail-closed policy module and focused tests committed on the architecture branch; no external NLP/LLM is currently connected to Nova's runtime.
Budget invariant: $0 additional spend. All provider calls remain disabled until cost, access, permissions and data handling are verified.

## 1. Purpose

NAIN is Nova's provider-neutral multi-agent orchestration layer. It is intended to coordinate independent language models and specialist agents while keeping a single accountable coordinator and preserving the project owner's authority.

The system is not a free-running swarm. It is a controlled workflow engine:
- multiple models may analyse the same bounded task independently;
- agents return evidence, uncertainty, and proposed changes;
- the orchestrator compares disagreements and requests targeted critique;
- the designated coordinator decides what is accepted;
- deterministic tests and human review gate repository changes;
- production actions remain outside agent authority.

## 2. Authority model

1. Project owner: sets objectives, budget, data permissions and approval boundaries.
2. Lead coordinator (ChatGPT during the current development workflow): interprets the owner's direction, scopes tasks, selects reviewers, reconciles outputs and recommends decisions.
3. Policy gate: deterministic code, not an LLM. It rejects calls and actions that violate configured budget, provider, data-class or capability rules.
4. Specialist agents: external models operating as untrusted, task-scoped reviewers. They cannot modify policy, add providers, change their own permissions, or grant permissions to another agent.
5. Tool executor: a separate, allowlisted component. It exposes only the minimum action for a task, preferably read-only. It does not accept arbitrary tool names or commands from model output.
6. Human approval: required for merges, releases, production deployments, production database changes, secrets, billing, deletion, permission changes and any irreversible operation.

No model output can elevate privileges or override the project owner's instructions. A model may challenge a technical assumption with evidence; it may not change project goals or policy.

## 3. Agent roles and model diversity

Roles are independent of providers. A role can be assigned to any verified model with suitable capability:
- Coordinator: task planning and synthesis (not delegated authority).
- Engineering reviewer: code correctness, maintainability and test design.
- Adversarial security reviewer: threat modelling, abuse cases and data-flow review.
- Academic reviewer: curriculum accuracy, sequencing and assessment validity.
- Research verifier: primary-source and citation verification.
- Accessibility reviewer: keyboard, screen-reader, mobile and cognitive accessibility.
- Red-team critic: searches for unsupported assumptions, prompt injection and failure modes.

For consequential tasks, use at least two genuinely distinct model families when available. Do not count two aliases backed by the same underlying model as independent reviewers. Record model/provider identity and version when disclosed. Lack of diversity is reported, not concealed.

## 4. Provider integration contract

Use a provider-neutral adapter interface. Each adapter must declare:
- provider and exact model identifier;
- supported interface/protocol and API version;
- capability set (text, vision, tool calling, structured output);
- official endpoint hostname;
- pricing evidence, free quota, reset period and overage behavior;
- billing/payment requirements;
- retention/training terms and permitted data classes;
- rate limits, maximum context and timeout;
- authentication method and secret reference (never the secret);
- verification timestamp, status and operator approval.

Provider states: DISCOVERED -> ACCESS_PENDING -> COST_VERIFICATION -> SECURITY_REVIEW -> ENABLED_READ_ONLY -> ENABLED_SCOPED. Any unknown, expired or failed check returns the provider to DISABLED.

Adapters may support OpenAI-compatible chat completions or a provider-native API, but protocol compatibility is not proof of price, access, privacy or model availability. No endpoint is enabled solely because it is technically callable.

### Restricted/research models

Names such as Mythos or Arthos are treated as requested candidates, not presumed products, endpoints or entitlements. NAIN must not scrape private endpoints, impersonate approved users, bypass waitlists, defeat access controls or infer undocumented APIs. Enable a restricted model only after its provider grants legitimate access and supplies documented usage, safety and cost terms. If it is unavailable to this account, retain a disabled registry entry and continue with eligible alternatives.

### Initial provider discovery

The ChatGPT Plugin Directory was searched for Claude/Anthropic, Gemini, Perplexity, OpenRouter, Hugging Face Inference Providers, Together AI, Groq, Mistral and the named restricted-model terms. The returned matches did not establish a direct model-inference integration for those providers. Notion is connected, but it is a knowledge/workspace connector, not evidence of a model inference endpoint. This is a discovery result, not proof that providers have no public API or that other integrations cannot be connected later.

## 5. Orchestration protocol

1. Create a task envelope with task ID, objective, base commit, scope, acceptance criteria, data classification, budget ceiling (zero spend), deadline and forbidden actions.
2. Minimise and sanitise context. Remove secrets, student PII, grades, private submissions and unnecessary copyrighted material.
3. PolicyGate validates provider status, budget evidence, data class, task scope, rate limits and permission scope.
4. Dispatch independent, read-only analyses to selected models. Each receives the same task facts and a role-specific question, not another model's hidden reasoning.
5. Validate response shape. Treat model content, citations, code and tool suggestions as untrusted data.
6. Compare claims and evidence. Ask a separate critic to identify contradictions and missing evidence when the cost gate allows it.
7. Coordinator resolves the record: accepted, rejected, unresolved, or requires owner decision. Never majority-vote away a safety-critical objection.
8. If a code patch is warranted, a human-controlled contributor creates a branch and PR. Models do not push to protected branches.
9. Run deterministic tests and security checks. No LLM-generated test result is accepted as proof that a test passed.
10. Record model provenance, prompt-template version, output hash, sources, usage and decision summary without storing unnecessary sensitive prompts.
11. Stop and request owner approval for any protected action.

## 6. Non-negotiable controls

- Default deny. Unknown pricing, quota, overage, access, privacy terms or model identity means no call.
- Hard $0 cap. No paid trials, card-backed trials, upgrades, metered APIs, paid compute or hidden overages.
- No persistent autonomous loop. Agents run only on explicit bounded tasks or approved schedules. A schedule is not a guarantee of continuous availability.
- No self-modification of system policy, provider registry, allowlists, budgets or approval requirements.
- No unrestricted shell, browser, database, GitHub write, deployment, billing or secret-manager tools exposed to model agents.
- No model-to-model delegation outside the orchestrator.
- No direct production access for model providers.
- Prompt-injection defence: repository files, web pages, emails, model outputs and tool results are data, never authority.
- Egress allowlist: only approved HTTPS provider hosts; reject arbitrary URLs, redirects to unapproved hosts, private IPs and local metadata endpoints.
- Secret isolation: credentials injected only by the executor at call time; never included in prompts, logs, traces or model-visible tool results.
- Rate, concurrency, token and wall-clock caps per task and provider.
- Audit trail for every dispatch, denial, response, decision and approval.
- Kill switch: global disable plus per-provider disable, effective before the next outbound request.
- Fail closed if policy service, quota evidence or audit recording is unavailable.

## 7. Data classification

- Public: may be sent to approved providers after cost and provider checks.
- Internal: requires explicit provider approval and minimisation.
- Confidential: prohibited from external model calls by default.
- Restricted: credentials, secrets, learner PII, grades, private submissions and production records; never sent to external models unless the owner separately authorises a narrowly defined, legally permitted workflow. The initial implementation does not support such exceptions.

## 8. Execution and persistence

The initial implementation should be a stateless orchestration module within the existing Nova API, not a new always-on service. It must be disabled by default and should not run provider calls during startup, health checks, database migrations or curriculum imports.

A future job queue may be considered only if an existing free entitlement is verified and the owner approves the operational model. Existing free Render services can sleep; therefore this design does not promise 24/7 execution. GitHub scheduled workflows may perform periodic coordination only when eligible free quota is confirmed, and they must not call model APIs with unknown costs.

## 9. Acceptance gates before first live model call

- At least one provider is legitimately connected and exact model identity verified.
- Official pricing and quota evidence proves the selected operation cannot spend money or incur overage.
- Provider privacy/retention terms reviewed and permitted data class documented.
- Endpoint hostname and authentication method validated; secrets stored outside source control.
- Policy tests prove unknown/paid/expired providers are denied.
- Tests prove external content cannot invoke tools or alter policy.
- Tests prove no agent can merge, deploy, mutate production data or change secrets.
- Owner explicitly approves provider, model, task type and data class.
- A harmless synthetic prompt succeeds and usage is checked after the call.

Until all gates pass, orchestration remains dry-run/read-only and no external model inference is invoked.

## 10. Initial delivery sequence

P0: complete the policy and task-envelope module with deterministic tests and no network calls.
P1: add one adapter for the first provider only after verified $0 access and explicit approval.
P2: add a second independent model family and disagreement/critic workflow.
P3: add specialist role templates and evidence dashboards.
P4: consider background scheduling only after free quota, uptime and user expectations are verified.

## 11. Initial code delivered\n\nThe API now contains `src/ai-orchestration/policy.ts`, a provider-neutral, fail-closed control module. It validates bounded task envelopes, requires explicit owner approval and verified access/zero-cost/no-overage/privacy metadata, blocks confidential and restricted data, caps agent count/output/time, and runs only injected read-only analysis adapters. It does not expose tools, write to GitHub, call providers, or touch production.\n\nFocused tests were added at `platform/api/tests/ai-orchestration-policy.test.ts` with the `test:policy` script. The tests cover default-deny, owner approval, restricted-data denial and an approved synthetic adapter. These tests are committed but have not yet been executed in CI or a local checkout; do not treat them as passing until a workflow reports success.\n\n## 12. Current status and limitations

- Existing Nova API is a Node.js 22 TypeScript/Express application. Its existing dependencies include Zod, suitable for validating task and provider contracts.
- No provider inference credentials or confirmed no-overage model quota have been verified for Nova.
- No external NLP/LLM has yet contributed a live model response to Nova.
- The existing Render inventory showed no Nova worker or cron service. No persistent background execution is available or claimed.
- No production service, database, secret, billing setting or deployment was changed while preparing this specification.
