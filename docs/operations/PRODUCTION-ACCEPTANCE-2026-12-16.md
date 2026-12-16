# Nova production acceptance audit — 16 December 2026

## Scope and method

This record distinguishes production observations, automated integration-test evidence, and work that still requires a live end-to-end check. Production database checks were read-only. No production learner records were modified.

## Production catalogue and resources

Live production Neon project: `Nova` (`wandering-rice-17424128`), PostgreSQL 18.

Read-only SQL verification returned:

- 68 published courses across nine disciplines.
- 204 published `CourseResource` records.
- Every published course has exactly three published resource records.
- No published course is missing a resource record.

Published course/resource distribution:

| Discipline | Published courses | Published resources |
|---|---:|---:|
| Arts & Humanities | 7 | 21 |
| Biology | 7 | 21 |
| Business & Management | 7 | 21 |
| Chemistry | 7 | 21 |
| Computer Science | 12 | 36 |
| Engineering | 7 | 21 |
| Mathematics | 7 | 21 |
| Physics | 7 | 21 |
| Social Sciences | 7 | 21 |
| **Total** | **68** | **204** |

The Language Learning Centre is not yet present in the production published-course inventory. Its 18 prepared levels and 360 daily lessons are in the separately authorized supplemental release scope. Do not describe those as already published in production.

The resource count establishes structural registration only. It does not by itself prove academic suitability, publisher permissions, link availability, accessibility, or chapter-level relevance. Continue the separate resource-link and academic-quality reviews.

## API and deployment

- Production API readiness endpoint returned `status: ready` and `database: connected`.
- Readiness reported private object storage configured and verified, email configured, support forwarding configured, distributed rate limiting configured, error monitoring configured, and shared catalogue cache configured.
- The public API returned the 68-course published catalogue.
- The frontend was still displaying its seven-course local fallback in the external page extraction. The frontend environment was updated to point to the production API and a new deployment completed, but the external extraction did not establish that the browser successfully hydrated the 68-course catalogue.
- PR #193 adds a safe unavailable/loading state so local demo fallback courses cannot be misrepresented as the production inventory. It is pending CI and must not be merged until checks pass.

## Assignments and private file handling

The latest successful Nova platform CI run (16 December 2026, commit `067f6b9d06f915c60e7dda834c903af4975d48fd`) passed backend integration smoke tests and frontend Playwright tests.

The backend smoke test covers:

- File metadata registration and MIME inference.
- Rejection of assignment submissions before upload completion.
- Private document byte upload and download round-trip.
- Ownership isolation between learner accounts.
- Instructor and independent moderator access only when permitted.
- Document-only assignment submission with attachment IDs.
- Retention of attachment evidence through grading and moderation.

The frontend Playwright suite covers private-file upload UI and document-only assignment submission. These are automated integration tests against disposable/local test infrastructure; a real student browser/account acceptance test on the live site remains outstanding.

## Email and support

- The connected Gmail inbox contains a live Nova Learning Platform password-reset message received 13 December 2026 at 20:06 UTC. This verifies a live account transactional message reached the intended mailbox.
- The disposable backend integration suite verifies support tickets are persisted and forwarded through the configured mail bridge to the configured support recipient.
- A live support-ticket notification was not found in the connected Gmail inbox during this audit. End-to-end production support-ticket delivery therefore remains unverified.
- Keep the in-platform support queue as the system of record until a live Help-ticket notification is received and checked, including Spam.

## Backup and free-tier constraints

- The default-branch encrypted backup workflow currently contains a weekly Sunday 02:17 UTC schedule and a manual trigger.
- The recorded 15 December production backup and isolated PostgreSQL 18 restore checks passed.
- `NOVA_BACKUP_ENABLED` exists as a repository variable but is not referenced by the workflow.
- Neon project usage reported 5,394,827,589 data-transfer bytes for the December 2026 consumption period. This exceeds a 5 GB allowance; avoid further bulk database reads, dumps, imports, or backup runs before the reset unless quota is confirmed. No paid upgrade or payment authorization is permitted.

## Supplemental curriculum release gate

The signed-off release manifest specifies:

- Earliest release: 1 January 2027, 00:15 UTC.
- Target: 87 published courses after the 19-course supplemental release.
- Language scope: 18 levels and 360 daily lessons.
- All new language and forensic courses must carry the visible `Provisional — external review pending` disclosure.
- French internal levels must not be represented as official CEFR certification; Arabic MSA and Mandarin stages must not be represented as official CEFR/HSK equivalence.
- Digital-forensics practicals must use synthetic training data; real-evidence intake remains disabled.
- The release must remain within the $0 operating limit.

The scheduled release workflow is already configured for the permitted January window. Do not manually bypass its date, snapshot, inventory, or authorization gates.

## Outstanding acceptance criteria

1. Confirm the production frontend loads and displays all 68 published courses from the live API, not its local demo fallback.
2. Complete a real learner-account assignment upload, submit, and instructor-download acceptance test on production.
3. Submit a non-sensitive Help ticket and confirm the resulting notification reaches the configured support inbox.
4. Complete a fresh full resource-link audit and continue subject-matter review of resource suitability and licensing.
5. Recheck Neon data-transfer allowance after its January reset before running the authorized supplemental release.
6. Incorporate external academic reviewers' corrections in their designated disciplines, rerun the relevant quality checks, and update the provisional disclosures/release records as appropriate.

## Release decision

Nova's API, current production catalogue, structured resource registration, automated assignment/file tests, and backup restore controls have substantial verification evidence. This audit does **not** certify an unconditional public launch: live frontend catalogue hydration, production learner upload acceptance, live support-notification delivery, specialist academic review, and the authorized supplemental release remain outstanding.
