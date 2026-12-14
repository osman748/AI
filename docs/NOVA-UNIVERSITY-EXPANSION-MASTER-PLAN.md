# Nova University Expansion Master Plan

**Date:** 2026-12-14  
**Branch:** `nova-language-forensics-expansion`  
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

This branch currently contains two academic blueprint files:
- `curricula/languages/PILOT-CURRICULA.md`
- `curricula/computer-science/DIGITAL-FORENSICS-PATHWAY.md`

The expansion has **not** been merged to main, imported into production, exposed in the student interface or independently reviewed by external educators. No production database migration or service configuration has been changed by these blueprint commits. The next engineering stage is to inspect the current content importer, data model, course navigation and CI gates, then implement a testable pilot behind the normal release process.
