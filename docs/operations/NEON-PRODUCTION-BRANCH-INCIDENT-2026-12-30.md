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


---

## 31 December 2026 — fresh branch and service-state recheck

A fresh read-only review on 31 December materially changed the branch inventory above. **All three branches in the primary Nova project are now archived.** The prior statement that the backup/restore verification branch was ready is no longer current.

| Primary-project branch | ID | Current state | State changed |
|---|---|---|---|
| `production` | `br-royal-credit-bdpabqd1` | **archived** | 29 Dec 16:03:39 UTC |
| `pre-provisional-curriculum-release-2026-12-15` | `br-soft-bird-bdveqj81` | **archived** | 29 Dec 15:58:40 UTC |
| `nova-backup-restore-verification-2026-12-16` | `br-still-silence-bdkuophb` | **archived** | 30 Dec 09:20:37 UTC |

The secondary project’s only listed production branch, `br-frosty-darkness-bes4pr2c`, is also archived. **There is no currently listed ready branch in either Nova project.** Do not infer recoverability from a previous branch state or from the existence of a restored snapshot record.

The primary project metadata still reports quota reset at **2027-01-01 00:00:00 UTC** and last compute activity at **2026-12-17 06:49:28 UTC**. This metadata does not establish a fresh transfer counter, successful database access, or automatic branch unarchival. The Free-plan project list does not expose the detailed consumption history; the dedicated project-consumption endpoint is restricted to higher subscription tiers, so no upgrade or paid access was attempted. The prior 5,503,620,717-byte transfer figure remains a dated December measurement, not a 31 December reading or invoice.

Render’s current inventory still reports `nova-api` and `nova-web` as `not_suspended`; the API remains a one-instance Free Frankfurt web service tracking `main`, and the web app remains a static site. The API start command still includes Prisma migration and conditional initial seed/import behavior. No service configuration was changed.

The latest API event-history page returned additional `server_failed` events with `nonZeroExit: 1` at **2026-12-30 10:42:33 UTC** and **10:47:35 UTC**. These are process-exit records, not a current health check. No production HTTP request or database connection was made.

### Repository and CI recheck

- Default branch remains `main`, HEAD `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026).
- Three standalone issues remain open: #176, #178 and #198.
- Fifteen pull requests were returned open, including draft PR #205 and existing PRs #201, #200, #199, #197 and #196.
- Main HEAD’s only returned push workflow was successful CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373); combined commit status returned no entries.
- PR #205’s head `8cfecd401697eb2594c7a15d496fb188e0a0a18c` has successful CodeQL run [#52715815648](https://github.com/osman748/AI/actions/runs/52715815648). This is security analysis only, not a full application/curriculum test result.

Issue #178’s existing body says the production API remains live and connected to Neon. That statement is inconsistent with the currently archived state of every listed Nova Neon branch and the repeated Render process failures. The issue was not edited; an owner-led reconciliation is required before describing production connectivity as verified.

### Updated safety conclusion

1. Treat both Nova Neon projects as having no listed ready branch at this recheck.
2. Do not restore/unarchive, change the default branch, create a replacement, connect, wake compute, route production, query data, or attempt a backup/restore.
3. Do not assume the 1 January quota reset will automatically unarchive any branch or restore API health.
4. The recovery path requires an owner-authorized, reviewed and demonstrably zero-cost plan with provenance and consistency evidence.
5. Keep Gemini and all other external model inference disabled pending explicit privacy and $0/no-overage verification.

This addendum was prepared from read-only GitHub, Render and Neon metadata and public provider documentation. No production operation, secret access, billing change, deployment, merge or paid action was performed.


---

## 1 January 2027 — post-reset read-only recheck

The January project period has begun. A fresh Neon project and branch metadata read at approximately 08:06 UTC materially supersedes the 31 December archived-state conclusion.

### Current Neon state

For primary project `wandering-rice-17424128`:

- The primary `production` branch (`br-royal-credit-bdpabqd1`) now reports **ready**, with its state changed at **2027-01-01 01:00:19 UTC**.
- The backup/restore verification branch (`br-still-silence-bdkuophb`) remains archived.
- The pre-provisional branch (`br-soft-bird-bdveqj81`) remains archived.
- The project reports the current consumption period as **2027-01-01 00:00 UTC through 2027-02-01 00:00 UTC**.
- Project metadata currently reports **6,501,952 bytes** of network transfer, **320 compute seconds**, and **1,268 active seconds** in the new period.
- The project quota-reset metadata now points to **2027-02-01 00:00 UTC**.

The secondary project `green-poetry-03567433` remains on the Free plan; its only listed production branch `br-frosty-darkness-bes4pr2c` remains archived.

These are provider metadata observations, not a database query or a guarantee of sustained capacity. The current primary production branch is no longer archived. Do not restore or promote either archived branch.

### Render and public readiness check

The existing Render inventory still lists the original `nova-api` Free Frankfurt web service and `nova-web` static site; neither is marked suspended. Render event history records a `server_available` event for the API at **2027-01-01 01:01:18 UTC**, following prior non-zero process exits.

A fresh read-only GET of the public API readiness endpoint at approximately **2027-01-01 08:06 UTC** returned **HTTP 503**. Therefore, the service process availability event must not be treated as application readiness or proof that Prisma can reach the database. The production API is not currently confirmed ready.

No database connection, SQL, migration, seed, branch restore, compute start/restart, backup, deployment, service configuration change, secret access, or billing action was performed.

### GitHub and CI

- Repository remains public `osman748/AI`, default branch `main`; observed main HEAD remains `0f0702507edb620b0bfcfeffb7ff93c454959f28`.
- The README continues to identify Nova as free, in development and not accredited; it documents 68 published courses, 1,398 lessons, 1,466 quizzes, and 68 assignments. These are repository-documented catalogue figures, not a fresh database audit.
- Open standalone issues remain #176 (synthetic-first forensic workbench), #178 (production readiness and academic review), and #198 (community contributions).
- PR #205 remains open and draft. Its CodeQL pull-request workflow completed successfully on 1 January (run #52929418843). This is security-analysis evidence only, not a full application, curriculum or deployed-readiness pass.
- Main's latest returned push-event workflow remains the successful CodeQL run #50090284373; no newer main-head application test pass was established in this review.

### Corrected operational conclusion

The 31 December statement that no listed ready branch existed in either Nova project is now historical, not current. The primary production branch reports ready again after the period boundary, but the public readiness endpoint returned 503. The outstanding production blocker is therefore **application readiness/connectivity**, not a currently archived primary branch.

Continue with isolated startup-diagnostic tests and non-destructive investigation. Do not route to the archived verification branch, run production migrations or seed operations, or perform recovery/backup actions without an explicitly authorized and verified zero-cost plan.


---

## 1 January 2027 — Render startup-log recheck at 08:08 UTC

A read-only review of the existing Render API application logs returned startup output for the current API instance at approximately 08:08 UTC. This is log inspection only; no request, restart, deploy, database connection, or command was initiated by this review.

Observed log evidence:

- The existing service startup script invoked `npx prisma migrate deploy`.
- Prisma reported **22 migrations found** and then **“No pending migrations to apply.”** The log does not show a migration being applied during this startup.
- The startup script's published-course count reported **68 published courses**.
- The script then reported that it was **skipping seed and curriculum import on routine startup**. The conditional `npm run db:seed` and `npm run db:import-curricula` commands were not taken on this observed path.
- The logs show the curriculum audit command being invoked, but the retrieved excerpt does not establish its completion or result.
- The excerpt does not establish that the API process subsequently became ready or that the public readiness endpoint stopped returning HTTP 503.

This narrows the current diagnosis: the observed startup did not enter the initial seed/import branch, and Prisma found no pending migrations. It does **not** establish application readiness, successful end-to-end learner access, or the absence of other startup/runtime faults.

### Neon recheck at approximately 08:08 UTC

A fresh read-only Neon project and branch metadata response confirms:

- Primary project `wandering-rice-17424128` production branch `br-royal-credit-bdpabqd1`: **ready**, state changed at 2027-01-01 01:00:19 UTC.
- The two non-production branches in that project remain archived.
- Secondary project `green-poetry-03567433` production branch remains archived.
- Primary project current-period metadata: **6,501,952 bytes** transfer, **320 compute seconds**, **1,268 active seconds**.
- The current project period ends at **2027-02-01 00:00 UTC**. These are project/branch metadata counters, not an invoice or proof of remaining allowance.

### CI recheck

PR #205 head `d51a3f7fc672397c578fa2911290fea693341828` has a successful CodeQL pull-request run [#53110979638](https://github.com/osman748/AI/actions/runs/53110979638). The combined commit-status endpoint returned no entries. This is security-analysis evidence only; it is not a full application, curriculum, database-connectivity or deployed-readiness test.

### Current operational conclusion

The primary Neon production branch is now reported ready and the new-period transfer counter is low relative to the prior December measurement. However, the earlier public readiness check returned HTTP 503, and the startup log excerpt does not prove that readiness recovered. Keep application health classified as **unverified/not confirmed ready** until a separately authorized, low-risk verification path is approved. Do not run or retry production migrations, seeds, imports, backups, restores, branch operations, compute wake-ups, deployments, or service configuration changes as part of this review.

No production command was initiated by this review. The Render startup activity above was observed in provider logs; it was not triggered by this automation.
