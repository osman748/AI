# Controlled production curriculum release

## Routine API startup

Render still applies pending Prisma migrations, performs the one-time seed only when no published courses exist, runs the published-curriculum audit, and starts the API. It no longer re-imports the repository curriculum on every routine restart or deployment.

The initial empty-database bootstrap still runs the importer once after seeding. The existing production database already has published courses, so future ordinary API deployments skip the import and only audit the current curriculum.

## Intentional curriculum updates

Use the GitHub Actions workflow **Nova controlled production curriculum release** only after the relevant content has completed its required review. It is manual-only, has a concurrency lock, requires the operator to choose `IMPORT`, runs the importer, and then runs the published-curriculum audit. It does not publish or unpublish courses.

Before the workflow can run, create a repository Actions secret named `NOVA_PRODUCTION_DATABASE_URL` containing the exact production `DATABASE_URL` from Render's `nova-api` service. Add it under GitHub repository Settings → Secrets and variables → Actions. Copy it directly from the Render dashboard; never paste it into chat, commit it, or print it in logs.

The workflow checks that the secret exists and that its hostname is a Neon endpoint without printing the secret. It does not run Prisma migrations; Render remains responsible for applying migrations during API deployment.

## Ownership and safety

The importer respects `sourceManaged` ownership. It does not overwrite instructor-owned records, change existing publication decisions, delete historical quiz questions, or alter content with learner activity. New records are created with the intended publication state.

A successful automated audit is not independent academic approval. The required subject-matter, accessibility, privacy/legal and safeguarding reviews must be completed separately before any public release decision.
