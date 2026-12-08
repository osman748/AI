# Nova engineering progress

Last reviewed: 2026-12-08

## Repository and CI baseline

- Repository: `osman748/AI`, public, default branch `main`; preserve its name and production architecture.
- README reports a seven-year CS pathway with 250 instructional sections and describes learner accounts, instructor review, assessments, research discovery, private file handling and browser-based learning labs.
- Open drafts reviewed: PR #16 (Render free-tier operations documentation), PR #15 (encrypted PostgreSQL backup verification), PR #14 (Physics rounding assertion), and PR #10 (classroom-first curriculum/platform expansion). No PR was merged during this run.
- CI runs 571 and 572 for PR #14 succeeded on 2026-12-06. Latest main CI run 570 failed on 2026-12-04. Backup workflow run #2 failed on 2026-12-06. No Actions runs were found for the current PR #15 or PR #16 commits during this review.
- No open standalone issues were returned by the repository issue listing; open pull requests are tracked separately.

## Hosting, scheduler and database observations

- Render currently lists `nova-api` (web service), `nova-web` (static site), and `Tiltalk` (web service). No separate Render background worker or Render cron job is present.
- `nova-api` is on the observed Free plan, deploys from `main`, and has root directory `platform/api`. Its configured start command runs Prisma migrations, database seed, curriculum import, then starts the API server.
- `nova-web` is a static site built from `platform/app` on `main`.
- Treat the API free service as sleep-capable and not guaranteed always-on. Do not use it as a scheduler or persistent worker.
- GitHub Actions owns the periodic encrypted database backup workflow. Its schedule is weekly, Sunday at 02:17 UTC (`17 2 * * 0`), not daily or continuous. The job is gated by repository variable `NOVA_BACKUP_ENABLED == 'true'` and requires the backup URL and passphrase secrets. A configured schedule does not prove that the job is enabled or that a recoverable backup exists.
- The latest scheduled backup run (#2, 2026-12-06) failed on the main-branch workflow while verifying the encrypted archive. The corrected seekable-file verification is present on PR #15 branch `ops/backup-restore-validation-fix`, but no workflow run for that PR commit was found. A local `bash -n` syntax check of the revised shell step passed; this does not validate credentials, database connectivity, encryption, artifact upload, or restore.
- Do not manually trigger a backup against production until the deployed Neon project, dedicated least-privilege backup credential, and genuinely free compute/storage allowance are confirmed. Do not expose secrets or print connection strings.
- Neon has two projects named `Nova`, each with a `production` branch. The project `wandering-rice-17424128` showed recent activity; `green-poetry-03567433` showed no recent compute activity. This is not sufficient evidence to identify which one the deployed API uses. Do not guess or change either project.

## Work completed this run

- Added `docs/RENDER-FREE-TIER-OPERATIONS.md` on branch `docs/render-free-tier-operations`.
- Documented the observed Render topology, API startup sequence, cold-start/availability limitations, safe incident triage, and strict $0 operating policy.
- Extended this progress note with the actual scheduler arrangement: weekly GitHub Actions backup, no Render background worker/cron, and current PR #15 validation status.
- No production service, deploy, environment variable, database, secret, or learner record was changed.
- Documentation-only changes; no application tests were required or run. The backup shell snippet passed a local Bash syntax parse check only.

## $0 restrictions and blockers

- Hard budget remains $0 additional monthly cost. No trials, upgrades, paid compute, paid database, metered API/model access, billing changes, or new paid services.
- GitHub Actions included quotas and artifact-storage allowance are finite. Public-repository standard runner eligibility does not establish available Neon compute or artifact-storage headroom. Do not manually trigger backup, load, or long-running workflows until the free allowance and safe non-production target are confirmed.
- Do not create Codespaces until either the account has no valid payment method or an enforceable $0 Codespaces hard-stop budget is confirmed. Payment-method state remains unconfirmed.
- Backup workflow PR #15 has not yet demonstrated a successful fresh encrypted artifact or a full restore into a disposable database.
- Manual authenticated learner file upload/download acceptance remains outstanding. The storage startup self-test is not a substitute for a real learner acceptance test.
- Email sender verification, MFA, dependency remediation, academic peer review, source/licensing verification, monitoring, and mobile accessibility checks remain outstanding.

## Next priorities

1. Review PR #15 and run it only against an isolated non-production database after confirming the free Actions and database compute allowance; then perform a disposable restore test.
2. Complete the manual authenticated learner upload/download acceptance test with a disposable learner and harmless small file. If no test identity is available, record the blocker rather than using real learner data.
3. Identify the deployed API's Neon project without exposing secrets or modifying either project.
4. Inspect dependency audit results and remediate safe, compatible issues.
5. Continue independent academic review and reference/licensing verification across all 250 CS sections.
6. Test mobile keyboard navigation, focus visibility, form labels, and responsive learner workflows.

The daily coordinator is periodic only. It does not run a persistent VM, worker, or 24/7 monitor.
