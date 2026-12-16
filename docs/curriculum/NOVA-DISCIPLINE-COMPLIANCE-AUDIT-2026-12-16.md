# Nova Curriculum and Discipline Compliance Audit — 16 December 2026

**Scope:** production database snapshot, current curriculum repository and the standing academic quality standard.  
**Branch reviewed:** `nova-connectivity-institutional-learning`  
**Production database:** Neon project `Nova`, branch `production`, database `neondb`.  
**Purpose:** distinguish structural completeness from academic completeness. This is an internal audit, not external accreditation or a subject-specialist review.

## 1. Verified production snapshot

Read-only queries against the production branch on 16 December 2026 returned:

- 68 published courses and 5 unpublished draft courses.
- 1,468 published lessons and 80 draft lessons.
- Nine published disciplines: Computer Science, Mathematics, Physics, Engineering, Chemistry, Biology, Arts & Humanities, Social Sciences, and Business & Management.
- Every published discipline has at least one course in Years 1–7.
- Every published course has one published course-level mastery quiz and one published assignment.
- The 1,468 published lessons currently have a published lesson-linked quiz according to the database audit query.
- A read-only content-shape scan found no published lesson body shorter than 1,200 characters; average body length by discipline ranged from approximately 3,420 to 4,628 characters. This is a useful structural signal, not proof of depth or correctness. A simple keyword scan returned five candidate occurrences of “placeholder”; manual inspection showed these were genuine instructional discussions (for example, placeholder text as an accessibility anti-pattern), not generic filler. Keyword scans must therefore be manually triaged.
- The query found **zero CourseResource records** linked to published courses. This is a material resource-curation/integration gap: lesson text may contain links, but the structured course-resource feature is not populated in the current production database.
- Computer Science Year 6 currently has 100 lessons in one course. Computer Science Year 7 comprises one 20-lesson common research/capstone course and five 10-lesson specialist courses (70 lessons total).
- The live production database currently contains only one PostgreSQL database, `neondb`, on the production branch.

These counts establish database structure and assessment/resource-record presence only. They do not prove that every lesson is sufficiently deep, factually correct, properly sourced, appropriately assessed or independently reviewed.

## 2. CI status for PR #188

At the inspected head commit `a68f4814c8ddbc4aecf391ccc0bb3bf776284836`, the following GitHub Actions runs completed successfully:
- Nova comprehensive verification.
- Nova platform CI.
- Nova CodeQL security analysis.

PR #188 remains open and draft. It has not been merged or deployed. Passing CI verifies only the checks encoded in those workflows; it is not evidence of academic peer review, partnership acceptance, accreditation or complete content quality.

## 3. Discipline coverage and status

| Discipline / school | Production status | Required next work |
|---|---|---|
| Computer Science | Seven-year published pathway; Year 6 and Year 7 contain specialist structures | Verify every course against the original source syllabus; finish course-level depth, code labs, datasets, project rubrics, software alternatives, security/forensics practicals and external review |
| Mathematics | Seven-year structural coverage | Verify proofs, problem progression, modelling, computation, worked solutions, assessment validity and mathematical notation accessibility |
| Physics | Seven-year structural coverage | Complete calculus-based sequence, modern/quantum physics, statistical mechanics, instrumentation, uncertainty analysis and supervised lab equivalence |
| Engineering | Seven-year structural coverage | Split into coherent branches; add engineering drawings, design constraints, CAD/CAE, safety cases, manufacturing/testing practicals and locally supervised physical competencies |
| Chemistry | Seven-year structural coverage | Expand coherent general/organic/inorganic/analytical/physical chemistry sequences; include risk assessment, waste handling and approved wet-lab practicals |
| Biology | Seven-year structural coverage | Verify genetics, cell/molecular biology, physiology, evolution, ecology, microbiology, bioinformatics, biosafety and ethical research methods |
| Arts & Humanities | Seven-year structural coverage and dedicated advanced teaching material | Complete distinct history, philosophy, literature, linguistics, languages, religion, art/media and archival methods; strengthen language practice and licensed resource coverage |
| Social Sciences | Seven-year structural coverage | Separate sociology, psychology, politics, economics, geography and public policy; strengthen quantitative/qualitative research, causal inference and human-subject ethics |
| Business & Management | Seven-year structural coverage | Verify accounting, economics, finance, marketing, operations, analytics, strategy, governance, enterprise projects and Ghana/international regulatory context |
| Agriculture and Food Systems | Seven-year blueprint exists in PR; not imported/published in production | Complete resource and practical packs; confirm local facility access and qualified review; add production, food safety, agribusiness and climate-resilience assessment |
| Language Learning Centre | French A1–C2, Arabic and Mandarin staged provisional packages exist in source | Maintain CEFR/other level alignment as internal mapping only; verify all four skills, dialect/script scope, authentic audio licences, feedback and human language review |
| Bible Studies | Newly proposed in this audit cycle; not in production | Build and review the seven-year/140-session programme blueprint; create full lesson packs and assessment/resources; add only after qualified academic review |

## 4. Universal course and lesson acceptance gate

Every discipline, programme, course and lesson must be audited against the following. No course passes merely because it has 20 lesson rows.

### Programme level
- Purpose, target learner, entry assumptions, award-level ambition (without accreditation claims), duration and realistic workload.
- Explicit prerequisite map and progression rules.
- Graduate capabilities, career/enterprise/research possibilities and limitations.
- Comparison against inspected official syllabi or module descriptions from reputable universities; record exact comparator URL, module/year, match and gap.
- Discipline-specific practical route, including local physical facilities, remote real equipment, supervised home kits, fieldwork and validated simulations as appropriate.
- Accessibility, low-bandwidth/mobile use, inclusive assessment and free/paid resource alternatives.

### Course level
- Course code, level, prerequisites, outcomes, workload, complete session map and references.
- One mastery assessment sampling the full course outcomes.
- At least one applied assignment with a detailed rubric, point weights and evidence requirements.
- Resource pack: core text, supplementary reading, lectures/videos, software/simulator, datasets and practical materials. Record cost, access, licence and geographic restrictions.
- Clear connection between theory, practical competence, project work and realistic application.

### Lesson level
- Precise title and prerequisite knowledge.
- Three to five measurable outcomes.
- Complete explanation, definitions, assumptions and terminology.
- Worked example with intermediate reasoning, units or source provenance.
- Guided and independent practice.
- Unique lesson-linked knowledge check with verified answer and explanatory feedback.
- Transfer task or reflection.
- Two or more credible references where appropriate, with stable URL and edition/version.
- Safety, ethics, privacy, local-context, cultural or copyright note where relevant.
- Instructor notes, misconceptions and marking guidance.

### Assessment and review
- Check each quiz key and distractor independently.
- No generic placeholder question banks or repeated prompts used to simulate depth.
- Publish rubrics and sample solutions where appropriate.
- Academic-quality score at least 24/32, with no zero for accuracy, assessment or ethics/safety.
- Record a named qualified human reviewer, date, version and unresolved issues before the course can be called quality-reviewed.
- Automated audits may verify structure, counts, links and consistency; they cannot certify academic truth.

## 5. Material gaps found

1. **Instructor-managed course resource records are absent in production:** the CourseResource table has zero records for all published courses. The static curated library provides useful discovery links, but every course still needs a reviewed, level-appropriate core reading, supplementary source, lecture/video, software or simulator, dataset/practical resource, cost/access note and licence/provenance record.
2. **University comparison is not yet demonstrably course-by-course:** the repository contains benchmark and gap registers, but the required row-by-row comparison matrix for every Nova course/session remains a deliverable.
3. **Structural coverage is ahead of content verification:** the database's 20-lesson structure and lesson-linked quizzes do not establish a full teaching pack for every lesson.
4. **Practical delivery remains partly architectural:** global enquiries are not confirmed partnerships. A verified locality-based host registry, placement workflow, supervisor verification, safety and evidence capture remain to be implemented.
5. **Agriculture is not yet a production discipline:** its seven-year proposal remains in the PR.
6. **Bible Studies is not yet implemented:** this audit cycle adds a provisional seven-year programme blueprint; no Bible Studies course is published.
7. **Human academic review remains outstanding:** no automation or internal review log substitutes for a named qualified subject reviewer.
8. **CourseResource integration, instructor/mentor capacity, student support and moderation require operational verification.**

## 6. Release policy

- Keep new disciplines and provisional curriculum staged until lesson packs, assessments, references, resource licences and review gates pass.
- Do not publish all drafts just to increase the course count.
- Use a controlled import/release branch and a Neon staging branch before production.
- Preserve the existing production database; no schema or data mutation was performed as part of this audit.
- Re-run structural audits after each correction and obtain human expertise verification before high-stakes or regulated content is treated as reviewed.


## 7. Production reconciliation — 16 December 2026

This addendum supersedes the earlier production snapshot and PR status above where they differ. The earlier snapshot correctly recorded the state at the time it was taken; it is retained for audit history.

A fresh read-only query against Neon production after the resource remediation returned:

- **68 published courses** across the same nine live disciplines.
- **1,468 published lessons** and 80 draft lessons (1,548 total).
- **204 published CourseResource records**, linked to all 68 published courses: exactly three baseline resources per published course.
- The course-detail API returns the published resource records. The learner classroom already renders the `CourseResources` component.
- The resource records are now version-controlled in `platform/api/prisma/course-resource-packs.ts`, with an idempotent Prisma seeder and an integrity test. PR #189 was merged to main as `13b4d97cdeb6df2301b152f77d37f8c720b87d7d`; comprehensive verification, platform CI (including backend smoke, resource integrity, backup archive/isolated restore and deployed smoke), production integration checks and CodeQL passed.

These 204 entries are **baseline curated starting references**, not a claim that every resource has been individually checked against every lesson, that all material is openly licensed for redistribution, or that an instructor has assigned exact chapters. Each provider's access terms, licence, regional availability, accessibility and lesson-level relevance must still be checked before formal assignment. Nova links to provider material and does not redistribute copyrighted content.

The programme expansion PR #188 was merged to main as `067f6b9d06f915c60e7dda834c903af4975d48fd`; its post-merge platform CI, comprehensive verification, deployed smoke and CodeQL checks passed. This did not make the proposed Bible Studies or Agriculture blueprints production courses. Neither discipline has yet been imported into the production course database.

## 8. Human expert review status and incorporation controls — 16 December 2026

No written human subject-matter findings, corrections or approvals have been received in the review record available for this audit. Twelve reviewer outreach messages had no recorded bounce, but no replies or accepted review engagements are recorded. Automated audits and assistant-led revisions are not human expert approval.

The review intake and change-control register is maintained in `docs/reviews/NOVA-HUMAN-EXPERT-REVIEW-INTAKE-AND-CHANGELOG.md`. Each finding must identify its discipline, course slug, lesson or assessment, exact issue, evidence/source, severity, proposed correction and reviewer credentials/scope. Accepted corrections are applied to that discipline's curriculum source, assessments, practical instructions and resource pack; then the importer, audits and tests are rerun before a controlled release. Rejected or deferred recommendations require a recorded rationale. No review status may be marked approved merely because a reviewer was contacted.

Outstanding independent review includes all nine published faculties; French, Modern Standard Arabic and Mandarin; digital forensics and evidence handling; Bible Studies; Agriculture and Food Systems; legal/privacy and safeguarding; accessibility; and laboratory/practical safety. A human reviewer must not be represented as having approved a discipline without a documented response and evidence of the review scope.
