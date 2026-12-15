# Curriculum import ownership and preservation

**Status:** implemented in a review branch; production migration and deployment have not been run.

## Ownership model

Nova now records explicit ownership on imported curriculum records:

- `sourceManaged = true`: the repository importer owns the record's instructional content.
- `sourceManaged = false`: the record is locally/instructor owned and the importer must not overwrite it.

The flag exists on courses, lessons, assignments, quizzes and quiz questions. New repository-imported records are marked source-managed. Instructor-created records use the database default (`false`). The instructor course-edit API explicitly changes the flag to `false` when a course is edited.

## Conservative migration of existing data

The migration adds the flag with a default of `false`. It deliberately does **not** mark every existing record as repository-managed: the database cannot establish whether an existing row contains an instructor edit. Existing rows therefore remain protected until a separately reviewed adoption process explicitly identifies safe records.

This means existing pre-migration rows will not automatically receive later Markdown changes. That is an intentional safety trade-off, not an unnoticed limitation. A future admin-controlled adoption/release operation should present a diff and require a deliberate decision before claiming legacy rows as source-managed.

## Import behavior

- The importer creates missing lessons, quizzes, quiz questions and assignments as source-managed.
- It updates only source-managed records.
- It never changes an existing record's `published` state during an import. New supplemental records are created unpublished; later publication remains an explicit release decision.
- It does not delete old quiz questions. Historical quiz answers reference question rows, so destructive reconciliation could corrupt the meaning of prior attempts.
- It does not update source-managed lessons once progress, evidence or mastery records exist.
- It does not update quizzes once attempts exist, or questions once answers exist.
- It does not update source-managed assignments once learner submissions exist.
- It does not update source-managed course metadata once learners are enrolled.

These safeguards protect both instructor-authored material and learner history. They also mean source changes may be deferred when a course has active academic records; a versioned curriculum release workflow is the appropriate long-term solution.

## Verification

The disposable PostgreSQL integration test now:
1. Confirms newly imported records are marked source-managed.
2. Simulates instructor edits and transfers ownership to the instructor.
3. Runs the importer repeatedly.
4. Asserts that course, lesson, quiz, question, assignment and publication edits remain unchanged.
5. Asserts that learner enrollment, lesson progress, submission, quiz attempt and answer records remain unchanged.
6. Asserts that repeated imports do not create an unbounded number of rows.

The test runs only against a loopback PostgreSQL service named `nova_import_test`. No production database, Neon or Render credentials are used by the test.

## Release boundary

The schema migration is additive, but merging to `main` will trigger the Render API auto-deploy configured for this repository. Do not merge/deploy until the CI result is green and the owner has reviewed current backup recoverability and the Neon transfer-quota situation. This PR does not perform a production migration, deployment, backup or data rewrite.
