# Nova Practical Learning and Laboratory Inventory

**Review date:** 2026-12-15  
**Status:** Internal inventory and implementation specification; not a laboratory accreditation, safety approval, or claim that every listed practical is already executable.

## 1. Purpose and evidence rule

Nova's practical curriculum must distinguish four states:

1. **Integrated interactive component:** a working application component exists in the repository. This proves implementation presence, not full discipline validation or successful use in every learner environment.
2. **Reproducible synthetic lab:** a named dataset, instructions, expected outputs, tool/version record, reset procedure and automated checks exist.
3. **Guided simulation or analysis activity:** a learner can complete a bounded exercise using a verified external simulation or supplied case, but this is not a physical laboratory or a validated specialist acquisition lab.
4. **Proposed practical:** the curriculum describes a useful activity, but the executable materials and independent validation are not yet present.

Do not use “hands-on lab”, “validated practical” or “laboratory-ready” for states 3 or 4 unless the relevant evidence is supplied and reviewed.

## 2. Verified repository inventory

The platform application tree contains these interactive Computer Science learning components:

- AlgorithmLab
- BooleanLogicLab
- CompilerLab
- DFALab
- GraphicsTransformLab
- MLLab
- MMULab
- OSSchedulerLab
- PythonLab
- RaftLab
- RegisterLab
- SQLLab
- SequenceAlignmentLab
- TCPLab
- TFIDFLab
- ThreatModelLab

These components are implementation assets. Their presence alone does not establish that each lab has a validated pedagogical sequence, accessibility conformance, deterministic grading, a complete reset path, or a qualified Computer Science educator's approval. The current PR also adds a separate offline synthetic digital-forensics Case 01 parser and workbook, which is recorded in the language/forensics review pack.

## 3. Faculty practical inventory and current release classification

| Faculty | Practical modes that belong in a university-level pathway | Current evidence and safe classification | Required next validation |
|---|---|---|---|
| Computer Science & Software Engineering | Executable code, algorithms, SQL/database design, compiler construction, OS scheduling, network protocol analysis, ML evaluation, threat modelling, reproducible forensic analysis | Multiple interactive components exist in the application tree. Case 01 is a reproducible synthetic structured-log exercise; Cases 02–03 are paper-based tabletop exercises. Specialist disk, memory, mobile, malware, cloud and PCAP forensic labs are not supplied by the current forensics pack. | Run each component through a clean learner journey; pin runtime/tool versions; test deterministic inputs/outputs, time/resource limits, isolation, reset, error handling, accessibility and export. Obtain CS educator and practising examiner review for forensic material. |
| Mathematical Sciences | Proof construction, symbolic algebra, numerical methods, statistics, optimisation, modelling and reproducible computational notebooks | Daily teaching and problem-based material exists; no dedicated mathematics lab component was identified in the current application component inventory. Treat external calculators or notebooks as learner tools, not Nova-integrated labs. | Validate derivations independently; publish problem sets with worked solutions and proof rubrics; provide low-bandwidth/manual alternatives; test any computational notebook for reproducibility and numerical assumptions. |
| Physics | Mechanics, waves, circuits, optics, thermodynamics, modern physics, measurement, uncertainty and computational modelling | Curriculum contains theoretical and practical tasks; no dedicated Nova physics-lab component was identified in the application inventory. Simulations are not physical experiments. | For each simulation, identify provider, exact experiment, assumptions and licence. Provide a protocol, variables, expected plots, uncertainty/error analysis and a clear simulation-versus-physical-experiment boundary. Physical experiments require supervised equipment and local safety approval. |
| Engineering | CAD/CAE, circuit design, control systems, materials testing, structural analysis, systems integration, design-build-test and safety cases | Curriculum describes design and analysis tasks; no dedicated Nova engineering-lab component was identified in the application inventory. | Separate mechanical, electrical/electronic, civil, chemical, biomedical and systems activities. Provide design constraints, drawings/schematics, calculations, test plans, standards/version references, failure analysis and supervised physical-work requirements. |
| Chemistry | Stoichiometry, titration analysis, spectroscopy interpretation, reaction kinetics, equilibrium, synthesis planning and computational chemistry | Curriculum describes chemistry exercises; no Nova wet-lab component was identified in the application inventory. | Use safe virtual or supplied data exercises for remote learning. Any wet-lab work requires a named supervisor, chemical inventory, risk assessment, PPE, ventilation, waste plan, emergency procedure and institution-approved facility. Never direct unsupervised hazardous synthesis. |
| Biological Sciences | Genetics, sequence analysis, ecology, physiology, microscopy, experimental design, statistics and bioinformatics | A SequenceAlignmentLab exists in the application tree; this is a computational component, not proof of a complete biology laboratory. No wet-lab or fieldwork infrastructure was verified. | Validate datasets and biological assumptions; document database release, sequence provenance and tool versions. Physical/field work requires biosafety, consent, environmental permits and qualified supervision where applicable. |
| Arts & Humanities | Close reading, source criticism, archival interpretation, digital editions, translation, oral history, creative portfolios and media analysis | Curriculum and portfolio activities exist; no dedicated arts/humanities interactive lab component was identified in the application inventory. | Provide source provenance, rights/permissions, contextual notes, citation guidance, accessible media transcripts and rubrics for interpretation and creative work. Oral-history work requires informed consent and a retention plan. |
| Social Sciences | Survey design, sampling, descriptive/inferential statistics, qualitative coding, causal inference, GIS and policy evaluation | Curriculum includes research and evidence tasks; no dedicated social-sciences lab component was identified in the application inventory. | Use synthetic or genuinely open datasets for public practice. Human-participant research requires ethics approval, informed consent, minimisation, secure storage and a withdrawal protocol. Document sampling limits and causal assumptions. |
| Business & Management | Accounting-cycle exercises, financial modelling, operations research, marketing analytics, strategy cases, HR scenarios and governance simulations | Case and spreadsheet-oriented learning activities are described; no dedicated business-lab component was identified in the application inventory. | Supply synthetic company data, formula checks, answer keys, spreadsheet templates and scenario assumptions. Never require learner access to live bank, payroll, customer or trading accounts. |

## 4. Mandatory practical-package contract

A practical is not ready for learner release until its package contains:

- **Learning contract:** course/year, prerequisites, measurable outcomes, expected duration and assessment weight.
- **Authority and rights:** dataset provenance, licence, consent/authorisation and restrictions on redistribution.
- **Environment:** operating system/browser requirements, supported devices, offline/low-bandwidth alternative, tool name and pinned version.
- **Inputs:** supplied dataset, starter files, schema, units, known limitations and checksums where integrity matters.
- **Procedure:** numbered steps, commands or instrument settings, safety controls and a clear stop/escalation condition.
- **Expected outputs:** reference result, tolerances, screenshots or structured output schema, and explanation of acceptable variation.
- **Assessment:** task-specific questions, rubric, answer rationale, partial-credit policy and remediation.
- **Reset and cleanup:** repeatable reset, temporary-data deletion, credential removal and confirmation that no production data is affected.
- **Accessibility:** keyboard operation, screen-reader labels, captions/transcripts, colour-independent interpretation, zoom/reflow and non-audio alternatives.
- **Validation:** automated test, clean-environment rerun, instructor review and relevant external specialist sign-off.

## 5. Assessment and feedback standard

- A learner must submit or demonstrate an artefact, not merely open the lab.
- Every automated check must identify the tested condition and return actionable feedback.
- Numerical and scientific work must state units, assumptions, precision and accepted tolerances.
- Code must be tested against visible examples and hidden edge cases without leaking private test data.
- Qualitative work must be assessed against transparent criteria, not a single “correct” interpretation.
- Practical failures must not penalise a learner for unsupported devices, inaccessible interfaces or unavailable paid software; provide an equivalent route.
- Record completion, proficiency and mastery separately.
- A simulated result must never be represented as a physical measurement or supervised clinical/engineering/chemistry/biology experience.

## 6. Release gates by risk

**Low-risk digital practice:** publish after deterministic tests, content review, accessibility checks and reset verification.

**Sensitive data or research:** require synthetic/open data by default; otherwise require documented authority, ethics review, consent, minimisation and secure handling.

**Physical or hazardous work:** do not present as remotely executable. Require a qualified local supervisor, approved facility, risk assessment, emergency procedure and equipment-specific instruction.

**Digital forensics and cybersecurity:** use isolated synthetic/authorised evidence only. No public-target testing, unauthorised access, live malware execution, private-device examination or real-person surveillance.

## 7. Work queue

1. Build a component-by-component CS lab test matrix and run each lab in a clean browser session.
2. Add accessible test coverage for the existing components; automated accessibility scans must be paired with manual keyboard and screen-reader review.
3. Convert one low-risk, high-value practical per non-CS faculty into a reproducible, rights-cleared pilot, prioritising mathematics modelling, physics measurement-data analysis, engineering circuit/design simulation, chemistry dataset interpretation, biology sequence analysis, humanities source analysis, social-sciences synthetic survey analysis and business spreadsheet modelling.
4. Keep all physical, hazardous, participant-based and specialist forensic work gated until qualified supervision and review are documented.
5. Record each lab's exact version, test evidence, reviewer and unresolved limitations in a versioned validation register.

## 8. Decision

**Current internal decision: conditional implementation inventory only.** The repository contains meaningful Computer Science interactive components and a small reproducible synthetic forensic practical. It does not yet demonstrate a complete, validated laboratory system across all nine faculties. Proposed activities must remain labelled as proposed or simulation-only until their evidence packages and reviews are complete.
