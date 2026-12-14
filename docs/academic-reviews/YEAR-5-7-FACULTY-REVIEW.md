# Year 5–7 Faculty Curriculum Review

**Scope:** Eight faculties × three year levels × twenty daily lessons = 480 importer-visible teaching lessons.  
**Source of truth:** Faculty-specific `lessons/<faculty>/year-5|6|7/TEACHING-EXPANSION.md` files selected by `platform/api/prisma/import-curricula.ts`.  
**Status:** Internal academic-design and release-quality review. This is not external subject-specialist certification, accreditation or a guarantee of resource availability.

## Review pass 1 — instructional design and disciplinary specificity

The review targets the lesson files consumed by the production curriculum importer, not only the parallel interdisciplinary sequence maps.

Each lesson is checked for:

- 3,000 or more characters of instructional content;
- learning outcomes and substantive core study;
- a worked example, guided practice and independent work;
- a knowledge check and self-check answer;
- study references and a learner evidence/deliverable requirement;
- at least two HTTPS resource references;
- a substantive worked example that is distinct across the course; and
- absence of long, repeated generic paragraphs across ten or more lessons in the same course.

The Year 5 Chemistry, Biology, Arts & Humanities, Social Sciences and Business & Management expansions were revised to replace repeated generic analysis and worked-example boilerplate with discipline-specific reasoning. The Year 6 and Year 7 expansions were revised to replace repeated generic methodology and evidence paragraphs with discipline-specific guidance. The guidance now addresses proof assumptions and numerical verification in Mathematics; governing laws, calibration and uncertainty in Physics; requirement traceability, safety and verification in Engineering; reaction conditions, analytical standards and approved laboratory controls in Chemistry; sampling, controls, assay quality and biosafety in Biology; provenance, archives, translation and interpretive alternatives in Arts & Humanities; estimands, identification and research ethics in Social Sciences; and financial assumptions, scenarios, governance and stakeholder effects in Business & Management.

**Measured scope**

- 480 daily lessons across 24 faculty/year teaching-expansion files.
- 20 daily lessons per faculty/year.
- The existing curriculum gate enforces a 3,500-character minimum per importer-visible lesson.
- The audit verifies distinct worked examples and flags repeated long boilerplate.
- The audit output records the actual lesson and resource-link counts for each faculty/year.

## Review pass 2 — references, evidence, safety and release hygiene

The second pass checks:

- at least two HTTPS references in every lesson;
- no non-HTTPS study links;
- resource guidance that prompts learners to identify a chapter, course, edition, version, dataset, record, DOI, accession or standard;
- evidence and source-traceability requirements;
- no common unfinished-content markers such as TODO, TBD, lorem ipsum, example.com or coming soon; and
- explicit safety, supervision, ethics or approval boundaries in applied-science introductions.

The three interdisciplinary `DAILY-CURRICULUM.md` files are explicitly labelled as sequence maps. The faculty-specific teaching expansions are the classroom lesson sources imported into Nova; the maps are not presented as substitutes for those lessons.

## Resource and academic limitations

Automated checks establish structure, length, link format and selected quality signals. They do not establish that every URL is currently reachable, that a resource's licence permits redistribution, or that every portal link points to the best chapter for a particular session. Some references are institutional portals that still require a lecturer to select and record the exact item used. Those checks require a separate live-link, edition and licence review.

The worked examples and lesson plans are internally developed instructional material. They have not been independently peer-reviewed by eight external faculty panels. Local professional accreditation, laboratory approval and institutional ethics approval remain separate responsibilities.

## Release decision

The curriculum is suitable for continued platform integration and lecturer-led moderation, subject to the limitations above. Do not describe this internal review as external accreditation. The curriculum-quality workflow runs `scripts/audit-year3-expanded-courses.mjs` and `scripts/audit-years-5-to-7-safety-evidence.mjs`. Together they verify sequential daily sections, importer mappings, lesson depth, distinct worked examples, repeated-boilerplate signals, references, evidence, HTTPS links, placeholders and applied-science safety boundaries.
