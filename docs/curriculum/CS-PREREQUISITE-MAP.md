# Computer Science & Software Engineering — Prerequisite Map

**Status:** proposed curriculum control document; not a substitute for lesson-level prerequisite metadata in the enrolment system.  
**Scope:** Years 1–7, including the 20-day shared Year 7 research/capstone core and the five optional specialist studios.  
**Purpose:** make assumed knowledge explicit, prevent learners from being blocked by unstated language/tool prerequisites, and provide free, low-bandwidth remediation before a learner enters a dependent lesson.

## Entry principle

A learner may enter Year 1 without prior programming experience. The programme must not assume that a learner owns a laptop, has paid cloud access, or has installed proprietary software. Every required skill must be taught earlier in the sequence or supplied as a clearly labelled, free readiness bridge. A readiness bridge is preparation, not an extra numbered curriculum day.

## Programme dependency spine

| Stage | Required prior learning | Readiness evidence / gate |
|---|---|---|
| Year 1 — computational foundations | Basic numeracy, fractions, ratios, elementary algebra, reading instructions and file/folder concepts. No programming prerequisite. | Complete a short numeracy and digital-literacy diagnostic. Offer worked refreshers; do not exclude a learner for a gap that the bridge can repair. |
| Year 2 — JVM, algorithms, C and databases | Year 1 Python, functions, data structures, Boolean logic, discrete structures and introductory calculus. | Java entry bridge before Day 1; C syntax/compilation bridge before Day 11; algorithm and logic readiness check. |
| Year 3 — operating systems, networks, retrieval and distributed systems | Year 2 programming, C pointers/memory, data structures, asymptotic analysis, relational databases and transaction concepts. | Compile/run a small C program; explain process vs thread; trace a data structure; write basic SQL. Provide a simulator or browser alternative where local tools are unavailable. |
| Year 4 — computation theory, compilers and systems languages | Year 3 C, process/memory concepts, networking basics, data structures, mathematical logic, sets, relations and proof by induction. | Construct a DFA, trace a grammar derivation, explain a pointer/lifetime issue and solve a basic recurrence. |
| Year 5 — professional software and cloud systems | Year 4 algorithms, compiler/type concepts, Rust/TypeScript foundations, databases, networks, testing and version control. | Build and test a small typed service; explain HTTP, SQL transactions, Git branching and automated tests. Cloud deployment must have a no-cost/local equivalent. |
| Year 6 — advanced systems, AI/ML, security and reliability | Year 5 software architecture, systems programming, databases, networks, distributed systems, probability/statistics, linear algebra and calculus. | Track-specific diagnostic for systems, ML, security or reliability. Publish expected weekly workload and low-spec alternatives before enrolment. |
| Year 7 — shared research/capstone core | Successful Year 6 study or demonstrated equivalent; research literacy, programming/testing, data handling, ethics, security and reproducibility. | Approve a scoped proposal, data/IP plan, evaluation plan and supervisor/mentor check before specialist implementation. |
| Year 7 — one selected specialist studio | Shared Year 7 core plus the named studio's prerequisites below. Learners select one studio; the five alternatives are not cumulative requirements. | Studio-specific readiness check and approved access/safety plan. |

## Year 2 entry bridges

### Java bridge — required before Year 2 Day 1
Teach source files, classes, `main`, primitive/reference types, variables, conditionals, loops, methods, arrays, compilation and execution. Include a Python-to-Java comparison, one worked program with expected output, a debugging exercise and a readiness quiz. A learner who cannot yet write a small Java method should complete this bridge before JVM memory/layout lessons.

### C bridge — required before Year 2 Day 11
Teach compiler/toolchain basics, translation units, headers, `main`, declarations, primitive types, expressions, conditionals, loops, functions, arrays, strings and the relationship between an object and its address. Introduce pointers only at the conceptual level; the numbered lessons teach pointer semantics and lifetime in depth. Include a compiler-free trace/simulator route and an optional local compiler route. A learner must compile or accurately trace a small C function before proceeding.

## Year 3–6 prerequisite controls

- **Operating systems and systems programming:** require C functions, pointers, arrays, object lifetime, process basics and command-line literacy before kernel/process and memory lessons.
- **Algorithms and data structures:** require Year 1 collections, functions and logic plus Year 2 asymptotic analysis and tree invariants before advanced search, indexing and scheduling.
- **Networking and distributed systems:** require basic IP addressing, processes, sockets and concurrency before TCP traces, RPC, consensus and Raft. Teach protocol layering before packet-capture interpretation.
- **Databases and backend engineering:** require SQL, keys, constraints, transactions and isolation before ORM, service persistence, replication and distributed data design.
- **Formal methods and compilers:** require sets, relations, Boolean logic, proof by induction, finite automata and grammar notation before parsing, type systems and semantic analysis.
- **Machine learning and LLM engineering:** require linear algebra, calculus, probability, statistics, Python, data structures and experimental design. Do not present model APIs as a substitute for understanding evaluation, leakage, uncertainty and limitations.
- **Security engineering:** require networking, operating systems, identity/access control, secure coding and written authorization boundaries before offensive-security demonstrations. Labs use isolated targets or synthetic data only.
- **Graphics, GPU and embedded systems:** require linear algebra, coordinate systems, programming, memory and concurrency. Physical electronics/mains work requires qualified supervision; simulator or recorded-data alternatives must be provided.

## Year 7 specialist studio readiness

| Studio | Required preparation before the studio |
|---|---|
| Enterprise databases | SQL and transaction isolation; schema design; indexing/query plans; backup/recovery; distributed data fundamentals; privacy and access control. |
| Bioinformatics | Python; probability/statistics; genetics and sequence concepts; data provenance; reproducible analysis; synthetic/public data and privacy safeguards. |
| Security research | Operating systems; TCP/IP; secure coding; threat modelling; cryptographic concepts; explicit authorization, isolated lab scope and responsible disclosure. |
| Embedded / IoT systems | C; binary/bitwise operations; digital logic; basic circuits; timing/concurrency; hardware datasheets; low-voltage supervised practice and simulator alternative. |
| Real-time graphics | Linear algebra; geometry; algorithms; C/C++ or equivalent systems language; GPU pipeline concepts; shader debugging; device-independent fallback exercises. |

## Readiness, remediation and progression rules

1. **Diagnose, do not gate on identity or equipment.** Use short formative checks to identify missing knowledge. A failed diagnostic routes the learner to a bridge, not a dead end.
2. **State prerequisites at the point of use.** Every course overview and lesson that depends on a non-obvious skill must name it and link to the exact earlier lesson or bridge.
3. **Separate required from optional tools.** Mark each tool as required/free, optional/free, paid/proprietary, or hardware-dependent. A paid option may never be the only route for a core outcome.
4. **Use mastery checks.** A learner demonstrates the prerequisite through an explanation, worked trace, small artifact or quiz with feedback and a retry path.
5. **Preserve progression records.** Record the prerequisite outcome and bridge completion in the learner's progress history; do not silently mark an unattempted prerequisite as passed.
6. **Allow equivalent prior learning.** Provide a diagnostic challenge for learners with existing experience; award readiness only on demonstrated evidence.
7. **Review dependencies when lessons change.** Curriculum CI should flag unknown lesson references, cycles, missing bridge targets and prerequisites that point to later lessons. Human academic review must approve substantive changes.

## Implementation requirements

- Convert this map into structured prerequisite metadata on courses/lessons before using it to block enrolment.
- Add stable lesson identifiers and explicit `prerequisiteLessonIds` / `bridgeIds` rather than relying on display titles.
- Build a directed acyclic graph check: reject self-dependencies, unknown IDs and cycles; warn when a required dependency is not available to the learner.
- Show the learner the reason for a prerequisite, the specific lesson/bridge, estimated study time and an accessible alternative.
- Do not enable hard enrolment blocking until the mapping has been reconciled against the actual imported lesson IDs and tested with learner and instructor roles.

## Review limitations and next evidence

This map is an academic design baseline derived from the programme sequence and the two-pass CS review. It is not yet wired into course metadata or enrolment logic. Before release, reconcile every dependency against the 270 actual lesson sections, run a graph validation, and have a qualified CS educator review prerequisite sufficiency. Human review, code execution, answer-key verification and resource/licence checks remain separate release gates.


## Implementation status — 14 December 2026

The prerequisite map is now being connected to production course records through the `CoursePrerequisite` relation and an authenticated readiness endpoint.

- The migration derives year-to-year progression edges from the published course inventory for all eight non-CS faculties and the CS common pathway.
- Each Year 7 CS specialist studio receives a Year 6 foundation recommendation and a separate shared-core prerequisite.
- The shared Year 7 core prerequisite is explicitly enforced at specialist enrolment because the existing enrolment route already requires all 20 core lesson mastery records. Other year-to-year edges remain non-blocking preparation guidance.
- The learner API reports the prerequisite course, rationale, remediation, status and mastery counts. It does not expose another learner's records.
- The classroom displays these requirements and links learners back to preparation courses.
- No prerequisite is based on device ownership or payment for software. Readiness gaps route to free lessons and instructor support.

**Important boundary:** This implementation is a course-level progression spine, not a claim that every individual lesson dependency in the 270-section CS corpus has been manually mapped. Lesson-level dependencies, the Java and C bridge IDs, cycle validation at lesson granularity and qualified CS educator approval remain outstanding before any additional hard gates can be enabled. The Year 7 common-core gate is retained and transparently displayed.
