# Nova zero-cost operating boundaries

Last reviewed: 2026-12-11

This note records the operational limits that must be respected while Nova is developed under a hard **$0 additional monthly budget**. It is a guardrail, not a claim that every connected account has unlimited free quota.

## Confirmed repository and CI posture

- The source repository is public and remains `osman748/AI`; do not change its visibility or name.
- GitHub Actions is already running the Nova platform pipeline. The 2026-12-11 run for the backup-restore change (run 702, `48737798500`) completed successfully across frontend, curriculum-quality, backend, and deployed-smoke jobs.
- The CI-only encrypted PostgreSQL archive round-trip uses a synthetic disposable database. A passing CI restore validates the test archive pipeline; it does **not** prove that a current production backup exists or that a production restore has been rehearsed.
- The workflow token permission hardening in PR #35 (`contents: read`) passed the same four CI job groups in run 711 (`48743176767`). Keep this PR unmerged until the owner reviews it.

## Hosting and database boundaries

- The existing Render Nova API is on the Free plan and may sleep. It is not an always-on execution environment and must not be treated as a persistent worker.
- The existing Nova web frontend is a Render static site. Do not provision a paid instance, worker, cron job, disk, or database.
- Two Neon projects named Nova currently expose a `production` branch. Their existence and ready state do not establish a guaranteed free quota, backup retention, or that the API is connected to the intended project. Confirm account plan and quota in the provider dashboard before any usage that could incur cost.
- Do not run production migrations, reset branches, create/delete branches, alter production data, or change production secrets as part of routine coordination.

## Model and external-service boundaries

- No external model should be considered integrated until a real, authorized inference request has succeeded using a documented endpoint and verified no-cost entitlement.
- The Gemini adapter is fail-closed and must remain disabled unless the owner has verified current free quota, no-overage behavior, privacy/training terms, and approved the specific provider configuration.
- Mythos and Arthos are not verified provider integrations. Do not simulate them or claim they have reviewed code.
- Do not enable billing, start trials, use metered APIs, or send confidential learner data to an external model.

## Safe operating procedure

1. Start each coordination run by reviewing the README, main branch, open issues and pull requests, latest CI, Render services/deploys, and Neon project/branch state.
2. Prefer GitHub-native CI and synthetic test fixtures. Check current Actions usage limits; do not assume unlimited minutes.
3. Make one focused change on a feature branch and open or update a draft PR. Never merge without explicit owner approval.
4. Treat CI success as software evidence only. Keep manual learner acceptance, academic review, privacy review, backup recovery drills, and production readiness clearly separated.
5. If a required feature needs paid compute, a card, paid trial, metered API, or uncertain quota, stop that part and record the blocker. Continue with static code, documentation, and local/synthetic tests.
6. The daily coordinator is periodic only. No 24/7 process or guaranteed background worker is implied.

## Current high-priority follow-ups

- Owner review of PR #34 (synthetic encrypted backup/restore validation) and PR #35 (read-only CI token permissions).
- Complete a manual authenticated learner upload/download acceptance test using a test account and non-sensitive file.
- Verify which Neon project the deployed API actually uses without exposing or copying connection strings.
- Establish a separately stored backup and an isolated recovery drill only after a genuinely $0 storage and compute path is verified.
- Verify current provider privacy and free-quota terms before enabling any external model adapter.
