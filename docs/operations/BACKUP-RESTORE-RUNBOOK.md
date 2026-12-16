# Nova encrypted database backup and restore runbook

**Status reviewed:** 15 December 2026
**Production database:** Neon project `Nova`, branch `production` (Free tier).
**Current state:** production backup and isolated PostgreSQL 18 restore have been verified in GitHub Actions. The default-branch workflow currently supports manual dispatch; the weekly Sunday 02:17 UTC schedule is added on PR #188 and will not become active until that PR is merged. The job reports an explicit failure if either required secret is absent. The successful 15 December production backup and restore runs are recorded below.

## Why this is required

The production Neon project currently has six hours of history retention. That is not a durable backup. The repository contains a weekly encrypted PostgreSQL logical-backup workflow that uploads a GPG AES-256 encrypted artifact with 90-day retention. The CI backup/restore test uses a synthetic database and does not prove a production backup exists.

## Backup credentials (already present in repository settings)

Open the repository settings:

- Actions variable settings: https://github.com/osman748/AI/settings/variables/actions
- Actions secret settings: https://github.com/osman748/AI/settings/secrets/actions
- Backup workflow: https://github.com/osman748/AI/actions/workflows/nova-db-backup.yml

The former `NOVA_BACKUP_ENABLED` variable is no longer required. If it already exists, it is harmless but unused. The workflow runs on its weekly schedule and on a push to `main` that changes the backup workflow definition.

The two repository secrets are already present. Their values must remain private and should only be changed if the connection string or passphrase is rotated.

Required repository secrets:

| Name | Required value |
|---|---|
| `NOVA_BACKUP_DATABASE_URL` | The production Neon **direct/unpooled** PostgreSQL connection string. Use the Render `DIRECT_URL` value or Neon direct connection details. Do not use the pooled `DATABASE_URL` if it points to a pooler. |
| `NOVA_BACKUP_PASSPHRASE` | A newly generated high-entropy passphrase (at least 32 random characters), stored in a password manager. Do not send it in chat or commit it. |

Enter secret values directly into GitHub settings. Do not paste them into issues, source files, logs or ChatGPT. Do not change Render production secrets to perform this setup.

## Schedule and artifact handling

- Intended schedule after PR #188 is merged: weekly Sunday at 02:17 UTC.
- Until that merge, run manually: open the workflow link above and choose **Run workflow**.
- Backup format: PostgreSQL custom-format dump encrypted with GPG symmetric AES-256.
- Verification before upload: the workflow decrypts its own encrypted output, runs pg_restore --list, restores the production dump into an ephemeral PostgreSQL 18 service, and verifies core academic tables plus learner-record counts.
- Artifact retention: 90 days. Download and store an additional encrypted copy in a separate owner-controlled location if longer retention is required. Do not assume GitHub artifacts are indefinite storage.
- The workflow uses GitHub Actions minutes and artifact storage. Keep the weekly schedule unless a different frequency is explicitly approved and remains within the free quota.

## Acceptance and recovery drill

1. Confirm that the two required repository secrets exist and contain the intended production direct connection string and passphrase.
2. Run the workflow manually once (or use the automatic run triggered by the backup-workflow merge).
3. Confirm the run succeeds and the encrypted artifact exists.
4. Download the artifact and verify that it can be decrypted with the owner-held passphrase.
5. The workflow automatically restores each production dump into an ephemeral PostgreSQL 18 service and verifies Course, Lesson, Quiz, Assignment, User, Enrollment, LessonProgress, QuizAttempt and Submission row counts. The owner-controlled recovery drill can additionally verify download and decryption outside the GitHub runner.
6. Record the backup timestamp, artifact name, restore target, verification result and responsible owner in a private operations log.
7. Never test restore by overwriting the production branch. Do not delete the current production branch or change its retention as part of this drill.

## Verification status

- The synthetic CI archive test remains in place as a separate regression test.
- The actual production database has now been dumped, encrypted, decrypted, and restored into an ephemeral PostgreSQL 18 instance in a GitHub-hosted runner. The restore completed successfully and the encrypted artifact uploaded.
- Backup creation, disposable restore and artifact upload are separate steps. If restore verification fails after encryption, the workflow still uploads the encrypted backup artifact and marks the run failed; it does not silently discard a potentially recoverable backup. Temporary plaintext files are removed in an unconditional cleanup step.
- The production database is never used as a restore target.
- The encrypted artifact is stored in GitHub Actions for the configured retention period. This is a real backup, but it is not indefinite archival storage.


### Production backup run evidence — 15 December 2026

- First automatic production run: GitHub Actions run [49465547133](https://github.com/osman748/AI/actions/runs/49465547133).
- Artifact: `nova-20261215T044551Z.dump.gpg`.
- Artifact size: 1,993,669 bytes.
- Artifact SHA-256 digest reported by GitHub: `8762c1d8520a6b802a8ffa38362952d513d6824e972ff8b74b4d8569b75227f4`.
- Artifact retention: until 14 January 2027.
- Production dump, encryption, decryption and custom-archive listing verification passed; encrypted artifact upload passed.
- This first run verified the archive but did not yet restore the production dump into a disposable database. The follow-on workflow revision adds that automated restore drill.


### Production restore drill — 15 December 2026

- Successful run: [GitHub Actions 49465984940](https://github.com/osman748/AI/actions/runs/49465984940).
- Production dump and GPG AES-256 encryption/decryption: passed.
- pg_restore --list on decrypted custom archive: passed.
- Full restore to disposable PostgreSQL 18.7 service: passed.
- Core restored row counts: Course 73, Lesson 1,548, Quiz 1,621, Assignment 73.
- Learner record counts restored: User 1, Enrollment 1, LessonProgress 4, QuizAttempt 1, Submission 0.
- The live production database read-only count query returned the same values for all nine tables at the time of verification.
- Encrypted artifact: nova-20261215T044914Z.dump.gpg, 1,993,668 bytes; GitHub artifact ZIP digest 40b2544fe847b36714791af8a184fd112a75f857b83af3b52bef420f1ca89fec; artifact ID 16843374267.
- Retention for this run: until 14 January 2027 (the workflow at that point still used 30 days). Subsequent runs use 90-day retention.
- The restore service was ephemeral and destroyed at job completion. No production database writes were made.


### Current 90-day production backup — 15 December 2026

- Successful workflow run: [GitHub Actions 49466341506](https://github.com/osman748/AI/actions/runs/49466341506).
- Artifact: nova-20261215T045201Z.dump.gpg; 1,993,665 bytes.
- Artifact ID: 16844848170; SHA-256 digest of artifact ZIP: 1fcbe46f301829defd209e4404d6186c9cec49892b1c2419b5eefee6db63bcce.
- Expiration: 15 March 2027 (90-day retention).
- Production dump, AES-256 GPG encryption/decryption, archive listing, full PostgreSQL 18 restore, core table checks and learner-record count reporting all passed.
- Restored counts: Course 73, Lesson 1,548, Quiz 1,621, Assignment 73, User 1, Enrollment 1, LessonProgress 4, QuizAttempt 1, Submission 0.
- Only the encrypted archive is uploaded. The decrypted copy, plaintext dump and passphrase file are removed from the ephemeral runner.
