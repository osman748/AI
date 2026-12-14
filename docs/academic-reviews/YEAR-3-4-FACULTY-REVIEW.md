# Year 3–4 Faculty Curriculum Review

**Scope:** Eight faculties × two year levels × twenty lessons = 320 importer-visible lessons.  
**Review branch:** `curriculum/deepen-faculty-years-3-4`  
**Status:** Internal academic-design and release-readiness review; not external accreditation or independent subject-expert certification.

## Review pass 1 — instructional design and disciplinary depth

The first pass reviewed the actual `TEACHING-EXPANSION.md` files consumed by the curriculum importer, rather than relying only on the parallel catalogue summaries.

Every lesson was checked for:
- learning outcomes and a substantive core-study section;
- a worked example and guided practice;
- independent work;
- a knowledge check and self-check answer;
- study references; and
- a learner evidence or deliverable requirement.

**Measured results**
- 320 of 320 lesson sections present (20 per faculty/year file).
- Minimum lesson length: 2,509 characters.
- Mean lesson length: 2,956 characters.
- Maximum lesson length: 7,953 characters.
- All 320 lessons contain every required instructional marker.

The additions are discipline-specific: mathematical proof and numerical stability; physics modelling and measurement uncertainty; engineering design calculations and verification; chemistry equilibrium, kinetics and analytical evidence; biological gene regulation, host–microbe systems and reproducible omics; humanities source criticism and interpretation; social-science research design and causal inference; and business accounting, finance, operations and governance.

## Review pass 2 — sources, evidence, safety and release hygiene

The second pass checked:
- at least one HTTPS study-resource URL in every lesson;
- evidence/deliverable requirements in every lesson;
- absence of non-HTTPS resource links;
- absence of common unfinished-content placeholders; and
- explicit safety/supervision framing in Engineering, Chemistry and Biology course introductions.

**Measured results**
- 616 HTTPS resource links across the 320 lessons (1.93 per lesson on average).
- 320 of 320 lessons contain an evidence requirement.
- Zero non-HTTPS links in the reviewed teaching expansions.
- Zero detected TODO, TBD, lorem ipsum, example.com or coming-soon placeholders.
- Applied-science introductions include safety, risk or supervision framing.

The safety language keeps hazardous engineering, chemical and biological work within approved facilities and qualified supervision. Social-science materials use public or synthetic data for exercises unless ethics approval and consent are in place. Humanities lessons require source attribution, rights awareness and transparent provenance. Business exercises identify the boundary between academic analysis and professional legal, tax or investment advice.

## Release limitations and remaining human checks

This review establishes structural depth, visible instructional components, reference-link syntax and release hygiene. It does **not** establish that every external link is currently reachable, that every edition or licence is the best available for every learner, or that every disciplinary claim has received independent expert peer review. Those checks require periodic source verification and qualified subject specialists.

The lesson materials are Nova-authored educational resources. They do not confer accreditation, professional authorisation or degree equivalence. Practical work must follow the relevant institutional safety, ethics and legal requirements.

## Review outcome

No structural, depth-threshold, evidence-marker, HTTPS-format or placeholder blocker was detected in the two internal review passes. The curriculum-quality workflow remains the final automated gate; production import should occur only after the pull request checks pass.

**Measurement note:** Character counts are taken from the complete importer-visible daily lesson section, including its day heading. The CI audit reads the same source sections that the curriculum importer consumes.
