# Nova engineering progress

Last reviewed: 2026-12-07

## Repository and deployment baseline

- Repository: `osman748/AI`, public, default branch `main`. Preserve the repository name and existing production architecture.
- Learner web app: https://nova-web-qqwc.onrender.com
- API readiness endpoint: https://nova-api-nnq6.onrender.com/api/health/ready
- Public information/resource site: https://novase1.wordpress.com/
- Render services observed: `nova-api` (web service), `nova-web` (static site), and `Tiltalk` (web service). The free Render service may sleep; do not rely on it for guaranteed always-on execution.
- Neon has two projects named `Nova`. One has an active `production` branch with recent usage; the other has a separate idle `production` branch. Do not assume they are interchangeable. Confirm which project is referenced by the deployed API without printing or copying connection strings. No Neon branches, compute, data or secrets were changed during this review.

## Current code and quality baseline

- README reports a seven-year Computer Science pathway with 250 instructional sections and automated instructional-depth checks.
- Automated curriculum checks are not independent academic peer review, accreditation or proof of full accessibility/device acceptance.
- Remaining platform work includes independent academic review and source/licensing verification; learner-facing private upload/download acceptance; verified email sender and stronger identity controls; dependency security remediation; private-storage backup and restore acceptance; monitoring/alerts; mobile accessibility and production capacity review.
- Manual learner file upload/download test remains documented in `platform/api/tests/manual-smoke.md`; the README states it has not yet been completed against the deployed learner interface.

## CI and pull requests reviewed

- Latest main platform CI run reviewed: 2026-12-04, run 570, failed. The next focused PR #14 corrects the Physics projectile-motion test expectation from 35.311 to the UI's displayed 35.312.
- PR #14 is open as a draft; its branch CI runs 571 and 572 completed successfully on 2026-12-06. Do not merge autonomously.
- PR #10 remains open as a draft and is not mergeable according to the latest repository listing. Do not merge autonomously.
- Scheduled encrypted database backup run #2 failed on 2026-12-06 during encrypted archive verification; see `docs/BACKUP-OPERATIONS.md`. No encrypted artifact was uploaded by that run. A code correction is proposed on branch `ops/backup-restore-validation-fix`; it is not yet verified by a fresh run.

## Zero-cost operating constraints

- Hard budget: $0 additional monthly cost. Do not enable billing, add payment methods, start trials, upgrade plans, provision paid compute or invoke metered APIs.
- Prefer free GitHub-native checks available to this public repository, but monitor included quotas and artifact storage. Do not manually dispatch long-running or storage-producing workflows without confirming the free allowance.
- Codespaces must not be created until the account's no-payment-method block or an enforceable $0 hard-stop budget is verified. A prior account billing check could not locate the budget controls; the user has not confirmed the payment-information state.
- The daily coordinator is periodic, not continuous. No 24/7 virtual machine or always-on background process is provided by this automation.

## Changes in this review

- Added a seekable-file verification path to the encrypted database backup workflow on `ops/backup-restore-validation-fix`; the previous direct GPG-to-`pg_restore` pipe failed with a broken-pipe error.
- Added `docs/BACKUP-OPERATIONS.md` with secret handling, backup checks, isolated restore acceptance and the current failure status.
- No production database, Render service, Neon configuration, deployment secret or learner data was modified.
- Validation still required: fresh workflow run and isolated disposable-database restore. Do not describe backups as operational until both have passed.

## Next priorities

1. Review and validate the backup workflow change with a safe free CI run; then perform a disposable restore test.
2. Complete the real authenticated learner upload/download acceptance test using disposable accounts and a small harmless file.
3. Confirm the deployed API's Neon project identity without exposing credentials; resolve the duplicate project ambiguity before any operational changes.
4. Review and remediate dependency vulnerabilities without upgrading to paid plans or introducing unreviewed breaking changes.
5. Complete independent CS academic review, references/licensing checks and mobile accessibility testing.
