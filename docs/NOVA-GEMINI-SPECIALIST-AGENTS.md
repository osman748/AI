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

## Selected model

Nova's initial Gemini specialist model is **Gemini 4 Hydrogen**, with the documented stable model ID `gemini-4-hydrogen`. The manual workflow uses this model when the optional `GEMINI_MODEL` Actions Variable is unset; an explicitly configured model variable takes precedence.

Before enabling any live review, the owner must confirm in the relevant Google AI Studio project that this exact model is available under the Free tier, inspect the project's actual rate limits and quota, confirm that requests will not incur charges or overage, and review the current data-use terms. Google's published Free-tier terms for this model state that submitted data may be used to improve Google products. Therefore Nova must send public, non-sensitive material only. Do not send secrets, personal data, confidential course submissions, private learner records or production data.

A model being listed as free in public documentation does not prove that a particular account/project has Free-tier access or available quota. Keep every activation gate false until those account-specific checks are complete.

## Gemini adapter
The adapter targets Google's documented Gemini REST API host only: `generativelanguage.googleapis.com`. It uses the `x-goog-api-key` request header, passes the orchestration abort signal to fetch, and returns bounded read-only text.

The adapter is **disabled by default**. A live provider record is enabled only when the operator supplies credentials and verifies exact model identity, legitimate access, zero-cost entitlement, no-overage behavior and privacy terms. It only permits public data. These environment values must never be committed:

- `GEMINI_API_KEY` — server-side secret
- `GEMINI_MODEL` — exact model ID; defaults to `gemini-4-hydrogen` in the manual workflow
- `GEMINI_ENABLED=true` — explicit enable switch
- `GEMINI_ACCESS_VERIFIED=true`
- `GEMINI_ZERO_COST_VERIFIED=true`
- `GEMINI_NO_OVERAGE_VERIFIED=true`
- `GEMINI_PRIVACY_REVIEWED=true`
- `GEMINI_VERIFIED_AT` — ISO-8601 verification timestamp

These switches are attestations, not automatic proof. Do not set the cost/access/privacy attestations until the current account entitlement, actual quota and official terms have been checked. Keep the flags false if any uncertainty remains. No API call occurs during application startup.

## Integration boundary
The adapter implements Nova's existing `ProviderAdapter` contract. It is not automatically registered with the production server or invoked by a route in this change. A coordinator must pass the provider through `runReadOnlyReviewRound` with an explicit owner-approved provider ID. No model can write files, call tools, merge pull requests, deploy, change secrets or access production.

## Tests
The Gemini tests use a synthetic fetch implementation. They verify disabled-by-default behavior, fixed Google API host, secret header placement, abort propagation and refusal when a cost gate is false. They do not make a network request and do not prove a real account can call Gemini for free.
