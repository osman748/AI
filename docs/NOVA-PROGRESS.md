# Nova engineering progress

Last reviewed: 2026-12-09

## Repository and deployment baseline

- Repository: `osman748/AI`, public, default branch `main`. Preserve the repository name and existing production architecture.
- Learner web app: https://nova-web-qqwc.onrender.com
- API readiness endpoint: https://nova-api-nnq6.onrender.com/api/health/ready
- Public information/resource site: https://novase1.wordpress.com/
- Render services observed: `nova-api` (web service), `nova-web` (static site), and `Tiltalk` (web service). No Nova Render background worker or cron job is present. The free Render API may sleep; do not rely on it for guaranteed always-on execution.
- `nova-api` deploys from `main` with root `platform/api`; its configured startup command runs Prisma migrations, seed, curriculum import and then starts the API. Treat restarts as potentially running those steps again.
- Neon has two projects named `Nova`, each with a `production` branch. `wandering-rice-17424128` has recent compute activity and a 36.2 MB logical branch size; `green-poetry-03567433` has no recent compute activity and a 32.5 MB logical branch size. This does not prove which project the deployed API uses. Do not guess, query application data, or change either project. Resolve the association using non-secret deployment metadata only.

## Current code and quality baseline

- README reports a seven-year Computer Science pathway with 250 instructional sections and automated instructional-depth checks.
- Automated curriculum checks are not independent academic peer review, accreditation or proof of full accessibility/device acceptance.
- Remaining platform work includes independent academic review and source/licensing verification; learner-facing private upload/download acceptance; verified email sender and stronger identity controls; dependency security remediation; private-storage backup and restore acceptance; monitoring/alerts; mobile accessibility and production capacity review.
- Manual learner file upload/download test remains documented in `platform/api/tests/manual-smoke.md`; the README states it has not yet been completed against the deployed learner interface.

## CI and pull requests reviewed

- Latest reported main platform CI run remains run 570, failed on 2026-12-04.
- PR #14's branch CI runs 571 and 572 succeeded on 2026-12-06. PR #14 remains an open draft; do not merge autonomously.
- PR #10 remains open as a draft and is not mergeable according to the latest repository listing. Do not merge autonomously.
- PR #15 remains an open draft. Its scheduled backup run #2 failed on 2026-12-06 during encrypted archive verification; no artifact was uploaded. The corrected workflow is on `ops/backup-restore-validation-fix`. No workflow run for the latest PR #15 head commit was returned at the time of this review.
- PR #16 remains an open draft for Render free-tier operations documentation. No standalone open issues were returned.

## Scheduler and zero-cost operating constraints

- GitHub Actions owns the periodic encrypted database backup workflow. It is scheduled weekly, Sunday at 02:17 UTC (`17 2 * * 0`), and only runs when repository variable `NOVA_BACKUP_ENABLED == 'true'`. The required backup URL and passphrase are repository secrets. The schedule does not prove the gate is enabled or that a recoverable artifact exists.
- The existing daily coordinator is periodic only. It is not a persistent worker, 24/7 monitor or Render service.
- Hard budget: $0 additional monthly cost. Do not enable billing, add payment methods, start trials, upgrade plans, provision paid compute or invoke metered APIs.
- GitHub Actions included quotas and artifact storage are finite. Although public repositories may qualify for free standard runners, current remaining account quota and Neon compute allowance have not been established. Do not run a database-connected backup until a dedicated safe non-production target and free allowance are confirmed.
- Codespaces must not be created until the account's no-payment-method block or an enforceable $0 hard-stop budget is verified. Payment-method state remains unconfirmed.

## Changes in this review

- Added `umask 077` at the start of the backup shell step on `ops/backup-restore-validation-fix`. This makes newly created plaintext dumps, decrypted verification archives, passphrase files and temporary listing files owner-only by default on the runner, in addition to the explicit passphrase-file mode.
- This is a defense-in-depth permissions improvement; it does not establish backup success, encryption correctness, artifact retention or restore capability.
- No production database, Render service, Neon configuration, deployment secret or learner data was modified.
- No application test or database workflow was run. GitHub Actions had not reported a new PR #15 workflow run for the updated commit at review time.

## Next priorities

1. Review PR #15; confirm the deployed Neon project and dedicated least-privilege backup target without exposing credentials. Only then run the corrected workflow if the database and Actions allowances are verified to remain within $0.
2. Perform a full restore into an isolated disposable database and record the result. Do not restore over production.
3. Complete the real authenticated learner upload/download acceptance test using disposable accounts and a small harmless file; no live learner account or data.
4. Review and remediate dependency vulnerabilities without paid plans or unreviewed breaking changes.
5. Complete independent CS academic review, references/licensing checks and mobile accessibility testing.

The weekly backup schedule is periodic, not continuous. No 24/7 worker or always-on process is provided by this automation.
