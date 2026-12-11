# Nova database backup operations

## Purpose and safety

The encrypted logical-backup workflow is a recovery control, not proof that Nova can be restored. It is gated by the repository variable `NOVA_BACKUP_ENABLED` and requires the repository secrets `NOVA_BACKUP_DATABASE_URL` and `NOVA_BACKUP_PASSPHRASE`.

- Keep the workflow disabled until the database URL is a dedicated, least-privilege backup credential and the passphrase is stored safely outside the repository.
- Never print, commit, paste into an issue, or place either secret in a workflow artifact.
- Do not point backup or restore experiments at a production database unless an explicitly approved, controlled maintenance procedure is in place.
- A successful backup artifact is encrypted and has a 30-day retention setting. Confirm the repository's actual Actions storage allowance before increasing retention or backup frequency.
- The scheduled GitHub Actions workflow is periodic. It is not a continuous backup service or a substitute for provider-level recovery.

## Backup validation

The workflow performs these checks in order:

1. Create a PostgreSQL custom-format logical dump.
2. Ask `pg_restore --list` to parse the plaintext dump before encryption.
3. Encrypt the dump with GPG AES-256 using the repository passphrase secret.
4. Decrypt to a temporary file and ask `pg_restore --list` to parse the decrypted custom-format archive.
5. Upload only the encrypted archive as a workflow artifact.

The decrypted archive is written to a temporary file because PostgreSQL custom-format restore inspection may require a seekable archive. A shell exit trap removes the plaintext dump, decrypted verification copy, passphrase file and temporary listing files even if a later command fails.

A successful `pg_restore --list` confirms that the archive can be parsed; it does **not** prove that a full restore succeeds or that the application works after restoration.

## Restore acceptance procedure

Perform this only against a disposable, isolated development database with a dedicated restore credential:

1. Download an encrypted artifact from a successful backup run.
2. Decrypt it into a protected temporary directory using the separately stored passphrase.
3. Run `pg_restore --list` against the decrypted file.
4. Restore into an empty disposable database using the matching PostgreSQL major version.
5. Run the API readiness check and a focused learner/instructor smoke test against that disposable environment.
6. Record the restore duration, database version, artifact timestamp and test outcome without recording credentials or learner data.

Do not restore over the production database as part of this acceptance procedure.

## Current status — 2026-12-11

- The scheduled backup run on 2026-12-06 failed during encrypted-archive verification. GPG reported a broken pipe while output was piped directly into `pg_restore --list`; no artifact was uploaded.
- PR #34 contains the correction: decrypt into a protected, seekable temporary archive, then run `pg_restore --list` against that file. It also applies `umask 077` and an exit trap to remove plaintext and temporary verification files.
- GitHub Actions run #707 passed the synthetic archive round trip: PostgreSQL 16 custom dump, GPG encryption/decryption, archive listing, restore into a disposable second database, and a query confirming restored Course rows. This verifies the archive/restore mechanics in CI, not a real production backup.
- Both Neon projects named Nova currently report PostgreSQL 18. The deployed API's database target is not established from non-secret metadata, so do not infer which project a backup credential should point to.
- No production backup has been run, no production backup secret was read, and the existing `NOVA_BACKUP_ENABLED` gate was not changed. No recoverable production artifact has been demonstrated.

This remains a tested backup implementation, not an operationally proven production recovery control.
## Next steps

1. Review PR #34 and authorize its merge only with awareness that Render auto-deploys from `main`; the backup workflow gate and repository secrets remain unchanged by this PR.
2. Establish the actual backup target and PostgreSQL major version through approved, non-secret deployment metadata. Use a direct, non-pooled connection for `pg_dump` and `pg_restore`.
3. Before any manual backup, verify that the target is dedicated and non-production (or follow a separately approved production maintenance procedure), and confirm the GitHub Actions and database allowances remain within the $0 limit.
4. After a successful encrypted artifact is produced, perform the full restore acceptance procedure above against an isolated disposable database. Record the result without credentials or learner data.
5. Do not claim production recoverability until the artifact and isolated restore have both succeeded.