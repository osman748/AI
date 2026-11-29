# Nova platform operations and release checklist

This document records the current pilot architecture and the operational controls required before opening Nova to a broad public audience.

## Current deployment

- Frontend: https://nova-web-qqwc.onrender.com
- API: https://nova-api-nnq6.onrender.com
- Source repository: https://github.com/osman748/AI
- PostgreSQL: Neon project `wandering-rice-17424128`, default branch `br-royal-credit-bdpabqd1`
- Private object bucket: `nova-se`
- Private file service: https://br-royal-credit-bdpabqd1-novafiles.compute.c-8.us-east-2.aws.neon.tech/

The Render free tier is suitable for a small pilot only: services may sleep when idle and cold-start; it is not a production availability guarantee. Neon PostgreSQL is the durable system of record. Render's local filesystem must never be used as the only copy of user uploads.

## Required environment configuration

### Render API

- `DATABASE_URL`: Neon pooled connection string. Keep it in Render's secret environment settings; never commit it.
- `JWT_SECRET`: random secret of at least 32 characters. Use a unique production value.
- `FRONTEND_ORIGIN`: exact deployed frontend origin, with no trailing slash; add localhost only for a separate development environment.
- `TRUST_PROXY=1`: enable only when the API is behind Render's trusted proxy.
- `SEMANTIC_SCHOLAR_API_KEY`: optional; Crossref discovery works without it.
- `API_PUBLIC_URL=https://nova-api-nnq6.onrender.com`: used in verification emails.
- `RESEND_API_KEY`: Resend API key for verification and password recovery messages.
- `EMAIL_FROM`: sender address on a domain verified with Resend.
- `REQUIRE_EMAIL_VERIFICATION=1`: enable mandatory email verification after the sender and API key are configured. Leave unset/0 until email delivery has been tested.

### Render frontend

- `VITE_NOVA_API_URL=https://nova-api-nnq6.onrender.com`

Vite variables are embedded at build time. After changing this value, trigger a frontend rebuild/redeploy.

### Neon private file function

The function uses the Neon branch's injected S3-compatible `AWS_*` environment variables and the private `nova-se` bucket. It validates the caller against the Nova API and checks the file metadata owner before reading or writing an object. Keep the bucket private; do not change it to `public_read`.

## Database backup and recovery

1. Confirm the Neon project's backup/PITR retention and restore options in the Neon console for the active subscription. Do not assume a particular retention period without checking the plan.
2. Before schema releases, create a Neon branch snapshot from the production branch and run migrations against a disposable branch first.
3. For an independent logical backup, run `pg_dump` from a trusted machine or scheduled runner using a short-lived, protected database credential. Store encrypted dumps outside Render and outside the same Neon project.
4. Test restoration periodically into a separate Neon branch or isolated PostgreSQL database. A backup that has not been restored in a test is not a verified recovery plan.
5. Never paste connection strings or database passwords into chat, source code, CI logs or public issue trackers.

### Optional encrypted GitHub backup automation

A weekly workflow is committed at `.github/workflows/nova-db-backup.yml`. It is deliberately disabled until the repository owner opts in.

To activate it in GitHub:
1. Add repository secret `NOVA_BACKUP_DATABASE_URL` using the Neon direct/unpooled connection string.
2. Add repository secret `NOVA_BACKUP_PASSPHRASE` with a strong, unique passphrase (at least 32 random characters). Keep a separate offline copy; without it, encrypted backups cannot be restored.
3. Add repository variable `NOVA_BACKUP_ENABLED=true`.
4. Run the workflow manually once and confirm it uploads an encrypted `.dump.gpg` artifact. The scheduled run is every Sunday at 02:17 UTC.
5. Download and retain encrypted artifacts outside GitHub as needed. The workflow retains each artifact for 30 days and checks that the encrypted dump can be decrypted and listed by `pg_restore`; it does not automatically restore a database.

The workflow uses a Neon direct connection URL, so keep it in GitHub Secrets only. It does not expose the database URL or passphrase in logs.

Example logical backup command (run in a trusted environment with `DATABASE_URL` supplied securely):

```bash
pg_dump --format=custom --no-owner --no-acl "$DATABASE_URL" > nova-$(date -u +%Y%m%dT%H%M%SZ).dump
```

Example restore into a disposable database (not production):

```bash
pg_restore --clean --if-exists --no-owner --no-acl --dbname "$RESTORE_DATABASE_URL" nova-backup.dump
```

## Authentication and security status

Implemented:
- Password hashing with bcrypt.
- JWT authentication; the API reloads the user's role from the database rather than trusting a role claim.
- Password-reset tokens are single-use and hashed at rest; a successful reset increments the session version and invalidates previously issued JWT sessions.
- Role-protected instructor and administrator endpoints.
- Rate limiting on authentication and research search routes.
- Helmet security headers, CORS origin allowlisting and Zod request validation.
- Audit events for important account, course, assessment and file actions.
- Private file metadata ownership checks and private object storage.
- Public certificate verification without exposing learner account credentials.

Still required before a public production launch:
- Email verification and password reset endpoints and token storage are implemented. Delivery requires a Resend API key, verified sender/domain and protected Render environment variables. No email provider credentials have been configured for this deployment, so mandatory verification remains disabled until the administrator configures and tests delivery.
- MFA and refresh-token/session rotation.
- Security review of instructor permissions and course ownership; current instructor role is global, not scoped to individual courses.
- Automated dependency vulnerability triage and penetration testing.
- Formal privacy policy, terms, retention/deletion process and incident response contacts.

Do not treat the current pilot as a hardened public university platform until these controls are completed.

## CI and verification

GitHub Actions runs:
- Frontend production build.
- Playwright Chromium browser smoke tests.
- Prisma validation, migrations, seed and TypeScript build against PostgreSQL.
- API integration smoke tests for registration, instructor authoring, publishing, enrolment, quiz scoring/history, assignment submission/grading, learner dashboard, role administration, private file metadata, certificate issuance and certificate verification.
- Deployed endpoint checks for the Render frontend/API and Neon file function.

Workflow: https://github.com/osman748/AI/actions/workflows/nova-platform-ci.yml

A successful CI run verifies the tested commit. It does not replace periodic manual review, real email delivery testing, actual file transfer testing with a real user session, backup restoration drills or load/security testing.

## Known pilot constraints

- Render free services can sleep and have cold starts.
- The platform's seven-year curriculum has guided content and starter lesson shells; not every programme topic is yet a fully authored course.
- Scite is not connected. Crossref and Semantic Scholar provide free scholarly discovery; their citation counts do not determine whether a source supports or contradicts a claim.
- Certificate records are completion attestations for Nova learning programmes, not accredited degrees or professional licenses.
- Email verification/password reset are not active until an email provider and sender are configured.
