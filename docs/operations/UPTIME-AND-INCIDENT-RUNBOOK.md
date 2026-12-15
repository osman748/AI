# Nova uptime monitoring and incident response

**Status:** 15 December 2026
**Production frontend:** https://nova-web-qqwc.onrender.com
**Production API:** https://nova-api-nnq6.onrender.com
**Source repository:** https://github.com/osman748/AI

## Automated monitoring

The GitHub Actions workflow `.github/workflows/nova-uptime-monitor.yml` runs daily at 03:13 UTC and can also be started manually from GitHub Actions.

It checks, with bounded retries:

1. Frontend HTML responds successfully and contains the application root.
2. API readiness reports `ready` and a connected database.
3. Configured private object storage has passed its startup verification.
4. The public catalogue returns at least 60 courses across at least nine disciplines.
5. The OpenAPI document is readable and includes the public course endpoint.

The monitor uses public, unauthenticated endpoints only. It does not access learner records, attempt login, change data or expose secrets. A failed run should be treated as an alert for investigation, not proof of data loss.

The first live readiness report confirmed that account email delivery is configured and private storage is verified. It also reported that support forwarding is not configured because no NOVA_SUPPORT_EMAIL destination is set. Support tickets remain in the in-platform support queue; external mailbox forwarding and email notification to a support owner are not yet enabled.

## First-response procedure

1. Open the failed workflow run and identify the exact failed endpoint and HTTP/error result.
2. Check the relevant Render service's latest deployment status and recent application/build logs.
3. For API readiness failures, distinguish database connectivity, private-storage verification and application startup failures.
4. For catalogue failures, check the public API response and the published-course audit before considering any data repair.
5. Check the latest successful encrypted production backup artifact and its restore-verification result.
6. If a deployment regression is confirmed, use Render's rollback to the last known-good deployment. Do not rebuild from an unverified branch during an incident.
7. Record UTC start/end times, affected service, observed symptoms, relevant deployment/commit, mitigation, data-integrity checks and follow-up owner.

## Database and backup safety

- Production Neon project: `wandering-rice-17424128`, branch `production`.
- The production branch currently has six-hour point-in-time history retention and is not protected on the current Neon plan.
- Never reset, delete, recreate or restore over the production branch as an incident shortcut.
- Use only a separately created disposable database for restore testing.
- Keep the GPG passphrase and database connection string in GitHub repository secrets/password manager. Never place them in issue comments, workflow logs, source code or chat.
- The weekly encrypted backup workflow creates an AES-256 GPG artifact and restores the production dump into an ephemeral PostgreSQL 18 service before upload.
- GitHub artifacts currently have 90-day retention. A second owner-controlled encrypted copy is required for longer-term archival.

## Severity guide

- **Critical:** production API/database unavailable; suspected data loss, unauthorized disclosure, privilege escalation or corruption. Preserve logs, stop risky changes and escalate to the project owner and relevant security/privacy professionals.
- **High:** authentication, enrolment, assessments, private storage or instructor review unavailable or behaving incorrectly.
- **Moderate:** one faculty, lesson route, resource link or non-core lab is degraded while the rest of the platform works.
- **Low:** visual defect, minor content typo or non-blocking accessibility issue. Record and schedule correction.

## Recovery verification

After mitigation, confirm frontend availability, API readiness, catalogue integrity, authentication boundaries and relevant student workflows. If data integrity is in question, compare counts and relational constraints with the last known-good backup and restore to a disposable target first. Never declare recovery solely because the service responds HTTP 200.

## Limitations

The daily monitor is an availability and contract smoke check, not a full browser journey, penetration test, security audit, accessibility assessment, academic review or guarantee of continuous monitoring. GitHub Actions schedules may be delayed. Human incident ownership and notification preferences must be maintained in the repository owner's GitHub account.
