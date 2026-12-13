# Year 7 — Common Research Methods, Capstone Studio & Technical Defense

**Required common core for every CS specialist pathway.** Complete this 20-day core alongside exactly one 10-day specialist studio (Track A, B, C1, C2 or C3). The five tracks are alternatives, not five simultaneous requirements. The common core establishes the research, engineering, ethics and communication standard; the selected track supplies domain depth.

**Delivery:** 20 guided study days, typically 2–3 hours each, plus independent project work. A learner may use a browser-based or local environment. Paid cloud accounts, proprietary software and specialist hardware are not required for the common core.

## Programme outcomes

By the end, the learner can:
1. Define a consequential and appropriately scoped computing problem.
2. Review and synthesise credible technical and scholarly sources with accurate attribution.
3. Formulate measurable requirements, research questions and evaluation criteria.
4. Compare solution approaches and justify an architecture with explicit constraints.
5. Build or investigate a reproducible prototype, experiment or systems artefact.
6. Evaluate correctness, performance, security, usability, reliability and limitations as appropriate to the project.
7. Address privacy, security, safety, accessibility, licensing and responsible-AI concerns.
8. Produce a defensible technical report, portfolio and oral presentation.

## Entry requirements and project choice

Prerequisites: completion of Years 1–6 or demonstrated equivalent competence; the selected specialist track's stated prerequisites; basic technical writing; Git/version control; and the ability to run tests or record a reproducible analytical workflow.

Select one track and one project with a supervisor or instructor. Possible project families include a database recovery benchmark, a reproducible bioinformatics pipeline using public/synthetic data, a defensive security analysis of a local toy target, a low-voltage microcontroller prototype/simulation, or a graphics renderer/profiling study. Do not test third-party systems without written authorisation, process identifiable health/genomic data without appropriate governance, connect student circuits to mains/safety-critical equipment, or claim simulated results as physical measurements.

---

## Day 1 — From topic to problem statement

**Outcomes:** distinguish a broad topic from a researchable problem; identify stakeholders and context; define what is in and out of scope.

**Teacher-led instruction:** A topic names an area (“database performance”). A problem statement identifies a specific gap or decision under stated conditions (“for a fixed synthetic enrolment workload, compare two index strategies under a documented PostgreSQL version and data distribution”). A useful problem is bounded by users, system boundary, environment, constraints and evidence.

**Worked example:** “Make search faster” is not testable. Refine it to: “For a fixed 100,000-record synthetic dataset and a defined query set, compare the median and 95th-percentile response time of baseline and indexed search across 30 repeated runs on the same machine.”

**Guided practice:** annotate the example for population/data, independent variable, outcomes, controls, repetitions and limitations.

**Independent task:** write a 150–250-word problem statement for the chosen track and list three non-goals.

**Knowledge check:** Why is “build a secure app” not yet a research problem? **Answer:** it lacks a threat model, assets, adversary assumptions, measurable security properties and evaluation conditions.

**Evidence:** problem statement, stakeholder/context note and scope boundary.

## Day 2 — Research questions, hypotheses and success criteria

**Outcomes:** distinguish question, hypothesis and engineering requirement; write measurable success criteria; avoid causal claims unsupported by design.

**Instruction:** A research question asks what evidence will resolve. A hypothesis predicts an outcome. A requirement states a system obligation. An acceptance criterion specifies how the obligation is checked. These may overlap but are not interchangeable.

**Worked example:** Question: “Does a B-tree index reduce query latency for this workload?” Hypothesis: “The indexed query will have lower median latency under the specified dataset and cache state.” Requirement: “The query must return the exact expected rows.” Acceptance criterion: automated result comparison passes for all test fixtures.

**Guided practice:** convert one vague goal into one question, one hypothesis (if appropriate), two functional requirements and two quality criteria.

**Independent task:** create a traceability table linking each objective to evidence and a pass/fail rule.

**Knowledge check:** Is “the app feels fast” measurable? **Answer:** not until a workload, measurement method, threshold and environment are specified.

**Evidence:** research question, hypothesis/engineering objective and acceptance criteria.

## Day 3 — Literature search and source credibility

**Outcomes:** distinguish primary research, standards, textbooks, vendor documentation and opinion; search systematically; record search provenance.

**Instruction:** Source type determines what a source can establish. A peer-reviewed experiment may support an empirical claim in its tested context; a standard defines normative requirements; vendor documentation describes a particular product/version; a blog may provide useful implementation experience but needs corroboration.

**Worked example:** For an Oracle recovery claim, prioritise the matching Oracle release's official concepts/administration guide and relevant standards or peer-reviewed studies; do not rely solely on an undated forum answer.

**Guided practice:** formulate three search strings using synonyms, exact technical terms and exclusion terms. Record database/site, query, date and inclusion rule.

**Independent task:** collect at least eight candidate sources, classify each, and reject at least two with a reason.

**Knowledge check:** Does a high search-engine rank establish source quality? **Answer:** no; evaluate author, venue, method, date, relevance and conflicts of interest.

**Evidence:** search log and annotated candidate bibliography.

## Day 4 — Critical reading and evidence extraction

**Outcomes:** extract claims, methods, assumptions and limitations; distinguish evidence from author interpretation; compare conflicting results.

**Instruction:** Read abstracts for scope, methods for validity, results for measured evidence and limitations for transfer boundaries. Record exact page/section or figure references. Do not cite a source for a claim it does not make.

**Worked example:** A benchmark reporting a 40% speedup on one GPU and one workload does not establish a 40% speedup on a different GPU or workload. The correct summary includes hardware, software version, baseline, measurement method and variance.

**Guided practice:** build a claim/evidence/limitation table for two sources.

**Independent task:** write a 300-word synthesis comparing at least three sources and identifying an unresolved question.

**Knowledge check:** What is the difference between a source's result and its generalisability? **Answer:** the result is what was observed under tested conditions; generalisability concerns whether it transfers to other settings.

**Evidence:** literature synthesis matrix with pinpoint citations.

## Day 5 — Research ethics, privacy, security and licensing

**Outcomes:** identify human-subject, personal-data, security and IP risks; define consent/data minimisation; identify licence obligations.

**Instruction:** Ethical review is needed before collecting human data or interacting with systems outside authorised scope. Use synthetic or properly licensed public data by default. Public availability does not automatically permit unrestricted reuse. Software licences, dataset licences and publication terms differ.

**Worked example:** A student cannot scrape private user records from a live service simply because credentials are available. A safer evaluation uses synthetic accounts and a local test environment with written permission.

**Guided practice:** perform a risk screen: people, data, systems, physical safety, intellectual property and foreseeable misuse.

**Independent task:** write an ethics, privacy, safety and licensing plan, including data retention/deletion and stop conditions.

**Knowledge check:** Does an open website imply authorisation to penetration-test it? **Answer:** no; testing requires explicit permission and scope.

**Evidence:** signed learner risk/ethics checklist and data-management plan. Institutional ethics approval is required where applicable; this exercise is not a substitute for it.

## Day 6 — Reproducible project design and version control

**Outcomes:** define a reproducible environment; preserve source/data provenance; use version control and structured project documentation.

**Instruction:** Reproducibility requires more than code. Record tool versions, configuration, input provenance, random seeds where relevant, commands, expected outputs and known nondeterminism. Never commit secrets or private data.

**Worked example:** A benchmark repository should include a README, dependency lock/version file, dataset generator or lawful dataset citation, exact command, machine profile and raw measurement output.

**Guided practice:** initialise a repository, create a README and environment manifest, add a test, and commit the baseline.

**Independent task:** create a clean-clone test: a second environment should be able to reproduce one project result from documented instructions.

**Knowledge check:** Why is a random seed not sufficient for complete reproducibility? **Answer:** hardware, libraries, concurrency, data, configuration and nondeterministic operations can still affect results.

**Evidence:** repository URL or archive, environment manifest and clean-run log.

## Day 7 — Requirements, constraints and threat model

**Outcomes:** define functional and quality requirements; distinguish constraints from preferences; model relevant threats.

**Instruction:** Requirements should be testable and prioritised. Quality attributes include performance, reliability, maintainability, accessibility, privacy and security. A threat model identifies assets, trust boundaries, actors, attack surfaces and mitigations; it is not merely a list of vulnerabilities.

**Worked example:** For a course database, assets include student records and grades; trust boundaries include learner browser/API/database; threats include broken object-level authorisation and credential compromise. A mitigation needs a verification test.

**Guided practice:** create a context diagram and one abuse/misuse case.

**Independent task:** write 8–12 requirements with identifiers, priority, rationale and verification method; add a threat/risk register.

**Knowledge check:** Is encryption alone a complete security design? **Answer:** no; authentication, authorisation, key management, logging, recovery and operational controls also matter.

**Evidence:** requirements baseline, context diagram and threat/risk register.

## Day 8 — Architecture and design alternatives

**Outcomes:** compare at least two designs; justify trade-offs; document interfaces and failure modes.

**Instruction:** Architecture is a reasoned allocation of responsibilities and boundaries. Compare options against requirements, not personal preference. Identify data flows, dependencies, failure modes and operational costs.

**Worked example:** A local SQLite prototype may be sufficient for a reproducible single-user experiment, while a concurrent multi-user service may require a client-server database. Neither is universally “better”; the workload and constraints decide.

**Guided practice:** score two alternatives against the same criteria and explain weights.

**Independent task:** produce a component diagram, data-flow diagram and architecture decision record.

**Knowledge check:** Why must a design decision include rejected alternatives? **Answer:** it preserves the trade-off reasoning and makes later revision evidence-based.

**Evidence:** architecture package and decision record.

## Day 9 — Data, measurement and evaluation plan

**Outcomes:** define variables, datasets, metrics, baselines and confounders; select an appropriate evaluation design.

**Instruction:** A metric must represent the intended property. Latency, throughput, accuracy, recall, memory use, power, reliability and usability are different outcomes. Define the baseline before collecting results. Record sample size and measurement conditions.

**Worked example:** For a classifier, accuracy alone can mislead on imbalanced data. Report confusion matrix, precision, recall, F1 and a suitable threshold analysis; split data to avoid leakage.

**Guided practice:** map each project question to a metric and measurement procedure.

**Independent task:** write an evaluation protocol with baseline, test set, repetitions, environment, analysis method and validity threats.

**Knowledge check:** Can training accuracy establish generalisation? **Answer:** no; evaluate on appropriately separated unseen data.

**Evidence:** pre-registered evaluation plan and metric definitions.

## Day 10 — Prototype milestone and test strategy

**Outcomes:** define a minimum viable artefact; select unit/integration/system tests; distinguish prototype from production.

**Instruction:** A prototype is an instrument for learning, not automatically a production system. Test the smallest end-to-end path first. Define test oracles: expected outputs or properties against which results are judged.

**Worked example:** For a sequence-alignment pipeline, a small synthetic pair with a hand-checkable optimal score is a unit fixture; a public benchmark dataset tests broader behaviour but needs provenance and licence review.

**Guided practice:** create one happy-path test, one boundary test and one failure test.

**Independent task:** implement the smallest working vertical slice and capture build/test output.

**Knowledge check:** Does a successful demo prove reliability? **Answer:** no; reliability requires repeated tests under defined conditions and failure analysis.

**Evidence:** prototype milestone, tests and known-limitations list.

## Day 11 — Correctness, edge cases and formal reasoning

**Outcomes:** define invariants; test boundary conditions; use proofs or property-based tests where appropriate.

**Instruction:** Example-based tests sample behaviour. Invariants state properties that must hold for all valid states. Proofs establish claims under explicit assumptions; property-based testing searches for counterexamples over generated inputs.

**Worked example:** A sorting routine should preserve the input multiset and produce a nondecreasing output. Checking only one sorted example does not establish either property for all inputs.

**Guided practice:** write three invariants or properties for the chosen project and implement checks where possible.

**Independent task:** expand the test suite with empty, minimal, maximal, malformed and adversarial inputs appropriate to the system.

**Knowledge check:** What does a counterexample do to a universal correctness claim? **Answer:** one valid counterexample disproves it.

**Evidence:** test matrix, property/invariant statements and defect log.

## Day 12 — Performance, reliability and resource evaluation

**Outcomes:** design fair comparisons; interpret distributions; identify bottlenecks and failure recovery.

**Instruction:** Benchmarking requires controlled conditions, repeated observations and transparent baselines. Report distributions and percentiles, not only the best run. Reliability evaluation needs failure scenarios, recovery objectives and observable evidence.

**Worked example:** Compare median and p95 latency for the same query set after warm-up, across repeated runs. Record hardware, OS, software, cache state and concurrency. Do not infer a causal speedup if multiple variables changed.

**Guided practice:** inspect a small sample dataset, calculate median and p95, and identify outliers.

**Independent task:** run one controlled experiment or a documented simulation; publish raw data and analysis script.

**Knowledge check:** Why is p95 latency not the same as the mean? **Answer:** it is a percentile threshold describing the upper tail, while the mean is an arithmetic average.

**Evidence:** experiment notebook, raw data, analysis and limitations.

## Day 13 — Security, privacy and abuse-resistance review

**Outcomes:** test relevant trust boundaries; review least privilege; assess data exposure and abuse scenarios.

**Instruction:** Apply only authorised tests. Verify access control at the server, not only in the user interface. Use synthetic accounts and data. Record scope and stop conditions. A threat-model mitigation is incomplete until a test demonstrates it.

**Worked example:** A learner should not access another learner's submission by changing an identifier. Test two synthetic accounts against the API and verify server-side ownership checks.

**Guided practice:** select three threats from the risk register and map each to a mitigation and test.

**Independent task:** complete a scoped security/privacy review; do not test public systems or production user data without formal authorisation.

**Knowledge check:** Does hiding a button enforce authorisation? **Answer:** no; the server must independently check permission on every protected operation.

**Evidence:** security test log, privacy review and unresolved-risk list.

## Day 14 — Accessibility, usability and inclusive design

**Outcomes:** identify barriers; test keyboard and assistive-technology access; provide low-bandwidth alternatives.

**Instruction:** Accessibility is a design and evaluation requirement, not a final cosmetic check. Use semantic structure, keyboard operation, visible focus, captions/transcripts, sufficient contrast and clear error messages. Provide equivalent alternatives where hardware or network access differs.

**Worked example:** A colour-only status indicator is inaccessible to some users. Pair colour with text and a semantic status label; verify the status is exposed to assistive technology.

**Guided practice:** complete a keyboard-only walkthrough and inspect headings, labels and error feedback.

**Independent task:** document at least five accessibility checks and fix the highest-impact issue.

**Knowledge check:** Is a responsive layout by itself proof of accessibility? **Answer:** no; keyboard, screen-reader, contrast, cognitive and content accessibility also matter.

**Evidence:** accessibility test log and remediation notes.

## Day 15 — Results, uncertainty and limitations

**Outcomes:** distinguish observation from interpretation; quantify uncertainty where possible; identify internal/external validity threats.

**Instruction:** Report what was measured, what was inferred and what remains unknown. A result can be statistically stable but practically unimportant, or practically important but uncertain. Avoid cherry-picking successful runs.

**Worked example:** A measured 3% latency improvement with high run-to-run variance may not justify a complex architecture change. Report the distribution and practical effect, not only the direction of the best run.

**Guided practice:** rewrite three overconfident claims into evidence-bounded statements.

**Independent task:** prepare a results table and limitations section with at least three validity threats.

**Knowledge check:** Why should negative or null results be reported? **Answer:** they prevent selective reporting and help others learn from the evidence.

**Evidence:** results draft, uncertainty statement and limitations register.

## Day 16 — Technical writing and citation practice

**Outcomes:** structure a technical report; cite sources accurately; distinguish quotation, paraphrase and original analysis.

**Instruction:** A defensible report normally includes abstract, problem/context, related work, requirements/method, design, implementation, evaluation, results, limitations, ethics and conclusion. Cite claims close to the supporting evidence. Use quotation sparingly and never disguise copied text as paraphrase.

**Worked example:** A claim about a protocol requirement should cite the relevant RFC section, while a claim about the learner's measured implementation belongs to the learner's own methods/results with a reproducibility artifact.

**Guided practice:** write one paragraph that separates source-backed background from project observation.

**Independent task:** prepare a report outline and reference list with pinpoint citations.

**Knowledge check:** Is a URL alone a complete scholarly citation? **Answer:** not usually; include creator, title, version/date and the relevant section or page.

**Evidence:** report outline and verified bibliography.

## Day 17 — Project integration and release readiness

**Outcomes:** integrate components; define deployment or handover requirements; prepare rollback and recovery.

**Instruction:** A release candidate needs documented configuration, tests, security review, dependency inventory, data handling, backup/recovery and rollback. If deployment is unsafe or unaffordable, a reproducible local demonstration is acceptable when labelled accurately.

**Worked example:** A database migration should be tested on a copy, assessed for backward compatibility, backed up and paired with a rollback/forward-fix plan before production deployment.

**Guided practice:** run a clean setup from documented instructions and inspect logs for secrets or personal data.

**Independent task:** prepare a release/handover checklist and demonstrate a recovery or reset procedure.

**Knowledge check:** Does rolling back application code automatically reverse a database migration? **Answer:** no; schema changes need their own compatibility and recovery plan.

**Evidence:** release candidate, test summary, deployment/handover and rollback plan.

## Day 18 — Draft defense and adversarial questioning

**Outcomes:** explain design decisions; defend methods; acknowledge weaknesses; respond to technical critique.

**Instruction:** A defense is not a sales pitch. Explain the problem, evidence, assumptions, alternatives, results and limitations. A good answer may be “the data do not support that conclusion” or “this remains untested.”

**Worked example:** If asked whether a benchmark generalises to all hardware, state the tested CPU/GPU, OS, compiler/runtime, workload and sample conditions, then define what further evidence would be needed.

**Guided practice:** conduct a 10-minute mock defense with one technical, one methodological and one ethical question.

**Independent task:** revise the report and prepare a 10–15 minute presentation with an accessible transcript or notes.

**Knowledge check:** What is the strongest response to an unsupported claim? **Answer:** qualify or withdraw the claim and identify the evidence needed to test it.

**Evidence:** presentation draft, question log and revision plan.

## Day 19 — Final audit, reproducibility and submission

**Outcomes:** verify completeness; reproduce core results; package artifacts and disclose limitations.

**Instruction:** A final submission should allow an informed reviewer to understand the work and reproduce its central evidence without privileged access. Remove secrets and personal data. Include licences and third-party acknowledgements.

**Worked example:** A repository release includes source, tests, a versioned dependency manifest, synthetic test data or lawful dataset citation, run instructions, raw experiment data, analysis scripts and a limitations file.

**Guided practice:** ask a peer to follow the setup guide without oral help; record every point of confusion.

**Independent task:** freeze the submission version, rerun core tests, verify links and generate an artifact manifest.

**Knowledge check:** Why retain raw measurements as well as charts? **Answer:** raw data allow independent recalculation and expose aggregation or plotting mistakes.

**Evidence:** final archive/repository tag, artifact manifest and reproducibility log.

## Day 20 — Final technical defense and reflective evaluation

**Outcomes:** communicate the contribution; defend evidence and limitations; identify future work and professional responsibilities.

**Instruction:** The final defense should show the problem, related work, method, design, implementation, evaluation, results, ethics/safety, limitations and future work. The contribution may be a tested implementation, a rigorous evaluation, a reproducible negative result or a well-supported design—not necessarily a novel algorithm.

**Worked example:** A learner whose benchmark finds no meaningful improvement can still make a defensible contribution by showing a controlled comparison, reporting uncertainty and explaining when the baseline is preferable.

**Guided practice:** present the core result in two minutes, then answer a five-minute technical challenge.

**Independent task:** submit the final report, code/design artefact, test and evaluation evidence, bibliography, risk/ethics record and reflective statement.

**Knowledge check:** What makes a technical contribution defensible? **Answer:** a clearly scoped claim supported by transparent methods, reproducible evidence, appropriate evaluation and honest limitations.

**Evidence:** final capstone package, oral defense record and reviewer rubric.

---

## Assessment and progression

| Component | Weight | Minimum evidence |
|---|---:|---|
| Problem definition and research plan | 10% | Bounded problem, question/objectives, requirements and success criteria |
| Literature review and source quality | 15% | Critical synthesis with accurate citations and source provenance |
| Ethics, privacy, safety and licensing | 10% | Risk screen, data plan, authorisation/supervision where applicable |
| Design and implementation/research artefact | 20% | Justified design, reproducible prototype/analysis and version history |
| Verification and evaluation | 20% | Tests, experiment protocol, raw evidence, metrics and validity analysis |
| Technical report and reproducibility package | 15% | Complete report, artifact manifest, clean-run instructions and limitations |
| Oral defense and reflection | 10% | Clear presentation, defensible answers and reflective evaluation |

**Progression rule:** minimum overall 70%, with no unsafe or unauthorised activity, no unresolved critical privacy/security issue, and satisfactory evidence in ethics/safety, verification and reproducibility. A failed criterion requires correction and reassessment; it is not waived by a high presentation score.

## Core references and standards

- ACM, *ACM Code of Ethics and Professional Conduct*: https://www.acm.org/code-of-ethics — professional ethics guidance.
- ACM/IEEE, *Software Engineering Code of Ethics*: https://www.acm.org/code-of-ethics/software-engineering-code — software engineering ethics.
- NIST, *Secure Software Development Framework (SSDF)*: https://csrc.nist.gov/pubs/sp/800/218/final — free guidance.
- NIST, *AI Risk Management Framework*: https://www.nist.gov/itl/ai-risk-management-framework — free framework; relevant where AI is used.
- W3C, *Web Content Accessibility Guidelines (WCAG) 2.2*: https://www.w3.org/TR/WCAG22/ — free standard.
- FAIR principles: https://www.go-fair.org/fair-principles/ — data stewardship principles.
- Google SRE Book: https://sre.google/sre-book/ — free online reliability reference.
- Git documentation: https://git-scm.com/doc — free official documentation.
- Zenodo: https://zenodo.org/ — research artifact archiving; check privacy, metadata and licence requirements.
- OpenStax, *Introductory Statistics*: https://openstax.org/details/books/introductory-statistics — free textbook; use relevant methods and chapters.

Check current versions and the specific sections used. This common core is an instructional design, not accreditation, a formal ethics approval, professional certification or a guarantee of publication.
