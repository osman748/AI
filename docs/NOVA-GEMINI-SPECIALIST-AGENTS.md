# Nova specialist agent implementation

This branch adds six task-scoped specialist roles and a Google Gemini API adapter to the orchestration foundation.

## Specialist roles
- Engineering reviewer
- Security reviewer
- Academic reviewer
- Research verifier
- Accessibility reviewer
- Red-team critic

Each role has a separate objective and review rubric. The role instruction explicitly denies tool execution, policy changes, secret requests, delegation and authority escalation. All repository and task context is treated as untrusted input.

## Gemini adapter
The adapter targets Google's documented Gemini REST API host only: `generativelanguage.googleapis.com`. It uses the `x-goog-api-key` request header, passes the orchestration abort signal to fetch, and returns bounded read-only text.

The adapter is **disabled by default**. A live provider record is enabled only when the operator supplies credentials and verifies exact model identity, legitimate access, zero-cost entitlement, no-overage behavior and privacy terms **and a documented provider-level opt-out from using our prompts, source material and responses to train or improve models**. A generic privacy review is not sufficient. It only permits public data. These environment values must never be committed:

- `GEMINI_API_KEY` — server-side secret
- `GEMINI_MODEL` — exact model ID confirmed in the Google AI Studio account
- `GEMINI_ENABLED=true` — explicit enable switch
- `GEMINI_ACCESS_VERIFIED=true`
- `GEMINI_ZERO_COST_VERIFIED=true`
- `GEMINI_NO_OVERAGE_VERIFIED=true`
- `GEMINI_PRIVACY_REVIEWED=true`\n- `GEMINI_DATA_USE_OPTOUT_VERIFIED=true` — provider terms/settings explicitly confirm no training or product-improvement use of Nova submissions
- `GEMINI_VERIFIED_AT` — ISO-8601 verification timestamp

These switches are attestations, not automatic proof. Do not set the cost/access/privacy attestations until the current account entitlement and official terms have been checked. Keep the flags false if any uncertainty remains. Google's published Gemini API terms currently say free-tier content may be used to improve Google products. Therefore Gemini 4 Hydrogen's free tier does **not** satisfy Nova's requested opt-out on the currently documented terms. Do not activate Hydrogen on the free tier. A paid tier is not an acceptable workaround under Nova's strict $0 rule. Reassess only if Google provides an applicable no-training setting or contractual option that preserves the $0 requirement. No API call occurs during application startup.

## Integration boundary
The adapter implements Nova's existing `ProviderAdapter` contract. It is not automatically registered with the production server or invoked by a route in this change. A coordinator must pass the provider through `runReadOnlyReviewRound` with an explicit owner-approved provider ID. No model can write files, call tools, merge pull requests, deploy, change secrets or access production.

## Tests
The Gemini tests use a synthetic fetch implementation. They verify disabled-by-default behavior, fixed Google API host, secret header placement, abort propagation and refusal when a cost gate is false. They do not make a network request and do not prove a real account can call Gemini for free.
