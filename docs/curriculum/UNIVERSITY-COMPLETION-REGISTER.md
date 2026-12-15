# Nova university completion register

**Initial baseline:** 13 December 2026  
**Latest structural audit:** 15 December 2026  
**Branch:** `work/university-completion-audit`  
**Purpose:** execution register for turning the existing Nova learning platform and curriculum repository into a coherent, teachable, assessable, supportable multidisciplinary university-style institution. This is not an accreditation claim.

## 1. Release principle

Nova is not complete when a course title, resource link, lesson count, or completion button exists. A programme is academically ready only when its progression is coherent, its daily teaching is substantive and discipline-specific, its practical work is safe and reproducible, its assessments measure the stated outcomes, its resources are verified, and a qualified subject reviewer has approved the content. A platform feature is ready only after role, privacy, accessibility, failure and end-to-end acceptance tests pass.

Do not describe any programme as accredited, degree-awarding, professionally qualifying or equivalent to a named university award without formal recognition from the competent authority. Do not describe automated structural checks as academic peer review.

## 2. Programme coverage register

The intended scope is nine disciplines over seven years. The status below is an editorial triage based on repository structure and documented programme evidence, not a claim that every listed course has passed a content review.

| Discipline | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | Year 6 | Year 7 | Principal completion work |
|---|---|---|---|---|---|---|---|---|
| Computer Science & Software Engineering | Present — 20-day pathway | Present — 20-day pathway | Present — advanced systems sequence | Present — theory/compiler/GPU sequence | Present — software/backend sequence | Present — 100-section advanced systems/AI/security sequence | Present — 20-day common research/capstone core plus five separate 10-day specialist studios (select one) | Audit all 270 corpus sections for genuine instruction, worked examples, lesson-specific answer rationales, practical evidence, source accuracy and coherent prerequisites. Deepen practical work in Years 2, 4 and 5; verify advanced compute, security and research environments in Years 6–7. |
| Mathematical Sciences | Present — 20-day foundations | Present — 20-day daily curriculum | Present — 20-day teaching expansion; depth expanded and production-verified | Present — 20-day teaching expansion; depth expanded and production-verified | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Build full proof-based and applied sequences: algebra, analysis, multivariable calculus, linear algebra, ODE/PDE, probability, statistics, numerical analysis, optimisation and modelling. Provide derivations, problem sets, proof feedback and computational alternatives. |
| Physics | Present — 20-day foundations | Present — fields/waves/modern map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Develop calculus-based progression, experimental method, uncertainty/error propagation, electronics/instrumentation, computational physics and supervised lab specifications. Clearly distinguish simulations from physical experiments. |
| Engineering | Present — 23-day foundations | Present — systems/materials/design map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Separate mechanical, electrical/electronic, civil, chemical, biomedical and systems pathways. Add design calculations, drawings, CAD/CAE, test plans, standards, safety cases and validation evidence. |
| Chemistry | Present — 22-day foundations | Present — thermodynamics/mechanisms/analysis map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Add full general, analytical, organic, inorganic and physical chemistry sequences; spectroscopy, calibration, mechanisms, computational chemistry, risk assessments, waste handling and supervised wet-lab boundaries. |
| Biological Sciences | Present — 22-day foundations | Present — molecular/ecology/bioinformatics map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Add coherent cell, molecular, genetics, evolution, physiology, ecology and microbiology teaching; strengthen lab notebooks, statistics, data workflows, ethics and biosafety. No unsupervised hazardous biological work. |
| Arts & Humanities | Present — 21-day foundations | Present — interpretation/archives/public culture map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Separate history, philosophy, literature, languages, linguistics, religion, art/music/media and cultural studies into coherent pathways. Include close reading, historiography, argument, language progression, translation and creative portfolios. |
| Social Sciences | Present — 20-day foundations | Present — research design/policy/inference map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Distinguish sociology, psychology, economics, political science, geography and public policy; teach qualitative and quantitative methods, sampling, causal inference, ethics and policy evaluation. |
| Business & Management | Present — 20-day foundations | Present — finance/operations/strategy map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Build accounting-cycle and financial-statement instruction, economics, finance, marketing research, operations, strategy, HR, governance, analytics and Ghana-specific regulatory casework. |

**Interpretation (verified 14 December 2026):** The repository contains daily teaching sequences for all eight non-CS faculties across all seven years: Year 1 foundations (20–23 days), Year 2 daily curricula (20 days), and Years 3–7 teaching expansions (20 days each). This is structural coverage, not academic completion. Two-pass internal AI-assisted reviews are documented for non-CS Years 1–7 and CS Years 1–7; these are not external peer review. Mathematics Years 3 and 4 have been deepened and verified in production. All disciplines remain subject to lesson-level execution, source/edition/licence checks and qualified human subject review. Character count is a triage signal, not a substitute for instructional quality. The Year 7 Mathematics, Physics and Engineering files have had cross-discipline template contamination corrected; a regression guard now runs in the curriculum audit.

## 3. Required course and daily lesson acceptance

Every course must have:
- Course code/title, level, workload estimate, purpose, entry assumptions and explicit prerequisites.
- Three to five measurable course outcomes and a prerequisite-to-outcome progression map.
- At least 20 substantive daily lessons for a standard course; longer advanced sequences where the subject warrants it.
- A day-by-day sequence with the actual subject matter, not repeated generic prose or a list of headings.
- A teacher-led explanation from first principles, precise terminology, definitions, assumptions, examples and misconceptions.
- At least two worked examples where the topic supports them, showing intermediate reasoning/calculation.
- Guided practice with progressive hints and actionable feedback.
- Independent exercises at introductory, intermediate and challenge levels.
- A lesson-specific knowledge check with a keyed answer and rationale for each option or common misconception; retries and remediation.
- A discipline-appropriate practical: executable code/tests, proof, calculation, simulation, experiment, studio artefact, field protocol, source analysis, policy brief or business case.
- A transfer task and reflective prompt.
- Course-level cumulative mastery assessment, applied assignment/project and published marking rubric.
- Topic-specific readings and tools with exact chapter/section, edition/version, provider, stable URL, access model, licence/reuse status and verification date.
- Relevant safety, ethics, privacy, accessibility, local-context and uncertainty notes.

A lesson cannot pass merely by containing the words “example”, “assessment”, “practical” or “reference”. Reviewers must inspect whether the material actually teaches and assesses the stated outcome.

## 4. Cross-cutting academic audit

Run these audits separately for every discipline and every year:
1. **Progression:** prerequisites, concept order, appropriate depth, cumulative integration and no unexplained jumps.
2. **Instruction:** original teacher-led explanations, correct terminology, complete reasoning, discipline-specific worked examples and misconception handling.
3. **Practice:** scaffolded work, independent problems, authentic practicals, expected outputs, hints and feedback.
4. **Assessment:** unique lesson checks, correct keys, rationales, outcome coverage, transfer, cumulative mastery and transparent rubrics.
5. **Resources:** source authenticity, creator credibility, exact edition/section, recency, relevance, licence, price/access and lawful alternatives.
6. **Tools:** documented setup, supported devices, offline/low-bandwidth alternatives, safe sandboxing and reproducible outputs.
7. **Ethics and safety:** discipline-specific risk controls, consent, privacy, data provenance, copyright and responsible AI use.
8. **Inclusion:** mobile-first layouts, keyboard/screen-reader use, captions/transcripts, accessible documents, regional examples and affordable alternatives.
9. **Human review:** named qualified subject reviewer, date, version, rubric score, corrections and unresolved limitations.

Use the existing 0–4 quality rubric. Minimum release score: 24/32, with no zero for accuracy, assessment or ethics/safety. Automated tests can detect missing structure; they cannot certify truth, disciplinary validity or academic standard. Do not mark a programme “quality reviewed” until a qualified human reviewer has actually reviewed it.

## 5. Institutional capability register

| Institutional capability | Known repository/product evidence | Remaining acceptance work |
|---|---|---|
| Identity, accounts and roles | Learner authentication and role-based API authorization documented. | Verify registration, recovery, verification, least-privilege roles, session expiry, abuse controls and privacy notice in a real learner journey. MFA remains a future control. |
| Admissions and enrolment | Free faculty applications for all nine faculties, learner status tracking/withdrawal, administrator review and audited decisions. Acceptance activates published Year 1 enrolment (PR #140). Recorded eligibility/privacy consent, optional accessibility requests, verified-email submission/decision notices and a 30-day appeal with admin review are deployed (PR #148). Current self-paced policy has no fixed cohort seat cap. | Publish named admissions owners and an appeal reviewer-separation policy; add notification preferences and a waitlist only if a future cohort introduces a genuine capacity limit. Do not imply accredited admission. |
| Academic structure | Programme/course/lesson records exist; nine-discipline map is documented. | Reconcile all 9 × 7 year pathways with actual published courses, prerequisites, course outcomes, workload and progression rules. |
| Classroom and lesson delivery | Lesson navigation, saved progress and knowledge checks documented. | Test teaching sequence, resume position, accessible reading, mobile usability, feedback, retry/remediation and cross-device persistence. |
| Assessment and grading | Assignments, instructor grading, evidence review and mastery/certificate gating documented. | Verify rubrics, blind/moderated grading where appropriate, feedback history, appeals/corrections, grade calculations and assessment integrity. |
| Practical labs | Multiple CS simulators and browser-based Python/SQLite workspaces documented. | Verify safe isolation, deterministic tests, error handling, resource limits, accessibility, export/save behaviour and discipline-appropriate practical alternatives. |
| Library and research | Crossref/Semantic Scholar discovery, research notes and resource catalogues documented. | Turn resource lists into course-linked reading pathways with bibliographic verification, access/licence labels, free alternatives and stable-link checks. |
| Student records | Learner academic-record page and CSV export consolidate enrolments, published lesson completion, demonstrated mastery, quiz attempts, approved assignment grades and certificates. Admin record access is audit logged (PR #145). | Add record correction/appeal workflow, retention policy and registrar-approved academic statement format. This remains a Nova learning record, not an accredited transcript or external credit statement. |
| Faculty/instructor environment | Instructor authoring/review and grading documented. | Verify course authoring, draft/publish workflow, versioning, feedback, moderation, workload and role boundaries. |
| Forums and community | Commons/faculty/course forums, conduct acceptance, reporting and admin moderation documented. | Implement and test outstanding appeals, learner post edit/delete, reactions/bookmarks/mute/block, unread tracking, notifications, delegated moderators, attachments and advanced search. Staff and safeguarding processes must be real before public claims. |
| Student support | Persistent private support tickets, learner history/replies, admin triage, status/priority controls, staff assignment and instructor-assigned queue are deployed (PR #146). Internal notes are hidden from learners and assigned instructors. | Staff the queue, publish named service owners and verify response-time performance. Email forwarding is optional and remains unconfigured; in-platform ticket storage and replies work without it. |
| Certificates and credentials | Platform completion records and mastery gates documented. | Verify certificate integrity and public verification without implying academic credit, professional licence or accreditation. |
| Privacy and security | Ownership checks, private API-proxied file handling and storage checks documented. | Complete threat model, security tests, data minimisation, retention/deletion, backup/restore, incident response and privacy compliance review. |
| Email and notifications | Production readiness reports emailConfigured=true and supportForwardingConfigured=false. Admissions notices are sent only to verified email addresses when delivery is configured; in-platform status remains authoritative. Persistent support tickets do not depend on external forwarding. | Add learner notification preferences, delivery/bounce observability and abuse-safe templates. Configure a Nova-owned support destination only if external support forwarding is wanted. Never redirect learner support to an unapproved personal inbox or place secrets in source control/chat. |
| Operations and resilience | Render API/web and Neon database are connected; current API is on Render free plan. | Test backup restoration, monitoring/alerting, dependency remediation, migrations, rollback, storage backups, uptime/sleep behaviour and capacity. Free-tier limitations must be explicit. |
| Governance and quality | Academic quality, teaching quality, benchmark, resource and forum policies exist. | Assign accountable owners, change control, review calendar, incident/appeal logs, versioned policies and independent subject review. |

## 6. Prioritised execution sequence

### P0 — Establish trustworthy baseline
- Capture main-branch commit, service deployments, health status, database migration state and current published course inventory.
- Generate a machine-readable inventory: discipline × year × course × lesson, including lesson length, outcomes, worked examples, practice, checks, practicals, references and publication state.
- Reconcile repository files with seeded database records and live catalogue; flag orphaned, duplicate, missing and generic-template content.
- Keep production data safe: no destructive migrations, resets, bulk overwrites or credential changes without backup and explicit review.

### P1 — Complete Computer Science to the academic release gate
- Review all seven years, not only section counts.
- Prioritise Year 1 and 2 foundations, Year 3–5 day-level practical depth, Year 6 advanced specialisation and Year 7 thesis/capstone evidence.
- Verify every assessment key, rationale, practical instruction, source and software version.
- Run build, API, database, learner journey, accessibility and deployed smoke tests.
- Record a human-review queue; do not self-certify as peer-reviewed.

### P2 — Complete curriculum expansion; close the academic release gate
The curriculum expansion phase is present across nine disciplines and seven year levels. Production inventory: 68 published course records (56 non-CS faculty year courses plus 12 CS courses, including five Year 7 specialist studios) and 1,398 published lesson sections attached to published courses. Computer Science contributes 270 sections across its seven-year common pathway and specialist options. A further 70 published lesson rows remain attached to an unpublished historical CS course and are not part of the live catalogue. The expansion work is covered by the merged Year 1–2, Year 3–4 and Year 5–7 curriculum reviews and continuous CI audits (PRs #123, #122 and #130). Internal review records use two passes for structure/teaching quality and technical/source/safety/assessment concerns. This is AI-assisted editorial and automated quality assurance, not qualified external academic peer review.
The remaining P2 work is evidence verification and formal subject review, not adding course headings or inflating lesson counts:
- Execute code and reproducible labs in clean environments; independently recompute mathematical and scientific examples; validate every quiz key, rubric and answer rationale.
- Verify every assigned source at lesson level: exact title, edition/version, chapter/section, stable URL, access date, access cost, licence/reuse conditions and a genuinely free alternative.
- Validate the implemented course-level progression graph and manually map individual lesson dependencies across all seven years, including Java/C bridges and cycle checks. Do not add new enrolment gates until qualified CS educators approve the lesson-level map.
- Complete accessibility review of equations, diagrams, tables, media, keyboard navigation, captions and screen-reader alternatives.
- Obtain named qualified subject reviewers for each discipline, plus appropriate laboratory-safety, research-ethics and community/rights-holder approvals where relevant. Record reviewer, date, scope, score, corrections and unresolved issues.
- Do not label a programme faculty-approved, accredited, professionally qualifying or degree-equivalent until the competent human/institutional authority has formally approved it.

### P3 — Close university operations gaps
- Admissions applications, administrator decisions and Year 1 activation are implemented (PR #140); complete eligibility/consent guidance, decision notices, capacity policy and appeals. Learner academic record/CSV and private support ticket workflow are implemented (PRs #145–146); complete record correction/retention policy, named support staffing, faculty authoring/review, forum appeals and delegated moderation controls.
- Finish private file learner acceptance tests and storage backup/restore.
- Verify sender-domain and learner notification flows. In-platform support ticketing is live; external support forwarding remains unconfigured and is optional.
- Complete security, privacy, accessibility, safeguarding and incident-response reviews.
- Add monitoring, dependency updates, deploy rollback and sustainable capacity planning.

### P4 — Release governance
- Maintain a versioned evidence record for every programme and platform release.
- Publish only capabilities that have passed user acceptance.
- State known limits, required equipment, paid-resource costs, local regulatory boundaries and unresolved issues.
- Require qualified human academic review for content claims and relevant legal/security review for institutional operations.

## 7. Minimum evidence required to close a task

A task is closed only when the register links to:
- The changed source file(s) and commit.
- The exact automated test command and passing result, where applicable.
- A real end-to-end or deployed acceptance result for user-facing features.
- Resource verification evidence for bibliographic/access/licence claims.
- Reviewer identity, date and scope for subject-matter review.
- Remaining risks, exceptions and rollback notes.

## 8. Known limitations after the 14 December 2026 audit

- Repository presence, course counts and successful imports do not prove teaching quality.
- All eight additional faculties now have daily teaching sequences across all seven years: 56 published courses and 1,128 instructional sections. Year 1–2, Year 3–4 and Year 5–7 teaching expansions have merged internal review and CI quality gates (PRs #123, #122 and #130). These are AI-assisted and automated checks, not qualified external peer review. Lesson-by-lesson technical execution, answer-key verification, source/licence validation, accessibility and qualified human subject review remain release gates. None of the 56 non-CS discipline-year combinations should be labelled academically complete solely because 20-day files exist.
- Computer Science remains the first programme benchmark, but its 270 corpus sections still require substantive academic review and content corrections.
- Forum implementation has a documented list of missing learner and delegated-moderation capabilities.
- Render free-tier hosting may sleep and is not a public-scale capacity guarantee.
- A platform certificate is a completion record, not an accredited qualification.
- Simulation is not equivalent to supervised physical laboratory, clinical, field or safety-critical engineering experience.

## 9. Governing documents

- [Academic quality review](./ACADEMIC-QUALITY-REVIEW.md)

- [CS two-pass academic review](./CS-TWO-PASS-ACADEMIC-REVIEW.md) — AI-assisted review of Years 1–7, findings, corrections and remaining release blockers.
- [CS lesson verification register](./CS-LESSON-VERIFICATION-REGISTER.md) — 270-section execution ledger and prerequisite map; tests and human sign-offs remain pending.
- [Year 7 common research and capstone core](../../lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md) — required 20-day spine for every specialist track.
- [Teaching quality standard](../TEACHING-QUALITY-STANDARD.md)
- [Programme map](./PROGRAMME-MAP.md)
- [Discipline benchmark and gap register](./DISCIPLINE-BENCHMARK-AND-GAP-REGISTER.md)
- [Open resource catalogue](./OPEN-RESOURCE-CATALOGUE.md)
- [Multidisciplinary resource map](./MULTIDISCIPLINARY-RESOURCE-MAP.md)
- [Forum charter and moderation standard](../community/FORUM-CHARTER-AND-MODERATION.md)






### Forum moderation appeals — production update
- PR #150 adds one appeal per hidden thread or reply, author-only access to their own hidden content, learner appeal history and an administrator review queue.
- Moderators must provide a reasoned decision note. Upholding keeps the content hidden; overturning restores it. Appeal submission and decision are audit logged.
- Production migration `202612140009_forum_appeals` applied successfully. The appeal table is empty until a moderation appeal is submitted.
- Existing administrator-only moderation remains in place. Category-scoped delegation to instructors is the next governance task; do not grant global administrator privileges to achieve it.

### Admissions consent, notices and appeals — production update
- PR #148 adds required eligibility/privacy acknowledgement timestamps and notice version, optional accessibility requests, and explicit open-entry/non-accreditation guidance.
- One appeal may be submitted within 30 calendar days after a declined decision. Administrators record a reasoned outcome; an overturned appeal reopens the application for fresh review and does not automatically accept it.
- Submission and decision email notices are attempted only for verified email addresses when delivery is configured. The learner's in-platform application status remains authoritative.
- Production migration `202612140008_admissions_consent_appeals` applied successfully. The appeal table is empty until a learner submits an appeal.
- Current self-paced learning policy has no fixed cohort seat cap. If future cohort capacity is constrained, publish a waitlist policy before imposing limits.

### Academic review status and release limitation
- Internal two-pass AI-assisted reviews are recorded for Year 1 foundations, Year 2 interdisciplinary courses, Years 3–4 faculties, Years 5–7 faculties and the Computer Science pathway.
- These reviews and CI audits are not external peer review. The CS review remains explicitly **NOT APPROVED** for academic release: exact source/version verification for the remaining 250 CS sections, lesson-level answer-key execution and qualified human subject review remain outstanding.
- Non-CS programmes also require qualified human subject review, source/licence verification and practical safety/ethics approval where applicable. Do not label any pathway academically complete or accredited based only on automated checks.

### Academic records and student support — implementation update
- PR #145 adds learner academic record JSON/CSV, course and assessment history, certificates and an administrator-only audit-logged record view. The interface explicitly states that this is not an accredited transcript.
- PR #146 adds persistent support tickets, public threaded replies, administrator triage, status/priority/assignment, assigned-instructor queues and private internal notes. Legacy support-request audit events are migrated into ticket history where present.
- Production migration `202612140007_support_ticket_workflow` completed successfully. No legacy support requests existed at migration time; the new ticket tables start empty.
- External support email forwarding remains unconfigured. The in-platform queue is the primary durable support channel and does not depend on email forwarding.
- The interface proposes two-working-day acknowledgement and five-working-day update targets; these are service targets, not verified staffing or guaranteed performance.

### Prerequisite readiness implementation — in progress
- Added a normalized course prerequisite model, a migration that derives preceding-year links for each published faculty pathway, and explicit Year 7 CS studio links to Year 6 and the shared core.
- The shared-core prerequisite is the only graph edge marked as enforced, matching the existing specialist-enrolment policy. All ordinary year progression remains non-blocking.
- Added an authenticated readiness endpoint and learner classroom panel with prerequisite status, rationale, mastery counts and remediation guidance.
- Production course inventory supports 48 non-CS year-to-year links, six CS common-pathway links and ten Year 7 studio links (64 edges total).
- Release remains pending CI, deployed acceptance and lesson-level dependency/qualified educator review. This course-level graph must not be represented as a fully validated 270-lesson dependency graph.

## 10. Verified remediation progress — 14 December 2026

### Seven-year multidisciplinary curriculum expansion
- Merged curriculum work covers Year 1–2 (PR #123), Year 3–4 (PR #122) and Year 5–7 (PR #130) across all eight additional faculties.
- Production inventory: 68 published courses and 1,398 lesson sections linked to published courses across nine disciplines; the eight additional faculties account for 56 courses and 1,128 sections, while Computer Science accounts for 12 courses and 270 live sections. A separate query found 70 published lesson rows attached to an unpublished historical course; they are excluded from the live catalogue and must remain historical until deliberately reconciled.
- The curriculum quality gates include two internal review passes, lesson-structure and depth checks, evidence/deliverable requirements, HTTPS source checks, placeholder detection and applied-science safety framing.
- These checks do not establish external peer review, complete technical execution, source/licence validity, accessibility compliance or accreditation. Qualified subject review and evidence-level verification remain outstanding.

### Mathematics depth remediation
- Year 3: 20 production lesson records; minimum body length 2,373 characters; maximum 3,178.
- Year 4: 20 production lesson records; minimum body length 2,412 characters; maximum 3,201.
- The importer-visible depth audit now mirrors the production parser and enforces 20 sections and a 2,300-character minimum for both courses.
- Both courses have two-pass internal review addenda. External lecturer review, exercise-key verification and accessibility review remain outstanding.

### Year 7 discipline-alignment correction
- Mathematics, Physics and Engineering each have 20 production lesson records.
- Production database checks found zero occurrences of the identified Chemistry-template contamination phrases in those three pathways.
- Internal review records explicitly retain the need for qualified subject and safety review.

### Production import and deployment
- Latest verified import: 1,398 detailed instructional sections across 68 published courses. Seventy additional published lesson rows are attached to an unpublished historical course and are not included in the live course inventory.
- Production curriculum audit passed for seven years across nine disciplines, with at least 20 lessons, lesson-linked checks, a course mastery quiz and an assignment per published course.
- The existing Render API build filter now watches `lessons/**`, so curriculum-only commits trigger the API import path. The web service watches its frontend source separately.

**Release boundary:** These checks establish repository structure, importer visibility and production database consistency. They do not establish external academic accreditation, degree equivalence, qualified lecturer approval or permission to conduct hazardous practical work.


## 11. Verified continuation update — 15 December 2026

### Language and digital-forensics pilot
- PR #152 adds 20-session French A1-aligned, Modern Standard Arabic, Standard Mandarin and Computer Science Digital Forensics pathways. All four are supplemental and remain unpublished.
- The importer explicitly forces these four courses, their lessons, lesson quizzes, course mastery quizzes and assignments to unpublished state on reruns.
- The course-wide mastery checks now have six subject-specific questions each. The static audit checks distinct prompts, answer keys, explanations and distractor arrays; the course-assessment audit also checks prompt/option uniqueness, answer-key presence and rationale length in the existing 40 course packs.
- The Mandarin curriculum's generic/broken resource references were replaced with verified MIT 21G.101 Chinese I, Yale CHNS 1100/1200 and Yale Chinese Listening Practice. This is a sampled resource check, not full lesson-by-lesson licensing approval.
- Digital Forensics Case 01 remains a 16-event synthetic structured-log correlation exercise. Cases 02–03 remain paper tabletop exercises. No specialist disk, memory, mobile, malware, cloud or PCAP practical is represented as supplied.

### University-wide practical and student-support capability
- Added [practical lab inventory and release gates](../academic-reviews/NOVA-PRACTICAL-LAB-INVENTORY-AND-RELEASE-GATES-2026-12-15.md). It records current interactive Computer Science components and distinguishes them from proposed or simulation-only activities across the other faculties. The inventory is not proof of validated lab delivery.
- Added [student success, advising and career framework](../academic-reviews/NOVA-STUDENT-SUCCESS-ADVISING-AND-CAREER-FRAMEWORK-2026-12-15.md). It specifies the learner journey, advising, remediation, privacy, records correction, support, appeals, safeguarding and career services. Real staffing, service capacity and legal/safeguarding approvals remain outstanding.

### Independent reviewer recruitment and email verification
- Thirteen outreach messages have Gmail Sent records. One original address, `info@ciug.edu.gh`, returned SMTP 5.1.2 / DNS NXDOMAIN and was not delivered.
- Follow-up referral messages were sent to the University of Ghana School of Languages (`languages@ug.edu.gh`) and Confucius Institute at UCC (`confuciusinstitute@ucc.edu.gh`). Twelve messages have no returned delivery-failure notice as of this review. No responses or reviewer acceptances have been received.
- See [independent reviewer outreach register](../academic-reviews/NOVA-INDEPENDENT-REVIEWER-OUTREACH-REGISTER.md) for contacts, evidence, scope and status.

### Current automated evidence
- Comprehensive verification passed: https://github.com/osman748/AI/actions/runs/49453951459
- Curriculum quality passed: https://github.com/osman748/AI/actions/runs/49453951469
- Platform CI passed, including Prisma validation, migration/import/audit, backend build/policy/smoke, synthetic encrypted backup/restore, frontend build/E2E and deployed-service smoke: https://github.com/osman748/AI/actions/runs/49453951479
- These PR-head results are historical pre-merge evidence. PR #152 was subsequently merged to `main` on 15 December 2026 as squash commit `14738a17ec923cceeb497510ca16ea47f311292c`.

### Remaining release gates
- Qualified educator review for French, MSA Arabic and Standard Mandarin.
- Practising forensic examiner review and future specialist lab validation.
- Jurisdiction-aware privacy, legal and safeguarding review.
- Manual accessibility review, including screen readers, keyboard, mobile and Arabic bidirectional text.
- Rights-cleared and human-reviewed audio/transcripts.
- Qualified human review of the existing nine-faculty curriculum, lesson-level assessment keys, resource fit/licences and physical/practical safety.
- Real named student-support/advising/safeguarding staff and measured service capacity.
- Production encrypted backup configuration and a successful disposable restore drill; CI synthetic backup/restore is not production backup evidence.
- Final exact-head CI, staging/deployment checks and explicit owner release approval.

**Decision:** Internal engineering and editorial progress is recorded; no new pathway is approved for public release, no external reviewer has signed off, and no claim of accreditation or degree-awarding authority is permitted.


### Post-merge deployment verification — 15 December 2026

- PR #152 is closed and merged into `main` as `14738a17ec923cceeb497510ca16ea47f311292c`.
- Post-merge GitHub Actions: `Nova platform CI` and `Nova curriculum quality` both completed successfully for the merge commit.
- Render frontend deployment for the merge commit is live.
- Render API deployment is live. Production startup logs show migrations/import/audit completed, 68 published courses checked, the seven-year/nine-discipline curriculum audit passed, private object-storage write/head/read/delete verification passed, discussion spaces initialized, and the API listening on port 10000. Render marked the API deploy `live` at 04:30:05 UTC.
- The production import reports 1,478 detailed instructional sections and synchronizes 64 course-prerequisite edges. This is structural import evidence, not a substitute for lesson-level dependency or academic verification.
- A read-only Neon production query on project `wandering-rice-17424128`, branch `production` (`br-royal-credit-bdpabqd1`) confirmed 68 published courses, 1,398 published lesson rows attached to those courses, four unpublished pilot courses, 64 prerequisite edges and 21 successfully applied Prisma migrations.
- The same read-only query confirmed that each of the four supplemental pilots has 20 lessons, 21 quizzes and one assignment; all four courses are unpublished, all 80 lessons are unpublished, and all 84 quizzes and four assignments are unpublished. This verifies the importer release gate in the production database without exposing the pilots to learners.
- Render's subsequent deploy listing confirmed the API deployment status as `live`; the earlier `update_in_progress` response was stale.
- Production encrypted backup remains unverified until the repository variable `NOVA_BACKUP_ENABLED=true` is confirmed, the scheduled/manual workflow creates an encrypted production artifact, and that artifact is restored to a disposable target.
- The merged language and digital-forensics supplemental courses remain gated unpublished pending external educator/practitioner and related release approvals.


### Production database operational check — 15 December 2026

- Post-merge GitHub Platform CI completed successfully: backend build, Prisma validation/migrations, curriculum import/audit, API policy/smoke tests, synthetic encrypted archive/isolated restore, frontend build and Playwright E2E all passed. The frontend E2E run reported 34 passed tests; backend and frontend `npm audit` each reported zero known vulnerabilities at that run.
- The deployed-service smoke job passed its checks for API readiness (database connection and verified private storage), OpenAPI resource contract, public course catalogue/details and unauthenticated rejection of instructor-only resource operations.
- Read-only Neon recursive prerequisite-graph validation found 64 edges, zero dangling references, zero self-edges and zero cycle paths. This validates the current course-level graph only; it does not validate all lesson-level dependencies.
- Read-only Neon inspection of the confirmed production project/branch found no queries running longer than five minutes and no held locks at the time of inspection.
- Autovacuum statistics showed recent automatic vacuum activity on the larger curriculum tables; no manual vacuum or destructive maintenance was run.
- The production branch is currently not protected. An attempt to enable Neon branch protection was rejected because the current plan does not include that feature. Do not imply production branch deletion/reset protection is enabled.
- The production project's point-in-time history retention is 21,600 seconds (six hours). This is not a durable backup. The separate encrypted GitHub Actions production backup and disposable restore drill remain outstanding.


### Additional production relational-integrity check — 15 December 2026

A second read-only production query checked relational integrity across learner activity records:

- Published lessons without a published lesson-linked quiz: **0**.
- Orphan enrolments referencing a missing learner or course: **0**.
- Orphan quiz attempts referencing a missing learner or quiz: **0**.
- Orphan lesson-mastery records referencing a missing learner or lesson: **0**.
- Orphan assignment submissions referencing a missing learner or assignment: **0**.

These are point-in-time integrity checks. They do not establish that learner-facing content, grading decisions or individual student records are academically correct.


### Further operational engineering work — 15 December 2026

- Physics workspace input validation was corrected and merged through PR #153 (merge commit `0a2c02659da227d607d05107ea23ac76158da26d`). The seven models now reject blank/non-finite inputs and invalid physical domains, including zero frequency, zero resistance, non-positive mass/gravity and negative depth/drop. The new Playwright regression test passed.
- Post-correction Platform CI passed: curriculum quality, backend validation/migrations/import/audit, policy tests, smoke tests, synthetic encrypted archive/restore, frontend build and the full 35-test Playwright suite; deployed-service smoke passed.
- Comprehensive verification passed for the same code head, including the curriculum, language/forensics and supplied synthetic-parser checks.
- Production encrypted backup workflow was made automatic and merged through PR #154. Its first live production run completed successfully (GitHub Actions run `49465547133`) and uploaded encrypted artifact `nova-20261215T044551Z.dump.gpg` (1,993,669 bytes; SHA-256 `8762c1d8520a6b802a8ffa38362952d513d6824e972ff8b74b4d8569b75227f4`; retention through 14 January 2027). The workflow's production dump, GPG encryption, decryption, archive listing and upload all succeeded.
- A further change is under review in PR #155 to restore each actual production dump into an ephemeral PostgreSQL 18 service and verify core table counts before artifact upload. Until that drill passes, do not describe production restore recovery as fully proven.


### Backup, recovery and service monitoring completion — 15 December 2026

- PR #154 removed the silent backup-disable gate, added workflow-change-triggered runs and serialized weekly production backups.
- PR #155 added an ephemeral PostgreSQL 18.7 restore of the actual production dump before upload. The production database is read-only during the job; the restore service is destroyed at completion.
- PR #156 increased encrypted artifact retention to 90 days and records restored counts for curriculum and learner records.
- Latest production backup run [49466341506](https://github.com/osman748/AI/actions/runs/49466341506) passed. Encrypted artifact nova-20261215T045201Z.dump.gpg, 1,993,665 bytes, expires 15 March 2027. Artifact SHA-256: 1fcbe46f301829defd209e4404d6186c9cec49892b1c2419b5eefee6db63bcce.
- Actual production dump restored successfully to disposable PostgreSQL 18.7. Restored counts: Course 73, Lesson 1,548, Quiz 1,621, Assignment 73, User 1, Enrollment 1, LessonProgress 4, QuizAttempt 1, Submission 0. The counts matched the live production database read-only query at the time of the check.
- PR #157 and #158 added a daily public uptime monitor and immediate workflow-change trigger. The first run [49466643059](https://github.com/osman748/AI/actions/runs/49466643059) passed: frontend HTTP 200, API readiness/database connected, catalogue HTTP 200 with 68 published courses across nine disciplines, OpenAPI HTTP 200, and private storage verified.
- Physics workspace validation correction merged as PR #153 and is deployed on the frontend. Platform CI and comprehensive verification both passed at the corrected head; Playwright now reports 35 passing tests, including the new physics domain-validation regression.


## 12. Connectivity and additional programme expansion — 15 December 2026

### Physical facility connectivity

- Added `docs/CONNECTIVITY-AND-PHYSICAL-FACILITIES-PARTNERSHIP-PLAN.md` with the distributed local-host model, global learner matching, safety and due-diligence requirements, partnership lifecycle, cost controls and Ghana pilot priorities.
- Sent eleven department-specific practical-learning collaboration enquiries to KNUST (Physics, Chemistry, Biochemistry & Biotechnology, Civil and Geo Engineering, Electrical and Computer Engineering, Mechanical Engineering, Chemical Engineering) and University of Ghana (School of Arts, School of Social Sciences, University of Ghana Business School).
- The exact recipients and Gmail message IDs are in `docs/academic-reviews/NOVA-PHYSICAL-PRACTICAL-PARTNER-OUTREACH-REGISTER-2026-12-15.md`. All eleven are recorded as sent and awaiting response. No partnership, free access, placement capacity or host approval is confirmed.
- Kumasi Technical University, UCC, UDS, CSIR institutes, aviation organisations and specialist science facilities remain follow-up leads; their current official contact routes must be verified before outreach.

### Programme-based learning and student innovation

- Added `docs/NOVA-PROGRAMME-BASED-LEARNING-AND-STUDENT-INNOVATION-FRAMEWORK.md`. It defines a programme as a sequenced academic journey with outcomes, prerequisites, classroom teaching, assessment, practical work, portfolio and capstone, not a list of unrelated courses.
- Added a cross-disciplinary innovation and enterprise spine, with student outputs and realistic livelihood routes. It explicitly avoids guarantees of employment, income, clients or business success.
- The student-facing programme page now uses a school selector and year-by-year progression map instead of the former catalogue-style grid. Course and lesson details remain in the classroom.

### Agriculture and advanced applied specialisations

- Added `curricula/agriculture/AGRICULTURE-AND-FOOD-SYSTEMS-SEVEN-YEAR-PROGRAMME.md`: a seven-year, 140-session blueprint covering crop science, soil health, livestock, agricultural engineering, food science, post-harvest, agribusiness, climate resilience, research and five specialist studios.
- Agriculture & Food Systems is a **proposed tenth school**. It is not yet imported into the production database, not a published programme and not externally reviewed.
- Added `curricula/specialisations/ADVANCED-APPLIED-SCIENCE-AND-ENGINEERING-PATHWAYS.md` with 20-session blueprints for quantum mechanics/materials/devices; semiconductor physics, digital IC design and VLSI; advanced mechanical systems/aerospace/aerodynamics; and civil engineering/construction/infrastructure.
- The existing programme map already includes advanced quantum systems within Physics and advanced engineering subjects. These new specialist blueprints deepen and connect those topics; they are not yet published course packages or professional qualifications.
- The programme page identifies these as blueprints in development and does not imply course completion or external approval.

### Focused interface and accessibility preferences

- Added `docs/NOVA-ACCESSIBILITY-MULTILINGUAL-AND-FOCUSED-INTERFACE-STANDARD.md`.
- Added focused student destinations for Schools & Programmes, Practical Learning, Projects & Portfolio, Careers & Enterprise, Mentors & Alumni and Accessibility.
- Added initial light/dark/high-contrast appearance preferences, saved interface-language preference and reduced-motion preference. Interface-language selection is not full translation; accessibility controls are not a WCAG certification.
- Sign-language curriculum and signing assets remain dependent on Deaf-led local partnerships and human review. Ghanaian Sign Language, BSL and ASL must not be treated as interchangeable.

### Branch and release status

- Implementation is isolated on branch `nova-connectivity-institutional-learning` in draft PR #188.
- The pull request triggered Nova platform CI and CodeQL. At the time of this update, workflows were still running; no pass is claimed until their final conclusions are checked.
- No merge, production deployment, database import, facility payment, paid service activation, legal commitment or placement promise has been made.
- Remaining gates include successful full CI/E2E, manual responsive and accessibility testing, qualified curriculum review, official contact verification for additional partners, institutional replies, facility due diligence and written agreements, course-level authoring/import for the new blueprints, and the normal release approval process.


## 13. Governance, staff, alumni, funding and registration preparation — 15 December 2026

- Added `docs/governance/NOVA-GOVERNANCE-AND-REGULATORY-STAFF-CHARTER.md`, defining a proposed Governing Board, Academic Board, School Boards, Student/Community Council and operational, academic, legal, privacy, security, safeguarding, accessibility, safety, ethics, finance, registrar, support and partnership roles.
- Added `docs/governance/NOVA-LECTURER-AND-INSTRUCTOR-ONBOARDING-PACK.md` with qualification verification, role scope, teaching quality, assessment, practical supervision, safeguarding, privacy, platform access and onboarding sequence.
- Added `docs/governance/NOVA-STAFF-AND-LECTURER-RECRUITMENT-REGISTER.md`. It records the recruitment waves and deliberately contains no invented candidates or appointments. Existing reviewer invitations are not lecturer appointments.
- Added `docs/governance/NOVA-ALUMNI-AND-MENTORSHIP-ENGAGEMENT-FRAMEWORK.md`. Nova has no graduating cohort yet; it distinguishes future Nova alumni from external university alumni and professional mentors, and requires vetting and safeguarding.
- Added `docs/governance/NOVA-FUNDING-AND-STUDENT-SCHOLARSHIP-POLICY.md` and `docs/governance/NOVA-OPERATIONAL-FUNDING-AND-SCHOLARSHIP-PROSPECT-REGISTER.md`. These define operational funding priorities, access bursaries, devices, data, disability access, practical travel, equipment and student project support. No grant, donation or scholarship fund is confirmed; no money is requested or disbursed.
- Added `docs/governance/NOVA-GHANA-LEGAL-AND-EDUCATION-REGISTRATION-READINESS.md`, distinguishing legal entity formation from GTEC institutional/programme accreditation and setting a sequence for legal counsel, regulator guidance, academic review, governance, facilities and evidence preparation.
- Registration is intentionally **not submitted**: the user specified that formal registration should follow completion of external reviewer work. The legal document is preparation only and does not authorise fees, filings, entity formation or use of accredited-university claims.
- Recruitment and funding outreach are not represented as completed. Actual appointments require candidate consent, verified qualifications, safeguarding and written terms. Grant applications require verified open calls, applicant eligibility, a lawful entity and explicit approval.


### Recruitment and fundraising preparation

- Added a lecturer/mentor call-for-interest draft and an operational support funding case statement under `docs/governance/`. Both are explicitly marked not yet open / not a grant application; a privacy-reviewed application channel, legal applicant status, verified funder call and approved budget are prerequisites.
- No lecturer, tutor, mentor, governance officer or regulator has been appointed through this work. No grant, scholarship, donation or funding request has been submitted.


### Practical partnership operating controls

- Added a host-facility MOU template and activity-specific due-diligence checklist under `docs/partnerships/`. Both are draft tools only; legal review, verified host authority, safety/insurance/privacy/accessibility review and written approval are required before any student placement.

- Added an operating-budget and scholarship-scoring template. It separates the $0 baseline from funded scenarios and prevents applications or awards from opening before funds, eligibility and controls are confirmed.

- Added a 20-session professional language and AI-era communication blueprint covering business communication, negotiation, translation technology, AI quality evaluation, localisation, confidentiality, copyright and human review. It is visible as a clearly provisional item in the Language Centre; it is not yet a published course or externally reviewed.

- Added a student-facing Scholarships and Student Aid page. It accurately states that no scholarship fund or award is confirmed and no applications are open; it describes proposed access-aid categories without collecting sensitive personal data.

- Removed premature “NOVA UNIVERSITY” and catalogue wording from the Language Centre interface; the current public-facing language now describes Nova as a cross-faculty learning platform and keeps pilot pathways closed pending qualified educator review.

- The Practical Learning page now displays the two initial Ghana outreach institutions and the 11 departments/units contacted, with explicit pending status and no placement promise.


### Global practical-learning network — 15 December 2026

- Expanded the practical-facility model from Ghana-first outreach to a global federated local-host network. Learners are intended to be matched to approved facilities near their own location, not required to travel to Ghana.
- Sent 17 global enquiries to international networks and regional institutions across North America, Europe, Latin America, Africa/global TVET, India and Singapore, and Australia. The exact recipient list and Gmail message IDs are in `docs/partnerships/NOVA-GLOBAL-PRACTICAL-LEARNING-NETWORK-OUTREACH-REGISTER.md`.
- Added global facility discovery directories and a student-facing directory on the Practical Learning page.
- Defined five practical delivery modes: local in-person host, remote real equipment, supervised home kit, validated simulation, and supervised field/community practice. The academic board must specify which mode satisfies each learning outcome.
- No global response, acceptance or signed partnership is recorded yet. No free access, capacity, accreditation or placement is promised. No paid facility or service is authorised.
