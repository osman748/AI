# Nova zero-cost operating baseline — 20 December 2026

This is a dated operational snapshot, not a guarantee of future quota availability. Recheck provider dashboards before any operation that could consume production resources.

## Repository

- Repository: `osman748/AI` (public; preserve its name and visibility).
- Default branch at review: `main`.
- Main commit reviewed: `0f0702507edb620b0bfcfeffb7ff93c454959f28`.
- README reviewed: it describes Nova as free to access during development, unfinished, not accredited, and dependent on qualified review and community contributions.

## Render

- Nova API: `nova-api`, existing Free web service, Frankfurt, one instance, tracking `main`.
- Nova web: existing static site.
- No new service, worker, deployment, environment change, or secret operation was performed.
- The API start command runs migrations, then only performs initial seed/import when the published-course count is zero; routine starts skip the importer when published courses exist.
- Free web services may sleep. Do not use this service as guaranteed always-on compute.

## Neon

### Active candidate project

- Project: `wandering-rice-17424128` (Nova).
- Default `production` branch: ready.
- Observed branch transfer: **5,503,616,228 bytes** (about 5.50 GB), above the previously recorded 5 GB free monthly transfer allowance.
- Observed logical size: about 49 MB.
- Other branches observed: a restored backup-verification branch and a pre-release snapshot branch. These are not substitutes for a verified production connection.

### Second Nova project

- Project: `green-poetry-03567433`.
- Its `production` branch is **archived** as of the latest inspection.
- It is not an available live fallback. Do not infer readiness from its low historical transfer.

No database query, branch restore, migration, connection-string read, routing change, or billing action was performed during this review.

## GitHub Actions

- Latest scheduled uptime monitor known from the prior baseline: run [50468584654](https://github.com/osman748/AI/actions/runs/50468584654), completed with failure. Its public-health-check job failed while checking the frontend/API/catalogue/API contract; this is not proof of database corruption.
- A newer scheduled encrypted-backup run, [50601087805](https://github.com/osman748/AI/actions/runs/50601087805), also failed. The job log summary shows the step **Create and encrypt logical production backup** failed; disposable restore and artifact upload were skipped, and temporary-file cleanup completed. The available job metadata does not expose the underlying step error, so the cause is undetermined. Do not claim that this run produced a usable backup.
- The backup workflow on `main` still has a weekly schedule and a push trigger in addition to manual dispatch. PR #168's manual-only proposal is not present in the current open-PR list, so it must not be treated as merged or active.
- Do not respond to monitor or backup failures with repeated live retries. Use local/synthetic CI for routine validation and do not initiate production backup attempts without explicit authorization and a verified no-cost quota path.
- The production-smoke workflow should remain opt-in/manual, consistent with the existing operational policy.

## Open work and gates

- Issue [#178](https://github.com/osman748/AI/issues/178) tracks infrastructure, identity, academic and product readiness gaps.
- Issue [#176](https://github.com/osman748/AI/issues/176) governs the synthetic-first forensic workbench. Real evidence intake remains prohibited until access, integrity, retention, privacy and independent-review gates pass.
- Issue [#198](https://github.com/osman748/AI/issues/198) invites community contributions.
- Open PR [#200](https://github.com/osman748/AI/pull/200) documents safe production health-check limits.
- This baseline is maintained in draft PR [#201](https://github.com/osman748/AI/pull/201).

## Rules for the next run

1. Do not enable billing, buy quota, start trials, create paid resources, or invoke metered model APIs.
2. Do not redirect the API to the archived Neon project.
3. Avoid unnecessary production API/database traffic while the observed transfer exceeds the recorded free allowance.
4. Do not run production backups/restores or migrations without explicit owner approval.
5. Continue code, tests, curriculum quality controls and documentation using synthetic/local data and eligible GitHub CI.
6. Keep external model adapters disabled unless actual no-cost access and no-overage conditions are verified.
7. Report fresh evidence with dates; do not repeat stale usage numbers as current.

## Verification limits

This snapshot records provider metadata and repository configuration only. It does not reveal secrets, prove which Neon project is referenced by the deployed `DATABASE_URL`, prove remaining provider quota, or establish production recovery readiness. The failed backup run's underlying step error was not available in the returned job metadata.

## Review addendum — 21 December 2026

This addendum records fresh metadata checks; it does not replace the dated 20 December snapshot above.

### Repository and CI

- Default branch remains `main`; latest commit observed remains `0f0702507edb620b0bfcfeffb7ff93c454959f28`.
- Three standalone issues are open: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198).
- Twelve pull requests are open at this inspection, including four Dependabot updates (#185, #28, #56, #32) and the draft operational/curriculum work (#196, #197, #199, #200, #201).
- The only workflow run returned for the latest main commit was CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), which completed successfully. This does not establish that the full platform or curriculum CI ran on that commit.
- PR #197 remains open and draft, but its recorded base SHA is `40b190ef1c2bb7e25639b1dcaf4b22a84ec6269f`, behind the observed main commit. It needs a fresh base comparison and validation before it can be considered current.
- PRs #199 and #201 are open drafts based on the observed main commit. No PR was merged in this review.

### Render and Neon

- Render still lists Nova API as a Free Frankfurt web service, not suspended, tracking `main`; Nova web remains a static site, not suspended. No Nova background worker or cron service was listed.
- The API's configured startup command still runs Prisma migrations and conditionally seeds/imports when no published courses exist. This configuration was observed, not changed.
- Neon organization `Nava` reports the Free plan.
- Project `wandering-rice-17424128` has a ready default `production` branch. Its recorded branch transfer remains **5,503,616,228 bytes** (about 5.50 GB), above the previously identified 5 GB free monthly transfer allowance; logical size is about 49 MB.
- Project `green-poetry-03567433` has an archived default `production` branch. It is not a usable fallback.
- Neon consumption-history endpoints are restricted to higher plans; no paid upgrade or alternate metered query was attempted. The transfer counter is not an invoice, and account-wide billable usage/remaining quota cannot be certified from this metadata.

No production requests, database queries, deployments, migrations, seeds, configuration changes, secret access, billing actions or resource provisioning were performed for this addendum.

## Review addendum — 22 December 2026

This addendum records fresh read-only connector observations. It supersedes neither earlier dated measurements nor provider invoices.

### Repository and open work

- Repository metadata confirms `osman748/AI` is public, unarchived, and still uses `main` as its default branch. The repository name is unchanged.
- Three standalone issues are open: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198).
- The connected GitHub listing returned six open pull requests authored by this account: #17, #196, #197, #199, #200, and #201. This is not a complete repository-wide PR inventory; do not infer the repository-wide open-PR count from this account-scoped result.
- The latest main commit SHA and a complete latest-main workflow inventory were not exposed by the repository/branch metadata calls in this review. No claim is made that full platform CI is green on the current main head.
- PR #201 remains open, draft, and reported mergeable. Its head is `1af37e4f63307b99d2155e240982d991de2407b1`; base is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28`. This is a metadata comparison, not a substitute for fresh CI.

### Render

- Workspace inventory lists `nova-api` as a web service and `nova-web` as a static site. No Nova background worker or cron service appears in the compact inventory.
- Both services report `not_suspended`. The API is on Render Free in Frankfurt, one instance, tracking `main`, with automatic deploys on commits. The web service is a static site tracking `main`.
- API readiness is configured at `/api/health/ready`, but no live request was made; current end-to-end readiness is therefore unverified.
- The observed API start command runs `prisma migrate deploy`, then conditionally seeds/imports only when the published-course count is zero, runs the curriculum audit, and starts the server. This is a production-safety observation; no service setting was changed.

### Neon

- Organization `Nava` reports the Free plan.
- Project `wandering-rice-17424128` has a ready default production branch `br-royal-credit-bdpabqd1`, logical size 49,111,040 bytes, and recorded transfer 5,503,616,228 bytes. The project metadata says its quota resets on 1 January 2027. This transfer counter remains above the previously recorded 5 GB free monthly allowance; it is not an invoice.
- The same project has a ready restored verification branch and a ready pre-release snapshot branch. Neither is asserted to be the deployed API's connection target.
- Project `green-poetry-03567433` has an archived default production branch `br-frosty-darkness-bes4pr2c`; it is not a live fallback.
- Both project records report zero CPU seconds in the current project summary despite historical branch compute counters. These counters must not be interpreted as a bill or proof of zero total cost.
- The deployed API's Neon project association and account-wide remaining/billable quota remain unverified. No database query, compute wake-up, branch operation, paid consumption endpoint, or connection-string access was attempted.

### Safety record

No production HTTP request, database query/write, migration, seed, backup, restore, deployment, service configuration change, secret access, billing change, paid resource creation, or external model call was performed. Gemini remains disabled because applicable no-training and zero-overage conditions have not been verified. Continue synthetic/local testing only while the Neon transfer risk remains unresolved.

## Review addendum — 22 December 2026 (08:50 UTC)

This update corrects the 22 December inventory above using repository-wide GitHub API results and fresh Render/Neon metadata. Provider counters are observations, not invoices or a guarantee of remaining free quota.

### Repository and CI

- Repository remains public, unarchived, named `osman748/AI`, with `main` as default. Latest main commit observed: `0f0702507edb620b0bfcfeffb7ff93c454959f28` (Add contributor onboarding guide).
- README was reread. It currently describes 68 published year-level courses, 1,398 published daily lessons, 1,466 quizzes, 68 assignments and 64 prerequisite edges across nine disciplines. It explicitly says these counts do not establish independent review or accreditation; French and digital-forensics foundations remain unpublished.
- Three standalone issues remain open: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), [#198](https://github.com/osman748/AI/issues/198).
- Repository-wide open PR listing returned 15: #204, #203, #202, #201, #200, #199, #197, #196, #185, #56, #32, #28, #26, #25 and #17. #201, #200, #199, #197, #196 and #17 are drafts; dependency updates are non-draft. None was merged in this run.
- PR #201 remains open/draft/mergeable. Its head is `4d98db2ea0cda330d1e0becc00c09b7eb9b39fdf`; its base is the current `main` SHA above.
- Recent checks: CodeQL PR run [51009748330](https://github.com/osman748/AI/actions/runs/51009748330) passed; scheduled CodeQL [50838600791](https://github.com/osman748/AI/actions/runs/50838600791) passed; resource-link integrity audit [50811402002](https://github.com/osman748/AI/actions/runs/50811402002) passed. Uptime monitor [50779933855](https://github.com/osman748/AI/actions/runs/50779933855) failed in its single public-health-check step. Its job metadata does not reveal which endpoint assertion failed. No repeat live probes were made.
- The connected integration cannot read GitHub branch-protection settings: the protection endpoint returned HTTP 403 (resource not accessible by integration). Therefore branch protection is **unverified in this run**; do not infer that it is disabled or enabled from this failed read.

### Render

- Fresh service reads confirm `nova-api` is an existing Free Frankfurt web service (one instance), tracks `main`, auto-deploys on commits, and is not suspended. Its readiness path is `/api/health/ready`.
- Its configured start command applies Prisma migrations, checks published-course count, and only seeds/imports when that count is zero; routine starts skip the importer when published courses exist, then run the curriculum audit and start the server.
- `nova-web` remains an existing static site tracking `main`, not suspended.
- No deployment, HTTP health probe, service-setting change, environment change or secret access was performed. Render Free may sleep and is not always-on compute.

### Neon

- Project `wandering-rice-17424128` has ready default production branch `br-royal-credit-bdpabqd1`, logical size 49,111,040 bytes, and recorded transfer 5,503,616,228 bytes. Project metadata lists quota reset at 1 January 2027. This is still above the previously recorded 5 GB free monthly transfer allowance; account-wide billable usage and remaining quota are not established by this metadata.
- The same project also has ready branches `nova-backup-restore-verification-2026-12-16` and `pre-provisional-curriculum-release-2026-12-15`. They are snapshots/verification branches, not verified application connection targets.
- Project `green-poetry-03567433` production branch `br-frosty-darkness-bes4pr2c` remains archived. It is not a fallback.
- No database query, compute wake-up, branch restore, migration, write, routing change, paid consumption-history call or connection-string access was performed.

### Next safe actions

1. Keep routine verification synthetic/local; avoid scheduled live health checks while the database transfer constraint is unresolved.
2. Investigate the uptime workflow's endpoint assertion from non-sensitive job diagnostics before changing its behavior.
3. Verify the API's database association through a credential-safe configuration-presence check only; do not reveal values or initiate a database connection.
4. Review dependency PRs individually against their CI and changelogs; do not merge automatically.
5. Keep production backup/restore blocked until the failure cause and a genuinely zero-cost quota path are established, and obtain explicit approval before a production drill.
6. Continue forensic timestamp/provenance work with synthetic records and maintain academic review gates.

No production requests, database operations, migrations, seeds, backups/restores, deployments, secret access, billing changes, paid-resource provisioning or external model calls were performed in this update.

## Review addendum — 23 December 2026

Fresh read-only checks for this run. This addendum records metadata only; it is not a bill, quota guarantee, or live application health check.

### Repository and CI

- Repository metadata confirms the public, unarchived repository remains `osman748/AI`, with `main` as the default branch.
- Repository-wide GitHub issue search returned three open standalone issues: #176 (synthetic-first forensic workbench), #178 (production-readiness and academic-review gates), and #198 (community contributions).
- Repository-wide open-PR search returned 15 pull requests: #204, #203, #202, #201, #200, #199, #197, #196, #185, #56, #32, #28, #26, #25 and #17. Six are the current operational/feature PRs (#196, #197, #199, #200, #201, #17); the remainder are dependency updates. All remain open in the returned search results.
- PR #201 remains open, draft and reported mergeable. Its base is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28`; its current head before this addendum was `f1ea3c47766f405b3ccf985f18e1663d6fdb6f01`.
- The only workflow run returned for that observed main SHA was CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373). Its JavaScript/TypeScript analysis job completed successfully. No full platform/curriculum CI run was returned for that SHA, and the combined commit-status endpoint returned no status entries. Do not interpret this as full CI green.

### Render

- The workspace service inventory contains Nova API (`srv-dc5qv6k9v7es73blg7gg`, web service) and Nova web (`srv-dc5qv6k9v7es73blg7g0`, static site), plus an unrelated Tiltalk service.
- Detailed reads report both Nova services as not suspended. The API is the existing Free Frankfurt web service, one instance, tracking `main`, auto-deploy on commits. The website remains a static site tracking `main`.
- The API start command still runs `prisma migrate deploy`, checks the published-course count, conditionally seeds/imports only when the count is zero, runs the curriculum audit, and starts the server. This is observed service configuration; it was not changed.
- No HTTP request was made, so current end-to-end readiness remains unverified. No Nova worker or cron service appeared in the inventory.

### Neon

- Project `wandering-rice-17424128` (Nova, Free organization) has ready default production branch `br-royal-credit-bdpabqd1`. Branch metadata reports logical size 49,111,040 bytes and transfer 5,503,616,228 bytes (about 5.50 GB), above the previously identified 5 GB free monthly transfer allowance.
- It also has ready branches `br-still-silence-bdkuophb` (restored verification snapshot) and `br-soft-bird-bdveqj81` (pre-release snapshot). Neither is asserted to be the deployed API's connection target.
- Project `green-poetry-03567433` production branch `br-frosty-darkness-bes4pr2c` remains archived. It is not a live fallback.
- The project metadata lists quota reset at 1 January 2027. The transfer counter is not an invoice; current billable usage and remaining account-wide quota cannot be certified from the available metadata.
- No Neon consumption-history call, compute wake-up, database query, branch operation, connection-string access or billing action was performed.

### Safety and blockers

No production HTTP request, database query/write, migration, seed, backup/restore, deployment, service-setting change, secret access, billing change, paid resource provisioning or external model call was performed. Gemini remains disabled because applicable no-training and zero-overage terms/settings have not been verified. Continue synthetic/local validation and avoid unnecessary production traffic while the transfer risk remains unresolved.

The issue #178 checklist is the current owner-facing register for Redis/Sentry/support configuration, email verification/MFA, academic review and the authorized backup/restore gate. These require credentials, specialist review, owner decisions or production authorization and were not changed here.

## Review addendum — 24 December 2026

Fresh read-only checks were completed on 24 December 2026. This addendum records observed provider metadata and GitHub state; it is not a billing statement or production health certification.

### Repository and CI

- Repository metadata confirms `osman748/AI` remains public, unarchived, and named `AI`; default branch is `main`.
- Main head observed: `0f0702507edb620b0bfcfeffb7ff93c454959f28` (commit dated 17 December 2026: “Add contributor onboarding guide”).
- The main branch API reports branch protection disabled and no required status checks. This is a direct branch metadata observation; no protection settings were changed.
- Three standalone issues remain open: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198).
- Repository-wide open pull requests: 15 — #204, #203, #202, #201, #200, #199, #197, #196, #185, #56, #32, #28, #26, #25, and #17. Draft feature/operations PRs include #201, #200, #199, #197, #196 and #17. Dependency PRs remain separate review items.
- Main commit combined status returned no status entries. The latest main push-event workflow inventory returned CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), which passed. This is not evidence that full platform or curriculum CI ran on this main head.
- The most recent scheduled uptime monitor returned in the Actions inventory is [#51302349622](https://github.com/osman748/AI/actions/runs/51302349622), completed with failure on 23 December 2026. Its single public-health-check job failed. The workflow on main still contains a daily schedule and a main-branch push trigger; PR #199 proposes removing those triggers but remains open and unmerged. No live request or retry was made in this review.
- PR #201 remains open, draft, and reported mergeable. Its observed head is `fc7f0ce0c4d8dcd93bd6158ac331a8d96e5edcc5`, based on `main` at the SHA above. No merge was attempted.

### Render

- Workspace `My Workspace` contains `nova-api` and `nova-web`; a separate Tiltalk service is unrelated to Nova.
- `nova-api` is an existing Free Frankfurt web service, one instance, not suspended, tracking `main`, with automatic deploys on commits. The configured readiness path is `/api/health/ready`.
- `nova-web` is an existing static site, not suspended, tracking `main`.
- No Nova background worker or cron service was listed.
- The API start command runs `prisma migrate deploy`, checks published-course count, conditionally seeds/imports if zero, audits curricula, and starts the server. This configuration was observed only; it was not changed.
- No live HTTP health check was made. Service metadata does not prove current end-to-end responsiveness.

### Neon

- Organization `Nava` reports the Free plan.
- Project `wandering-rice-17424128` has ready default production branch `br-royal-credit-bdpabqd1`; logical size is 49,111,040 bytes and recorded branch transfer is 5,503,616,228 bytes. This remains above the previously identified 5 GB free monthly transfer allowance. The project metadata lists a quota reset at 1 January 2027.
- The primary project also lists ready branches `br-still-silence-bdkuophb` (restored verification snapshot) and `br-soft-bird-bdveqj81` (pre-release snapshot).
- Project `green-poetry-03567433` has default production branch `br-frosty-darkness-bes4pr2c` in archived state. It is not a live fallback.
- Transfer counters are not invoices. Exact account-wide billable usage and remaining quota are not available from this Free-plan metadata. The deployed API's specific Neon project/branch association remains unverified; no connection strings or secret values were accessed.

### Safety

No production HTTP requests, database queries or writes, migrations, seeds, backups, restores, deployments, service configuration changes, secret access, billing actions, paid resources, or external model calls were performed for this review. Gemini remains disabled because applicable provider no-training and zero-overage conditions have not been verified. Continue synthetic/local validation while the transfer risk remains unresolved.

## Review addendum — 25 December 2026

Fresh read-only checks were completed on 25 December 2026. This is a metadata snapshot, not an invoice, quota guarantee, or end-to-end production health certification.

### Repository and open work

- Repository metadata confirms `osman748/AI` remains public, unarchived, and named `AI`; default branch is `main`.
- The latest commit search returned `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026, “Add contributor onboarding guide”) as the newest observed repository commit. No newer main commit was returned.
- Repository-wide standalone issue search returned three open issues: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198). Issue #178 confirms outstanding Redis and Sentry configuration, support forwarding, email-verification decision, MFA design, qualified academic reviews across nine disciplines, and an owner-authorized production backup/restore gate. No credentials or owner authorization were supplied or used.
- The connected GitHub PR listing returned six open PRs authored by the connected account: #17, #196, #197, #199, #200, and #201. This is account-scoped, not a complete repository-wide open-PR inventory; no total repository-wide count is asserted.
- PR #201 is open, draft, not merged, and currently reported mergeable. Its base is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28`; its observed head before this addendum is `953e4a6d6c7be02b9af7d2e88d51e739c1e4ca3f`.
- Main combined commit status returned no status entries. The only push-event workflow run returned for the observed main SHA was CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), completed successfully. This is not full platform or curriculum CI evidence.
- PR #201's observed head had CodeQL run [#51547849185](https://github.com/osman748/AI/actions/runs/51547849185), completed successfully. No full platform/curriculum workflow run was returned for that head.

### Render

- Workspace inventory contains `nova-api` (existing web service) and `nova-web` (existing static site), plus unrelated Tiltalk. No Nova background worker or cron service appears.
- Detailed service metadata reports Nova API and web as `not_suspended`. API remains Render Free, Frankfurt, one instance, tracks `main`, automatic deploy on commits. Web remains a static site tracking `main`.
- The API start command runs `prisma migrate deploy`, checks the published-course count, runs initial seed and curriculum import only if the count is zero, then audits curricula and starts the server. This is observed configuration, not changed.
- No production HTTP request was made; current end-to-end readiness remains unverified. No deployment, service configuration change, or secret access occurred.

### Neon

- Organization `Nava` reports the Free plan. Both project metadata records show the consumption period 1–31 December 2026 and quota reset at 1 January 2027.
- Project `wandering-rice-17424128` reports current project transfer of **5,503,620,717 bytes** (about 5.50 GB), compute time 43,905 seconds, and active time 172,336 seconds. Its default endpoint settings show autoscaling 0.25–2 CU and zero-second suspend timeout. Prior branch inspection identified its default production branch as ready, logical size about 49 MB. Transfer remains above the previously identified 5 GB free monthly allowance.
- Project `green-poetry-03567433` reports transfer of **5,825 bytes**, compute time 1,005 seconds, and active time 2,996 seconds. Earlier branch inspection found its default production branch archived; the project-level summary alone does not establish a usable fallback.
- Transfer and compute counters are provider usage metrics, not invoices. Account-wide remaining quota and exact billable usage are not certified by this metadata. No consumption-history premium endpoint, database query, compute wake-up, branch operation, connection-string read, or billing action was attempted.
- The API's exact Neon project/branch association remains unverified. No secret values were accessed.

### Safety and validation

- No paid API, paid trial, paid resource, billing activation, card verification, or new metered service was used.
- No production database read/write, migration, seed, backup/restore, deployment, or service configuration change was performed.
- No production secrets were accessed.
- No external model inference was used; Gemini remains disabled pending explicit verification of provider no-training/product-improvement terms and $0/no-overage conditions.
- No new production HTTP probes were made.
- The only code-hosting change in this run is this documentation addendum on the existing dedicated branch. Application tests are not applicable to documentation; the updated file was fetched and content-verified. New workflow validation is not yet available.

Continue using synthetic/local tests, avoid unnecessary production traffic while transfer usage exceeds the recorded free allowance, and keep owner-authorized backup, credentials, external academic review, Redis/Sentry provisioning, MFA and support configuration as explicit blockers.


## Review addendum — 25 December 2026 (fresh connector and public-documentation check)

This addendum corrects interpretation of historical Neon transfer figures. It is a metadata-only review, not a live connectivity test, invoice, remaining-quota statement, or production recovery certification.

### GitHub

- Repository metadata confirms `osman748/AI` is public, unarchived, and still defaults to `main`. README was fetched and reviewed.
- README describes Nova as free during development, unfinished, not accredited, and needing qualified academic review. It documents 68 published year-level courses across nine disciplines, 1,398 lessons, 1,466 quizzes, 68 assignments and 64 prerequisite edges. These are README figures, not a fresh production audit.
- Open standalone issues returned: #176 (synthetic-first forensic workbench), #178 (production-readiness and academic gates), and #198 (community contributions).
- PR #201 remains open, draft, unmerged and currently reports mergeable. Base is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28`; head at inspection was `85c3f37b65cbf81dd56fefa16d554a2f91d24791`.
- For that main commit, the only push-event workflow returned was CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), successful. For PR #201's observed head, the only pull-request workflow returned was CodeQL [#51756473356](https://github.com/osman748/AI/actions/runs/51756473356), successful. These results do not establish a full application, curriculum, or end-to-end test matrix.
- No PR was merged. No branch-protection change was made.

### Render

- Workspace service inventory lists `nova-api` (web service), `nova-web` (static site), and unrelated `Tiltalk`. No Nova background worker or cron service was listed.
- Detailed metadata: `nova-api` is the existing Free Frankfurt web service, one instance, tracking `main`, auto-deploy on commits, reported not suspended; readiness path is `/api/health/ready`. Its start command runs Prisma migrations, conditionally seeds/imports only if published-course count is zero, audits curricula, then starts the API.
- `nova-web` is the existing static site, tracking `main`, reported not suspended.
- No HTTP probe, deployment, service edit, environment-variable read, or secret operation was performed. Render Free web compute may sleep and is not guaranteed always-on.

### Neon — corrected interpretation

- Organization metadata reports the Free plan. Primary project: `wandering-rice-17424128`; secondary project: `green-poetry-03567433`.
- A fresh direct read of primary production branch `br-royal-credit-bdpabqd1` reports branch state `ready`, logical size 49,111,040 bytes, and this branch record's `data_transfer_bytes` field as 0. The project summary reports active time 172,336 seconds, CPU used 0 seconds, and quota reset at 2027-01-01. These fields do not provide a reliable current monthly network-transfer total or prove remaining quota.
- A fresh read of the primary branch's compute endpoint reports `current_state: idle`, with `suspended_at: 2026-12-17T06:50:16Z`, and a zero-second suspend timeout. This is consistent with Neon Free's normal scale-to-zero behavior; it does **not**, by itself, prove quota suspension or database connectivity.
- The secondary project's default production branch `br-frosty-darkness-bes4pr2c` is directly confirmed `archived` (logical size 32,505,856 bytes). It is not a usable fallback.
- Earlier dated records contained a transfer figure above the nominal Free allowance. Do not present that historical counter as a fresh current-period measurement. Neon documents 5 GB public network transfer per project per month on Free and states that exhausting a Free project's transfer or compute allowance suspends compute. Free compute also scales to zero after inactivity. Sources: [Free plan quotas](https://neon.com/faqs/free-plan-limits-and-quotas), [Neon plans](https://neon.com/docs/introduction/plans), [inactive project suspension](https://neon.com/faqs/does-neon-pause-inactive-projects).
- The connected Neon Free-plan API does not expose paid-plan consumption history. Exact current monthly transfer consumption and whether the primary project is quota-suspended remain unverified. Do not wake compute, query production, restore snapshots, change routing, or upgrade to obtain this information.

### Zero-cost boundary and blockers

- GitHub Actions public-repository standard runners remain the preferred CI path; use no larger/self-hosted paid runners or metered external services. Official billing guidance: https://docs.github.com/en/actions/concepts/billing-and-usage
- No paid trial, upgrade, billing activation, paid resource, external model API, production request, database query/write, migration, backup/restore, deployment, or secret access/change occurred.
- The deployed API's exact Neon project/branch association is still unverified without reading secret values or making a database connection.
- Production backup remains blocked: the prior production logical-backup workflow failed, and its synthetic CI restore test is not a production recovery artifact. Do not retry a production backup/restore without owner authorization and a verified no-cost quota path.
- Learner-facing authenticated file upload/download acceptance, support-email delivery, email-verification rollout, MFA, Redis/Sentry configuration, and independent academic reviews across all nine disciplines remain outstanding. Do not provision integrations until their genuinely free, no-overage terms are verified.

### Next safe task

Inspect the backup workflow source and non-sensitive failed job-step diagnostics only; add a synthetic failure-path test if a code-level defect can be isolated without touching production. Continue synthetic timestamp/provenance tests for issue #176. Keep all real forensic evidence intake disabled until the documented independent security, privacy and practitioner-review gates pass.


## Review addendum — 26 December 2026 (fresh project-level quota verification)

This addendum uses the Neon project-details endpoint, which is available on the Free plan. It supersedes any earlier statement that current transfer could not be read from Free-plan metadata. It remains a provider usage counter, not an invoice.

### Neon Free allowance and current-period usage

- Neon’s official Free-plan FAQ, last updated 7 December 2026, specifies **5 GB of public network transfer per project per month**, shared by Postgres, Object Storage and Neon Functions. It is a per-project limit, not an account-wide pool.
- The same official documentation states that when a Free project exhausts its network-transfer allowance, its compute is suspended until the next monthly period or an upgrade; connections drop and new connections cannot open. Neon states that Free-plan overages are not billed and data is not deleted.
- Fresh `describe_project` metadata for `wandering-rice-17424128` reports the current period as **1 December 2026 through 1 January 2027** and `data_transfer_bytes = 5,503,620,717` (about 5.50 GB). This exceeds the published 5 GB allowance. Treat this project as at quota/suspension risk; do not assume production database connectivity from the branch state alone.
- The same endpoint reports `compute_time_seconds = 43,905`, `active_time_seconds = 172,336`, and `cpu_used_sec = 0`. These are separate provider metrics and do not override the transfer-limit result.
- Fresh metadata for `green-poetry-03567433` reports 5,825 bytes transfer for the same period, but its default production branch was separately confirmed archived. It is not a live fallback.
- The primary project's branch-list response reports zero in the branch-level `data_transfer_bytes` fields, while the project-details response reports 5,503,620,717 bytes. Use the project-level value for the project quota assessment; do not infer project-wide transfer from the branch-list projection.
- The actual current compute suspension/connectivity state was not independently tested. No database connection, compute wake-up, query, backup, restore, branch operation, upgrade or billing action was performed.

Official sources:
- [Neon Free plan limits and quotas](https://neon.com/faqs/free-plan-limits-and-quotas) (last updated 7 December 2026).
- [Neon network transfer documentation](https://neon.com/docs/introduction/network-transfer) (last updated 7 December 2026).

### Repository, CI and Render review — 26 December 2026

- Repository remains public, unarchived, and named `osman748/AI`; default branch is `main`. Latest observed main commit remains `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026).
- Repository-wide search returned three open standalone issues: #176, #178 and #198; and 15 open PRs: #201, #204, #203, #202, #185, #28, #56, #32, #200, #199, #197, #196, #26, #25 and #17.
- Main's only returned push-event workflow is CodeQL [run #50090284373](https://github.com/osman748/AI/actions/runs/50090284373), successful. The combined commit-status endpoint returned no status entries; no full main-branch platform/curriculum CI pass is established.
- PR #201 remains open, draft and unmerged. Its current head before this addendum was `b11c2c053adc123db6d4b381fda9b38c9d77919d`; its only returned pull-request workflow was CodeQL [run #51757094562](https://github.com/osman748/AI/actions/runs/51757094562), successful. This is security analysis, not the full application test matrix.
- Render metadata reports `nova-api` as the existing Free Frankfurt web service, one instance, tracking `main`, not suspended; `nova-web` is the existing static site, not suspended. The API startup command still runs Prisma migrations and conditionally seeds/imports when no published courses exist. No service configuration was changed.
- No Nova background worker or cron service appears in the Render inventory. No HTTP probe was made, so live API readiness is unverified.

### Zero-cost response

Do not upgrade Neon, enable billing, provision a replacement database, or route production to the archived secondary project. Keep the API/database untouched and avoid production requests while the primary project is over its Free transfer allowance. Continue synthetic/local development and tests. A production recovery/export, migration or database switch requires explicit owner authorization and a verified no-cost path; none was attempted in this review.


## Review addendum — 27 December 2026 (backup failure cause established)

This review used read-only GitHub, Render and Neon metadata plus existing workflow logs. No production endpoint was contacted and no backup was retried.

### Repository and CI

- Repository `osman748/AI` remains public, unarchived, and named unchanged; default branch is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026, “Add contributor onboarding guide”).
- Three standalone issues remain open: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198).
- Repository-wide search returned 15 open PRs: #196, #201, #204, #203, #202, #185, #28, #56, #32, #200, #199, #197, #26, #25 and #17. PR #201 remains open, draft and unmerged; its head before this addendum was `5f256045cde4dcff4d89de74dcdcc3a0957b0480`.
- Main's only returned push workflow is CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), successful. The combined commit-status endpoint returned no status entries. This is not a full platform/curriculum CI pass.

### Backup failure — root cause now visible

- Existing weekly backup run [#50601087805](https://github.com/osman748/AI/actions/runs/50601087805) failed in “Create and encrypt logical production backup”; disposable restore and artifact upload were skipped.
- Read-only job logs show `pg_dump` was rejected by Neon with: “Your account or project has exceeded the quota. Upgrade your plan to increase limits.” No passphrase, database URL, or secret value is reproduced here.
- The logged database endpoint's Neon proxy region/host suffix maps to the primary Nova project's `c-8.us-east-2.aws.neon.tech` proxy host. This provides evidence that the backup workflow targets primary project `wandering-rice-17424128`; it does not independently prove the exact branch mapping or current connectivity.
- This establishes a quota rejection as the cause of that backup attempt's failure, not a dump-format, encryption, disposable-restore, or artifact-upload defect. No usable backup was produced by that run. Do not retry until after the reset and an explicitly verified no-cost path; no retry was made.

### Neon project state and official limits

- Organization `Nava` reports Free. Primary project `wandering-rice-17424128` reports current period 1 December 2026–1 January 2027 and project-level transfer of **5,503,620,717 bytes**, above the official 5 GB/project/month Free allowance. The production branch metadata says `ready`, which does not override a project-level quota restriction or prove connections succeed.
- Secondary project `green-poetry-03567433` reports 5,825 bytes transfer, but its only production branch is archived; it is not a fallback.
- Neon documents that Free projects exhausting transfer have compute suspended until the next period; Free overages are not billed. Sources: [Free plan limits](https://neon.com/faqs/free-plan-limits-and-quotas) and [network transfer](https://neon.com/docs/introduction/network-transfer), searched 27 December 2026.

### Render

- Current workspace inventory lists `nova-api` (Free Frankfurt web service, one instance, tracks `main`, not suspended) and `nova-web` (static site, not suspended), plus unrelated Tiltalk. No Nova worker or cron service appears.
- API startup configuration still runs Prisma migrations and conditional initial seeding/import; it was inspected, not changed. No production HTTP request was made, so live readiness is unverified.
- Render's current Free-tier documentation says Free web services spin down after 15 minutes of inactivity and restart on a subsequent request; static sites do not use the free web-service instance-hour pool. Source: [Render Free](https://render.com/docs/free), searched 27 December 2026.

### Safe response and blockers

- Do not upgrade Neon, change billing, route to the archived project, wake compute, retry production backup, run migrations/seeds, deploy, or change service settings.
- Continue synthetic/local validation. Reassess only after the documented 1 January 2027 quota reset, without assuming a successful backup until a separately authorized and quota-safe recovery procedure is completed.
- No production data/schema change, secret access, paid service, external model call, deployment, or merge occurred in this review.


## Review addendum — 28 December 2026

This is a fresh metadata-only review plus public provider-documentation search. It does not establish live application availability, a production recovery artifact, an invoice, or remaining account quota.

### GitHub repository, issues, PRs and CI

- Repository metadata confirms `osman748/AI` remains public and unarchived, with `main` as the default branch. Latest commit search still returns `0f0702507edb620b0bfcfeffb7ff93c454959f28` as the newest repository commit; no newer main commit was returned.
- Repository-wide open-issue search returns three standalone issues: [#176](https://github.com/osman748/AI/issues/176), [#178](https://github.com/osman748/AI/issues/178), and [#198](https://github.com/osman748/AI/issues/198).
- Repository-wide open-PR search returns 15 PRs: #201, #196, #204, #203, #202, #185, #28, #56, #32, #200, #199, #197, #26, #25 and #17. PR #201 remains open, draft, unmerged and reported mergeable; its base is `main` at `0f0702507edb620b0bfcfeffb7ff93c454959f28`.
- The only push-event workflow returned for main is CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), completed successfully. The combined status endpoint returned no status entries. This is not evidence of a full platform/curriculum test matrix.
- PR #201's observed head before this addendum was `a0934ef1d516ec8c2d4f29ebfdd1b34aa31e6a9a`; its returned pull-request workflow was CodeQL [#52082847593](https://github.com/osman748/AI/actions/runs/52082847593), completed successfully. This is security-analysis evidence only, not a full application test pass.

### Render

- Current workspace inventory lists `nova-api` (web service) and `nova-web` (static site), plus unrelated Tiltalk. No Nova background worker or cron service appears.
- Detailed metadata reports both Nova services `not_suspended`. API remains on the Free plan in Frankfurt, one instance, tracks `main`, and auto-deploys on commits. Web remains a static site tracking `main`.
- API start configuration still invokes Prisma migrations and conditionally runs initial seed/import only if the published-course count is zero, then audits curricula and starts the server. No service configuration was changed.
- No production HTTP probe was made; current API readiness and learner-facing end-to-end availability remain unverified. Render's public Free-tier documentation says Free web services spin down after 15 minutes without inbound traffic. Source: [Render Free documentation](https://render.com/docs/free), searched 28 December 2026.

### Neon

- Fresh project metadata for primary Nova project `wandering-rice-17424128` reports period 1 December 2026–1 January 2027, project-level `data_transfer_bytes = 5,503,620,717`, compute time 43,905 seconds, active time 172,336 seconds, and quota reset at 1 January 2027.
- Its default production branch `br-royal-credit-bdpabqd1` is reported `ready`, logical size 49,111,040 bytes. Two other branches remain ready: restored verification branch `br-still-silence-bdkuophb` and pre-release snapshot `br-soft-bird-bdveqj81`. Neither is established as a safe production failover.
- Secondary project `green-poetry-03567433` reports 5,825 bytes transfer, but its default production branch `br-frosty-darkness-bes4pr2c` remains `archived`; it is not a live fallback.
- Neon public documentation searched 28 December confirms the Free allowance is 5 GB public network transfer per project per month and that exhausting Free transfer suspends compute until reset (or upgrade). Sources: [Neon Free plan limits](https://neon.com/faqs/free-plan-limits-and-quotas) and [network transfer](https://neon.com/docs/introduction/network-transfer).
- The primary project's project-level transfer counter remains above the nominal allowance. It is a usage counter, not an invoice. Branch-list transfer fields report zero and must not be substituted for the project-level metric. Do not infer connectivity solely from branch state `ready`; no connection, compute wake-up, SQL, backup, restore, or routing change was attempted.

### Safety and next work

- No paid API, trial, resource, billing activation, card verification, secret access, production request, database query/write, migration, seed, backup/restore, deployment, or service configuration change occurred.
- Gemini remains disabled; no external model inference was used.
- Continue synthetic/local validation and avoid unnecessary production traffic while the primary project's transfer is over its documented Free allowance. Reassess after the 1 January 2027 reset, without assuming the database or backup is healthy until separately verified through an authorized zero-cost path.
- Outstanding blockers include reliable production database connectivity/recovery, full application and curriculum CI evidence, authenticated learner upload/download acceptance, support-email delivery, identity hardening, and qualified academic review across all nine disciplines.


## Review addendum — 28 December 2026 (Render startup failure diagnosis)

This run repeated the required repository, README, issue/PR, CI, Render and Neon review and searched current official provider documentation. Only metadata and service logs were read; no production HTTP request or database connection was made.

### Repository and CI

- Repository remains public, named `osman748/AI`, with `main` as default. The newest commit returned by repository commit search remains `0f0702507edb620b0bfcfeffb7ff93c454959f28` (17 December 2026).
- README still describes Nova as free during development, unfinished, not accredited, and requiring qualified subject-matter review. It documents 9 disciplines, 68 published courses, 1,398 lessons, 1,466 quizzes, 68 assignments and 64 prerequisite edges; these are documentation figures, not a new production database audit.
- Standalone open issues returned: #176 (synthetic-first forensic workbench), #178 (production-readiness and academic-review gates), and #198 (community contributions).
- The repository-wide pull-request search did not return a reliable PR-only inventory in this connector response; no new complete PR count is claimed. Existing operational PRs #196, #197, #199, #200 and #201 remain the known review targets from prior repository evidence. No PR was merged.
- The only push-event workflow returned for current `main` was CodeQL run [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), completed successfully. This is not a full application/curriculum CI pass.

### Render — root cause evidence

- Workspace inventory confirms `nova-api` is the existing Free Frankfurt web service (one instance, tracking `main`) and `nova-web` is the existing static site. Both report not suspended. No Nova worker or cron service was listed.
- Read-only Render event history shows repeated `server_failed` events for `nova-api` from 22–27 December 2026. Events report `nonZeroExit: 1`, not eviction.
- Application logs for 27 December show the API startup command repeatedly invoking Prisma migration deployment and receiving Prisma error **P1001: cannot reach database server**. The command then logs “Migration lock is busy” and retries. That message is misleading for P1001: the observed failure is database reachability, not evidence of a migration-lock conflict.
- The log output identifies the Prisma datasource as PostgreSQL `neondb` in the primary Nova Neon proxy region. No credential, connection string, password or secret value was accessed or recorded.
- The configured startup script in `render.yaml` retries every failed `prisma migrate deploy` result under the same “migration lock is busy” message. This conflates connection failures with migration-lock contention and can spend startup time retrying while the database is unreachable.
- No startup-command change was made. Altering production migration/startup behavior requires careful code review and isolated tests; no production deployment is authorized.

### Neon — current metadata and limits

- Primary project `wandering-rice-17424128` remains in the connected Free organization; its default production branch `br-royal-credit-bdpabqd1` reports `ready`, logical size 49,111,040 bytes, and branch-projection transfer zero. Branch-level zero is not the project-wide monthly usage counter.
- The project summary still reports quota reset at 1 January 2027 and last activity 17 December 2026. It does not expose a reliable current monthly transfer figure in the Free-plan project listing. Prior project-level metadata on 26–27 December recorded 5,503,620,717 bytes for 1–31 December, above the published 5 GB allowance; that historical measurement remains the strongest available quota evidence, not a fresh invoice or current connectivity test.
- Secondary project `green-poetry-03567433` has an archived default production branch `br-frosty-darkness-bes4pr2c`; it is not a fallback.
- Do not call paid-plan consumption-history endpoints, wake compute, query production, restore branches, change routing, retry backups, or upgrade.

### Current official zero-cost constraints checked 28 December 2026

- Neon Free: 100 CU-hours/project/month, 1 GB Postgres storage/project, and 5 GB public network transfer/project/month. Exhausting Free public transfer suspends compute until the period resets; Free overages are not billed. Sources: [Neon plans](https://neon.com/docs/introduction/plans), [Free-plan quotas](https://neon.com/faqs/free-plan-limits-and-quotas).
- Render Free web services sleep after 15 minutes without inbound traffic and take about a minute to wake. Source: [Render Free](https://render.com/docs/free).
- Standard GitHub-hosted runners remain free for public repositories. Source: [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage).

### Next safe engineering task

1. Add a synthetic shell-level regression test for the Render startup wrapper so database-unreachable errors (Prisma P1001) are not reported as migration-lock contention. Keep the test isolated from production credentials and databases.
2. Review whether retry policy should distinguish transient lock contention from connectivity/configuration failures; do not change the production start command until the behavior is tested and reviewed.
3. After the Neon quota reset, verify service recovery only through a controlled, owner-authorized, no-cost path. Do not assume the reset alone restores API readiness.
4. Keep deployed smoke checks opt-in/manual while Neon availability is unresolved. Continue local/synthetic CI and the issue #176 forensic test work.
5. Continue learner file acceptance and academic review work without using production database traffic.

### Safety record

No production request, SQL query, migration, seed, backup, restore, branch operation, compute wake-up, service restart, deployment, configuration change, secret access/change, billing action, paid resource, metered model call, or PR merge occurred. The durable record contains no credential or connection-string values.


## Review addendum — 29 December 2026 (fresh quota and startup evidence)

This review used the connected GitHub, Render and Neon integrations and a fresh public-documentation search. No production HTTP request or database connection was made.

### Repository and learner-facing baseline

- Repository metadata confirms `osman748/AI` remains public, unarchived, and named unchanged; `main` remains the default branch.
- README continues to describe Nova as free during development, unfinished, not accredited, and requiring qualified academic review. It documents 9 disciplines, 68 published courses, 1,398 lessons, 1,466 quizzes, 68 assignments and 64 prerequisite edges. These are README figures, not a fresh production database audit.
- README states that private file metadata and authenticated API-proxied upload/download/delete are implemented, with a 20 MB per-file limit and a private-storage write/head/read/delete startup self-test. A manual authenticated learner upload/download acceptance test remains outstanding.
- Standalone open issues remain #176 (synthetic-first forensic workbench), #178 (production readiness and academic review), and #198 (community contributions).
- Open PR search confirms PR #201 remains open, draft, unmerged and mergeable. The PR has 19 commits and five changed files at this review. Other dependency and operational PRs remain open; no PR was merged.
- The only push-event workflow returned for the observed main SHA remains CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), successful. This is not a full application/curriculum CI pass.

### Render — current service configuration and failure evidence

- Workspace inventory lists `nova-api` as an existing Free Frankfurt web service, one instance, tracking `main`, not suspended; `nova-web` is the existing static site, also not suspended. An unrelated Tiltalk service is present. No Nova worker or cron service was listed.
- Render event history for the API contains repeated `server_failed` events from 24–28 December with `nonZeroExit: 1` and `evicted: false`. This indicates process exits, not memory eviction.
- Filtered application logs on 28 December explicitly show Prisma `P1001: Can't reach database server` followed by the start-command message “Migration lock is busy; retrying”. This confirms the message is inaccurate for the observed P1001 failures: connection failure is not evidence of migration-lock contention.
- The configured start command retries every failed `prisma migrate deploy` result with the same lock-contention message. This can waste startup time when the database is unreachable. Do not change this production command or redeploy without isolated shell-level tests and explicit review.
- No production request was made in this review. Render Free web services can sleep after 15 minutes without inbound traffic and are not guaranteed always-on capacity. Source: [Render Free documentation](https://render.com/docs/free), searched 29 December 2026.

### Neon — fresh project-level quota measurement

- Connected Neon organization `Nava` reports the Free plan.
- Primary Nova project `wandering-rice-17424128` reports the current consumption period as 1 December 2026 through 1 January 2027 and project-level `data_transfer_bytes = 5,503,620,717` bytes (about 5.50 GB), above the published 5 GB/project/month Free public-transfer allowance.
- The production branch `br-royal-credit-bdpabqd1` reports state `ready` and logical size 49,111,040 bytes. Its branch-level transfer field is zero; do not substitute that branch projection for the project-level monthly usage counter.
- The project metadata reports last compute activity on 17 December 2026 and quota reset at 1 January 2027. Branch `ready` does not establish that compute is accepting connections or that the quota restriction has cleared.
- The secondary Nova project `green-poetry-03567433` remains unsuitable as a fallback; its default production branch is archived.
- Do not invoke paid-plan-only consumption-history endpoints, wake compute, query production, restore or switch branches, change routing, or retry production backups.

### Current public free-tier checks

A fresh search on 29 December 2026 returned current official Neon documentation stating that Free includes 100 CU-hours/project/month, 1 GB Postgres storage/project and 5 GB public network transfer/project/month; exhausting the transfer allowance suspends compute until the quota resets. Free overages are not billed. Sources: [Neon plans](https://neon.com/docs/introduction/plans) and [Free-plan limits](https://neon.com/faqs/free-plan-limits-and-quotas).
GitHub's standard hosted runners remain free for public repositories under its public-repository Actions policy: [GitHub Actions billing and usage](https://docs.github.com/en/actions/concepts/billing-and-usage).

### Next safe engineering task

1. Add a shell-level synthetic test for the Render startup wrapper that distinguishes Prisma P1001 connectivity errors from actual migration-lock contention and verifies that error output is truthful.
2. Keep any production start-command behavior unchanged until the isolated test passes and the retry policy has been reviewed.
3. Reassess Neon only after the 1 January 2027 quota reset. Do not assume reset alone proves database connectivity or creates a production backup.
4. Keep live smoke checks opt-in/manual while database availability is unresolved.
5. Continue synthetic forensic tests, authenticated file-flow test design, and academic review tracking without unnecessary production traffic.

### Safety record

No production HTTP request, database query/write, migration, seed, backup, restore, branch change, compute wake-up, service restart, deployment, configuration change, secret access/change, billing operation, paid resource, metered model call, or PR merge occurred. No credentials or connection-string values are recorded here.


## Review addendum — 29 December 2026 (reconcile production-readiness claim with Render logs)

A second, read-only pass on 29 December compared the current open issue wording with provider evidence. This is a documentation/evidence reconciliation only.

### Evidence that must not be conflated

- Issue #178 currently says the production API remains live and connected to Neon. Render service metadata still reports nova-api as not suspended, but that status alone does not establish successful database connectivity.
- Render application logs from 28 December show repeated Prisma P1001: Can't reach database server errors against the primary project's c-8.us-east-2.aws.neon.tech proxy, interleaved with the start command's inaccurate Migration lock is busy; retrying message. Render event history records repeated server_failed events with nonZeroExit: 1 and evicted: false through 28 December.
- The host suffix matches the primary Nova project's provider proxy host. This is a host-level association, not a read of the connection string or proof of the exact Neon branch.
- The Neon project-level transfer counter remains 5,503,620,717 bytes for 1 December 2026–1 January 2027. The primary production branch is metadata-state ready, but its branch-level transfer projection is zero; the project-level monthly counter is the relevant transfer measurement.
- These observations establish failed connection attempts and process exits on the dates shown. They do not establish the API's state at this exact review time, nor prove every current request fails. No production request or database connection was made to resolve that uncertainty.

### CI and review state

- PR #201 head 977402ffca3c21295ad94ba3151ead8a22e58cd3 has a completed successful CodeQL run [#52479481017](https://github.com/osman748/AI/actions/runs/52479481017). No combined commit-status entries were returned. This is CodeQL evidence only, not a full application or curriculum test pass.
- The observed main head remains 0f0702507edb620b0bfcfeffb7ff93c454959f28; its returned push-event workflow evidence is CodeQL [#50090284373](https://github.com/osman748/AI/actions/runs/50090284373), successful. No full main application/curriculum CI matrix was established.
- PR #201 remains open, draft, unmerged and mergeable.

### Required follow-up

1. Reconcile issue #178's live-and-connected statement against the dated Render failure evidence; do not label current health without a fresh, owner-authorized and quota-safe check.
2. Add isolated shell tests for the startup retry wrapper so Prisma P1001 connectivity failures are distinguished from genuine migration-lock contention.
3. Do not change the Render service start command, restart the service, wake Neon compute, or run migrations as part of this documentation review.
4. Reassess database connectivity only after the Neon quota period resets, using an explicitly approved no-cost path.

### Safety

No production HTTP request, database connection/query/write, migration, seed, backup, restore, branch operation, compute wake-up, service restart, deployment, service configuration change, secret access/change, billing action, paid resource, model call, or PR merge occurred.


## Review addendum — 30 December 2026 (primary Neon branch state changed)

A fresh read-only Neon metadata review on 30 December returned a materially different state from the earlier 29 December review:

- Primary project `wandering-rice-17424128` still exists; its quota reset metadata is 1 January 2027.
- Its default/primary production branch `br-royal-credit-bdpabqd1` now reports `current_state: archived`, with state-change metadata dated 29 December 2026. Do not treat the prior `ready` branch snapshot as current.
- The branch's read/write compute endpoint `ep-wandering-cell-bdafwtxh` reports `current_state: idle`, with suspension metadata dated 17 December 2026. The compute listing is metadata-only; no wake-up or SQL query was issued.
- A second branch, `br-soft-bird-bdveqj81` (pre-provisional-curriculum-release-2026-12-15), also reports archived.
- The verification branch `br-still-silence-bdkuophb` reports ready and `restore_status: restored`, but it is a non-primary verification branch whose recorded parent is the production branch. It is not an authorized or validated production replacement. Do not switch routing or restore/promote it.
- Current project metadata does not provide a fresh monthly network-transfer measurement. The previously recorded 5,503,620,717-byte December project counter remains historical evidence, not a fresh 30 December usage reading.

### Reconciliation and safety implications

- The open production-readiness issue #178 says the production API remains live and connected to Neon. This statement conflicts with the current primary-branch archived state and the Render API's repeated `server_failed` / `nonZeroExit: 1` events on 27–29 December. Treat the issue statement as stale until an owner-authorized, no-cost verification can establish otherwise.
- Render metadata still reports the API service as not suspended, but that is not proof of successful API startup or database connectivity. The configured startup command still retries every Prisma migration failure as if it were a migration lock, although previous logs recorded Prisma P1001 connectivity failures.
- Do not wake compute, unarchive/restore/promote branches, change the API database URL, run migrations/seeds, issue production queries, create a replacement database, or retry production backups. These steps could consume unavailable quota, change production state, or risk data loss.
- The only ready branch observed is a verification branch, not an approved production failover. A no-cost production recovery path has not been established.

### Next safe actions

1. Add synthetic shell tests distinguishing Prisma P1001 connectivity errors from actual migration-lock contention; do not alter the production start command in this step.
2. Reconcile issue #178's live-and-connected claim with this dated provider evidence after owner review.
3. After the 1 January quota reset, first obtain non-waking project/branch metadata. Do not assume reset automatically unarchives a branch or proves connectivity.
4. Require explicit owner approval and a verified free-quota/recovery plan before any branch restore, routing change, production query, migration, seed, or production backup.

### Evidence boundaries

This review used GitHub repository/README/issue metadata, Render service/event metadata, Neon project/branch/compute metadata, and current public provider documentation. No secret values were requested or exposed. No production HTTP request, database connection/query/write, branch mutation, compute wake-up, service restart, deployment, migration, backup, restore, billing change, paid resource, metered model call, or PR merge occurred.
