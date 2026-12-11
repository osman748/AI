# Nova engineering progress

Last reviewed: 2026-12-11

## Repository and merged work

- Repository: `osman748/AI`; preserve its name and existing production architecture.
- Main now includes PR #14 (Physics rounding assertion; merge commit `7aa22dcd24b289634045dc79537283227223c282`), PR #22 (weekly Dependabot configuration; merge commit `305d35c7f02269e96e78a62d386dbab824a5a6d7`), and PR #24 (ECC-inspired specialist prompt pack; merge commit `1846c041c0d803f1f4428a97ee962dd8ca0112a0`).
- Earlier merged work includes NAIN policy/orchestration, guarded Gemini adapter scaffolding, and curriculum-only CI triggering. Gemini remains disabled; no external model calls are authorized.
- PR #10 remains open and not mergeable. Its branch is 67 commits ahead and 181 commits behind current main, with overlapping changes to curriculum, API schema/server, learner UI and tests. Its head `ed6fc3e13a0ceff570ca446784a9377a3ee1d009` passed CI run #630 (curriculum-quality, backend, frontend and deployed-smoke jobs), but that does not resolve branch divergence or prove production migration/deployment.
- PR #15 (encrypted backup verification) remains unvalidated by fresh CI and a disposable restore. Mergeability is not evidence of a working backup.
- PR #16 contains this status note and the Render free-tier guide. PR #17 proposes a Codespaces devcontainer; no Codespace was created.
- GitHub Actions CI and scheduled jobs are finite, quota-bound automation; neither provides a persistent 24/7 engineering agent.

## Hosting and database observations

- Previously observed Render topology: `nova-api` web service on Free plan from `platform/api`, and `nova-web` static site from `platform/app`; API URL https://nova-api-nnq6.onrender.com and web URL https://nova-web-qqwc.onrender.com.
- Render Free services may sleep and are not guaranteed always-on. No dedicated Nova background worker or cron service was observed.
- API readiness previously returned ready with database connected and private storage verified. This does not prove learner upload/download, email, or every authenticated workflow.
- API startup currently runs Prisma migrations, seed and curriculum import before starting the server. Do not trigger production deploys or migrations as diagnostics; review idempotency before changing startup behavior.
- Two Neon projects named Nova were observed, but available non-secret metadata did not establish which project the deployed API uses. Do not guess, inspect secret values, or modify either project.
- The encrypted backup workflow is gated by `NOVA_BACKUP_ENABLED == 'true'` and requires dedicated database URL and passphrase secrets. A scheduled workflow does not prove it is enabled or that a recoverable backup exists. Do not enable or run it against production without an isolated target, verified free quota and explicit approval.

## Learner acceptance and quality

- Private file storage startup verification passed previously; authenticated learner upload/download and cross-user denial acceptance remains outstanding.
- Production email verification/password reset requires a verified sender. No verified sender configuration has been demonstrated.
- MFA and refresh-token rotation remain outstanding.
- Automated curriculum screening covers 250 CS instructional sections, but it is not independent academic peer review, complete resource/licensing verification, accreditation or degree-awarding authority.
- Additional interactive tools, including full mathematics and digital-logic workspaces, need deeper end-to-end and accessibility validation.

## $0 and safety restrictions

- No additional spend: no trials, upgrades, paid compute, paid database, metered APIs, billing changes or overages.
- Do not create Codespaces until the account's included quota and enforceable $0 stop are verified. Merging a devcontainer file does not itself create a Codespace or guarantee unlimited free use.
- Do not expose secrets, access private learner records, alter production data, run production migrations, deploy, or change service plans as part of routine engineering.
- Use synthetic data and isolated test services. Record tests not run and distinguish verified facts from assumptions.

## Next engineering priorities

1. Integrate PR #10's curriculum, API, mastery/certificate and learner UI changes onto current main without overwriting later work; rerun all CI.
2. Validate PR #15's encrypted archive and full restore against a disposable non-production database after confirming zero-cost capacity.
3. Complete authenticated learner file upload/download and ownership-boundary acceptance.
4. Verify production email delivery only after a no-cost sender option and domain requirements are established.
5. Complete security, mobile accessibility, academic accuracy, source provenance and licensing reviews.
6. Verify release behavior only with explicit production-deployment and migration approval.

This record is an engineering status snapshot, not a claim that Nova is finished or continuously operated.
