# Nova LMS Deployment and Integration Plan

**Status:** Proposal only. No LMS instance has been provisioned and no Moodle API credentials have been issued.

## Recommendation

Pilot Moodle 5.3 LTS as Nova's first LMS. Keep WordPress as the public information and curriculum site, GitHub as the version-controlled content repository, and Notion as the planning and verification workspace.

Chamilo 3.0 is the fallback if Moodle hosting or administration is too demanding. Open edX and Canvas are not recommended for the initial rollout because their production operations are comparatively demanding.

## Release selection

As checked 2026-11-29, Moodle's official release lifecycle lists Moodle 5.3 as the current LTS (released 2026-10-05), with security support scheduled through 2029-10-01. Before deployment, check the latest patch, official PHP/database requirements, and plugin compatibility.

Official references:
- https://moodledev.io/general/releases
- https://moodledev.io/docs/5.1/gettingstarted/requirements
- https://moodledev.io/docs/apis/subsystems/external

## Minimum deployment architecture

- Linux VPS or reputable managed Moodle host
- Supported PHP runtime and required extensions
- Supported relational database (use the current Moodle requirements)
- Nginx or Apache with HTTPS
- Moodle data directory outside the public web root
- SMTP service for account confirmation and notifications
- Scheduled cron execution
- Daily database backup and regular file backup, with off-server copies
- Monitoring, security updates, and tested restore procedure

Do not select server size solely from published minimums. Start with a private pilot, measure concurrent activity, storage and video delivery, then size appropriately. Avoid serving large video files directly from a small VPS; prefer licensed external streaming or a CDN/object storage solution after cost and privacy review.

## Integration design

Moodle remains authoritative for accounts, enrolments, course progress, grades, and submissions. WordPress provides the public course catalogue and links.

For a later integration:
1. Enable Moodle web services and only the required REST protocol.
2. Create a dedicated integration user with least-privilege capabilities.
3. Create a restricted external service containing only the required functions.
4. Store its token only on the server side; never expose it in browser JavaScript, page HTML, or public GitHub.
5. Use a maintained, version-compatible plugin or a small server-side bridge.
6. Start with course lookup and approved enrolment workflow; add SSO only after security review.
7. Log API actions, rotate credentials, use HTTPS, and test revocation.
8. Do not copy grades or learner personal data into WordPress without a documented need, privacy notice, access policy, and retention rules.

Moodle official web services:
- https://docs.moodle.org/en/Using_web_services
- https://moodledev.io/docs/apis/subsystems/external

## Pilot course acceptance checklist

- [ ] Private Moodle test instance provisioned
- [ ] Administrator MFA/strong authentication enabled where available
- [ ] SMTP delivery tested
- [ ] Backup and restore tested
- [ ] Year 1 pilot course shell created
- [ ] One lesson, resource link, quiz, assignment, rubric, and completion rule configured
- [ ] Mobile and low-bandwidth usability checked
- [ ] Accessibility reviewed
- [ ] Learner data privacy and retention notice drafted
- [ ] Restricted API service account tested
- [ ] WordPress course link tested
- [ ] Concurrent-user test completed
- [ ] Cost and support owner approved before public launch

## Do not proceed without

1. A Moodle domain or hosting endpoint.
2. Hosting access (or a managed host account).
3. An identified person responsible for updates, backups, security and support.
4. A confirmed enrolment policy and learner privacy approach.

No passwords, API tokens, or administrator credentials should be sent in chat or committed to this repository.