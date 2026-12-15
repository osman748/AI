# Production safety review: curriculum import on API startup

**Status:** source-level risk identified; no production operation performed.  
**Reviewed:** 2026-12-15  
**Scope:** Render API start command, `platform/api/prisma/import-curricula.ts`, `seed-course-prerequisites.ts`, and `audit-published-curricula.ts`.

## Verified deployment behavior

The current Render API service is on the Free plan, tracks `main`, and starts with this sequence:

1. `prisma migrate deploy` (retrying on failure up to twelve attempts).
2. Count published courses; run `db:seed` only when that count is zero.
3. Run `db:import-curricula`.
4. Run `db:audit-curricula`.
5. Start the API server.

The Render service configuration and repository's `render.yaml` agree on this command. A service restart therefore repeats the curriculum import and audit, even when the database already contains published courses.

## Source-level write behavior

The importer is not read-only and is not limited to creating missing rows:

- For ordinary curriculum specs, lesson rows are upserted by course and position. The update branch writes the repository-derived title, summary, body and publication state.
- Lesson quiz rows are upserted, and quiz-question rows are upserted by quiz and position. When source-derived assessment content differs, the update branch writes prompts, options, correct answers, explanations and points.
- For specs marked `createIfMissing`, the importer explicitly sets the course unpublished and bulk-unpublishes all existing lessons, quizzes and assignments before processing the source.
- The prerequisite synchronizer upserts prerequisite edges and updates their rationale, remediation and enrollment-enforcement fields.
- The curriculum audit reads published courses and reports integrity failures; it does not itself make the curriculum safe to import.

Consequently, a deployment can overwrite database-side edits to source-managed lesson and assessment fields. Supplemental `createIfMissing` courses have a particularly important release-gate side effect: repeat import explicitly unpublishes their existing records. The scripts do not currently demonstrate a general protection boundary between repository-managed curriculum fields and instructor-managed edits.

This is a source-code finding, not evidence that any learner record has already been overwritten.

## Required safeguards before changing startup behavior

1. **Do not test against production.** Use a disposable database populated with synthetic courses, lessons, quiz questions, instructor edits and learner submissions.
2. Run the importer twice against the same fixture and compare row counts, content, publication flags, timestamps and learner-owned records.
3. Add explicit tests for changed source content, removed source sections, supplemental courses, existing instructor edits and partially completed imports.
4. Define field ownership: which fields are repository-authoritative, which are instructor-authoritative, and how reviewed curriculum releases supersede edits.
5. Make curriculum publication a deliberate release operation with a reviewable diff and backup/recovery evidence, rather than an incidental side effect of every API process start.
6. Keep migration, curriculum release, and API process startup as separately observable operations. Any production rollout requires owner approval and a tested rollback/recovery plan.

## Database association finding

Neon currently lists two separate projects named Nova. The project `wandering-rice-17424128` shows materially more active time and data transfer than `green-poetry-03567433`. Both have a ready branch named `production`.

This usage pattern is a useful clue, not proof of the deployed API's database association. The Render service's environment-variable names can be inspected without values, but that alone cannot establish which Neon endpoint a secret resolves to. Do not print, copy, log or disclose connection strings. No credentials were read in this review and no database connection or SQL statement was made.

## Run record and constraints

- Repository: `osman748/AI`; default branch remains `main`.
- Render API: existing Free web service; it may sleep and is not an always-on worker.
- Render web: existing static site.
- Neon: both existing projects and their `production` branches left unchanged.
- No deployment, migration, seed, curriculum import, database write, secret change, billing change or paid API call was performed.
- This document does not certify academic peer review, production backup recoverability or learner acceptance.

## Next safe engineering task

Build a disposable-database integration test for the importer that proves repeat-run behavior and explicitly detects mutation of instructor-owned fields and learner-linked records. Only after that evidence exists should the team propose a startup/release architecture change.
