# Nova language and specialist pathways — provisional release register

**Owner decision:** Provisional publication is authorized while qualified human reviewers are recruited and their findings are incorporated into the relevant courses on a rolling basis.

**Current state:** The live catalogue currently contains 68 published courses across nine disciplines and seven year levels. The 18 language pathways and the supplemental digital-forensics course below are being prepared for a controlled provisional release; they are not counted as live until the production curriculum import and post-import audit succeed.

## Language pathway inventory

| Language | Internal level | Course slug | Daily sessions | Review state |
|---|---|---|---:|---|
| French | A1 | `language-french-a1` | 20 | Provisional release prepared; French educator review pending |
| French | A2 | `language-french-a2` | 20 | Provisional release prepared; French educator review pending |
| French | B1 | `language-french-b1` | 20 | Provisional release prepared; French educator review pending |
| French | B2 | `language-french-b2` | 20 | Provisional release prepared; French educator review pending |
| French | C1 | `language-french-c1` | 20 | Provisional release prepared; French educator review pending |
| French | C2 | `language-french-c2` | 20 | Provisional release prepared; French educator review pending |
| Modern Standard Arabic | A1 | `language-arabic-msa` | 20 | Provisional release prepared; MSA educator review pending |
| Modern Standard Arabic | A2 | `language-arabic-a2` | 20 | Provisional release prepared; MSA educator review pending |
| Modern Standard Arabic | B1 | `language-arabic-b1` | 20 | Provisional release prepared; MSA educator review pending |
| Modern Standard Arabic | B2 | `language-arabic-b2` | 20 | Provisional release prepared; MSA educator review pending |
| Modern Standard Arabic | C1 | `language-arabic-c1` | 20 | Provisional release prepared; MSA educator review pending |
| Modern Standard Arabic | C2 | `language-arabic-c2` | 20 | Provisional release prepared; MSA educator review pending |
| Standard Mandarin | A1 | `language-mandarin-beginner` | 20 | Provisional release prepared; Mandarin educator review pending |
| Standard Mandarin | A2 | `language-mandarin-a2` | 20 | Provisional release prepared; Mandarin educator review pending |
| Standard Mandarin | B1 | `language-mandarin-b1` | 20 | Provisional release prepared; Mandarin educator review pending |
| Standard Mandarin | B2 | `language-mandarin-b2` | 20 | Provisional release prepared; Mandarin educator review pending |
| Standard Mandarin | C1 | `language-mandarin-c1` | 20 | Provisional release prepared; Mandarin educator review pending |
| Standard Mandarin | C2 | `language-mandarin-c2` | 20 | Provisional release prepared; Mandarin educator review pending |

**Total language provision:** 18 courses and 360 day-by-day lessons, with a staged five-edge progression graph for each language.

### Standards and claims

- French content is internally mapped to selected CEFR descriptors, but Nova does not issue official CEFR examinations or certificates. A qualified French educator must verify level mapping, grammar, vocabulary, pragmatics, pronunciation, audio, answer keys and all four skills.
- Arabic A1–C2 are internal MSA progression stages, not a claim of CEFR equivalence. MSA literacy and formal communication are separate from any named spoken dialect. No learner result in MSA is evidence of fluency in every Arabic dialect.
- Mandarin A1–C2 are internal Standard Mandarin progression stages, not a claim of HSK or CEFR equivalence. Any future HSK mapping must be checked against the current official standard and syllabus. Pinyin is not a substitute for character literacy.
- No Nova-generated audio is represented as native-speaker validated. Pronunciation models, vocalisation, tone, character stroke order and translations require specialist verification.

## Learning and assessment components

Each of the 18 language courses is designed to contain:
- 20 consecutive daily lessons with learning outcomes, core study, worked application, guided practice, independent practice, self-check and references.
- A lesson-specific formative knowledge check for each daily lesson.
- A six-question course-level mastery check with answers, distractors and explanations matched to that language and level.
- A portfolio assignment covering relevant reading, listening, speaking, writing, interaction/mediation, source use and reflection.
- A recommended prerequisite edge from the immediately preceding internal level; placement and remediation must remain accessible and no-cost.

The importer is being updated to publish the course, lessons, lesson quizzes, mastery quiz and assignment together as provisional content. Learner-facing descriptions and assessment labels must disclose that external review is pending. Instructor-owned content and learner activity remain protected by the source-ownership and activity checks.

## Digital forensics supplemental course

| Course | Sessions | Release boundary |
|---|---:|---|
| `cs-digital-forensics-foundation` | 20 | Provisional instructional content only; synthetic datasets only. Real evidence intake and real-world casework remain disabled. |

The course covers lawful authority and scope, evidence registration, hash interpretation, timestamps, source-to-parser reconciliation, custody, reproducible examination, hypothesis testing and balanced reporting. It does not provide a live forensic case-management workbench. A real-evidence workflow requires separate implementation and independent practitioner, legal and privacy review.

## Automated release checks

The controlled release must pass:
1. All 18 language files have exactly 20 consecutive daily sessions.
2. Every day includes all required classroom components.
3. Every course slug is registered in the importer and prerequisite seeder.
4. Every non-foundation language level has its own level-specific course mastery question bank; no unrelated fallback quiz is acceptable.
5. The importer publishes course records, lessons, lesson quizzes, mastery quizzes and assignments together, with provisional notices.
6. Post-import database audit confirms 87 published courses in total (68 existing + 18 language + 1 forensic), 20 published lessons per supplemental course, published lesson checks, at least six course mastery questions and a published assignment.
7. The 15 language prerequisite edges exist: five French, five MSA and five Mandarin.
8. The digital-forensics description and assignment restrict practical work to synthetic datasets and disclose that real-evidence intake is disabled.

Automated checks establish structural and data-integrity conditions only. They do not establish linguistic accuracy, pedagogical quality, CEFR/HSK equivalence, legal compliance or academic approval.

## Rolling human review

- Reviewers are invited to volunteer first. If a reviewer explicitly says they cannot volunteer or declines voluntary work, only then may Nova ask whether they would consider paid work and request a quotation. No paid engagement or fee may be accepted without the owner's explicit approval.
- When a reviewer expresses interest, provide the complete pathway scope: all six levels, all daily lessons, assessments, answer keys, assignments, progression and resources. Record the exact items within their competence and their exclusions.
- Log every finding against the course slug, lesson/day, content version and severity. Incorporate corrections through versioned changes and rerun the relevant automated checks.
- A completed review applies only to the exact items and revision examined. No partial review, silence, automated test or positive introductory reply is whole-pathway approval.
- Public wording must remain “Provisional — external review pending” until the relevant review has been completed. Do not claim accreditation, certification or institutional endorsement.



## Production release timing and Neon Free quota safeguard

The production Neon project is on the `free_v3` plan. The latest project record showed approximately 5.27 GB of data transfer in the current December period, above the documented 5 GB Free allowance. Neon documentation states that exceeding Free plan limits can suspend compute until the next billing cycle or an upgrade. The project was still reporting ready, but a production import now could add transfer and risk interrupting the live API.

No paid upgrade or paid commitment is authorized. The no-cost release workflow is therefore scheduled for **2027-01-01 00:15 UTC**, with daily retries during the first seven days of January. Before any database write it checks the release marker, the pre-release snapshot record, the reset date and a live database connection. It then runs preflight, stages the content unpublished, audits the staged inventory, atomically publishes it and audits the final catalogue. If the database is not accepting connections after the reset, the workflow stops before import and retries on the next scheduled day.

The existing 68-course Nova catalogue remains live. The 19 supplemental courses are **not live yet**; they become visible only after the scheduled production workflow completes successfully. The production snapshot branch is a no-compute recovery point, but a restore drill has not yet been performed; Neon Free does not support protecting the branch against deletion.
