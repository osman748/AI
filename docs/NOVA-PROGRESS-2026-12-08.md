# Nova engineering progress

Last reviewed: 2026-12-10

## Repository and CI baseline

- Repository: `osman748/AI`, public, default branch `main`; preserve its name and production architecture.
- README describes Nova as a teacher-led learning platform, with a seven-year CS pathway containing 250 instructional sections. It explicitly distinguishes automated curriculum screening from independent academic review and does not claim accreditation.
- Open draft PRs reviewed: #17 (Codespaces devcontainer), #16 (Render free-tier operations documentation), #15 (encrypted PostgreSQL backup verification), #14 (Physics rounding assertion), and #10 (classroom-first curriculum/platform expansion). No PR was merged.
- PR #15 is currently reported by GitHub as mergeable (this supersedes the earlier not-mergeable observation). Its latest head is `90cb3da99ddb3a7345ba41b7fcd6f838e850157a`; no CI run for that head was found in the latest 30 Actions runs.
- PR #16 head is `1b1b12e41bb760992c043f35316f6bb25755e183`; no CI run was found for that head.
- PR #17 head is `e46cbd847078946dcd9eea822f1c3741f856eede`; no CI run was found for that head. Its devcontainer config installs frontend and API dependencies on Codespace creation. The configuration does not itself create a Codespace, but Codespaces must remain unused until the account's $0 hard-stop/payment-method conditions are verified.
- PR #14 CI runs 571 and 572 succeeded on 2026-12-06. Main CI run 570 failed on 2026-12-04. Backup workflow run #2 failed on 2026-12-06. No new Actions run appeared in the latest repository run listing.
- No open standalone issues were returned; open pull requests are tracked separately.

## Hosting, scheduler and database observations

- Render lists `nova-api` (web service), `nova-web` (static site), and `Tiltalk` (web service). No separate Nova background worker or Render cron job is present.
- Previously inspected Render configuration showed `nova-api` on the Free plan, deploying from `main` with root `platform/api`; `nova-web` is a static site from `platform/app`. Treat the API as sleep-capable and not guaranteed always-on.
- GitHub Actions owns the periodic encrypted database backup workflow. Its schedule is weekly, Sunday at 02:17 UTC (`17 2 * * 0`), not daily or continuous. The job is gated by repository variable `NOVA_BACKUP_ENABLED == 'true'` and requires the backup URL and passphrase secrets. A configured schedule does not prove the job is enabled or that a recoverable backup exists.
- The latest scheduled backup run (#2, 2026-12-06) failed on the main-branch workflow while verifying the encrypted archive. PR #15 changes verification to decrypt into a seekable temporary file, uses an exit cleanup trap, and sets `umask 077` so newly created temporary plaintext and passphrase files are owner-only by default. No successful fresh artifact or full disposable restore has been demonstrated.
- Do not manually trigger a backup against production until the deployed Neon project, dedicated least-privilege backup credential, and genuinely free compute/storage allowance are confirmed. Do not expose secrets or print connection strings.
- Neon has two projects named `Nova`, each with one ready `production` branch. `wandering-rice-17424128` reports approximately 36.2 MB logical size and recent activity; `green-poetry-03567433` reports approximately 32.5 MB and no recent compute activity. Both are under a 1 GiB branch logical-size limit shown by the project metadata. This does not establish remaining compute/transfer quota or identify which project the deployed API uses. Do not guess or change either project.

## Learner acceptance and quality baseline

- The README reports that private files are proxied through authenticated API routes and that the storage startup self-test passed. The manual learner-facing acceptance test remains unexecuted.
- `platform/api/tests/manual-smoke.md` already contains a detailed disposable-account test: register/sign in, enroll, verify role isolation, create file metadata, upload/download/byte-compare, check another learner receives 403, verify over-limit/wrong-size rejection, and delete the test object. The document clearly states it is a manual plan, not completed evidence. Do not repeat it against production without a disposable account and a safe test object.
- API documentation states production email verification/password reset require a verified sender. MFA and refresh-token rotation remain outstanding.
- The README reports automated curriculum depth checks for all 250 sections, but independent academic peer review and exact resource/licensing verification remain outstanding.

## Work completed this run

- Re-reviewed README, open PRs/issues, recent Actions runs, Render service inventory and both Neon production branches.
- Corrected the operational status record: PR #15 is currently mergeable according to GitHub; this does not mean its backup change has passed CI or restore validation.
- Recorded PR #17's development-container proposal and its cost gate. No Codespace was created.
- No production service, deployment, environment variable, database, secret, or learner record was changed.
- This run's durable change is documentation-only; no application tests were required or run.

## $0 restrictions and blockers

- Hard budget remains $0 additional monthly cost. No trials, upgrades, paid compute, paid database, metered API/model access, billing changes, or new paid services.
- GitHub Actions included quotas and artifact-storage allowance are finite. Public-repository runner eligibility does not establish available Neon compute, transfer or artifact-storage headroom. Do not dispatch backup, load or long-running workflows until a safe non-production target and free allowance are confirmed.
- Do not create Codespaces until account payment-method state and an enforceable $0 hard stop are confirmed. PR #17 is configuration/documentation only; merging it would not make Codespaces free or authorize starting one.
- Backup workflow PR #15 has not demonstrated a successful encrypted artifact or full restore into a disposable database.
- Manual authenticated learner file upload/download acceptance remains outstanding; the startup self-test is not equivalent.
- Email sender verification, MFA, dependency remediation, academic peer review, source/licensing verification, monitoring, and mobile accessibility checks remain outstanding.

## Next priorities

1. Review PR #15 and validate only against an isolated non-production database after confirming the free Actions and database compute allowance; then perform a disposable restore test.
2. Complete the authenticated learner upload/download acceptance test with a disposable learner and harmless small file.
3. Identify the deployed API's Neon project using non-secret deployment metadata only.
4. Inspect dependency audit results and remediate safe, compatible issues.
5. Continue independent academic review and reference/licensing verification across all 250 CS sections.
6. Test mobile keyboard navigation, focus visibility, form labels, and responsive learner workflows.

The daily coordinator is periodic only. It does not run a persistent VM, worker, or 24/7 monitor.
