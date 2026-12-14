# Render API startup side-effect review

**Status:** operational review only; no service configuration or production action performed.

## Observed configuration

The existing `nova-api` Render web service is configured on the Free plan, in Frankfurt, from the `main` branch with root directory `platform/api`. Its health check is `/api/health/ready`. The currently observed start command performs these operations:

1. Retries `prisma migrate deploy` until it succeeds or reaches its retry limit.
2. Runs `npm run db:seed`.
3. Starts the API server in the background.
4. Runs `npm run db:import-curricula`.
5. Runs `npm run db:audit-curricula`.
6. Waits for the API server process.

The build command also runs dependency installation, Prisma client generation and the application build.

## Operational implications

- A service restart or deploy can execute database migration, seed and curriculum-import commands again.
- The retry loop can delay startup while migrations are locked.
- Starting the server before curriculum import means readiness and learner traffic may overlap with an import unless readiness explicitly gates that state.
- Repeated imports must be proven idempotent and safe against existing learner records before relying on this startup design.
- A passing CI migration/import test is not evidence that repeating these commands against production is harmless.
- Render Free may sleep; this service is not an always-on execution guarantee.

## Required verification before any design change

1. Inspect each seed/import/audit script and document whether it is read-only, idempotent, transactional and scoped to curriculum-owned records.
2. Verify that readiness remains unavailable until required initialization has completed, without exposing sensitive database details.
3. Prove repeatability against a disposable database populated with representative learner, instructor, enrolment, progress, submission and grading records.
4. Add automated tests that assert learner-owned records remain unchanged after repeated curriculum initialization.
5. Separate schema migration and curriculum publication from ordinary web-process startup only after an approved deployment design and rollback procedure exist.

## Safety boundary

This document does **not** authorize changing Render commands, environment variables, production secrets, database schemas, production data, service plans or deployment settings. Do not run migrations, seeds or imports manually against production as part of this review. Any production change requires explicit owner approval and a verified recovery plan.

## Current evidence and limitations

This review records the Render service configuration observed on 14 December 2026. It does not inspect secret values, establish which Neon project the service is connected to, prove importer idempotency, or certify production recovery. The deployed database association remains unconfirmed.
