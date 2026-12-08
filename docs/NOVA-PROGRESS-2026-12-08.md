# Nova engineering progress

Last reviewed: 2026-12-08

## Repository and CI baseline

- Repository: `osman748/AI`, public, default branch `main`; preserve its name and production architecture.
- README reports a seven-year CS pathway with 250 instructional sections and describes learner accounts, instructor review, assessments, research discovery, private file handling and browser-based learning labs.
- Open drafts reviewed: PR #15 (encrypted PostgreSQL backup verification), PR #14 (Physics rounding assertion), and PR #10 (classroom-first curriculum/platform expansion). No PR was merged during this run.
- CI runs 571 and 572 for PR #14 succeeded on 2026-12-06. Latest main CI run 570 failed on 2026-12-04. Backup workflow run #2 failed on 2026-12-06. PR #15 still needs a fresh workflow verification and isolated restore acceptance.
- No open standalone issues were returned by the repository issue listing; open pull requests are tracked separately.

## Hosting and database observations

- Render currently lists `nova-api` (web service), `nova-web` (static site), and `Tiltalk` (web service).
- `nova-api` is on the observed Free plan, deploys from `main`, and has root directory `platform/api`. Its configured start command runs Prisma migrations, database seed, curriculum import, then starts the API server.
- `nova-web` is a static site built from `platform/app` on `main`.
- Treat the API free service as sleep-capable and not guaranteed always-on. Do not use it as a scheduler or persistent worker.
- Neon has two projects named `Nova`, each with a `production` branch. The project `wandering-rice-17424128` showed recent activity; `green-poetry-03567433` showed no recent compute activity. This is not sufficient evidence to identify which one the deployed API uses. Do not guess or change either project. Resolve the association using non-secret deployment metadata only; never print connection strings or credentials.

## Work completed this run

- Added `docs/RENDER-FREE-TIER-OPERATIONS.md` on branch `docs/render-free-tier-operations`.
- Documented the observed Render topology, API startup sequence, cold-start/availability limitations, safe incident triage, and strict $0 operating policy.
- No production service, deploy, environment variable, database, secret, or learner record was changed.
- Documentation-only change; no application tests were required or run. No PR was opened in this run.

## $0 restrictions and blockers

- Hard budget remains $0 additional monthly cost. No trials, upgrades, paid compute, paid database, metered API/model access, billing changes, or new paid services.
- Do not create Codespaces until either the account has no valid payment method (GitHub documents that usage stops at included quota exhaustion) or an enforceable $0 Codespaces hard-stop budget is confirmed. Previous billing UI investigation did not locate the budget controls and payment-method state remains unconfirmed.
- GitHub Actions included quotas and artifact-storage allowance are finite. Do not manually trigger backup, load, or long-running workflows until the free allowance and safe test target are confirmed.
- Backup workflow PR #15 has not yet demonstrated a successful fresh encrypted artifact or a full restore into a disposable database.
- Manual authenticated learner file upload/download acceptance remains outstanding.
- Email sender verification, MFA, dependency remediation, academic peer review, source/licensing verification, monitoring, and mobile accessibility checks remain outstanding.

## Next priorities

1. Validate PR #15 using a controlled non-production target and within the verified free Actions quota; then perform a disposable restore test. Do not use production credentials or data for restore experiments.
2. Complete the manual authenticated learner upload/download acceptance test with a disposable learner and harmless small file.
3. Identify the deployed API's Neon project without exposing secrets or modifying either project.
4. Inspect dependency audit results and remediate safe, compatible issues.
5. Continue independent academic review and reference/licensing verification across all 250 CS sections.
6. Test mobile keyboard navigation, focus visibility, form labels, and responsive learner workflows.

The daily coordinator is periodic only. It does not run a persistent VM, worker, or 24/7 monitor.
