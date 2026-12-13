# Year 2 multidisciplinary teaching-depth upgrade

**Date:** 13 December 2026  
**Scope:** Year 2 of Mathematics, Physics, Engineering, Chemistry, Biology, Arts & Humanities, Social Sciences and Business & Management.  
**Implementation branch:** `nova-year2-curriculum-expansion`

## Why this upgrade was necessary

The initial automated content inspection found 20 lessons in each Year 2 faculty pathway, but the first 12 lessons were materially shorter than the later lessons. Across the eight disciplines, the original Year 2 file averaged approximately 1,300 characters per lesson, with some lessons below 650 characters. They had learning outcomes, a short core explanation, a worked application, practice, a check and references, but several topics did not provide enough teaching depth or practical guidance.

The user-facing course count and lesson count alone did not expose this quality difference. A curriculum can pass a minimum lesson-count and quiz check while still having underdeveloped instruction. The audit has therefore been strengthened to inspect lesson content markers and resource traceability for Year 2 as well.

## Work completed in this upgrade

All 160 Year 2 lessons have been strengthened with:

- Extended conceptual instruction tied to the lesson's actual topic.
- A subject-specific practical, modelling activity, analytical exercise or source-based task.
- Evidence students must submit, so learning is assessed through more than page completion.
- Further study links to open or free-to-access academic resources and tools.
- An access note distinguishing free access from redistribution rights, account limits and institutional requirements.
- For the first 12 days in every faculty, an additional deepening activity and assessment prompt to address the largest original gap.

The eight pathways now include mathematics proof and numerical work; physics modelling and experimental uncertainty; engineering requirements, verification and safety; chemistry mechanisms, analytical validation and laboratory safety; biology genetics, ecology, bioinformatics and biosafety; arts source criticism, translation, archives and interpretation; social-science research design, causal inference and ethics; and business accounting, finance, operations, governance and venture validation.

## Automated structural/content-depth screen

The Year 2 audit now checks each of the 20 lessons in all eight disciplines for:

1. Learning outcomes.
2. Core study.
3. Worked application.
4. Practice.
5. Knowledge check.
6. Study references.
7. Extended instruction and practical.
8. Further-study links.
9. Explicit resource-access note.
10. At least one HTTPS resource link.
11. At least 1,250 characters of instructional content.
12. Absence of the known generic placeholder phrases used by the curriculum audit.

A local content inspection of the updated branch returned the following results:

| Discipline | Lessons checked | Minimum lesson length | Average lesson length | Structural failures |
|---|---:|---:|---:|---:|
| Mathematics | 20 | 1,656 | 2,293 | 0 |
| Physics | 20 | 1,655 | 2,221 | 0 |
| Engineering | 20 | 1,611 | 2,221 | 0 |
| Chemistry | 20 | 1,652 | 2,221 | 0 |
| Biology | 20 | 1,604 | 2,207 | 0 |
| Arts & Humanities | 20 | 1,573 | 2,185 | 0 |
| Social Sciences | 20 | 1,528 | 2,163 | 0 |
| Business & Management | 20 | 1,575 | 2,181 | 0 |

*Character counts are a screening measure, not a measure of academic quality. The automated audit verifies the presence and minimum depth of instructional elements; it cannot certify factual accuracy, suitability of every reference, laboratory competence or university equivalence.*

## Next quality steps

- Run the repository's Year 1 and Year 2 curriculum audit in GitHub Actions before merge.
- Re-import the updated Year 2 markdown into the production database after merge; the API deployment's curriculum importer is coupled to the release.
- Review Year 2 assessment questions to ensure they test the added teaching material rather than merely repeating definitions.
- Conduct a lesson-by-lesson specialist review for factual accuracy, level, workload, accessibility, safety and reference quality.
- Continue the same content-depth audit for CS Years 2–7 and all other faculty years; this upgrade does not claim that those later stages have completed human subject review.

## Academic integrity and resource licensing

The added resources are discovery links. Open access does not always mean open licence. Students and faculty must check the provider's current reuse and redistribution terms. Commercial dictionaries, textbooks, MATLAB and subscription journals remain commercial or institutionally licensed where applicable; Nova links to lawful alternatives but does not provide paid access.
