# Render API startup and production-state review

**Last verified:** 14 December 2026
**Status:** the startup path was changed and the new Render deployment completed successfully.

## Confirmed production association

- Render service: `nova-api`, Free plan, Frankfurt, root directory `platform/api`.
- Health check: `/api/health/ready`.
- Connected database: Neon project **Nova**, project ID `wandering-rice-17424128`, branch `production`.
- The Render runtime log identifies the same Neon endpoint used by the project. The database association is therefore confirmed; do not copy or expose connection strings.
- Neon project tier: `free_v3`; production branch logical size was approximately 48 MB at this review. Neon history retention is 21,600 seconds (six hours), not a durable backup.
- Render environment-variable names include `DATABASE_URL`, `DIRECT_URL`, Google Apps Script mail-bridge settings and private object-storage settings. Secret values were not inspected or copied.

## Current Render start sequence

The deployed `render.yaml` start command now:

1. Retries `prisma migrate deploy` safely, stopping after the configured retry limit if the migration lock remains busy.
2. Counts published courses using Prisma.
3. Runs the initial `db:seed` only when there are no published courses. On the current production database, 68 published courses were found, so the expensive initial seed was skipped.
4. Runs `db:import-curricula` and the course-prerequisite synchronisation.
5. Runs `db:audit-curricula`.
6. Starts the API in the foreground with `exec node dist/src/server.js`.

The server is no longer started in the background before curriculum import and audit. Render's readiness check therefore cannot pass on the new instance until the curriculum import and audit have completed.

## Production evidence

The 14 December deployment log confirms:

- No pending Prisma migrations.
- The initial seed was skipped because 68 published courses already existed.
- Curriculum import completed with 1,398 detailed instructional sections across the Computer Science pathway and the additional disciplines.
- The prerequisite graph synchronised 64 edges.
- The curriculum audit checked 68 published courses and passed: seven years across nine disciplines; Year 7 CS has a 20-lesson common core and five separate 10-lesson electives, all with assessments and assignments.
- Private object storage passed write, head, read and delete verification.
- The API started only after the audit and reports ready with its database connected.

The learner-visible production counts at this review are 68 published courses, 1,398 lessons, 1,466 published quizzes, 2,524 quiz questions and 68 published assignments. A separate unpublished legacy course contains 70 published lesson rows but is not exposed to learners; those rows are deliberately excluded from the learner-visible count.

## Operational implications and limits

- Curriculum import is repeated at deploy time. Two consecutive production imports completed with the same learner-visible course and lesson counts; the importer updates curriculum-owned records and does not act as a substitute for a database backup.
- The seed is now conditional, avoiding the long sequential seed run on an already populated production database.
- Readiness is gated behind the curriculum audit on the new instance. The previous instance remains available during the deployment transition.
- Render Free may sleep and is not an always-on execution guarantee.
- Neon Free history retention is six hours. This is useful for short-window recovery, not long-term backup.
- The encrypted production backup workflow is present but is conditional on a repository variable and two secrets. No scheduled production backup run was found in the recent workflow history. CI's synthetic backup/restore test is not a production backup.

## Safety and rollback

No database reset, branch deletion, production data deletion or paid-plan change was performed. The migration command reported no pending migrations. The initial seed was skipped on the populated database. Keep the existing Render and Neon services on their current free tiers; do not add paid compute, storage, workers or metered services without explicit owner approval.

For recovery, retain the current deployment and database branch until a separate encrypted backup is configured and a restore is rehearsed against a disposable target. Never test a restore by overwriting the production branch.
