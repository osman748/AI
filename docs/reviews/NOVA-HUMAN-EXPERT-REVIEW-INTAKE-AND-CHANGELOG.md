# Nova human expert review intake and correction register

**Status:** Intake and change-control template. No human reviewer approval is implied by this document.  
**Last reconciled:** 16 December 2026  
**Purpose:** ensure each external expert's findings are incorporated into the correct discipline, course, lesson, assessment, practical activity and resource pack, then verified before publication.

## 1. Current evidence boundary

- Twelve reviewer outreach messages had no recorded bounce; no written reviewer findings, corrections or acceptances are recorded in the project evidence currently available.
- Assistant-led reviews, automated audits, CI, static analysis and synthetic-data tests are useful controls, but they do not constitute external human subject-matter review.
- A reviewer must not be described as appointed, qualified, engaged or approving Nova until identity, relevant qualifications/experience, scope and written response have been verified.
- Human review is not a promise of accreditation. Nova must not describe itself as an accredited university or issue a qualification that has not been formally recognised by the competent authority.

## 2. Discipline-specific review register

| Discipline / review lane | Required expert scope | Source area to revise | Release gate |
|---|---|---|---|
| Computer Science / Software Engineering | Algorithms, systems, software design, databases, AI/ML, cloud, security, code labs and assessment validity | `lessons/year-*`, `lessons/year-7/*`, course assessments and CS resource packs | Code correctness, reproducibility, accessibility and independent academic review |
| Digital Forensics | Acquisition, hashes, chain of custody, parser limitations, source reconciliation, timelines, report language and lawful scope | `lessons/computer-science/digital-forensics/*`, forensic workbench specification and synthetic datasets | Practitioner plus privacy/legal review; synthetic-only until all gates pass |
| Mathematical Sciences | Proof validity, derivations, notation, problem progression, computational methods and worked solutions | `lessons/mathematics/*`, assessments and resource packs | Mathematical correctness and accessibility review |
| Physics | Calculus-based content, experimental uncertainty, instrumentation, simulations versus physical labs and safety | `lessons/physics/*`, practicals and resource packs | Physics review and supervised-lab safety approval |
| Engineering | Mechanical/electrical/civil/chemical/systems branches, design calculations, CAD/CAE, standards and verification | `lessons/engineering/*`, design briefs, practicals and resource packs | Professional engineering review; host and safety approval for physical practicals |
| Chemistry | Mechanisms, quantitative work, spectroscopy, lab design, hazards, waste and biosafety interfaces | `lessons/chemistry/*`, practicals and resource packs | Chemistry review and documented lab safety controls |
| Biology | Molecular/cell biology, genetics, ecology, physiology, bioinformatics, statistics and biosafety | `lessons/biology/*`, practicals and resource packs | Biological-science review and biosafety approval |
| Arts & Humanities | History, philosophy, literature, linguistics, translation, religion, art/media, archives, citation and cultural protocols | `lessons/arts-humanities/*`, lesson readings and resource packs | Relevant discipline review; rights and community protocols |
| Social Sciences | Sociology, psychology, economics, politics, geography, causal inference, qualitative methods and human-subject ethics | `lessons/social-sciences/*`, methods/assessment and resource packs | Methods review and ethics/privacy approval where people/data are involved |
| Business & Management | Accounting, finance, economics, marketing, operations, governance, entrepreneurship and Ghana/international context | `lessons/business-management/*`, case studies and resource packs | Subject review; verify current regulatory and financial references |
| French A1–C2 | CEFR outcome mapping, pronunciation, listening, speaking, reading, writing, mediation, register and audio rights | `lessons/languages/french-*/`, assessment banks and language resource packs | Qualified French educator review; internal alignment only, no external certification claim |
| Arabic MSA / staged levels | Script, phonology, grammar, register, listening, dialect boundaries and language pedagogy | `lessons/languages/arabic-*/`, assessments and resources | Qualified Arabic educator review; MSA must not be represented as all dialects |
| Mandarin / staged levels | Pinyin, tones, characters, grammar, listening, speaking, reading, writing and level mapping | `lessons/languages/mandarin-*/`, assessments and resources | Qualified Mandarin educator review; no HSK equivalence claim without formal mapping |
| Bible Studies | Biblical languages, textual transmission, canon diversity, historical context, exegesis, hermeneutics, theology, reception history and ethics | `curricula/bible-studies/*`, proposed lesson packs, assessments and resource packs | Biblical-studies/theology reviewers from appropriate traditions; historical claims and confessional positions clearly distinguished |
| Agriculture & Food Systems | Agronomy, soils, crop/livestock systems, food safety, post-harvest, climate, agribusiness and local practical validity | `curricula/agriculture/*`, proposed lessons and practical packs | Agriculture/food-science review and approved facility/safety access |
| Privacy, law and safeguarding | Lawful authority, data minimisation, retention, learner rights, consent, child protection and complaint escalation | Platform policies, forensic workflows, admission/support flows and governance documents | Qualified legal/privacy/safeguarding review |
| Accessibility and language rights | WCAG, screen-reader and keyboard behaviour, low-bandwidth/phone use, captions, sign-language localisation and inclusive assessment | `platform/app/*`, accessibility standards and learning content | Disabled-user and accessibility specialist review; sign-language work Deaf-led |
| Laboratory and practical safety | Risk assessment, supervision, PPE, equipment, emergency response, waste and host responsibilities | All practical specifications and facility partnership documents | Activity-specific qualified safety review and written host approval |

## 3. Required reviewer submission

For each finding, record:

1. Reviewer name, institution/organisation, relevant qualification/experience and verification method.
2. Discipline and review scope; whether the reviewer reviewed a whole programme, a course, a lesson, an assessment, a resource or a safety procedure.
3. Exact course slug, lesson title/position, quiz/assignment identifier, practical activity or resource URL.
4. Exact passage or behaviour being reviewed (quote only the minimum necessary).
5. Finding category: factual error, conceptual error, missing prerequisite, progression issue, assessment defect, unsafe instruction, inaccessible content, rights/licensing issue, privacy/legal issue or editorial improvement.
6. Severity: **Blocker**, **Major**, **Moderate** or **Minor**, with a reason.
7. Proposed correction and supporting evidence/reference, including edition/date/page/DOI/standard clause where relevant.
8. Whether the finding is a required correction, a recommended alternative, or a difference in scholarly/confessional interpretation.
9. Reviewer decision and date, plus any limitation or conflict of interest.

A reviewer should not be asked to endorse content outside their expertise. Disagreement between qualified reviewers must be documented with the competing evidence and the Academic Board's disposition, not silently erased.

## 4. Finding disposition and implementation

Every finding receives one of these dispositions:

- **Accepted:** apply the correction to the discipline's canonical source, update dependent assessments/practicals/resources, add a regression check where possible, and rerun the relevant audits.
- **Partially accepted:** record which portion is applied and why the remainder is not.
- **Deferred:** identify the missing evidence, responsible role and release restriction. A deferred blocker prevents publication.
- **Not accepted:** record the evidence-based rationale and reviewer disagreement, if any.

Do not edit only the live database. Update the canonical repository source first, test it on a disposable database or isolated branch, then use the controlled importer/release workflow. Preserve learner-owned records and never overwrite instructor-authored or learner-attempted work.

## 5. Severity and release policy

| Severity | Examples | Required action |
|---|---|---|
| Blocker | Dangerous practical, unlawful data handling, materially false core teaching, invalid answer key that changes grading | Stop publication/enrolment for affected material until resolved |
| Major | Incorrect central concept, broken prerequisite, unusable assessment, serious rights/privacy issue | Correct and rerun relevant review before release |
| Moderate | Missing important context, weak worked example, inadequate resource alignment | Correct before next course revision; may block a specific course if learning outcomes are affected |
| Minor | Typo, formatting, non-substantive clarity issue | Log and fix in normal revision cycle |

A passed automated audit cannot downgrade a human-identified blocker. A human reviewer cannot waive legal, safety or privacy controls outside their authority.

## 6. Release evidence

A discipline is eligible for release only when the file record contains:

- named reviewer(s) with verified relevant scope;
- completed findings and disposition log;
- corrected source curriculum, assessments, practicals and resources;
- course-level and lesson-level test results;
- accessibility and rights checks appropriate to the discipline;
- a second-person check of material corrections;
- Academic Board or delegated release approval.

This register is an intake and traceability mechanism, not a substitute for the review itself.
