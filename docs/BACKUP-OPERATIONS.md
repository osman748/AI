# Nova database backup operations

## Purpose and safety

The encrypted logical-backup workflow is a recovery control, not proof by itself that Nova can be restored. The default-branch workflow has a weekly Sunday 02:17 UTC schedule and a manual trigger. It requires the repository secrets `NOVA_BACKUP_DATABASE_URL` and `NOVA_BACKUP_PASSPHRASE`. The repository variable `NOVA_BACKUP_ENABLED` currently exists but is not referenced by the workflow; changing that variable does not enable or disable scheduled execution.

- Keep the workflow disabled until the database URL is a dedicated, least-privilege backup credential and the passphrase is stored safely outside the repository.
- Never print, commit, paste into an issue, or place either secret in a workflow artifact.
- Do not point backup or restore experiments at a production database unless an explicitly approved, controlled maintenance procedure is in place.
- A successful backup artifact is encrypted. The 15 December 2026 production artifact was retained for 90 days, through 15 March 2027. Confirm the repository's actual Actions storage allowance before increasing retention or backup frequency.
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

## Current status — 2026-12-16

- The earlier 2026-12-06 failure was corrected by decrypting to a protected, seekable temporary archive before `pg_restore --list` verification.
- GitHub Actions run #707 passed the synthetic archive round trip, including restore into a disposable database. This verifies the archive mechanics, not production recovery.
- Production backup run [49466341506](https://github.com/osman748/AI/actions/runs/49466341506) completed successfully on 2026-12-15. It created encrypted artifact `nova-20261215T045201Z.dump.gpg`, verified decryption and archive structure, restored into disposable PostgreSQL 18 and checked core and learner-record table counts. Artifact retention is 90 days, through 2027-03-15.
- The production restore drill [49465984940](https://github.com/osman748/AI/actions/runs/49465984940) also completed successfully. No production restore was attempted; the restore target was ephemeral.
- The existing `NOVA_BACKUP_ENABLED` variable is unused by the current workflow. The required backup URL and passphrase are repository secrets and must remain private.
- PR #34 was merged on 13 December 2026. The weekly Sunday 02:17 UTC schedule is present on the default branch and is active; the workflow can also be triggered manually.
- `NOVA_BACKUP_ENABLED` is not referenced by the workflow and is not an operational gate. Do not rely on toggling that variable to stop or start backups; workflow scheduling and the availability of the two required repository secrets control execution.

This remains a tested backup implementation, not an operationally proven production recovery control.
## Next steps

1. Confirm that the scheduled Sunday run completes and that the encrypted artifact is retained.
2. Repeat the isolated restore acceptance procedure periodically, using a disposable database and no production overwrite.
3. Review the backup credential's scope and rotation schedule without exposing its value; keep the passphrase stored separately from GitHub.
4. Continue monitoring GitHub Actions artifact/storage allowances and the Neon free-tier data-transfer allowance. Do not authorize paid infrastructure or exceed the $0 operating limit.