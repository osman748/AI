# Nova zero-cost operating boundaries

Last reviewed: 14 December 2026

This note records the operating limits for Nova under a hard **$0 additional monthly budget**. It is a guardrail, not a claim of unlimited free quota.

## Confirmed production architecture

- Source repository: public `osman748/AI`; keep its name and visibility unchanged.
- Frontend: Render static site on the Free plan.
- API: Render web service on the Free plan, Frankfurt region. Free services may sleep and are not an always-on SLA.
- Database: Neon project **Nova**, ID `wandering-rice-17424128`, production branch, Free tier. The Render runtime log and Neon project connection identify the same database.
- Neon production branch logical size was approximately 48 MB against a 1 GB branch logical-size limit at the time of review. The project has six hours of history retention; this is not long-term backup.
- Private object storage is configured and passed write/head/read/delete verification.
- Email is configured through the Google Apps Script Gmail bridge. Readiness reports `emailConfigured: true`; this confirms configuration, not a delivered external test message. Support forwarding remains disabled because no `NOVA_SUPPORT_EMAIL` destination has been designated.
- Do not provision paid compute, workers, cron services, persistent disks, paid databases, custom domains or metered APIs without explicit owner approval.

## Verified learner-facing academic scope

The published catalogue currently contains 68 learner-visible courses across nine disciplines and seven years, with 1,398 published lessons, 1,466 published quizzes, 2,524 quiz questions and 68 published assignments. The 70 lessons attached to one unpublished legacy course are not exposed to learners and are excluded from those counts.

The production curriculum audit passed for all 68 published courses. Year 7 Computer Science includes a 20-lesson common core and five distinct 10-lesson specialist electives, each with assessment and assignment coverage.

## CI and quality controls

- GitHub Actions runs the frontend, backend, curriculum-quality and deployed-smoke checks.
- The curriculum audit checks seven years across nine disciplines, daily instructional sections, assessment coverage, assignment/rubric coverage and targeted mastery questions.
- The CI encrypted backup round-trip uses a synthetic database. It validates the archive process only; it does not establish a production backup.
- Two-pass academic review documents and a two-pass resource-link review are stored in `docs/academic-reviews/`.
- Resource link reachability is time-sensitive. Provider availability does not establish free access or an open licence; learners must check item-level rights and access terms.

## Account and community controls

- The student discussion agreement is rendered inside Nova. Learners do not need GitHub to read or accept it.
- Acceptance is versioned and enforced before posting or replying.
- Reports, administrator moderation and learner appeals are implemented.
- Staff role promotion and course assignment require verified email accounts. The current database has no instructor accounts or course-instructor allocations; do not fabricate staff identities. A verified staff member must register, then an administrator can promote and allocate that account.
- In-platform support tickets and the administrator queue are available. Email forwarding is not enabled until the owner designates a monitored support inbox.
- Publication of conduct rules does not by itself create staffed safeguarding, legal or emergency-response services.

## Backup status and required owner action

- The Neon Free branch has six hours of history retention.
- A weekly encrypted backup workflow exists, but it is conditional on repository variable `NOVA_BACKUP_ENABLED=true` and secrets `NOVA_BACKUP_DATABASE_URL` and `NOVA_BACKUP_PASSPHRASE`.
- No recent scheduled production backup run was found. The owner must add those values directly in GitHub Actions settings, run the workflow manually, and complete a restore into a disposable target.
- See `docs/operations/BACKUP-RESTORE-RUNBOOK.md`. Never test recovery by overwriting production.

## Safe operating procedure

1. Review main, latest CI, Render services/deploys, Neon project/branch state and current curriculum audit before making changes.
2. Prefer GitHub-native CI and synthetic fixtures. Monitor Actions minutes, Render usage, Neon transfer and storage against current free quotas.
3. Preserve existing user, enrolment, progress, submission, grading and forum data. Never reset or recreate the production database to repair a curriculum issue.
4. Run migrations only through the reviewed deployment process. Do not manually reset production branches or copy secrets into chat.
5. Do not activate external model adapters until a real, authorized request succeeds under verified no-cost entitlement, privacy terms and no-overage controls.
6. If a required feature needs paid compute, a card, trial, metered API or uncertain quota, record the blocker and continue with safe code/documentation work.

## Outstanding operational acceptance

- Owner designates a monitored Nova support inbox if email forwarding is wanted.
- Owner runs an external email-delivery test to confirm the Google bridge actually delivers verification and password-reset messages.
- Owner activates encrypted production backups and completes an isolated restore drill.
- Owner onboards verified instructors and assigns them to courses.
- Owner completes privacy, safeguarding, accessibility and any applicable accreditation/legal review before making claims of formal university accreditation.
