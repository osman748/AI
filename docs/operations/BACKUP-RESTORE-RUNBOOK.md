# Nova encrypted database backup and restore runbook

**Status reviewed:** 14 December 2026
**Production database:** Neon project `Nova`, branch `production` (Free tier).
**Current state:** the backup workflow is present, but production scheduling is not confirmed active. Its job is conditional on a repository variable and two secrets. No scheduled production backup run was found in the recent Actions history.

## Why this is required

The production Neon project currently has six hours of history retention. That is not a durable backup. The repository contains a weekly encrypted PostgreSQL logical-backup workflow that uploads a GPG AES-256 encrypted artifact with 30-day retention. The CI backup/restore test uses a synthetic database and does not prove a production backup exists.

## Owner configuration required

Open the repository settings:

- Actions variable settings: https://github.com/osman748/AI/settings/variables/actions
- Actions secret settings: https://github.com/osman748/AI/settings/secrets/actions
- Backup workflow: https://github.com/osman748/AI/actions/workflows/nova-db-backup.yml

Create this repository variable:

| Name | Value |
|---|---|
| `NOVA_BACKUP_ENABLED` | `true` |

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

1. Set the variable and secrets above.
2. Run the workflow manually once.
3. Confirm the run succeeds and the encrypted artifact exists.
4. Download the artifact and verify that it can be decrypted with the owner-held passphrase.
5. Restore the dump into a disposable Neon branch or separate temporary PostgreSQL database. Verify core tables, course/lesson counts, enrolments, progress, submissions and account records.
6. Record the backup timestamp, artifact name, restore target, verification result and responsible owner in a private operations log.
7. Never test restore by overwriting the production branch. Do not delete the current production branch or change its retention as part of this drill.

## What is already tested

The repository's CI includes a synthetic encrypted PostgreSQL archive round-trip. It validates the backup format and restore mechanics against disposable test data. It is not a production backup, does not contain live learner data and does not replace the manual production restore drill.

## Current blocker

The GitHub Actions repository variable and secret values cannot be verified from the connected deployment tools. The owner must add them directly in GitHub. Until a manual production run succeeds and a disposable restore is verified, describe production backups as **not yet operationally verified**.
