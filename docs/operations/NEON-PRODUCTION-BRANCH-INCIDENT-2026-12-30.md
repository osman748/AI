# Nova Neon production-branch availability incident — 30 December 2026

This is a read-only operational evidence note. It does not authorize a branch restore, database connection, compute wake-up, routing change, backup, migration, deployment, billing change, or secret access.

## Repository baseline

- Repository: `osman748/AI`; default branch: `main`.
- Main HEAD observed on 30 December: `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026).
- Open standalone issues: #176 (synthetic-first forensic workbench), #178 (production readiness and academic review), and #198 (community contributions).
- PR #201 remains open and draft. It is not treated as a substitute for this incident-specific record.

## Neon organization and projects

The connected Neon organization `Nava` reports the Free plan.

### Primary Nova project: `wandering-rice-17424128`

A fresh branch-list read on 30 December returned:

| Branch | State | Logical size |
|---|---|---:|
| `production` (`br-royal-credit-bdpabqd1`) | **archived** | 49,111,040 bytes |
| `pre-provisional-curriculum-release-2026-12-15` (`br-soft-bird-bdveqj81`) | archived | 48,791,552 bytes |
| `nova-backup-restore-verification-2026-12-16` (`br-still-silence-bdkuophb`) | ready | 49,045,504 bytes |

The production branch state changed to archived at **2026-12-29 16:03:39 UTC**. This is a material change from earlier reports that described the production branch as ready.

The remaining ready branch is explicitly named as a backup/restore verification branch. Its ready state does not establish that it is a current, authorized, consistent or safe production failover. Do not redirect the application to it.

The latest available project-level transfer measurement in the read-only evidence record is **5,503,620,717 bytes** for the December period, above Neon’s documented Free allowance of 5 GB public network transfer per project per month. The current Free project-list response does not expose a refreshed transfer counter, so this value is a dated prior measurement, not a new 30 December usage reading and not an invoice.

### Secondary Nova project: `green-poetry-03567433`

Its default `production` branch (`br-frosty-darkness-bes4pr2c`) remains archived. It is not a live fallback.

## Render service evidence

The current Render workspace inventory lists:

- `nova-api`: existing Free Frankfurt web service, one instance, tracking `main`, auto-deploy on commits, metadata state `not_suspended`.
- `nova-web`: existing static site, tracking `main`, metadata state `not_suspended`.
- No Nova background worker or cron service appears in the inventory.

The API’s configured start command still runs Prisma migrations and conditionally seeds/imports when no published courses exist. This configuration was observed, not changed.

Render event history returned repeated API `server_failed` events with `nonZeroExit: 1`, including events at 2026-12-29 10:53:50 UTC and 10:58:54 UTC. These are process-failure events, not proof of current live health. No production HTTP request or database connection was made.

Earlier Render logs recorded Prisma P1001 database reachability failures against the primary project’s Neon proxy host. The proxy-host association does not reveal a connection string or establish an exact branch mapping.

## CI evidence

- The only push-event workflow returned for main HEAD was CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), completed successfully.
- PR #201 head `c08f2eedf` had a successful CodeQL pull-request run [#52484170293](https://github.com/osman748/AI/actions/runs/52484170293).
- No combined status entries were returned for either inspected commit.
- These results are security-analysis evidence only, not a full application or curriculum test pass.

## Required safeguards and blockers

1. Treat the primary Neon production branch as unavailable while its state is archived.
2. Do not restore, unarchive, branch, connect to, or route production to any branch as part of this automated review.
3. Do not use the ready verification branch as a failover without a separately authorized, reviewed recovery plan and consistency evidence.
4. Do not wake Neon compute, query production, retry backups, run migrations/seeds, change Render settings, deploy, or alter secrets.
5. Reassess availability only through an explicitly authorized, demonstrably zero-cost path after the quota period reset. A calendar reset does not itself prove that the branch is unarchived or that the application is healthy.
6. Keep Gemini and other external model inference disabled unless the required provider privacy and $0/no-overage conditions are explicitly verified.

## Public provider references checked 30 December 2026

- [Neon Free-plan limits and quotas](https://neon.com/faqs/free-plan-limits-and-quotas): 5 GB public network transfer per project per month on Free.
- [Neon network-transfer documentation](https://neon.com/docs/introduction/network-transfer).
- [Render Free services](https://render.com/docs/free): Free web services may spin down after 15 minutes without inbound traffic.

## Safety record

This note was created from repository metadata, Neon project/branch metadata, Render service metadata/event history, and public provider documentation. No production HTTP request, database connection/query/write, branch operation, compute wake-up, migration, seed, backup, restore, deployment, service configuration change, secret access/change, billing action, paid resource, card verification, or model call was performed.
