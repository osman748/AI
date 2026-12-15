# Nova encrypted database backup and restore runbook

**Status reviewed:** 15 December 2026
**Production database:** Neon project `Nova`, branch `production` (Free tier).
**Current state:** the workflow is configured to run weekly and also runs when its workflow definition is changed on `main`. The job no longer silently skips when `NOVA_BACKUP_ENABLED` is unset or false; it runs and reports an explicit failure if either required secret is absent. The secret names are present in repository settings, but their values and a live production backup artifact have not yet been verified.

## Why this is required

The production Neon project currently has six hours of history retention. That is not a durable backup. The repository contains a weekly encrypted PostgreSQL logical-backup workflow that uploads a GPG AES-256 encrypted artifact with 30-day retention. The CI backup/restore test uses a synthetic database and does not prove a production backup exists.

## Owner configuration required

Open the repository settings:

- Actions variable settings: https://github.com/osman748/AI/settings/variables/actions
- Actions secret settings: https://github.com/osman748/AI/settings/secrets/actions
- Backup workflow: https://github.com/osman748/AI/actions/workflows/nova-db-backup.yml

The former `NOVA_BACKUP_ENABLED` variable is no longer required. If it already exists, it is harmless but unused. The workflow runs on its weekly schedule and on a push to `main` that changes the backup workflow definition.

Create these repository secrets:

| Name | Required value |
|---|---|
| `NOVA_BACKUP_DATABASE_URL` | The production Neon **direct/unpooled** PostgreSQL connection string. Use the Render `DIRECT_URL` value or Neon direct connection details. Do not use the pooled `DATABASE_URL` if it points to a pooler. |
| `NOVA_BACKUP_PASSPHRASE` | A newly generated high-entropy passphrase (at least 32 random characters), stored in a password manager. Do not send it in chat or commit it. |

Enter secret values directly into GitHub settings. Do not paste them into issues, source files, logs or ChatGPT. Do not change Render production secrets to perform this setup.

## Schedule and artifact handling

- Schedule: weekly Sunday at 02:17 UTC.
- Manual run: open the workflow link above and choose **Run workflow**.
- Backup format: PostgreSQL custom-format dump encrypted with GPG symmetric AES-256.
- Verification before upload: the workflow decrypts its own encrypted output and runs `pg_restore --list` against the decrypted copy.
- Artifact retention: 30 days. Download and store an additional encrypted copy in a separate owner-controlled location if longer retention is required. Do not assume GitHub artifacts are indefinite storage.
- The workflow uses GitHub Actions minutes and artifact storage. Keep the weekly schedule unless a different frequency is explicitly approved and remains within the free quota.

## Acceptance and recovery drill

1. Confirm that the two required repository secrets exist and contain the intended production direct connection string and passphrase.
2. Run the workflow manually once (or use the automatic run triggered by the backup-workflow merge).
3. Confirm the run succeeds and the encrypted artifact exists.
4. Download the artifact and verify that it can be decrypted with the owner-held passphrase.
5. The workflow automatically restores each production dump into an ephemeral PostgreSQL 18 service and verifies core curriculum tables. For an owner-controlled recovery drill, additionally download the encrypted artifact, decrypt it using the owner-held passphrase and restore it into a separate disposable Neon branch or temporary PostgreSQL database. Verify learner records, enrolments, progress, submissions and account records.
6. Record the backup timestamp, artifact name, restore target, verification result and responsible owner in a private operations log.
7. Never test restore by overwriting the production branch. Do not delete the current production branch or change its retention as part of this drill.

## What is already tested

The repository's CI includes a synthetic encrypted PostgreSQL archive round-trip. It validates the backup format and restore mechanics against disposable test data. It is not a production backup, does not contain live learner data and does not replace the manual production restore drill.

## Current blocker

The GitHub connector cannot read secret values. The repository settings screenshot confirms that both secret names exist, but it cannot establish that the direct connection string and passphrase are correct. The next workflow run will validate the connection and fail visibly if either secret is empty or invalid. Until a production artifact is created and a disposable restore is verified, describe production backups as **not yet operationally verified**.


### Production backup run evidence — 15 December 2026

- First automatic production run: GitHub Actions run [49465547133](https://github.com/osman748/AI/actions/runs/49465547133).
- Artifact: `nova-20261215T044551Z.dump.gpg`.
- Artifact size: 1,993,669 bytes.
- Artifact SHA-256 digest reported by GitHub: `8762c1d8520a6b802a8ffa38362952d513d6824e972ff8b74b4d8569b75227f4`.
- Artifact retention: until 14 January 2027.
- Production dump, encryption, decryption and custom-archive listing verification passed; encrypted artifact upload passed.
- This first run verified the archive but did not yet restore the production dump into a disposable database. The follow-on workflow revision adds that automated restore drill.
