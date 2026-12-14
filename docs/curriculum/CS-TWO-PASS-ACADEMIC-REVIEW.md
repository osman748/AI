# Computer Science & Software Engineering — Two-Pass Academic Review

**Review date:** 13 December 2026  
**Reviewed source:** main branch curriculum snapshot before corrections, with corrections separately recorded below.  
**Initial review scope:** Year 1–6 daily curriculum and Year 7 specialist tracks A, B, C1, C2 and C3. The 20-day shared Year 7 common core was added after the initial review and received its own two-pass review addendum below.  
**Review method:** two independent review passes. Pass 1 evaluates academic structure and teaching quality; Pass 2 evaluates technical correctness, prerequisites, assessment integrity, references, safety and learner access. Whole-file structural checks were applied to every reviewed file; detailed technical spot checks were performed on representative lessons from each year and all five Year 7 tracks. This is an AI-assisted review, not external academic peer review.

## Executive decision

**Status: NOT READY for an academically complete CS programme release.**

The curriculum has substantial strengths: a coherent 20-day progression in Years 1–5, a 100-day Year 6 sequence, five focused Year 7 specialist studios, strong technical demonstrations in several inspected lessons, and frequent practice/knowledge-check/mastery-evidence structures. However, there are prerequisite gaps, inconsistent depth between courses, incomplete practical coverage in some advanced sequences, resource-verification work still outstanding, and a need for lesson-by-lesson expert validation.

The review does not certify that all factual claims, code samples or assessment keys in every lesson have been independently executed or verified. Automated presence checks are screening evidence, not proof of quality.

## Corpus inventory

| Level | Source | Lesson sections | Approximate source length | Review result |
|---|---|---:|---:|---|
| Year 1 | `lessons/year-1/README.md` | 20 | 157,883 characters | Strong foundation; title corrected; day-by-day content is present. |
| Year 2 | `lessons/year-2/README.md` | 20 | 118,480 characters | Substantive systems/algorithms/database sequence; Java and C entry assumptions required explicit bridges. |
| Year 3 | `lessons/year-3/README.md` | 20 | 127,639 characters | Strong OS/network/retrieval progression; practical/tool access and lab reproducibility need checks. |
| Year 4 | `lessons/year-4/README.md` | 20 | 108,561 characters | Strong formal-language/compiler progression; proof rigor and GPU access alternatives need validation. |
| Year 5 | `lessons/year-5/README.md` | 20 | 104,955 characters | Broad enterprise/full-stack sequence; risk of breadth outrunning depth and paid/cloud tool assumptions. |
| Year 6 | `lessons/year-6/DAILY-CURRICULUM.md` | 100 | 334,004 characters | 20 modules × 5 days; ambitious advanced systems/AI/reliability programme. Workload and evidence quality need validation. |
| Year 7 | `lessons/year-7/track-a.md`, `track-b.md`, `track-c1.md`, `track-c2.md`, `track-c3.md` | 50 total | 227,101 characters | Five 10-day specialist studio choices; each needs a substantial defended capstone and access plan. |
| Year 7 common core | `lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md` | 20 | 28,361 characters | Added after the initial review; separately screened in two passes. Shared research/capstone spine is now present, but source pinpoints, project-specific assessment moderation and human review remain pending. |

The reviewed corpus now contains 270 sections: 20 days in each of Years 1–5, 100 in Year 6, 50 optional Year 7 studio days, and 20 shared Year 7 core days. The initial two-pass review applied to the 250 original sections; the common core was reviewed separately in the addendum. The inventory records sections, not an equivalence to academic credits or contact hours.

---

# Pass 1 — Academic structure and instructional quality

## Strengths observed

1. **Year 1 has a coherent foundational arc.** The 20 days progress from Python expressions, names and scope, Boolean logic and predicates, through control flow, functions, data structures, iterators, generators, exceptions/testing, object-oriented concepts and abstract data types, then calculus, discrete structures, digital logic and an integrated capstone.
2. **Year 2 adds meaningful systems depth.** The sequence covers JVM execution and memory, algorithm analysis and balanced trees, then C compilation/memory and PostgreSQL transactions.
3. **Year 3 integrates systems and networks.** The sequence moves from kernel boundaries, virtual memory and concurrency into sockets/TCP/packet analysis, information retrieval and distributed consensus.
4. **Year 4 has a recognizable theory/compiler arc.** Formal languages and automata lead into grammars, parsing, semantic analysis, type systems, Rust/TypeScript and GPU parallelism.
5. **Year 5 addresses professional software architecture.** It covers HTTP/API design, backend frameworks, identity, transactions, caching, RPC, front-end architecture, testing, containers, Kubernetes, Terraform, event streams and GitOps.
6. **Year 6 provides an extended advanced studio.** The 100-day structure makes space for systems programming, concurrency, performance, AI and reliability engineering.
7. **Year 7 offers coherent specialist choices.** The five tracks are enterprise databases, bioinformatics, security research, embedded/IoT systems and real-time graphics. Their stated prerequisites, safety boundaries and mastery evidence are useful.

## Defects and required actions

### P1-01 — Year 1 title did not describe the actual programme
The original title, “Mathematical Rigor & the Imperative Paradigm,” under-described the 20-day curriculum, which includes programming, discrete logic, calculus, data structures and digital logic. This was corrected to **“Computational Foundations: Programming, Logic & Digital Systems.”**

### P1-02 — Year 2 prerequisites assumed languages not explicitly taught in the preceding year
- Day 1 required basic Java syntax, but Year 1 primarily teaches Python.
- Day 11 required basic C syntax, but the earlier Year 2 days focus on Java and algorithms.
- Day 12 also assumes C syntax, arrays and functions.

**Correction made:** added two required entry bridges to Year 2: Java syntax/command-line preparation before Day 1, and C syntax/compilation preparation before Day 11. Each includes a worked mini-example, expected output, practical tasks, a readiness check and free preparation resources. These bridges are prerequisite preparation, not falsely counted as extra curriculum days.

### P1-03 — Prerequisite progression must be verified across the full seven years
Year 3's C/process prerequisites are supported by Year 2's C sequence, while Year 4 formal methods depend on discrete mathematics and proof. Year 5's Java/Python/TypeScript requirements are spread across earlier years. These links should be explicitly recorded in a prerequisite graph and tested before course enrolment. A course-level prerequisite sentence alone is not a complete progression map.

### P1-04 — Practical intensity is uneven
The content includes meaningful practical tasks in inspected lessons, but the number and depth of guided labs varies. In particular:
- Year 3 and Year 4 need evidence that each day has a runnable, testable or proof-based practical where the subject warrants one.
- Year 5 spans many frameworks and cloud-native technologies in 20 days; practicals must use a small coherent reference project rather than superficial tool exposure.
- Year 6's 5–6 hour daily studio expectation is materially heavier than the 60–90 minute Year 1 rhythm and needs a clear workload statement, break structure and lower-resource alternative.
- Year 7 Oracle, graphics and embedded work may require platform-specific hardware/software. The curriculum must specify exactly what can be completed on a phone, low-powered laptop or browser-only environment.

### P1-05 — Capstone expectations need stronger programme-level integration
The inspected courses specify mastery evidence and oral/technical defenses, but the complete CS pathway needs one visible cumulative portfolio record that carries forward tested code, design decisions, research notes, reproducibility artifacts, security/privacy decisions and reflections. Year 7 should require a substantial independently scoped project, literature review, evaluation plan, limitations statement and defense—not only a set of track exercises.

### P1-06 — Year 7 tracks are alternatives, not a complete Year 7 by themselves
The repository says learners choose one specialist studio. The platform must explain the common Year 7 core, research preparation and capstone expectations that sit around the selected studio. Do not present the five options as five required tracks or as interchangeable professional qualifications.

## Pass 1 disposition

- Years 1–5: structurally substantial, but course-by-course content review and prerequisite graph are still required.
- Year 6: substantial volume; workload and practical evidence require review.
- Year 7: useful specialist studios; add a shared research/capstone spine and device-access alternatives.
- Programme-wide: not ready for release as a completed, independently reviewed CS degree-equivalent programme.

---

# Pass 2 — Technical accuracy, assessment, sources, safety and accessibility

## Technical checks that passed in inspected samples

1. **Python foundations:** the explanation distinguishes Python language behaviour from CPython implementation details; expression/type examples are correct; aliasing and mutation are distinguished from rebinding.
2. **Boolean logic:** inclusive OR is distinguished from XOR; the use of truth tables and De Morgan's laws is appropriate.
3. **JVM execution:** the material correctly distinguishes JDK/JVM/class-file bytecode, treats JIT as an implementation strategy, and avoids promising a fixed physical stack-frame layout.
4. **Java object layout and dispatch:** the inspected material explicitly identifies object layout as implementation-dependent and V-tables as a conceptual model rather than a Java language requirement.
5. **C compilation and pointers:** the inspected lessons distinguish language guarantees from ELF/toolchain details, explain pointer bounds and one-past pointers, and identify undefined behaviour risks.
6. **Linux system calls:** the inspected lesson distinguishes C library calls from system calls and correctly warns that writes may be partial and buffering changes traces.
7. **Formal languages:** the inspected definitions of Σ*, ε, ∅, concatenation and double-inclusion proof are sound in the sampled lesson.
8. **HTTP semantics:** the inspected lesson distinguishes safe from idempotent methods and handles retry/duplicate enrolment risk.
9. **Oracle architecture:** the inspected Day 1 lesson distinguishes persistent database files from the running instance, SGA/PGA responsibilities, redo durability and DBWR data-block writing. It correctly warns that SCNs are not wall-clock timestamps.
10. **Security/embedded/graphics tracks:** inspected opening lessons include authorisation and isolation requirements, hardware safety cautions, and API/hardware implementation distinctions.

## Findings requiring correction or further evidence

### P2-01 — Full technical verification is not yet evidenced
The repository has not supplied a complete execution record showing every code sample, command, calculation, quiz key and answer rationale was independently tested. Code should be executed in clean environments and outputs recorded; mathematical derivations should be independently recomputed; quiz keys should be checked against the taught content.

**Action:** create a lesson-level verification log and run reproducible tests for all code-bearing lessons. Do not mark lessons as “tested” merely because code is present.

### P2-02 — Resource references are sometimes course-level rather than lesson-specific
The curriculum includes credible official references and open textbooks in many inspected lessons. However, links alone do not prove that the exact cited section supports the lesson or that the version is current. Paid and proprietary products (for example Oracle tooling, GPU/cloud services, enterprise frameworks or specialist hardware) need explicit licence, pricing and free-alternative labels.

**Action:** attach a source record to each lesson: creator, exact title/edition/version, chapter/section, stable URL, access date, licence/reuse status, price/access restrictions, and free alternative. Do not reproduce copyrighted books or paid course content.

### P2-03 — Assessment validity needs lesson-by-lesson checking
The inspected lessons generally include knowledge checks and mastery evidence. This does not prove that all answer keys are correct, that distractors diagnose misconceptions, or that assessment tasks measure all stated outcomes.

**Action:** check each item for one defensible answer, provide a rationale, map it to an outcome, and include correction/retry guidance. Use rubrics for open-ended proofs, code, experiments, reports and designs.

### P2-04 — Some practical tasks need stronger reproducibility specifications
For code, networking, GPU, database and security labs, require environment/version records, setup commands, test data, expected outputs, reset/cleanup steps and failure troubleshooting. For security labs, scope and isolation must be explicit. For embedded/electrical tasks, no mains or safety-critical work without qualified supervision. For bioinformatics, synthetic/public data and privacy constraints should be explicit.

### P2-05 — Access alternatives need to be visible at the point of use
The repository often says that local/simulated alternatives exist, but each lesson should identify the exact no-cost, low-bandwidth and low-spec path. Browser tools can change or impose usage limits. Students in Ghana should not be required to buy paid cloud services, proprietary software or specialist hardware to complete a core assessment unless a fully equivalent accessible alternative is provided.

### P2-06 — Workload and contact-time expectations need consistency
Year 1's daily rhythm suggests about 60 minutes while individual lessons estimate 75–100 minutes. Year 2–5 lessons often estimate 90–130 minutes, and Year 6 expects 5–6 hour studio days. Publish realistic workload ranges and distinguish guided contact, independent study and optional extension work.

### P2-07 — Version-sensitive technical material needs explicit version policy
JDK, Python, PostgreSQL, Linux, Kubernetes, Terraform, CUDA, Vulkan, Oracle and framework behaviours change over time. Pin a tested version or define a supported version range; include an update review date and label implementation-specific behaviour.

## Pass 2 disposition

The inspected technical samples are generally careful and frequently correct, but no blanket claim of technical verification is warranted for the complete corpus. The course is **not ready for a full academic release** until lesson-level execution, assessment-key validation, reference verification and accessibility checks have evidence records.

---

## Corrections completed in this review branch

1. Renamed the Year 1 title to match its actual subject coverage.
2. Added a Java prerequisite bridge before Year 2 Day 1.
3. Added a C prerequisite bridge before Year 2 Day 11.
4. Preserved the existing 20-day Year 2 sequence and did not miscount bridge work as numbered lessons.

## Required next work, in order

1. Build a machine-readable prerequisite map and resolve all missing links across Years 1–7.
2. Add a lesson-level verification log for every CS day and specialist track.
3. Execute code examples and test cases in reproducible, supported environments; validate mathematical examples and answer keys.
4. Strengthen Year 5 coherent project continuity, Year 6 workload/accessibility, and Year 7 shared research/capstone spine.
5. Verify every resource's exact edition, chapter, licence, price and free alternative.
6. Complete a second independent human subject review before describing the CS programme as academically reviewed.
7. Only after CS reaches its release gate, expand Mathematics, Physics, Engineering, Chemistry, Biological Sciences, Arts & Humanities, Social Sciences and Business & Management with actual daily teaching for every year.

## Review limitation

This is a two-pass AI-assisted academic review of the repository corpus with detailed checks on representative lessons. It is not a credentialed faculty review, external accreditation decision, or evidence that every code sample has been executed. The next stage must convert these findings into lesson-specific corrections and test evidence.


## Addendum — separate two-pass review of the shared Year 7 core

**Initial file reviewed:** `lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md` (20 days; 28,361 characters). The 14 December revision and its second two-pass review are recorded below.

### Addendum Pass 1 — structure and academic progression

- Confirmed 20 sequential daily lessons, each with outcomes, teacher-led instruction, a worked example, guided practice, independent task, knowledge check and evidence requirement.
- Confirmed progression from problem definition and literature review through ethics, reproducibility, requirements, architecture, evaluation, implementation, testing, security, accessibility, reporting, release readiness and oral defense.
- Confirmed a shared common core followed by one selected specialist studio, rather than requiring all five specialist tracks.
- Confirmed a weighted assessment scheme with a 70% overall threshold and non-waivable safety, ethics, verification and reproducibility requirements.
- Finding: the sequence is coherent as a research/capstone spine. It is not a substitute for the selected specialist track's technical depth or supervised physical/clinical work.

### Addendum Pass 2 — conceptual correctness and assessment safeguards

- Checked the statistical explanations for mean/median, percentile interpretation, sample size, uncertainty and limits of tiny samples. The worked examples are internally consistent.
- Checked the research-method distinctions between topic/problem, question/hypothesis/requirement, primary source/standard/vendor documentation, result/generalisation and example test/proof/invariant.
- Checked the ethics/security safeguards: authorisation before external testing, synthetic/public data preference, privacy/data minimisation, IP/licensing review, and safe handling of sensitive or physical systems.
- Checked the reproducibility and evaluation guidance: versioned environments, raw data retention, baseline definition, test oracles, failure recovery and honest limitations.
- Checked accessibility and technical-writing expectations, including keyboard/assistive-technology checks, citation provenance and artifact manifests.
- Finding: no critical conceptual contradiction was identified in this AI review pass. This is not evidence that the references have been checked line-by-line or that every project-specific assessment has been moderated.

### Remaining actions for the common core

1. Add pinpoint chapter/section references to the daily lessons, not only a course-level reference list.
2. Create a project-specific marking rubric and moderation guide for the selected track's technical artefact.
3. Have a qualified human reviewer assess research methods, ethics and capstone standards.
4. Test the course on a low-spec device and mobile browser; the common core is designed to be hardware-light, but this still requires acceptance testing.


## Revision addendum — 14 December 2026

**Revised source:** `lessons/year-7/CS-COMMON-RESEARCH-CAPSTONE.md`  
**Revision commit:** `0bfd33fd376471bb658ad881431b5fb1e2241c41`  
**Revised source size:** 69,249 characters after merging the original extended seminars, 20 new classroom studios and 20 verified daily reading pointers.  
**Scope:** all 20 common-core days, the course-wide assessment boundary, the common reference list, and the new importer-facing lesson structure.

### Revision Pass 1 — instructional depth and sequence

- Rechecked all 20 day boundaries after the additions. Each day now contains its original outcome, instruction, worked example, guided practice, independent task, knowledge check, answer and evidence, plus a separate extended classroom studio.
- Confirmed the extended studio is placed inside its corresponding day, including Day 20 before the course-wide assessment section.
- Confirmed the lessons move in a defensible sequence: problem framing; question and criteria; search; critical reading; ethics; reproducibility; requirements/threat modelling; architecture; evaluation; prototype; correctness; performance/reliability; security; accessibility; interpretation; writing; release; defense; final audit; final defense.
- Measured the importer-bounded daily sections at 2,638–3,877 characters. The 19 pre-existing extended seminars were preserved, and all 20 days now also contain a separate extended classroom studio. The course-wide assessment and reference list are excluded from the Day 20 lesson body by the revised importer.
- Confirmed the final assessment weights total 100%, and the final defense rubric weights total 100%.
- **Pass 1 finding:** the revised common core has a more substantial daily classroom structure and assessable practice. It remains a research-methods spine, not a substitute for specialist technical instruction or supervised laboratory work.

### Revision Pass 2 — technical correctness, safety and assessment

- Rechecked the distinction between research question, hypothesis, requirement and acceptance criterion; these are treated as related but non-interchangeable concepts.
- Rechecked the guidance on source provenance, standards, vendor documentation, peer-reviewed evidence, generalisability and pinpoint citation.
- Rechecked research safeguards: written authorisation for security testing, synthetic or appropriately governed data, privacy minimisation, licensing, institutional ethics review where applicable, and safe physical-system boundaries.
- Rechecked reproducibility and evaluation guidance: versioned environments, raw-data retention, controlled baselines, sample/workload definitions, test oracles, uncertainty, alternative explanations and validity threats.
- Rechecked that simulation, local prototypes and measured physical results are not conflated, and that negative or null results can be reported honestly.
- Rechecked the inline knowledge-check format: all 20 days contain a question and an explicit answer; all 20 now also contain a separate extended classroom studio. The importer parser now recognises this format and constructs lesson-level answer-keyed quizzes when the importer runs.
- **Pass 2 finding:** no critical conceptual contradiction was identified in this AI review. The quiz generation and mastery records still require runtime integration testing; the 20 common-core daily reading pointers now have verified source identity, access, edition/status and lesson relevance; resource verification for the remaining 250 CS sections is still pending.

### Platform integration correction

The importer now has a dedicated Year 7 common-core course specification, recognises the em-dash day-heading format, stops Day 20 at the course-wide assessment boundary, and parses inline knowledge checks. The current main-branch importer improvements were preserved while the course mapping was revised. The seed data now defines the common-core course and its capstone assessment. The production deployment now separates the 20-day common core and five 10-day elective studios into six published course records. The live catalogue and audit confirmed 68 published courses and 1,398 lessons overall, including 270 CS lessons; Year 7 contains the 20-day core and five distinct 10-day electives.

The five Year 7 specialist studios are now defined as five separate elective course records rather than one 50-lesson bundle. The earlier course-wide teaching seminars in the common-core source were preserved during the merge. Learner enrolment is gated on mastery of all 20 common-core lessons and limited to one active or completed specialist studio enrolment at a time; a withdrawn enrolment can be replaced. The corresponding API smoke tests passed in CI, including the common-core enrolment/mastery gate and one-studio restriction.


### Resource verification — two focused passes, 14 December 2026

**Pass 1: source identity and access.** The 20 common-core lessons now contain explicit daily reading links. Official/publisher sources were checked for ACM ethics, the joint ACM/IEEE-CS software-engineering code, NIST SSDF 1.1, NIST AI RMF 1.0, WCAG 2.2, OpenStax Statistics 2e, Google SRE, Git/Pro Git, Hypothesis, OWASP WSTG v4.2 and Zenodo. The Kitchenham report and FAIR paper were checked against their document/publisher metadata.

**Pass 2: edition, currency, relevance and licence caveats.**
- NIST SSDF 1.1 is the final February 2022 publication; SSDF 1.2 remains an initial public draft in this verification.
- NIST AI RMF 1.0 remains the final 2023 framework. SI RMF 2.0 was released as a draft on 9 December 2026, with comments due 8 February 2027; the lessons label it as draft, not a final standard.
- WCAG 2.2 is a W3C Recommendation. OWASP WSTG v4.2 is pinned as the stable assessment reference while v5.0 remains in development.
- Google announced a rewritten SRE second edition on 12 October 2026. The lesson links to the official hub and uses verified first-edition chapter pages for free, directly accessible reading; access to all second-edition content is not assumed.
- Pro Git's online second edition is from 2014 and states CC BY-NC-SA 3.0. Current Git reference documentation is linked separately.
- The ACM/IEEE-CS Software Engineering Code remains Version 5.2, identified by ACM as current for the joint code but dated January 2008; its age is disclosed.
- Zenodo's help pages are free. Its CC-BY default is not permission to relicense third-party material; learners are instructed to confirm rights before publishing.
- Kitchenham & Charters' 2007 Version 2.3 report is a foundational, dated method and the linked PDF is hosted by a university mirror; the course links to it and does not redistribute it.
- OpenStax 2e, the FAIR article, Hypothesis documentation and the other listed reading portals are freely accessible as checked.

The register now marks the 20 Year 7 common-core reading pointers as verified at the link/version level. This is not a full audit of all 270 CS sections, not a claim that every source is openly licensed for redistribution, and not external peer review.

### Remaining release evidence

1. Re-run CI and the Render curriculum audit after the latest reading-map and resource-audit documentation changes.
2. Continue exact edition, access and licence verification for the remaining 250 CS lesson sections; the 20 Year 7 common-core pointers have been checked and caveats recorded.
3. Obtain qualified human subject review and learner-facing mobile/low-spec acceptance evidence before claiming academic release.

**Release decision remains: NOT APPROVED.** This revision improves the academic design and importer implementation; it does not constitute external peer review, accreditation or completed production acceptance.

