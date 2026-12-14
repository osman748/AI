# Nova university completion register

**Initial baseline:** 13 December 2026  
**Latest structural audit:** 14 December 2026  
**Branch:** `work/university-completion-audit`  
**Purpose:** execution register for turning the existing Nova learning platform and curriculum repository into a coherent, teachable, assessable, supportable multidisciplinary university-style institution. This is not an accreditation claim.

## 1. Release principle

Nova is not complete when a course title, resource link, lesson count, or completion button exists. A programme is academically ready only when its progression is coherent, its daily teaching is substantive and discipline-specific, its practical work is safe and reproducible, its assessments measure the stated outcomes, its resources are verified, and a qualified subject reviewer has approved the content. A platform feature is ready only after role, privacy, accessibility, failure and end-to-end acceptance tests pass.

Do not describe any programme as accredited, degree-awarding, professionally qualifying or equivalent to a named university award without formal recognition from the competent authority. Do not describe automated structural checks as academic peer review.

## 2. Programme coverage register

The intended scope is nine disciplines over seven years. The status below is an editorial triage based on repository structure and documented programme evidence, not a claim that every listed course has passed a content review.

| Discipline | Year 1 | Year 2 | Year 3 | Year 4 | Year 5 | Year 6 | Year 7 | Principal completion work |
|---|---|---|---|---|---|---|---|---|
| Computer Science & Software Engineering | Present — 20-day pathway | Present — 20-day pathway | Present — advanced systems sequence | Present — theory/compiler/GPU sequence | Present — software/backend sequence | Present — extended advanced sequence | Present — 20-day common research/capstone core plus one 10-day specialist studio choice | Audit all 270 corpus sections for genuine instruction, worked examples, lesson-specific answer rationales, practical evidence, source accuracy and coherent prerequisites. Deepen practical work in Years 2, 4 and 5; verify advanced compute, security and research environments in Years 6–7. |
| Mathematical Sciences | Present — 20-day foundations | Present — 20-day daily curriculum | Present — 20-day teaching expansion; depth expanded and production-verified | Present — 20-day teaching expansion; depth expanded and production-verified | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Build full proof-based and applied sequences: algebra, analysis, multivariable calculus, linear algebra, ODE/PDE, probability, statistics, numerical analysis, optimisation and modelling. Provide derivations, problem sets, proof feedback and computational alternatives. |
| Physics | Present — 20-day foundations | Present — fields/waves/modern map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Develop calculus-based progression, experimental method, uncertainty/error propagation, electronics/instrumentation, computational physics and supervised lab specifications. Clearly distinguish simulations from physical experiments. |
| Engineering | Present — 23-day foundations | Present — systems/materials/design map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; corrected and internally reviewed | Separate mechanical, electrical/electronic, civil, chemical, biomedical and systems pathways. Add design calculations, drawings, CAD/CAE, test plans, standards, safety cases and validation evidence. |
| Chemistry | Present — 22-day foundations | Present — thermodynamics/mechanisms/analysis map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Add full general, analytical, organic, inorganic and physical chemistry sequences; spectroscopy, calibration, mechanisms, computational chemistry, risk assessments, waste handling and supervised wet-lab boundaries. |
| Biological Sciences | Present — 22-day foundations | Present — molecular/ecology/bioinformatics map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Add coherent cell, molecular, genetics, evolution, physiology, ecology and microbiology teaching; strengthen lab notebooks, statistics, data workflows, ethics and biosafety. No unsupervised hazardous biological work. |
| Arts & Humanities | Present — 21-day foundations | Present — interpretation/archives/public culture map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Separate history, philosophy, literature, languages, linguistics, religion, art/music/media and cultural studies into coherent pathways. Include close reading, historiography, argument, language progression, translation and creative portfolios. |
| Social Sciences | Present — 20-day foundations | Present — research design/policy/inference map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Distinguish sociology, psychology, economics, political science, geography and public policy; teach qualitative and quantitative methods, sampling, causal inference, ethics and policy evaluation. |
| Business & Management | Present — 20-day foundations | Present — finance/operations/strategy map | Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Present — 20-day teaching expansion; depth review pending| Build accounting-cycle and financial-statement instruction, economics, finance, marketing research, operations, strategy, HR, governance, analytics and Ghana-specific regulatory casework. |

**Interpretation (verified 14 December 2026):** The repository contains daily teaching sequences for all eight non-CS faculties across all seven years: Year 1 foundations (20–23 days), Year 2 daily curricula (20 days), and Years 3–7 teaching expansions (20 days each). This is structural coverage, not academic completion. Mathematics Years 3 and 4 have now been deepened and verified in the production database: each has 20 importer-visible lessons, with minimum lesson-body lengths of 2,373 and 2,412 characters respectively. The other seven additional faculties still need the same Year 3–4 depth remediation. Character count is a triage signal, not a substitute for instructional quality. The Year 7 Mathematics, Physics and Engineering files have had cross-discipline template contamination corrected; a regression guard now runs in the curriculum audit.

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
| Admissions and enrolment | Programme enrolment and course access are documented. | Define application/admission states, eligibility, consent, student identity/profile, enrolment changes, capacity and auditable decisions. Do not imply accredited admission. |
| Academic structure | Programme/course/lesson records exist; nine-discipline map is documented. | Reconcile all 9 × 7 year pathways with actual published courses, prerequisites, course outcomes, workload and progression rules. |
| Classroom and lesson delivery | Lesson navigation, saved progress and knowledge checks documented. | Test teaching sequence, resume position, accessible reading, mobile usability, feedback, retry/remediation and cross-device persistence. |
| Assessment and grading | Assignments, instructor grading, evidence review and mastery/certificate gating documented. | Verify rubrics, blind/moderated grading where appropriate, feedback history, appeals/corrections, grade calculations and assessment integrity. |
| Practical labs | Multiple CS simulators and browser-based Python/SQLite workspaces documented. | Verify safe isolation, deterministic tests, error handling, resource limits, accessibility, export/save behaviour and discipline-appropriate practical alternatives. |
| Library and research | Crossref/Semantic Scholar discovery, research notes and resource catalogues documented. | Turn resource lists into course-linked reading pathways with bibliographic verification, access/licence labels, free alternatives and stable-link checks. |
| Student records | Progress, assessment history and certificates documented. | Verify transcript-like record accuracy, corrections, export, retention, access controls and transparent distinction between completion and mastery. |
| Faculty/instructor environment | Instructor authoring/review and grading documented. | Verify course authoring, draft/publish workflow, versioning, feedback, moderation, workload and role boundaries. |
| Forums and community | Commons/faculty/course forums, conduct acceptance, reporting and admin moderation documented. | Implement and test outstanding appeals, learner post edit/delete, reactions/bookmarks/mute/block, unread tracking, notifications, delegated moderators, attachments and advanced search. Staff and safeguarding processes must be real before public claims. |
| Student support | Some learner dashboards and forum help exist. | Define academic advising, tutoring, technical support, accessibility requests, complaints and safeguarding escalation with service ownership and response targets. |
| Certificates and credentials | Platform completion records and mastery gates documented. | Verify certificate integrity and public verification without implying academic credit, professional licence or accreditation. |
| Privacy and security | Ownership checks, private API-proxied file handling and storage checks documented. | Complete threat model, security tests, data minimisation, retention/deletion, backup/restore, incident response and privacy compliance review. |
| Email and notifications | Email delivery depends on verified sender domain and Resend configuration. | Complete sender verification, delivery/bounce test, support forwarding, notification preferences and abuse-safe templates. Never place secrets in source control or chat. |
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

### P2 — Deepen teaching and evidence across the eight additional faculties
Mathematics Year 3 and Year 4 have completed depth remediation and production verification. The seven other additional faculties also now have Year 3–4 teaching expansions and two-pass internal review records, and their 16 course records are present in production. This closes the earlier Year 3–4 expansion queue, but not the academic release gate: the next task is Year 5–7 depth and evidence, followed by lesson-level technical verification and qualified human review. Do not add headings merely to increase counts. For each remaining course-year (beginning with Years 5–7), and for any Year 3–4 lesson found weak during the detailed audit:
- Deepen lessons that lack full classroom instruction with derivations or disciplinary reasoning, worked examples, misconceptions, progressive exercises and answer rationales.
- Review all seven years for discipline-specific teaching, authentic practicals and coherent progression; replace any remaining generic or cross-discipline template language.
- Add core/supplementary textbooks, university courseware, dictionaries, journals, videos, software, datasets, standards and simulators.
- Provide exact access/licence/pricing notes and genuinely free alternatives.
- Add cumulative assessments, assignments and rubrics; verify against current official comparator syllabi.
- Do not publish a faculty as complete until every year and course has passed the same release gate.

### P3 — Close university operations gaps
- Complete admissions/registration workflows, academic records, faculty authoring/review, advising/support, forum appeals and moderation controls.
- Finish private file learner acceptance tests and storage backup/restore.
- Verify email sender and notification flows.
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
- All eight additional faculties now have daily teaching sequences across all seven years. The Year 3 and Year 4 pathways for Mathematics, Physics, Engineering, Chemistry, Biology, Arts & Humanities, Social Sciences and Business & Management have teaching-expansion files and two-pass internal review logs. Production database checks confirm 20 published lessons in each of these 16 course records; lesson-body lengths vary by course and still require substantive review rather than a character-count pass. Years 5–7 across all faculties still require technical verification and qualified human subject review. None of the 56 non-CS discipline-year combinations should be labelled academically complete solely because 20-day files exist.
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


## 10. Verified remediation progress — 14 December 2026

### Year 3–4 multidisciplinary depth remediation
- Mathematics, Physics, Engineering, Chemistry, Biology, Arts & Humanities, Social Sciences and Business & Management each have Year 3 and Year 4 teaching-expansion files and two-pass internal review logs.
- Production checks confirm 20 published lessons in each of the 16 course records; the lesson-body lengths are substantive but vary and are not a proxy for academic correctness.
- The review outcomes remain AI-assisted internal editorial checks. Qualified faculty, exercise-key verification, accessibility review, source/licence verification and discipline-specific safety sign-off remain outstanding.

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
- Latest verified import: 1,398 detailed instructional sections across 63 published courses.
- Production curriculum audit passed for seven years across nine disciplines, with at least 20 lessons, lesson-linked checks, a course mastery quiz and an assignment per published course.
- The existing Render API build filter now watches `lessons/**`, so curriculum-only commits trigger the API import path. The web service watches its frontend source separately.

**Release boundary:** These checks establish repository structure, importer visibility and production database consistency. They do not establish external academic accreditation, degree equivalence, qualified lecturer approval or permission to conduct hazardous practical work.
