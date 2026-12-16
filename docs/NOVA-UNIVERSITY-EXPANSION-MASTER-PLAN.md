# Nova University Expansion Master Plan

**Date:** 2026-12-16  
**Branch:** `nova-connectivity-institutional-learning`  
**Purpose:** Extend Nova's existing multidisciplinary learning environment without weakening the current nine-faculty, seven-year curriculum or misrepresenting institutional status.

## Institutional guardrails

- Preserve the existing repository name, `osman748/AI`, and main branch history.
- Do not alter or delete published production curriculum as part of this proposal.
- Keep the existing nine faculties and their seven-year course pathways intact.
- Treat language learning as a cross-university centre, not a replacement faculty.
- Treat Digital Forensics as a Computer Science specialisation with explicit prerequisites and cross-links to cybersecurity, networks, operating systems, privacy, law and research.
- Keep all new courses unpublished until the academic and technical release gates pass.
- Prefer free/open tools, but verify licence, version, compatibility, access and sustainability; free-to-read is not synonymous with open-licensed.
- Nova is a learning platform and must not claim formal accreditation, recognised degree-awarding authority or external language certification without the relevant institutional approvals.

## Workstream A — Language Learning Centre

### Initial pilot
1. French beginner A1-aligned foundation.
2. Modern Standard Arabic foundation, with dialect pathways clearly separated.
3. Standard Mandarin beginner foundation, simplified-character track initially.

A 20-session starter curriculum for each language is in `curricula/languages/PILOT-CURRICULA.md`. These are blueprints, not yet full lesson packages or published courses.

### Subsequent language candidates
Spanish, Portuguese, German, Japanese, Korean, Swahili, Hausa, Twi and Ewe. Prioritise using learner demand, qualified reviewer availability, high-quality open resources, audio rights and sustainable teaching capacity.

### Technical product requirements
- Cross-faculty enrolment and learner-selected language pathways.
- Separate skill strands for listening, speaking, reading, writing and interaction.
- Audio playback, transcripts, adjustable speed and accessible controls.
- Learner recordings with explicit consent, retention controls and deletion policy.
- Spaced-repetition vocabulary practice and contextual grammar exercises.
- RTL layout, Arabic shaping and bidirectional text handling.
- Browser speech recognition only as an optional aid; always provide a non-speech alternative.
- Human-reviewed audio, transliteration, pronunciation models, answer keys and cultural material.
- CEFR alignment only where appropriate; Mandarin and Arabic need separately justified frameworks.
- No external certificate equivalence or certification claim.

### Academic release gate
Every language course needs complete session content, accurate audio with rights evidence, listening/speaking tasks, reading and writing tasks, reviewed answer rationales, skill-specific rubrics, accessibility tests and review by a proficient/native educator. A vocabulary list or machine-generated audio does not meet the gate.

## Workstream B — Computer Science Digital Forensics

The proposed 20-session pathway is in `curricula/computer-science/DIGITAL-FORENSICS-PATHWAY.md`.

### Academic position
Digital Forensics should be a specialisation pathway, not a standalone tool tutorial. It should connect:
- Operating systems and file systems.
- Networks and incident response.
- Cybersecurity and secure systems.
- Databases, cloud services and identity.
- Research methodology, ethics, privacy and relevant law.

### Technical and safety requirements
- Synthetic or explicitly authorised forensic evidence only.
- Isolated, disposable lab environments with reset procedures.
- Read-only originals, verified working copies, hashes and chain-of-custody records.
- Reproducible methods, tool versions and acquisition notes.
- No unauthorised device/account access, public malware execution, credential theft or covert surveillance.
- Qualified practitioner and legal/privacy review before publication.

### Resource stack candidates
Autopsy, Sleuth Kit, Wireshark, Volatility 3, Velociraptor, Plaso and CyberChef. Verify each tool's current licence, supported operating systems, version, maintenance and lab fit before committing to course instructions.

## Workstream C — Research and Innovation Centre

Build a common research-skills spine available to every faculty:
- Research questions, literature search and evidence synthesis.
- Qualitative, quantitative and mixed methods.
- Research ethics, consent, privacy and data management.
- Statistics, reproducibility and transparent analysis.
- Citation management and academic writing.
- Research proposals, posters, presentations and peer review.
- Supervised capstones and publication literacy.

A research centre must not imply access to subscription databases or institutional ethics-board approval that Nova does not possess. Human subjects research requires independent ethics review and appropriate legal/institutional safeguards before recruitment or data collection.

## Workstream D — Virtual and Practical Laboratories

Create a discipline-specific lab inventory. For each lab record:
- Learning outcome and prerequisites.
- Materials/software and minimum device requirements.
- Safety, privacy and environmental controls.
- Procedure and expected observations.
- Instructor demonstration or simulation limitations.
- Submission artefact and marking rubric.
- Offline/low-bandwidth alternative.
- Tool/data licence and maintenance status.

Do not represent a simulation as a substitute for supervised clinical, hazardous, field or regulated practical training.

## Workstream E — Student Success and Careers

Prioritise:
1. Individual learning plans and prerequisite maps.
2. Academic progress and assessment feedback.
3. Advising and remediation referrals.
4. Student project portfolios and evidence of skills.
5. CV, interview, communication and career literacy.
6. Internship/work-experience preparation and transparent opportunity vetting.
7. Accessibility, low-bandwidth access and mobile-first learning.

Do not promise placements, jobs or employer recognition unless an agreement exists.

## Workstream F — Institutional and technical platform

Before building new UI, audit existing capabilities and avoid duplicating components. Verify:
- Learner profiles, enrolment, progress persistence and records.
- Assessment security, grading, rubrics and feedback.
- Instructor verification, role assignment and moderation.
- Course prerequisites and progression rules.
- Calendar and deadline handling.
- Accessibility and mobile/low-bandwidth performance.
- Private storage, retention, deletion, consent and backup/restore.
- Support ticket ownership and response procedures.
- Privacy notice, terms, safeguarding and incident response.

Language-specific functionality must be designed into the content model: language code, script/direction, proficiency framework and level, skill tags, audio asset provenance/licence, transcription, answer rubric and reviewer approval. Do not overload the existing faculty enum or publish language courses by bypassing the normal review gate.

Digital-forensics course data should include lab authorisation scope, dataset provenance, hash manifest, tool/version manifest, safety classification, expected artefacts, rubric and reviewer approval. Keep real case evidence out of learner accounts unless separately authorised and governed.

## Workstream G — Further faculty feasibility study

Potential future areas: Law and Legal Studies, Education, Agriculture and Food Systems, Architecture/Built Environment, Public Health, Environmental/Climate Studies and Public Administration.

Do not add a faculty solely to increase the count. Each proposal needs:
- A coherent multi-year curriculum map.
- Qualified subject-matter review.
- Learning outcomes and assessment design.
- Practical/safety requirements.
- Legitimate and accessible resources.
- Professional/accreditation boundary statement.
- Delivery and maintenance feasibility.

Medicine and other regulated professional education must not be represented as a substitute for accredited clinical education or licensure.

## Workstream H — Bible Studies

The provisional seven-year / 140-session programme map is in `curricula/bible-studies/BIBLE-STUDIES-SEVEN-YEAR-PROGRAMME.md`.

### Academic position
- Study the Bible as a collection of ancient texts with literary, historical, linguistic, religious and theological dimensions.
- Distinguish textual observation, historical reconstruction, theological interpretation and personal faith.
- Represent Jewish and Christian canons and traditions accurately; do not treat Jewish texts only as background to Christianity.
- Compare interpretive methods and denominational positions fairly. Do not grade learners on belief or religious identity.
- Include biblical languages, manuscript transmission, textual criticism, hermeneutics, reception history, African/Ghanaian contexts, ethics and supervised research.
- Label confessional resources and distinguish them from academic consensus or primary evidence.

### Release gate
The 140-session map is a blueprint, not a completed teaching pack. Each session still needs full instruction, measurable outcomes, worked examples, guided/independent practice, unique lesson checks, source references, copyright/access labels, instructor notes and rubrics. Qualified biblical-studies reviewers must verify textual, historical, linguistic and theological content before publication. The programme is not an accredited seminary qualification or clergy credential.

## Workstream I — Multi-provider data resilience

The current system uses Neon PostgreSQL as its transactional authority, with Redis/cache and external file storage roles kept separate. The architecture decision is documented in `docs/architecture/NOVA-MULTI-PROVIDER-DATA-RESILIENCE-PLAN.md`.

- Keep one authoritative write database; do not create multi-master writes.
- Keep cache/queue state non-authoritative.
- Add a secondary provider only for a clearly bounded purpose: isolated restore/testing or rebuildable public read models.
- Protect private learner records through minimisation, encryption, access control and retention policy.
- Require a tested backup, restore, reconciliation and provider-outage procedure before claiming resilience.
- Enforce the $0 monthly ceiling; no paid tier, pay-as-you-go or automatic upgrade.
- Supabase connection and Cloudflare/Turso account configuration are prerequisites before those integrations can be provisioned. No additional provider is currently live.

## Implementation sequence

| Stage | Deliverable | Acceptance evidence |
|---|---|---|
| 0 | Preserve current production and work on an isolated branch | Main branch untouched; existing CI and live readiness remain healthy |
| 1 | Approve expansion architecture and curriculum blueprints | Academic review of French, Arabic, Mandarin and Digital Forensics |
| 2 | Complete language lesson packs and resource/rights register | Full content, audio rights, educator review, skill rubrics |
| 3 | Complete Digital Forensics lesson packs and safe lab assets | Practitioner and legal/privacy review; safe synthetic lab validation |
| 4 | Add language and forensic content model/API support | Migration review, access controls, tests and rollback plan |
| 5 | Build student-facing centre and pathway navigation | Accessibility, RTL, mobile and learner E2E tests |
| 6 | Integrate research, practical lab, advising and career services | Feature-specific acceptance tests and human review |
| 7 | Run two independent academic reviews | Findings, corrections, sign-off and unresolved limitations |
| 8 | Release via reviewed pull request and staged deployment | CI green, production smoke tests, backup/restore verified |

## Two independent academic reviews

**Review 1 — disciplinary integrity**
- Scope and sequencing.
- Accuracy and currency.
- Prerequisites and progression.
- Resource quality, access and licensing.
- Practical feasibility and safety.
- Assessment validity and fairness.

**Review 2 — student experience and learning evidence**
- Clarity and completeness of instruction.
- Inclusion, accessibility and language variety.
- Worked examples and feedback quality.
- Assessment alignment with outcomes.
- Low-bandwidth/mobile usability.
- Transfer, application and capstone readiness.

Both reviews must identify evidence, severity, required correction and retest outcome. A checklist alone is not a substitute for expert judgement.

## Operational dependencies that require owner action

- Configure GitHub Actions production backup credentials and passphrase directly in repository settings; never share secrets in chat. The existing backup runbook documents the process.
- Verify real email delivery and configure a dedicated official receiving address only if desired; internal Nova support queue remains the authoritative in-platform ticket destination.
- Recruit and verify actual instructors/reviewers; do not invent staff identities.
- Obtain legal, privacy, safeguarding and relevant subject-specific review.
- Confirm any paid service, usage charge or domain purchase before enabling it.

## Current status and honest boundary

**Reviewed 2026-12-15.** The initial language and Digital Forensics expansion is implemented on the isolated feature branch and remains unpublished. PR #152 is draft and unmerged.

### Completed on the current feature branch
- French A1-aligned, Modern Standard Arabic and Standard Mandarin beginner pathways, each with 20 sessions.
- Computer Science Digital Forensics and Incident Investigation pathway, with a 16-event synthetic structured-log practical and two explicitly tabletop-only scenarios.
- Importer, unpublished-state safeguards, language-centre navigation, Arabic bidirectional handling and learner-facing E2E coverage.
- Four internal expansion review passes, student acceptance notes, resource provenance register, external sign-off pack and consolidated verification framework.
- Reviewer outreach: eleven messages sent (six Ghana-based and five international); responses pending. No external reviewer has accepted or approved the work.
- Comprehensive verification, curriculum-quality and platform CI passed on commit 4f1e68ebb418d83669aba6b46a1e67f1ae995817. The seven-year lesson quality audit was strengthened to fail the build if any section misses the automated screening threshold.
- Reviewer register now records the international contacts, evidence basis, tooling recommendations and status.

### Remaining work, in dependency order
1. **Operational backup readiness:** repository variable and two secret values are not confirmed. The workflow references the required names but has not produced a verified production backup or completed a disposable restore drill. GitHub secret names cannot be provisioned as functional secrets without values. Do not use dummy values.
2. **Independent review:** complete language educator reviews (French, MSA Arabic, Mandarin), practising forensic examiner review, jurisdiction-aware legal/privacy/safeguarding review, and accessibility testing. Outreach does not count as approval.
3. **Rights and content completion:** obtain human-reviewed and rights-cleared audio/transcripts; validate source licences and exact resource fit; expand each language pilot into complete lesson packages with all skill strands, worked examples, formative feedback and assessed mastery.
4. **Forensic practical development:** build and independently validate each specialist lab before describing it as hands-on. Required evidence includes lawful synthetic/authorised datasets, hashes, tool/version manifests, reproducible expected outputs, isolation/reset instructions, safety controls and practitioner sign-off.
5. **University-wide continuation:** implement and review the research-skills spine, discipline-specific practical-lab inventory, student advising/success and career-literacy services, plus feasibility studies for any additional faculties. These are separate workstreams and are not complete merely because the current platform has course catalogues or pathways.
6. **Production release:** only after all applicable gates are evidenced, rerun CI on the exact release candidate, complete staging/production smoke tests, confirm backup and rollback readiness, and obtain explicit owner release approval.

### University-wide capability workstreams added 2026-12-15

- Added `docs/academic-reviews/NOVA-PRACTICAL-LAB-INVENTORY-AND-RELEASE-GATES-2026-12-15.md`. It distinguishes integrated interactive components, reproducible synthetic labs, guided simulations and proposed practicals across all nine faculties. It records the current Computer Science interactive component inventory and makes physical, hazardous, participant-based and specialist forensic activities conditional on validated datasets, supervision, safety and review.
- Added `docs/academic-reviews/NOVA-STUDENT-SUCCESS-ADVISING-AND-CAREER-FRAMEWORK-2026-12-15.md`. It defines the learner journey, real staff roles, academic advising, support, accessibility, safeguarding, records correction, appeals, career development, privacy and service-level evidence. It explicitly does not claim Nova has staffed those roles or guaranteed response times.
- Replaced generic shared course-wide mastery questions in the four supplemental pathways with six course-specific questions each (French, MSA Arabic, Standard Mandarin and Digital Forensics). The importer reconciles stale question positions; the static audit checks that each bank has distinct prompts, answers, explanations and distractors.
- Strengthened the existing 40-pack course-assessment audit to check duplicate prompts/options, keyed answers and explanation quality in addition to question count and structure.
- Sampled and verified Arabic, French, Mandarin and forensic study resources. Replaced the broken/generic Mandarin links with MIT 21G.101 Chinese I and Yale CHNS 1100/1200; added Yale's Chinese listening resource. Links are for study, not permission to redistribute third-party content.
- Gmail delivery records were checked: 13 outreach messages have Sent records; one original CIUG address returned DNS NXDOMAIN and was not delivered. Follow-up requests went to the University of Ghana School of Languages and Confucius Institute at UCC. Twelve messages have no returned delivery-failure notice as of this review; no expert acceptance has been received.

### Verified boundaries
- No changes have been merged to `main`, imported into production or exposed to students.
- New supplemental pathways remain unpublished.
- Current forensic practical assets are Case 01 structured-log correlation and Case 02/03 paper-based tabletop exercises; no disk image, memory image, mobile acquisition, malware sample, cloud audit export or PCAP lab is supplied or validated.
- CI passing demonstrates deterministic checks only; it does not prove every disciplinary statement, resource licence, external link, learner outcome, legal requirement or accessibility criterion.
- Nova must not claim accreditation, recognised degree-awarding authority, official language certification or forensic professional certification.


## Superseding implementation update — 15 December 2026, 23:30 UTC

This section supersedes any earlier status in this document that describes PR #152 as draft/unmerged. The current completion register is the authoritative task-by-task record.

### Verified production baseline
- PR #152 was merged to `main` as `14738a17ec923cceeb497510ca16ea47f311292c`; subsequent production checks and backup/restore evidence are recorded in the completion register.
- The existing platform has nine current discipline groupings. Course/lesson presence and passing automated checks do not prove full external academic approval, accreditation or professional recognition.

### New connectivity and institution-development work
- PR #188, `Build Nova's programme-led experience and physical-facility connectivity framework`, is open as a draft on branch `nova-connectivity-institutional-learning`. It is not merged or deployed.
- The former catalogue-style school/course grid has been replaced on the branch by a focused school selector and year-by-year progression map. New focused destinations cover practical learning, projects/portfolio, careers/enterprise, mentors/alumni and accessibility preferences.
- Eleven practical-learning collaboration enquiries have been sent to KNUST and University of Ghana departments. Exact recipient addresses and Gmail message IDs are in `docs/academic-reviews/NOVA-PHYSICAL-PRACTICAL-PARTNER-OUTREACH-REGISTER-2026-12-15.md`. No reply or partnership acceptance is recorded at this update. No facility access, no-fee placement or host capacity is promised.
- A distributed local-host model and global placement-matching architecture are documented in `docs/CONNECTIVITY-AND-PHYSICAL-FACILITIES-PARTNERSHIP-PLAN.md`.
- A proposed tenth school, Agriculture & Food Systems, has a seven-year/140-session blueprint. It is not yet imported or externally reviewed.
- Quantum mechanics, semiconductor/chip design, aerospace/aerodynamics and construction/infrastructure have 20-session specialist blueprints. These are not published courses, professional licences or evidence of physical laboratory access.
- Programme-based learning, student innovation, accessibility, multilingual delivery and focused-page requirements are documented in the new framework files.

### Governance, recruitment, funding and registration preparation
- Governance/role charters, lecturer onboarding, staff recruitment register, alumni/mentor framework, scholarship policy, funding prospect register, draft call for lecturers/mentors, draft funding case statement and Ghana registration-readiness plan are documented under `docs/governance/`.
- No lecturer, mentor, governance officer, safeguarding officer, regulator or alumni volunteer is appointed. Nova has no graduating alumni cohort yet.
- No grant or scholarship fund is confirmed, no funding application has been submitted and no money has been requested or disbursed.
- No legal entity filing or GTEC application has been submitted. The user's sequence remains: complete external academic review first, then proceed with legal/regulatory registration readiness and filing after qualified counsel confirms the path.

### Validation and release boundary
- PR #188's first UI test run identified outdated catalogue-specific assertions; tests were rewritten for the new programme-led journey. The most recent corrected frontend run is queued/in progress; final CI/E2E/CodeQL success is not yet confirmed at this update.
- The branch must pass full build, Playwright E2E, backend policy/smoke, curriculum quality and CodeQL before merge consideration.
- Manual mobile, keyboard, screen-reader, contrast, RTL, reduced-motion and disabled-user testing remains necessary. The preference controls are not accessibility certification.
- No production deployment, database migration, paid service activation, facility payment, legal commitment or registration filing has been made by PR #188.

### Non-negotiable institutional status
Nova remains an independent learning platform in development. Do not describe it as an accredited university or degree-awarding institution. External academic review, legal advice, verified staff, written host-facility agreements, financial capacity and regulatory approvals remain separate release gates.


### Additional student-facing pathway update — 15 December 2026
- Added the professional language and AI-era communication blueprint and a provisional notice in the Language Centre.
- Added Student Aid page with proposed access-support categories; it clearly states that no award fund is confirmed and no applications are open.
- Added host-facility MOU and due-diligence templates; both require legal review and do not authorise access.

- Updated the Language Centre label to remove premature “NOVA UNIVERSITY” wording and removed catalogue terminology from the learner-facing language-pathway status. Nova's public-facing status remains an independent learning platform pending legal and regulatory approvals.


## Global practical learning expansion — 15 December 2026

The connectivity chapter is global, not Ghana-only. Nova's intended model is a federated network of verified local host facilities and remote laboratories so a student in any country can complete suitable practicals near home. See [Global Practical-Learning Network](./GLOBAL-PRACTICAL-LEARNING-NETWORK.md) and the [global outreach register](./partnerships/NOVA-GLOBAL-PRACTICAL-LEARNING-NETWORK-OUTREACH-REGISTER.md).

Seven enquiries have been sent to Fab Foundation, WorldSkills International, Open University OpenSTEM Labs, CGIAR, IAU Office for Astronomy Outreach, EPICS in IEEE and ASME Engineering Education & Outreach. No response or partnership acceptance is recorded yet. The student-facing Practical Learning page now displays these enquiries and official local-directory routes. The architecture distinguishes local in-person hosts, remote real equipment, supervised home kits, simulations and supervised field practice; academic equivalency and local regulatory rules remain mandatory.

- A second tranche of six regional enquiries was sent to UNESCO-UNEVOC, EURASHE, Polytechnics Canada, SENAI CIMATEC (Brazil), TAFE Queensland (Australia) and Queensborough Community College (United States). Total global enquiries: 13. The Practical Learning page lists all 13 network/institution enquiries and links to their official facility/member directories. All remain awaiting response; no partnership is confirmed.

- A third tranche added four Asia-focused enquiries: IIT Madras Centre for Innovation referral route, NUS Nanoscience Initiative, NTU Global Partnerships and CSIR India Industry Interface. Total global enquiries now 17; all await responses and none is a confirmed host.
