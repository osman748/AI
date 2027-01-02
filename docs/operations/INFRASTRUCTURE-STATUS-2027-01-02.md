# Nova infrastructure status — 2027-01-02

## Scope and evidence

This is a read-only operational snapshot assembled on 2 January 2027 from the connected Neon and Render resource APIs and the public provider documentation. It does not authorize or perform production recovery, database access, migration, backup, deployment, or service configuration changes.

## Neon — primary Nova project

Project: `wandering-rice-17424128` (organization `Nava`, Free plan).

The project consumption period is **2027-01-01 00:00 UTC through 2027-02-01 00:00 UTC**. The latest project-level usage response reports:

| Metric | Observed |
|---|---:|
| Public data transfer | 26,710,118 bytes (about 26.7 MB decimal) |
| Compute time | 1,294 seconds |
| Active time | 5,136 seconds |
| CPU used | 0 seconds |
| Written data | 0 bytes |
| Data storage byte-hours | 0 |
| Logical database size | 49,111,040 bytes |

The production branch `br-royal-credit-bdpabqd1` currently reports **ready** and is the default/primary branch. The two non-production branches remain archived:

- `br-still-silence-bdkuophb` — backup/restore verification branch.
- `br-soft-bird-bdveqj81` — pre-provisional curriculum release branch.

The separate project `green-poetry-03567433` has an archived production branch `br-frosty-darkness-bes4pr2c` and reports zero transfer and compute for the current period. It is not a verified production fallback.

The current primary-project transfer counter is far below the documented 5 GB/project/month Neon Free allowance. This is a current-period observation, not a guarantee of future usage or availability. Do not infer that archived branches have been restored merely because the primary branch is ready.

Provider references:
- https://neon.com/docs/introduction/plans
- https://neon.com/faqs/free-plan-limits-and-quotas
- https://neon.com/docs/introduction/network-transfer

## Render — Nova services

The connected Render inventory reports:

- `nova-api`: Free web service, Frankfurt, one instance, branch `main`, not suspended.
- `nova-web`: static site, branch `main`, not suspended.

The API's existing startup command still invokes `prisma migrate deploy`, then conditionally seeds/imports curricula when the published-course count is zero, audits curricula, and starts the server. This document does not change that configuration and does not run the command.

The latest available API event page includes a `server_available` event at **2027-01-01 01:01:18 UTC**, following repeated `server_failed` events with non-zero exit code 1 on 31 December. The latest event page does not establish a successful readiness result on 2 January. The static site has no failure events in the returned event page, but no HTTP availability probe was performed.

Service inventory state is not equivalent to an end-to-end learner acceptance test. API readiness, database-dependent learner journeys, file upload/download, and instructor workflows remain unverified in this run.

## Operating restrictions

- Keep the project on the $0 Free plan; do not enable billing or upgrade.
- Do not wake, restart, restore, switch, or otherwise modify production database branches as part of this review.
- Do not connect to production, run SQL, migrations, seeds, imports, backups, or restores.
- Do not change Render service configuration, secrets, or deployment state.
- Do not treat the archived secondary project as a fallback.
- Use synthetic data and local/disposable resources for further test development.
- Keep Gemini disabled unless provider terms and settings explicitly satisfy the project's no-training/product-improvement and $0/no-overage requirements.

## Validation and limitations

This is a documentation-only change. Its evidence is limited to resource metadata and event history returned by the connected provider APIs. No production HTTP request, database connection, schema query, or application test was performed. CI for this commit must be evaluated separately; no passing test is claimed here.
