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

## Current status — 2026-12-07

- The scheduled backup run on 2026-12-06 failed in the encrypted-archive verification step. The logs showed GPG reporting a broken pipe while its output was piped directly into `pg_restore --list`. The run reached encryption and reported that the ciphertext was encrypted with a passphrase; no artifact was uploaded.
- The workflow is changed on branch `ops/backup-restore-validation-fix` to decrypt into a temporary seekable file before invoking `pg_restore --list`, and to clean temporary plaintext material with an exit trap.
- This is a targeted correction to the failing pipeline shape, not a confirmed root-cause diagnosis. It has not yet been run against the configured database and must pass a fresh workflow run before the backup control can be considered operational.
- Do not claim that a valid recoverable backup exists until a successful encrypted artifact has been produced and a separate disposable restore has passed.

## Next steps

1. Review the pull request for the workflow change.
2. After approval, allow the next scheduled run or a controlled manual run to verify the updated path, subject to the public repository's free Actions quota.
3. If it succeeds, perform the isolated restore acceptance procedure above.
4. Investigate artifact retention/storage allowance and provider-level recovery options before treating this as a production backup strategy.
