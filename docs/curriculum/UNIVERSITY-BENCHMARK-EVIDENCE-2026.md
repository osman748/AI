# Nova evidence-based university curriculum benchmark — 2026

**Review date:** 13 December 2026  
**Scope:** Programme and course-sequence comparison across Computer Science and eight additional faculties.  
**Evidence level:** Official university programme/degree pages and course descriptions were inspected for the comparators listed below. This is a programme-level audit; it is not yet a verified lesson-by-lesson equivalence map or an accreditation assessment.

## Executive findings

Nova's repository and live course catalogue contain a substantially broader curriculum than the short foundation pages suggest. The programme map specifies seven learning stages across nine faculties, and the published-curriculum quality workflow reports 63 published courses and 1,378 instructional lesson sections. That establishes breadth and structured progression, but it does **not** by itself establish the depth, credit equivalence, laboratory competence, supervised teaching or academic standard of a university degree.

The evidence comparison identifies five recurring weaknesses:

1. **Programme architecture:** Nova's seven-stage structure does not match the usual three- or four-year undergraduate structures used by the comparators. Define learning-stage exit awards only if formally validated; otherwise describe these as seven progressive learning stages, not seven university years or an accredited degree.
2. **Practical and research evidence:** the comparator programmes require or strongly emphasise laboratories, design projects, research experience, tutorials, dissertations, theses or substantial written work. Nova's course-level practical packs, assessment rubrics, lab protocols and capstone evidence remain uneven.
3. **Prerequisite and repetition control:** some foundational themes reappear in later-year course titles (notably Chemistry and Business). Later appearances must be explicitly more advanced, not a repeat of introductory material.
4. **Distinct disciplinary pathways:** Engineering, Social Sciences and Arts & Humanities are still too broad unless students can choose coherent branches (e.g. mechanical/electrical/civil; sociology/politics/economics/psychology; history/philosophy/languages/literature/visual arts).
5. **Resource-to-lesson traceability:** a global resource directory is useful, but every course/session still needs a verified core text, supplementary reading, lecture/video, software/simulator, practical and assessment link. Paid access and reuse licences must be visible.

## What the comparison means

- University comparators are selected because they have a recognised department or programme in the discipline being compared. They are not being ranked as universally superior institutions.
- A university syllabus is evidence of its own programme design, not permission to copy its protected course materials.
- Nova can adopt learning outcomes, topic coverage, practical expectations and assessment principles while writing original teaching materials and linking lawful sources.
- "Equivalent to MIT/Oxford/Wharton" must not appear in Nova marketing. The comparison is an internal quality benchmark only.
- The comparator pages change over time. Re-check the official programme and module pages before every major curriculum revision.

---

## 1. Computer Science and Software Engineering

**Comparator:** MIT Electrical Engineering and Computer Science, SB Computer Science and Engineering (Course 6-3). MIT's official degree chart includes programming, software construction, mathematics for computer science, algorithms, computability/complexity, systems or operating systems, low-level C/assembly, computation structures, databases, probability/statistics or linear algebra, advanced subjects, an AI requirement, laboratory and communication requirements.

**Nova course sequence:** Year 1 Mathematical Rigor & Imperative Programming; Year 2 Object-Oriented Architecture & Low-Level Memory; Year 3 Operating Systems, Deep Networks & Distributed Fabrics; Year 4 Theory of Computation, Language Paradigms & Parallel Runtimes; Year 5 Professional Enterprise Development & Cloud-Native Architectures; Year 6 Systems, AI and Reliability Engineering; Year 7 Specialisation, Residency and Launch.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Python, discrete mathematics, calculus, Boolean logic and architecture align with MIT's programming, math and computation-structure foundations. | Add explicit programming problem sets, software testing, data structures and algorithmic reasoning at the appropriate level; include technical communication and a documented lab. |
| 2 | Java/C, JVM memory, trees, complexity and PostgreSQL align with software construction, low-level programming, algorithms and database systems. | The source map itself marks the full day-by-day teaching pack and JVM/Valgrind/transaction labs as pending. Build a complete lab sequence, test suites, debugging evidence and transaction exercises. |
| 3 | OS internals, MMU, schedulers, TCP sockets, Wireshark, IR, Go concurrency and Raft provide strong advanced systems breadth. | The repository explicitly records neural IR, Packet Tracer access, cloud VM layout teaching and complete TCP/Wireshark labs as gaps. Verify the two user-supplied OS book citations before using them. |
| 4 | Automata, formal languages, compilers, Rust, TypeScript and CUDA align with theory, language paradigms and parallel computation. | Build proof-based automata/grammar exercises, a complete compiler project, comparative Rust/TypeScript labs and a GPU practical with a low-cost/no-GPU alternative. |
| 5 | Spring Boot, FastAPI, NestJS, React/Next.js, OAuth/JWT, Redis, Terraform, Docker, Kubernetes and Kafka cover production software and cloud systems. | Separate the framework overview into assessed projects: API design, secure authentication, database migrations, integration tests, WCAG checks, CI/CD and deployed observability. The source map records these framework-specific projects as pending. |
| 6 | C++/Rust/Go, ML/LLM engineering, security engineering, SRE and large-scale architecture are advanced and relevant. | Add reproducible compute budgets, baseline-vs-model evaluation, dataset provenance, GPU-free paths, isolated security labs, threat-model rubrics and performance benchmarks with hardware conditions. |
| 7 | Database/cloud, bioinformatics, security, embedded and graphics tracks provide specialisation breadth, followed by residency and thesis/defence. | Track-specific syllabi, residency partners, supervisor criteria, publication ethics and capstone rubrics remain pending. Do not promise industry placement until partners and placements exist. |

**CS priority:** Preserve the technical ambition, but finish the missing Years 2–7 teaching packs, practicals and assessments before calling the whole seven-stage pathway complete. Add a common mathematics, statistics, communication and research spine, plus a transparent prerequisite graph.

Official comparator: [MIT Course 6-3 degree chart](https://catalog.mit.edu/degree-charts/computer-science-engineering-course-6-3).

---

## 2. Mathematics

**Comparator:** University of Cambridge Mathematical Tripos. The official course information describes Parts IA, IB and II across three consecutive years, with an optional fourth-year Part III. The first year is tightly structured, the second offers some choice and the third offers wide choice. Cambridge also identifies computational projects; its course page notes that most assessment is examination-based, with limited continuous assessment outside computational projects.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Mathematical language, algebra, functions, calculus and probability establish foundations. | Explicitly teach proof, logic, sets, induction, functions and mathematical writing from the beginning; publish prerequisite diagnostic and worked solutions. |
| 2 | Linear algebra, analysis and inference are appropriate intermediate topics. | Make calculus, vector calculus, matrices, eigenvalues, probability and statistical inference a coherent sequence, not a collection of topic labels. |
| 3 | Real analysis, rigorous limits, metric spaces and continuity provide proof-based depth. | Add sequences/series, uniform convergence, differentiation/integration theory and rigorous epsilon-delta proof practice with assessed proof portfolios. |
| 4 | Abstract algebra, symmetry, groups, rings and fields align with advanced pure mathematics. | Add homomorphisms, quotient structures, linear algebraic structures and proof-based problem sets; state prerequisites from Year 3. |
| 5 | Complex analysis, transforms and PDEs support applied and theoretical work. | Add boundary-value problems, Fourier/Laplace methods, numerical solution and modelling applications. |
| 6 | Topology, geometry, measure theory and functional analysis are advanced subjects. | Provide a choice of coherent pathways and ensure real analysis and linear algebra prerequisites are mastered first. |
| 7 | Advanced algebraic structures and stochastic modelling create specialist options. | Add a supervised research or modelling project, computational project, oral presentation and specialist reading list. |

**Mathematics priority:** Create a proof-and-problem-solving spine, computational projects and a clear choice architecture. Nova's seven stages should be described as an extended pathway; Cambridge's comparator is a three-year Tripos plus an optional fourth year, not a seven-year degree.

Official comparator: [Cambridge Undergraduate Mathematics](https://maths.cam.ac.uk/undergrad/course) and [2026–27 Part IA course guide](https://www.maths.cam.ac.uk/undergrad/files/coursesIA.pdf).

---

## 3. Physics

**Comparator:** Caltech Division of Physics, Mathematics and Astronomy (PMA). Its official 2026–27 course catalogue describes calculus and linear algebra, Newtonian mechanics, electromagnetism, special relativity, waves, quantum mechanics, statistical physics, thermodynamics and experimental physics. Its introductory laboratory description includes instrumentation, data acquisition, statistical interpretation, research record-keeping and experimental analysis.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Measurement, uncertainty, mechanics, waves, heat and electricity provide broad introductory coverage. | Include calculus-based mechanics and a formal laboratory notebook; assess uncertainty propagation and graph/data interpretation. |
| 2 | Fields, waves and modern foundations extend the mathematical and physical base. | Ensure multivariable calculus, vector calculus and differential equations are taught before advanced E&M and quantum topics. |
| 3 | Analytical dynamics and oscillations/waves support core theoretical development. | Add Lagrangian/Hamiltonian mechanics, coupled oscillators, Fourier methods and computational modelling. |
| 4 | E&M, optics/photonics, quantum foundations and relativity match major intermediate physics areas. | Add Maxwell-equation problem sets, interference/diffraction labs, spectroscopy and a structured quantum problem sequence. |
| 5 | Advanced quantum systems and statistical mechanics are appropriate upper-level areas. | Add quantum formalism, operator methods, ensembles, partition functions and computational/statistical labs. |
| 6 | Fluid/continuum models, plasma and astrophysical processes provide advanced options. | Create a coherent specialisation choice; require authentic datasets, numerical methods and instrument/data acquisition work. |
| 7 | Advanced theory/experiment and instrumentation are suitable capstone directions. | Provide a supervised experimental or theoretical thesis, calibrated equipment plans, uncertainty budgets and oral defence. |

**Physics priority:** The largest gap is not topic breadth; it is experimental competence. Simulation is valuable, but it cannot be represented as physical laboratory experience. Every virtual practical must state what it teaches and what requires supervised equipment.

Official comparator: [Caltech PMA Course Catalog 2026–27](https://pma.caltech.edu/academics/course-catalog).

---

## 4. Chemistry

**Comparator:** MIT Chemistry, SB Chemistry (Course 5). Its official degree chart lists inorganic chemistry, biological chemistry, Organic Chemistry I and II, thermodynamics, kinetics, spectroscopy, molecular electronic structure, advanced electives and a departmental laboratory requirement with experimental subjects.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Matter, atomic structure, bonding, stoichiometry, thermochemistry and general chemistry form a suitable base. | Include quantitative problem sets, lab calculations, chemical nomenclature and explicit safety/chemical hygiene training. |
| 2 | Thermodynamics, mechanisms and analysis create an intermediate sequence. | Establish a prerequisite chain across equilibrium, kinetics, acid-base chemistry, electrochemistry and analytical measurement. |
| 3 | Atomic structure and bonding can deepen the foundation. | The same topics appear in Year 1. Label the Year 3 treatment as quantum/advanced bonding and spectroscopy preparation; remove repeated introductory material. |
| 4 | Thermodynamics, equilibrium, kinetics and reaction mechanisms align with physical chemistry. | Add mathematical derivations, rate-law experiments/simulations and equilibrium data fitting. |
| 5 | Organic mechanisms and spectroscopy align with organic chemistry and structure elucidation. | Add synthesis planning, purification, yield, stereochemistry and spectral interpretation; practical work requires supervised laboratory access. |
| 6 | Physical chemistry, quantum models and molecular recognition provide advanced depth. | Add inorganic chemistry as a distinct strand, computational chemistry, statistical thermodynamics and biophysical/biochemical methods. |
| 7 | Advanced synthesis/catalysis and instrumental analysis/chemometrics are suitable specialisations. | Add a supervised research project, instrument calibration, analytical validation, lab safety assessment and capstone rubric. |

**Chemistry priority:** Add a dedicated inorganic chemistry sequence and a real laboratory progression. Virtual labs can prepare learners, but they do not confer wet-lab competence. The Year 1/Year 3 atomic/bonding overlap must be differentiated.

Official comparator: [MIT Chemistry Course 5 degree chart](https://catalog.mit.edu/degree-charts/chemistry-course-5).

---

## 5. Biology and Life Sciences

**Comparator:** Harvard Molecular and Cellular Biology (MCB) concentration requirements. The official requirements include foundational life-science courses, intermediate MCB courses, upper-level STEM, mathematics/computation, chemistry and physics, research experience and tutorial. A thesis is required for highest honours eligibility.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Cells, macromolecules, metabolism, genetics, evolution, ecology, physiology and microbiology provide a broad foundation. | Add explicit experimental design, statistics, microscopy/data interpretation and laboratory notebook practice. |
| 2 | Molecular systems, ecology and bioinformatics connect organismal and computational biology. | Add chemistry, physics, mathematics and statistics prerequisites; make computational work reproducible. |
| 3 | Cell biology, biological chemistry and genetics provide core disciplinary depth. | Distinguish this from Year 1 foundations; add quantitative cell biology, genetics problem sets and molecular experimental methods. |
| 4 | Gene regulation and host/microbe interactions support molecular and cellular specialisation. | Add immunology, molecular methods, controls, experimental design and biosafety. |
| 5 | Genomics, transcriptomics and proteomics are appropriate advanced areas. | Require statistics, sequence-analysis reproducibility, data provenance and critical evaluation of genomic studies. |
| 6 | Bioinformatics, reproducible analysis, biotechnology and synthetic biology are relevant advanced topics. | Define ethical, legal and biosafety limits; no unsupervised pathogen work or human/animal experimentation. |
| 7 | Advanced specialisation and research ethics/biosafety are suitable capstone areas. | Add a supervised research experience, thesis/dissertation option, faculty tutorial and project rubric. |

**Biology priority:** Strengthen the integrated chemistry/physics/math/computation spine and research experience. Bioinformatics should be introduced earlier and revisited at increasing depth. Laboratory safety and ethics are non-negotiable.

Official comparator: [Harvard MCB undergraduate concentration requirements](https://www.mcb.harvard.edu/undergraduate/molecular-and-cellular-biology-mcb/requirements/).

---

## 6. Engineering

**Comparator:** MIT Mechanical Engineering (Course 2). The official degree chart includes Mechanics and Materials I/II, Dynamics and Control I/II, Thermal-Fluids Engineering I/II, Design and Manufacturing I/II, numerical computation, mechanical engineering tools, Measurement and Instrumentation, differential equations, design subjects and undergraduate thesis options.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Requirements, measurement, statics, dynamics, materials, thermal/fluid systems, circuits, control, manufacturing and safety provide broad foundations. | Add drawing standards, dimensional analysis, structured design-build-test practicals and a safety case. |
| 2 | Systems, materials and design establish intermediate engineering. | Split the generic pathway into mechanical, electrical/electronic, civil/environmental, chemical, biomedical and systems options. |
| 3 | Engineering mathematics, statics, mechanics of materials and CAD are appropriate. | Add free-body diagrams, stress/strain, failure, numerical computation and assessed engineering drawings. |
| 4 | Dynamics/machine systems and thermodynamics/fluid mechanics align with core mechanical engineering. | Add instrumentation, measurement, control labs and verification/validation. |
| 5 | Control systems, automation, electrical machines and power systems create an applied systems sequence. | Add circuit/electrical labs, control-system modelling, power-system safety and simulation validation. |
| 6 | Embedded/industrial networks and renewable energy/sustainable design support advanced systems. | Add branch-specific industry standards, reliability, lifecycle analysis and real design constraints. |
| 7 | Multidisciplinary design and safety are suitable capstone themes. | Require a team design project, bill of materials, drawings, test plan, risk register, verification evidence and oral defence. |

**Engineering priority:** The broad foundation is not a substitute for branch-specific engineering education. Add named specialisation tracks and make measurement/instrumentation, design/manufacturing, numerical methods, safety and capstone work visible.

Official comparator: [MIT Mechanical Engineering Course 2 degree chart](https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2).

---

## 7. Business and Management

**Comparator:** Wharton Undergraduate Program, University of Pennsylvania. Its official pages describe a four-year integrated curriculum; first-year economics, calculus, statistics and critical writing; Wharton 1010 and a leadership journey; business breadth and concentrations; interdisciplinary study outside Wharton; research opportunities and global learning. Wharton identifies more than 30 study-abroad opportunities and over 19 concentrations on its current concentration page.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Accounting/business numeracy and microeconomics establish core literacy. | Add calculus or quantitative methods, statistics, critical writing and introductory business orientation/leadership. |
| 2 | Finance, operations and strategy provide intermediate breadth. | Explicitly sequence financial accounting, managerial accounting, corporate finance, operations research and business analytics. |
| 3 | Accounting and market structures can deepen earlier foundations. | Avoid repeating Year 1: make the treatment managerial/financial reporting, cost accounting, market power and applied case analysis. |
| 4 | Financial statements, managerial accounting and corporate finance align with business fundamentals. | Add valuation, investment appraisal, financial modelling, controls and data-driven decisions. |
| 5 | Strategy, competition, HR and organisational behaviour provide management depth. | Add marketing, operations, business law, ethics, governance and leadership practice. |
| 6 | Entrepreneurship, venture validation and digital business are applied specialisations. | Require customer discovery, market sizing, financial projections, data protection and a tested venture prototype. |
| 7 | Advanced strategy, leadership and international trade are suitable upper-level work. | Add a supervised capstone, global business analysis, negotiation, interdisciplinary electives and research evidence. |

**Business priority:** Move quantitative literacy and critical writing into Year 1, ensure marketing/operations/law/ethics are not omitted, and create applied case projects. Use Ghanaian enterprises, regulation, trade, banking and SME cases alongside international cases.

Official comparators: [Wharton first-year curriculum](https://undergrad.wharton.upenn.edu/classof2030/first-year-curriculum/), [Wharton academics](https://undergrad.wharton.upenn.edu/academics/) and [Wharton concentrations](https://undergrad.wharton.upenn.edu/concentrations/).

---

## 8. Social Sciences

**Comparator:** London School of Economics BSc Sociology. The official programme page describes a three-year, 12-unit structure, introducing core sociological concepts and theories, comparative societies, social processes and institutions, critical thinking and practical social research methods from the start.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Introductory social theory, institutions, culture and socialisation establish a broad base. | Add research literacy, ethics, statistics and critical reading from the beginning. |
| 2 | Research design, policy and inference create an intermediate methods pathway. | Define sampling, measurement, survey design, interviews, observation and qualitative analysis as assessed methods. |
| 3 | Social theory and institutions support deeper disciplinary understanding. | Separate sociology, politics, economics, psychology, anthropology and public policy rather than leaving all as one broad survey. |
| 4 | Research design, measurement and statistics support empirical inquiry. | Add causal diagrams, sampling error, regression foundations, coding and fieldwork protocols. |
| 5 | Causal inference, evaluation, comparative politics and policy are strong advanced topics. | Add programme evaluation, comparative case methods, policy writing and local Ghanaian data applications. |
| 6 | Econometrics, computational social science and mixed methods support advanced analysis. | Add reproducible R/Python workflows, qualitative coding, ethics review and data protection. |
| 7 | Specialisation and ethics are appropriate capstone themes. | Require a dissertation/research report, oral defence and an approved human-subjects ethics process where applicable. |

**Social Sciences priority:** Build named pathways and strengthen the research-methods spine. Fieldwork and human-subject research require informed consent, privacy safeguards and appropriate ethics review.

Official comparator: [LSE BSc Sociology](https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-sociology).

---

## 9. Arts and Humanities

**Comparator:** University of Oxford English Language and Literature BA, used specifically as a literary-studies comparator. Oxford's official course page describes a three-year programme with broad historical coverage, critical approaches, literary form and language history, research-active tutorial teaching, special options, essay portfolios and an 8,000-word dissertation. It states that submitted work constitutes almost half of final assessment for most students.

| Nova stage | Benchmark alignment | Gaps and required upgrades |
|---|---|---|
| 1 | Reading, writing, language and cultural foundations are appropriate. | Add academic writing, close reading, source evaluation, language proficiency diagnostics and regular short essays. |
| 2 | Interpretation, archives and public culture create breadth. | Add archival methods, primary-source criticism, bibliography, oral history and digital humanities. |
| 3 | Critical argument, history and literature establish disciplinary methods. | Add historiography, literary periods, genre/form, textual evidence and assessed comparative essays. |
| 4 | Philosophy, comparative literature and translation provide advanced interpretive work. | Add logic/argument, translation theory, linguistic analysis, language practice and annotated translation portfolios. |
| 5 | Ethics, political thought and aesthetics add theoretical depth. | Add distinct courses in history, philosophy, religion, art history, music and media rather than treating them as interchangeable. |
| 6 | Advanced interpretation and postcolonial/decolonial inquiry support critical specialisation. | Add primary-text seminars, scholarly debate, historiographical/theoretical essays and global/West African perspectives. |
| 7 | Humanities research design and edition work are appropriate capstone themes. | Require a dissertation or equivalent portfolio, source/edition policy, supervisor feedback and oral presentation. |

**Languages and French:** The global resource index now includes Collins French–English, Le Robert, CNRTL, Larousse, WordReference and TV5MONDE. These are reference resources, not a French language curriculum. Add a staged French pathway with CEFR-aligned listening, speaking, reading, writing, grammar, translation and oral assessment. Collins and Le Robert unabridged editions are commercial references; do not imply Nova provides free copies.

**Arts priority:** Separate literature, history, philosophy, languages, visual arts, music, religion and cultural studies into coherent pathways. Build tutorials/seminars, source-based essays, archival exercises, language practice and a substantial final research project.

Official comparator: [Oxford English Language and Literature](https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/english-language-and-literature).

---

## Cross-faculty upgrade programme

### P0 — Academic integrity and safety

- Keep the accreditation disclaimer prominent. Nova is not a degree-awarding university or accredited institution unless formal recognition is obtained.
- Verify every book, author, edition, DOI, licence and link. Remove or flag unverified references rather than inventing bibliographic detail.
- Require discipline-specific safety and ethics notes for laboratories, engineering, biology, health, human-subject research, finance and data privacy.
- Separate simulated practicals from physical laboratory or field competence.

### P1 — Programme and course specifications

Every programme must state:
- Intended learner level, prerequisites, exit outcomes and realistic weekly workload.
- Whether it is a seven-stage extended learning pathway or a conventional three/four-year programme; do not imply equivalence.
- Named sub-disciplines, progression rules and optional tracks.
- Core courses, electives, research methods, communication and capstone expectations.
- How course-level mastery is demonstrated, not merely clicked as complete.

Every course must state:
- Course code, level, prerequisites, outcomes, teaching weeks/days and estimated workload.
- Lectures/seminars, readings, independent study, practical/lab/studio/fieldwork and assessment weighting.
- Rubrics, answer explanations, resit/remediation rules and accessibility alternatives.

### P2 — Practical and assessment packs

For each course, produce:
- A complete day-by-day teaching pack with retrieval, instruction, worked examples, guided practice, independent practice, feedback and reflection.
- A discipline-appropriate practical: code/test, proof, lab/simulation, studio/portfolio, fieldwork, case analysis or research protocol.
- A free/low-cost tool route and a clearly labelled commercial route where required.
- Instructor guide, marking rubric, exemplar and feedback guidance.
- A course-level project and a cumulative mastery assessment.

### P3 — Human review and continuous improvement

- Appoint qualified subject reviewers for each faculty and track. Automated checks cannot certify factual accuracy or professional competence.
- Use a 0–4 review rubric for accuracy, depth, progression, assessment, resources, inclusion, ethics/safety and feedback.
- Do not label a course "quality reviewed" until it passes the published threshold and has a named human reviewer.
- Recheck official comparator pages and high-change technical resources annually; review AI, cloud, cybersecurity and software tools at least every six months.
- Maintain a public changelog showing what was reviewed, what changed and what remains a gap.

## Evidence and limitations

Official sources inspected on 13 December 2026:

1. MIT Course 6-3: https://catalog.mit.edu/degree-charts/computer-science-engineering-course-6-3
2. Cambridge Mathematical Tripos: https://maths.cam.ac.uk/undergrad/course
3. Cambridge 2026–27 Part IA Guide: https://www.maths.cam.ac.uk/undergrad/files/coursesIA.pdf
4. Caltech PMA Course Catalog 2026–27: https://pma.caltech.edu/academics/course-catalog
5. MIT Chemistry Course 5: https://catalog.mit.edu/degree-charts/chemistry-course-5
6. Harvard MCB concentration requirements: https://www.mcb.harvard.edu/undergraduate/molecular-and-cellular-biology-mcb/requirements/
7. MIT Mechanical Engineering Course 2: https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2
8. Wharton first-year curriculum: https://undergrad.wharton.upenn.edu/classof2030/first-year-curriculum/
9. Wharton academics: https://undergrad.wharton.upenn.edu/academics/
10. Wharton concentrations: https://undergrad.wharton.upenn.edu/concentrations/
11. LSE BSc Sociology: https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-sociology
12. Oxford English Language and Literature: https://www.ox.ac.uk/admissions/undergraduate/courses/course-listing/english-language-and-literature

**Limitations:** This is a high-level programme and course-sequence comparison using official programme evidence. It does not yet map every Nova lesson against every individual university lecture or assessment, and it does not establish accreditation equivalence. The next review must build a row for every published Nova lesson with its learning outcome, comparator topic, evidence URL, practical, assessment and named human reviewer.
