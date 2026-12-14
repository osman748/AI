# Nova learning community: forum charter and moderation standard

**Status:** Governing policy and product standard. Core discussion functionality has since been implemented in the Nova API and web application. The feature-status register below distinguishes deployed behaviour from planned requirements; this document does not claim that every item in the full charter is already live.

## Implementation status — 14 December 2026

**Implemented in the current codebase**
- University Commons plus faculty spaces for Arts & Humanities, Business & Management, Computer Science, Engineering, Life Sciences & Biology, Mathematics, Physics, Chemistry, Physical Sciences and Social Sciences.
- Course discussion spaces generated from the published course catalogue (currently 68 published course records across nine disciplines, including five additional Year 7 Computer Science specialist studios).
- Authenticated directory, thread listing/search, thread creation, replies and thread detail.
- Versioned code-of-conduct acceptance recorded on the user account; creating a thread or reply is blocked until the current version is accepted.
- Private reports for threads and replies, an administrator moderation queue, and administrator actions to pin, lock or hide threads and hide replies.
- Learner submission of moderation appeals, administrator appeal review, recorded decisions and restoration when an appeal is overturned.
- Course forum access is restricted to learners with active/completed enrolment; instructors and administrators can access course spaces.
- API rate limiting, server-side role checks and audit events for policy acceptance and community actions.
- The complete student-facing discussion usage agreement and conduct policy is rendered inside Nova. Students do not need to visit GitHub to read or accept it.

**Not yet implemented; do not advertise as available**
- Learner editing/deletion of own posts and replies, reactions, bookmarks, mute/block controls, unread tracking and notification preferences.
- Dedicated private faculty planning/assessment spaces and delegated faculty-moderator permissions. Current moderation endpoints are administrator-only.
- Attachment uploads, advanced cross-forum search, and a formal retention/export interface.
- Full safeguarding, privacy and moderation operations staffing/processes. Policy publication alone does not create a staffed safety response.

**Operational note:** Faculty and course categories are provisioned by the API when the authenticated forum directory is first requested. The course list is refreshed during that provisioning path. A successful code build does not prove that every moderation or safeguarding process is staffed or legally approved.



## Community structure

1. **University Commons (all disciplines):** announcements, introductions, study groups, peer support, interdisciplinary questions, events and general social engagement.
2. **Faculty forums:** Arts & Humanities; Business & Management; Computer Science; Engineering; Life Sciences/Biology; Mathematics; Physical Sciences/Chemistry/Physics; Social Sciences; and any additional approved faculty.
3. **Course discussions:** a forum attached to each course, with topic threads linked to the relevant lesson/week.
4. **Faculty & teaching spaces:** instructor-only planning, assessment moderation and student-support discussions. These are private and must never be mixed with public student forums.
5. **Help and platform support:** account, accessibility and technical questions, with no public posting of passwords, API keys or private records.

A learner may read public faculty spaces without enrolment where appropriate; posting in restricted course spaces requires a valid account and course access. Faculty-only areas require instructor/admin permissions.

## Discussion features

- Threaded discussions with title, body, tags, faculty/course/lesson context and created/edited timestamps.
- Replies, quoting, reactions limited to respectful acknowledgement, bookmarks, follow/unfollow and unread indicators.
- Search and filters by faculty, course, topic, author and date.
- Pinned faculty announcements, accepted answers and instructor summaries.
- Report-post workflow with reason and optional private context.
- Moderation queue, audit trail, warning/lock/hide/remove actions and appeal route.
- Rate limits, spam protection, link warnings, content length limits and account-age controls.
- Accessible keyboard navigation, semantic headings, screen-reader labels, mobile layout and low-bandwidth mode.
- Privacy controls: display name, profile visibility and notifications; do not expose email addresses publicly.
- Export/retention policy and deletion process consistent with Nova's privacy notice and applicable law.

## Student code of conduct

Every user must agree before first posting:

1. Treat students, faculty and staff with courtesy. Critique claims, evidence and methods—not a person's identity, background or worth.
2. No harassment, bullying, threats, stalking, hate speech, discriminatory slurs, sexual harassment or targeted humiliation.
3. No doxxing, publishing private messages, personal contact details, student records, health information or identifying information without consent.
4. No impersonation, account sharing, credential requests, phishing, malware, scams or unauthorised advertising.
5. No spam, flooding, repetitive promotion, unrelated recruitment or commercial solicitation without written permission.
6. No plagiarism, contract cheating, sharing live assessment answers in prohibited contexts, fabricated references, falsified data or misrepresentation of AI-generated work.
7. Cite sources and distinguish fact, interpretation, opinion and uncertainty. Respect copyright; link to lawful sources rather than uploading pirated books or paid course materials.
8. Keep discussion relevant to the selected course or forum. Use the Commons for general conversation.
9. Disagree constructively: explain reasons, ask clarifying questions, acknowledge corrections and avoid personal attacks.
10. Follow faculty safety rules. Do not solicit or describe dangerous unsupervised experiments, clinical advice, illegal activity or unsafe engineering instructions.
11. Use English or the forum's declared language; translation and multilingual support are welcome. Do not ridicule language proficiency.
12. Report harmful content rather than retaliating. Do not organise pile-ons or public shaming.

## Academic discussion etiquette

A strong academic post states the question, relevant course/topic, what the learner has tried, evidence or source used, the exact point of confusion, and what kind of help is needed. Responders should explain reasoning and give hints before complete solutions where a task is formative. Instructors may designate assessment threads as read-only or restrict solution disclosure until a deadline.

## Moderation process and proportional sanctions

| Level | Typical response | Examples |
|---|---|---|
| 0 — Guidance | Friendly reminder or move post to correct forum | Off-topic post, unclear title, minor etiquette issue |
| 1 — Formal warning | Written warning and conduct reminder | Repeated disruption, disrespectful tone, low-level spam |
| 2 — Content action | Hide/remove content; temporary posting restriction | Personal attack, unauthorised promotional spam, repeated misinformation presented as fact |
| 3 — Suspension | Time-limited account suspension; preserve evidence | Harassment, repeated academic misconduct, impersonation, privacy violation |
| 4 — Serious escalation | Immediate restriction pending human review; preserve evidence and refer to appropriate authority where legally required | Credible threats, exploitation, doxxing, severe harassment, suspected criminal activity or imminent safety risk |

Moderation must be consistent, documented and proportionate. A report is an allegation, not proof. Give the affected user a reason and an appeal path unless doing so would increase risk or violate legal requirements. A moderator must disclose conflicts of interest. Serious safety reports require human review; automated systems may prioritise but must not be the sole basis for severe sanctions.

## Privacy, safety and safeguarding

- Collect the minimum personal data needed for account and moderation functions.
- Keep reporter identity and moderation notes private; restrict them to authorised moderators.
- Do not expose private faculty/student support conversations in public forums.
- Provide a clear route to report urgent safety concerns.
- Establish a retention schedule for reports, sanctions and audit events.
- Publish a privacy notice, acceptable-use policy and child/minor safeguarding policy before public launch.
- Never promise absolute confidentiality; explain legal and safety exceptions in the policy.

## Roles and permissions

- **Learner:** create, edit own post within a defined edit window, reply, react, report and block/mute users.
- **Faculty / instructor:** all learner actions; pin course guidance, mark accepted answers, lock course threads, moderate assigned courses and escalate reports.
- **Faculty moderator:** manage assigned faculty forums, review reports and apply documented sanctions.
- **Community moderator:** Commons and cross-faculty moderation.
- **Administrator:** role assignment, policy configuration, appeals oversight and audit review. Admin actions must be logged.

Use least privilege. A course instructor should not automatically receive access to private student account data or unrelated faculty spaces.

## Launch acceptance criteria

- Public Commons and at least one forum per faculty are discoverable from navigation.
- Course discussions are linked to course pages and lessons.
- Only authenticated users can post; public reading policy is explicit.
- Role checks are enforced server-side, not just hidden in the interface.
- Posts and reports are validated, rate-limited and audit logged.
- Users can report posts; moderators can review and resolve reports.
- Pinned threads, search, pagination and mobile/keyboard accessibility work.
- Privacy and conduct acceptance are recorded with policy version and timestamp.
- Automated tests cover unauthorised posting, role escalation, spam limits, reporting and moderation.
- Backups and retention/deletion procedures are documented.

## Implementation note

The forum is implemented as a persistent, authenticated feature in the Nova API and web application, with Prisma-backed categories, threads, replies, reports and appeals. The student-facing agreement is rendered in Nova and acceptance is versioned and enforced by the API. This implementation status must be kept current as features are added; the remaining items above must not be described as available until implemented, tested and operationally supported.
