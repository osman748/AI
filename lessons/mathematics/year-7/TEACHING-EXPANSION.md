# Year 7 Mathematics — Dissertation Research, Proof and Computational Verification

**Programme level:** Final-year specialist research and dissertation preparation. Assumes completion of Year 6 advanced study.

**Study pattern:** 20 guided days leading from research question and protocol design through evidence generation, analysis, dissertation writing and oral defence. Typical workload is 2–3 hours daily, with independent project work scheduled by the supervisor.

**Safety and ethics:** No hazardous laboratory activity is authorised by this document. Work requires institutional facilities, training, current safety data, approved risk assessment and supervisor sign-off. Use simulated or public datasets where suitable.

## Day 01: Research question, scope and mathematical contribution

**Learning outcomes:**
- Translate a broad mathematical interest into a precise, answerable research question.
- Distinguish a theorem, counterexample, model, algorithmic result and computational exploration as different contribution types.
- Specify domain, assumptions, variables, success criteria and limits of a proposed investigation.
- Write a bounded research plan whose claims can be independently checked.

**Core study:**

Mathematical research begins with a question whose objects and quantifiers are clear. “Study stochastic systems” is a topic, not a research question. A research question identifies a mathematical object, the property to investigate, the hypotheses under which the question is posed and the kind of answer that would count as progress. Examples include proving stability for a specified family of recurrences, constructing a counterexample to a proposed implication, deriving an error bound for an approximation scheme, or comparing two estimators under stated assumptions.

A contribution need not be a new theorem. It may be a sharper bound, a counterexample that identifies a missing hypothesis, a proof that unifies known cases, a verified implementation of a published algorithm, a reproducible computational experiment that motivates a conjecture, or a mathematical model whose limitations are explicitly assessed. The claim of novelty must be proportionate to the literature search. Reproducing a known result is valuable training but must not be presented as original discovery.

Scope controls feasibility. Specify the mathematical setting, allowed parameters, domain, boundary or initial conditions, regularity assumptions and intended output. Separate the main question from supporting lemmas and exploratory questions. Identify what can be proved analytically, what may require computation and what evidence would falsify the working conjecture. A research plan should include a fallback question in case the main statement is false or too broad.

A mathematical research notebook should keep definitions, assumptions, claims and evidence separate. Label a statement as a theorem only after it has been proved under stated hypotheses. Label a computational observation as experimental evidence, not as a universal result. When a result depends on a convention—such as a norm, inner product, sign convention or definition of stability—state that convention before using it. A reader should be able to reconstruct the argument without guessing what the symbols mean.

**Worked example:**

Consider the logistic recurrence x_(n+1)=r x_n(1−x_n), with 0≤x_n≤1 and r>0. A broad topic is “chaos in population models.” A bounded first investigation is: for 0<r<3, determine the fixed points and establish the local stability of each admissible fixed point.

A fixed point satisfies x=r x(1−x), so x=0 or, when r>1, x*=1−1/r. Let F(x)=r x(1−x). The derivative is F'(x)=r(1−2x). At x=0, F'(0)=r, so the fixed point is locally attracting for 0<r<1 and repelling for r>1. At x*=1−1/r, F'(x*)=2−r, so it is locally attracting when |2−r|<1, namely 1<r<3. The result is a local stability statement, not a complete classification of every orbit or a proof about all possible bifurcations. This distinction is the research scope.

The question can now be stated precisely: “For the logistic map on [0,1], prove the local stability classifications of its fixed points for the parameter ranges 0<r<1 and 1<r<3, and analyse the boundary cases r=1 and r=3 separately.” The boundary cases cannot be silently included because the derivative test is inconclusive at a multiplier of modulus one.

Check each algebraic transformation and identify the exact mathematical principle being used. A good worked example should expose why the method applies, not merely display a final answer. If an argument uses an inverse, division, limit interchange or existence theorem, state the condition that permits that operation. If the condition fails, the derivation must be revised rather than hidden in notation.

**Guided practice:**

Rewrite “investigate prime numbers” as a precise conjecture or theorem question. State the domain, quantifiers and possible proof or counterexample. In a second exercise, turn “improve numerical methods” into a measurable comparison between two algorithms on a defined problem class. Ask a peer to identify any undefined term or hidden assumption.

During discussion, ask another learner to challenge one assumption and one inference. Record the objection, decide whether it is valid, and revise the statement or proof accordingly. This is a normal part of mathematical research, not a sign that the investigation has failed.

**Independent work:**

Prepare a two-page proposal for one mathematical question in analysis, algebra, probability, optimisation, geometry or numerical analysis. Include: (1) exact question and quantifiers; (2) definitions and assumptions; (3) why the problem matters mathematically; (4) a short literature map; (5) a candidate proof or computational strategy; (6) a possible counterexample or failure condition; (7) expected contribution; and (8) a realistic fallback. Mark clearly which statements are known, conjectured or newly derived.

Submit the mathematical reasoning, not only a conclusion. Include definitions, the exact claim, intermediate steps, a check of boundary cases and a short paragraph explaining what the result does not establish. If software is used, record the code, software version, input range, precision and reproducible output separately from the proof.

**Check:** Why is “study stochastic systems” not yet an adequate mathematical research question?

**Self-check answer:** It names a topic but does not identify the mathematical object, domain, hypotheses, property or quantifiers to be investigated. A research question must be bounded enough that a proof, counterexample, model result or reproducible computation could answer it.

**Study references:**
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2008/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
- Society for Industrial and Applied Mathematics, publications and research areas: https://www.siam.org/publications/siam-journals/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).

**Evidence to retain:** A dated research note, proof or model specification, independent verification, source log and revision record.

## Day 02: Literature mapping and proof dependency

**Learning outcomes:**
- Search mathematical literature using precise definitions, theorem names and subject classifications.
- Distinguish primary research papers, expository sources, textbooks, preprints and computational documentation.
- Trace a theorem's dependency chain through definitions, lemmas and cited results.
- Record assumptions, proof methods, limitations and unresolved questions without overstating novelty.

**Core study:**

A mathematical literature review is a structured map of results and their logical dependencies, not a list of papers. Begin with the objects and terminology in the research question. Search using several equivalent terms, theorem names, author names and Mathematics Subject Classification codes where available. Use a textbook or survey to learn the vocabulary, then follow its references to original papers. Search bibliographies forward and backward: backward citation identifies foundational work; forward citation can reveal later refinements, corrections and alternative proofs.

Source type matters. A peer-reviewed article has undergone editorial review but may still contain errors or depend on conventions that differ from yours. A preprint is accessible early but may not have been peer reviewed. A textbook may provide a stable exposition while omitting recent developments. A software manual documents implementation behaviour, not necessarily a theorem. Record the exact version, publication status, theorem number, page or section, and the assumptions used.

A proof dependency graph makes hidden reliance visible. Nodes represent definitions, lemmas, propositions and the main theorem; directed edges show which result depends on which earlier result. Check whether a cited theorem assumes compactness, completeness, measurability, finite dimension, independence or a boundary condition that your problem does not satisfy. A proof that imports a theorem without its hypotheses is not valid.

A mathematical research notebook should keep definitions, assumptions, claims and evidence separate. Label a statement as a theorem only after it has been proved under stated hypotheses. Label a computational observation as experimental evidence, not as a universal result. When a result depends on a convention—such as a norm, inner product, sign convention or definition of stability—state that convention before using it. A reader should be able to reconstruct the argument without guessing what the symbols mean.

**Worked example:**

Suppose a project proposes to prove that every Cauchy sequence in a metric space converges. A literature map immediately reveals a missing hypothesis: this is true in a complete metric space, not in every metric space. The dependency chain is: definition of Cauchy sequence → completeness of the space → existence of a limit in the space. The counterexample Q with its usual metric shows why completeness cannot be omitted: a rational sequence converging in R to sqrt(2) is Cauchy in Q but has no limit in Q.

A useful source record therefore states the exact theorem: “Every Cauchy sequence in a complete metric space converges to a point of that space.” It also records the definition of completeness and the counterexample showing why it is needed. A citation to a chapter on metric spaces is not enough if the relevant theorem's hypotheses have not been checked.

Check each algebraic transformation and identify the exact mathematical principle being used. A good worked example should expose why the method applies, not merely display a final answer. If an argument uses an inverse, division, limit interchange or existence theorem, state the condition that permits that operation. If the condition fails, the derivation must be revised rather than hidden in notation.

**Guided practice:**

Choose one theorem from the proposed research area. Find one textbook exposition and one primary or survey source. Draw a dependency graph containing at least three prerequisite definitions or results. For each source, record the theorem's exact assumptions, notation, proof method and any caveat. Compare the sources and explain any difference in conventions.

During discussion, ask another learner to challenge one assumption and one inference. Record the objection, decide whether it is valid, and revise the statement or proof accordingly. This is a normal part of mathematical research, not a sign that the investigation has failed.

**Independent work:**

Submit an annotated bibliography of at least six mathematical sources, including one foundational text, two research or survey papers, one current preprint where relevant, and one authoritative computational or data reference if computation is used. For each source, state its role, exact section or theorem, publication status, assumptions, contribution and limitation. Attach a dependency graph for the central theorem and identify one result that cannot be applied without strengthening the project's hypotheses.

Submit the mathematical reasoning, not only a conclusion. Include definitions, the exact claim, intermediate steps, a check of boundary cases and a short paragraph explaining what the result does not establish. If software is used, record the code, software version, input range, precision and reproducible output separately from the proof.

**Check:** Why must a literature map record theorem hypotheses and dependencies rather than only titles and abstracts?

**Self-check answer:** Because a theorem is usable only when its hypotheses match the proposed problem. The dependency map reveals hidden assumptions and whether a cited result actually supports the next proof step; titles and abstracts do not establish that logical fit.

**Study references:**
- zbMATH Open mathematical literature database: https://zbmath.org/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
- arXiv Mathematics archive (preprints; check publication status separately): https://arxiv.org/archive/math (consult the exact assigned section; verify publication status, version and item-level reuse terms).

**Evidence to retain:** A dated research note, proof or model specification, independent verification, source log and revision record.

## Day 03: Conjecture formation and proof strategy

**Learning outcomes:**
- Formulate a conjecture with explicit variables, domain and quantifiers.
- Use examples and computation to test plausibility without confusing evidence with proof.
- Select a proof strategy suited to the logical form of the statement.
- Search systematically for counterexamples and revise false or overbroad claims.

**Core study:**

A conjecture is a mathematical statement proposed as true but not yet established. A useful conjecture is precise enough to be tested and proved or disproved. Before attempting a proof, write the statement with its quantifiers. “All sufficiently large n” is not the same as “all n”; “there exists a constant” is not the same as “for every constant.” Identify whether the statement is universal, existential, conditional or an equivalence.

Exploration helps reveal structure. Compute small cases, inspect boundary values, test degenerate inputs and search for counterexamples. A script can expose a false statement quickly, but a finite search cannot prove a universal claim over an infinite domain unless a separate finite-reduction theorem has been proved. Numerical evidence may also be misleading because of rounding, limited precision or a restricted search domain.

Choose a proof strategy from the statement's logical form. Direct proof is often effective for implications. Contradiction assumes the negation and derives an impossibility. Contraposition proves the logically equivalent inverse implication. Induction handles statements indexed by natural numbers. Construction proves an existence claim by explicitly producing an object. A counterexample disproves a universal claim. In research-level work, combine strategies: establish lemmas, isolate a difficult case and state precisely where each hypothesis is used.

A mathematical research notebook should keep definitions, assumptions, claims and evidence separate. Label a statement as a theorem only after it has been proved under stated hypotheses. Label a computational observation as experimental evidence, not as a universal result. When a result depends on a convention—such as a norm, inner product, sign convention or definition of stability—state that convention before using it. A reader should be able to reconstruct the argument without guessing what the symbols mean.

**Worked example:**

Conjecture: 1+3+5+...+(2n−1)=n² for every positive integer n. The first few cases suggest the pattern: n=1 gives 1; n=2 gives 4; n=3 gives 9. These computations motivate, but do not prove, the claim.

For induction, the base case n=1 is true. Assume the sum of the first n odd numbers is n². The next sum is n²+(2n+1)=(n+1)², so the statement holds for n+1. Therefore it holds for every positive integer n. The proof depends on the induction principle, not on the number of examples tested.

Now consider the altered claim that the sum of the first n even numbers is n². Testing n=1 gives 2≠1, an immediate counterexample. A disciplined researcher uses computation to test a conjecture, then either proves it or records a counterexample and revises the statement.

Check each algebraic transformation and identify the exact mathematical principle being used. A good worked example should expose why the method applies, not merely display a final answer. If an argument uses an inverse, division, limit interchange or existence theorem, state the condition that permits that operation. If the condition fails, the derivation must be revised rather than hidden in notation.

**Guided practice:**

Take a proposed inequality involving a sequence. Test n=1, n=2, n=3, a large n and any boundary parameter value. Then write the exact quantified statement. Choose between induction, contradiction, direct proof and counterexample search, and explain why.

During discussion, ask another learner to challenge one assumption and one inference. Record the objection, decide whether it is valid, and revise the statement or proof accordingly. This is a normal part of mathematical research, not a sign that the investigation has failed.

**Independent work:**

Develop one conjecture in your chosen specialism. Provide a table of exploratory cases or a reproducible search script, identify the search range and precision, and list any counterexamples found. Then write a proof plan with definitions, lemmas and the proposed proof method. If the conjecture fails, formulate the strongest corrected version supported by your evidence and state what remains unproved.

Submit the mathematical reasoning, not only a conclusion. Include definitions, the exact claim, intermediate steps, a check of boundary cases and a short paragraph explaining what the result does not establish. If software is used, record the code, software version, input range, precision and reproducible output separately from the proof.

**Check:** Can testing a million numerical cases prove a statement about every positive integer?

**Self-check answer:** Not by itself. A finite computation checks only the tested cases. A universal theorem requires a proof or a separate theorem reducing the infinite problem to those finitely many cases. Computation can discover patterns and counterexamples but does not replace the logical argument.

**Study references:**
- MIT OpenCourseWare 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-fall-2020/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
- OpenStax Calculus Volume 1, mathematical reasoning and sequences: https://openstax.org/details/books/calculus-volume-1 (consult the exact assigned section; verify publication status, version and item-level reuse terms).

**Evidence to retain:** A dated research note, proof or model specification, independent verification, source log and revision record.

## Day 04: Theorem hypotheses and boundary cases

**Learning outcomes:**
- Parse a theorem into domain, hypotheses and conclusion.
- Check regularity, compactness, completeness, measurability and boundary assumptions before application.
- Construct counterexamples when a hypothesis is removed.
- Distinguish a theorem's sufficient conditions from necessary conditions.

**Core study:**

A theorem is a conditional statement: if its hypotheses hold, then its conclusion follows. Applying a theorem responsibly requires checking every hypothesis against the object in the current problem. Common hidden conditions include continuity on a compact set, differentiability on an open interval, integrability, nonzero denominators, completeness of a metric space, independence of random variables, positive definiteness of a matrix and compatibility of boundary conditions.

A boundary case is a parameter or object at the edge of the theorem's assumptions. Strict inequalities such as λ>0 cannot be silently replaced by λ≥0. A derivative test that proves attraction when |F'(x*)|<1 says nothing decisive at |F'(x*)|=1. A matrix inverse formula requires a nonzero determinant. If a theorem assumes compactness, an open or unbounded domain is not a harmless substitution.

The best way to understand a hypothesis is to remove it and look for a counterexample. This does not prove that every hypothesis is logically necessary in every theorem, but it tests whether the stated conclusion survives its removal. Distinguish “sufficient for the conclusion” from “necessary for the conclusion”; a theorem may offer convenient sufficient assumptions without giving a complete characterisation.

A mathematical research notebook should keep definitions, assumptions, claims and evidence separate. Label a statement as a theorem only after it has been proved under stated hypotheses. Label a computational observation as experimental evidence, not as a universal result. When a result depends on a convention—such as a norm, inner product, sign convention or definition of stability—state that convention before using it. A reader should be able to reconstruct the argument without guessing what the symbols mean.

**Worked example:**

The extreme-value theorem states that a continuous real-valued function on a nonempty compact set attains a maximum and minimum. On [0,1], f(x)=x is continuous and attains both extrema: minimum 0 and maximum 1.

Remove compactness by changing the domain to (0,1). The same continuous function has infimum 0 and supremum 1, but neither is attained. The conclusion fails because the domain is not compact. Remove continuity instead: on [0,1], define f(0)=1 and f(x)=x for x>0. This function is bounded and attains a maximum, but it does not attain its infimum 0. The theorem's assumptions are not decorative; they control the conclusion.

When applying a theorem, write a hypothesis table: condition, evidence that it holds, consequence used, and what would fail if it did not hold. This makes proof gaps visible before they become embedded in a long argument.

Check each algebraic transformation and identify the exact mathematical principle being used. A good worked example should expose why the method applies, not merely display a final answer. If an argument uses an inverse, division, limit interchange or existence theorem, state the condition that permits that operation. If the condition fails, the derivation must be revised rather than hidden in notation.

**Guided practice:**

Select a theorem from analysis, algebra or probability. Rewrite it in “if…then…” form. Build a four-column table for each hypothesis, its role, evidence that the current problem satisfies it, and a counterexample or failure mode if omitted. Pay particular attention to equality cases and limiting parameter values.

During discussion, ask another learner to challenge one assumption and one inference. Record the objection, decide whether it is valid, and revise the statement or proof accordingly. This is a normal part of mathematical research, not a sign that the investigation has failed.

**Independent work:**

Prepare a theorem audit for a result used in your proposed dissertation. State the theorem exactly, define all notation, verify each hypothesis, and provide at least one example outside the hypotheses. Where possible, identify whether the omitted condition is necessary, merely sufficient or replaceable by a weaker condition. Do not claim necessity from one counterexample alone.

Submit the mathematical reasoning, not only a conclusion. Include definitions, the exact claim, intermediate steps, a check of boundary cases and a short paragraph explaining what the result does not establish. If software is used, record the code, software version, input range, precision and reproducible output separately from the proof.

**Check:** If a theorem assumes a function is continuous on a compact set, may it be applied unchanged to a continuous function on an open interval?

**Self-check answer:** No. An open interval is not compact, so the theorem's hypothesis has not been verified. The function may fail to attain its supremum or infimum, as f(x)=x on (0,1) demonstrates.

**Study references:**
- MIT OpenCourseWare 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-fall-2020/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
- NIST Digital Library of Mathematical Functions, mathematical definitions and theorem references: https://dlmf.nist.gov/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).

**Evidence to retain:** A dated research note, proof or model specification, independent verification, source log and revision record.

## Day 05: Model formulation and identifiability

**Learning outcomes:**
- Translate an applied question into variables, parameters, equations and constraints.
- Distinguish structural identifiability from numerical conditioning and practical estimability.
- Use rank or injectivity to test whether parameters are uniquely determined.
- Design additional observations that resolve a non-identifiable model.

**Core study:**

A mathematical model is a deliberate abstraction, not a copy of reality. Begin by defining the system boundary, state variables, parameters, inputs, outputs and time or spatial domain. State the governing assumptions: linearity, stationarity, independence, smoothness, conservation, homogeneity or scale separation. Each assumption simplifies the model but limits the situations in which its conclusions can be trusted.

Identifiability asks whether distinct parameter values can produce exactly the same ideal observations under the model. In a linear model y=Aθ, the parameter vector θ is uniquely determined by y only if the columns of A are linearly independent over the parameter space; equivalently, A has full column rank. If A has a nontrivial null space, then θ and θ+v produce the same y whenever Av=0. No improvement in measurement precision can resolve structural non-identifiability without new information or a changed experimental design.

Conditioning is different. A full-rank matrix may be nearly rank deficient, so small observational errors can cause large parameter errors. Structural identifiability concerns uniqueness in exact arithmetic; conditioning concerns sensitivity; practical estimability also depends on noise, sample size and design. These must not be conflated.

A mathematical research notebook should keep definitions, assumptions, claims and evidence separate. Label a statement as a theorem only after it has been proved under stated hypotheses. Label a computational observation as experimental evidence, not as a universal result. When a result depends on a convention—such as a norm, inner product, sign convention or definition of stability—state that convention before using it. A reader should be able to reconstruct the argument without guessing what the symbols mean.

**Worked example:**

Suppose two unknown parameters θ1 and θ2 are observed only through y=θ1+θ2. In matrix form A=[1 1] and θ=(θ1,θ2)ᵀ. The matrix has rank one, so there are infinitely many parameter pairs giving the same y. For example, y=5 is consistent with (θ1,θ2)=(2,3), (1,4) and (0,5). The null space contains multiples of (1,−1)ᵀ; moving in that direction leaves the observation unchanged.

Add a second independent observation z=θ1−θ2. The system becomes [y,z]ᵀ=[[1,1],[1,−1]]θ. The determinant is −2, so the matrix is invertible and θ1=(y+z)/2, θ2=(y−z)/2. The new measurement resolves structural non-identifiability. If the second row were almost proportional to the first, the model would be identifiable but poorly conditioned, and noise could still make estimates unstable.

Check each algebraic transformation and identify the exact mathematical principle being used. A good worked example should expose why the method applies, not merely display a final answer. If an argument uses an inverse, division, limit interchange or existence theorem, state the condition that permits that operation. If the condition fails, the derivation must be revised rather than hidden in notation.

**Guided practice:**

For a model with three parameters and two linear observations, compute the rank and null space of its design matrix. Identify which combinations of parameters are estimable. Propose a third observation that increases rank. Then perturb the observation vector and compare parameter sensitivity for a well-conditioned and an ill-conditioned design.

During discussion, ask another learner to challenge one assumption and one inference. Record the objection, decide whether it is valid, and revise the statement or proof accordingly. This is a normal part of mathematical research, not a sign that the investigation has failed.

**Independent work:**

Write a model specification for a bounded problem in applied mathematics. Include a diagram of variables and parameters, governing equations, constraints, units, assumptions and data-generating process. Test structural identifiability analytically using rank, injectivity or an equivalent argument. Then discuss conditioning, noise and practical estimation separately. Propose an additional measurement or experiment that would resolve the principal ambiguity.

Submit the mathematical reasoning, not only a conclusion. Include definitions, the exact claim, intermediate steps, a check of boundary cases and a short paragraph explaining what the result does not establish. If software is used, record the code, software version, input range, precision and reproducible output separately from the proof.

**Check:** What is the difference between structural non-identifiability and poor numerical conditioning?

**Self-check answer:** Structural non-identifiability means different parameter values produce exactly the same ideal observations, usually because the model map is not injective. Poor conditioning means the parameter may be unique, but small changes in the data can cause large changes in the estimate.

**Study references:**
- MIT OpenCourseWare 18.06 Linear Algebra: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
- MIT OpenCourseWare 18.085 Computational Science and Engineering I: https://ocw.mit.edu/courses/18-085-computational-science-and-engineering-i-fall-2008/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).

**Evidence to retain:** A dated research note, proof or model specification, independent verification, source log and revision record.

## Day 06: Numerical experiment design and reproducibility

**Learning outcomes:**
By the end of this session, learners should be able to explain numerical experiment design and reproducibility, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Design computational experiments with controls, parameter sweeps, random seeds and pre-defined diagnostics. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Construct a convergence experiment that varies mesh size and solver tolerance independently. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Create a versioned computational plan with environment, input checksums, code tests and expected outputs. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on numerical experiment design and reproducibility. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why should a numerical experiment define success criteria before execution?

**Self-check answer:**
Predefined criteria reduce post-hoc selection and make it possible to distinguish validation from result-driven adjustment. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://ocw.mit.edu/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://dlmf.nist.gov/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 07: Error bounds and numerical verification

**Learning outcomes:**
By the end of this session, learners should be able to explain error bounds and numerical verification, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Separate truncation, round-off, discretisation, conditioning and model error; use a priori or a posteriori estimates appropriately. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Estimate observed convergence order from a refinement table and compare it with the theoretical order. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Run a benchmark problem and produce error-versus-resolution plots with solver settings recorded. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on error bounds and numerical verification. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Does a small residual guarantee a small solution error?

**Self-check answer:**
Not necessarily; conditioning and stability determine how residuals relate to forward error. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://dlmf.nist.gov/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://www.siam.org/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 08: Stochastic model specification and inference

**Learning outcomes:**
By the end of this session, learners should be able to explain stochastic model specification and inference, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Specify probability space, filtration, transition law and parameter assumptions for a stochastic model. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Compare a Markov model with a non-Markov alternative using conditional dependence and residual diagnostics. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Simulate paths under alternative parameterisations and assess uncertainty in derived quantities. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on stochastic model specification and inference. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why should a stochastic model specify its filtration or information structure?

**Self-check answer:**
Adaptedness and conditional expectations depend on what information is available at each time. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://www.siam.org/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://ocw.mit.edu/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 09: Optimisation and sensitivity analysis

**Learning outcomes:**
By the end of this session, learners should be able to explain optimisation and sensitivity analysis, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Use convexity, duality, constraints and sensitivity to assess whether an optimum is stable and interpretable. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Derive KKT conditions for a research model and test active constraints under parameter perturbations. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Run a sensitivity analysis and report changes in optimal value, solution and feasibility. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on optimisation and sensitivity analysis. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why is a single optimal solution not enough for a robust recommendation?

**Self-check answer:**
It may depend strongly on uncertain parameters or constraints; sensitivity and alternative scenarios reveal fragility. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://ocw.mit.edu/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://dlmf.nist.gov/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 10: PDE analysis and weak-solution validation

**Learning outcomes:**
By the end of this session, learners should be able to explain pde analysis and weak-solution validation, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Choose classical, weak, variational or numerical formulations based on regularity and boundary conditions. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Compare a finite-element approximation with an analytic benchmark and inspect energy or residual estimates. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Prepare a verification study with mesh convergence, boundary residuals and conservation checks. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on pde analysis and weak-solution validation. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why must a weak solution be distinguished from a pointwise classical solution?

**Self-check answer:**
Weak solutions satisfy an integrated/test-function formulation and may not possess classical derivatives. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://dlmf.nist.gov/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://www.siam.org/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 11: Geometry/topology methods and invariant interpretation

**Learning outcomes:**
By the end of this session, learners should be able to explain geometry/topology methods and invariant interpretation, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Select topological or geometric invariants that answer the research question and explain their limitations. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Compare two spaces using a fundamental group or homology invariant and explain why equal invariants do not prove equivalence. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Document a computation or proof of an invariant with assumptions and a small worked example. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on geometry/topology methods and invariant interpretation. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why does equality of one invariant not establish that two spaces are homeomorphic?

**Self-check answer:**
Invariants can be incomplete; distinct spaces may share the same value. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://www.siam.org/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://ocw.mit.edu/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 12: Data-driven mathematical discovery

**Learning outcomes:**
By the end of this session, learners should be able to explain data-driven mathematical discovery, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Use exploratory computation to detect patterns while controlling for sampling, numerical artefacts and conjecture bias. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Generate a counterexample search over a bounded parameter domain and document search completeness. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Create a notebook that separates exploratory results from formal proof and stores failed cases. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on data-driven mathematical discovery. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
How should a counterexample search be reported?

**Self-check answer:**
State the search domain, discretisation, algorithm and limits; failure to find a counterexample is not proof. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://ocw.mit.edu/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://dlmf.nist.gov/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 13: Software verification and formal methods

**Learning outcomes:**
By the end of this session, learners should be able to explain software verification and formal methods, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Apply property-based tests, invariants, proof assistants or independent implementations to verify mathematical software. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Test an algorithm against a known theorem, boundary case and independently computed small instance. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Build a verification plan with unit tests, property tests, numerical tolerances and versioned dependencies. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on software verification and formal methods. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why can two implementations agreeing still be wrong?

**Self-check answer:**
They may share the same flawed assumption or algorithm; independent theory and benchmark checks remain necessary. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://dlmf.nist.gov/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://www.siam.org/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 14: Research ethics, open mathematics and attribution

**Learning outcomes:**
By the end of this session, learners should be able to explain research ethics, open mathematics and attribution, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Apply attribution, data/software licences, reproducibility and responsible use of automated proof tools. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Audit a computational proof for dependencies, provenance and unverified external lemmas. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Prepare a disclosure note for software, AI assistance, code reuse and data licensing. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on research ethics, open mathematics and attribution. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why should computational or AI-assisted proof steps be disclosed?

**Self-check answer:**
Readers need to assess provenance, verification, reproducibility and the boundary between generated exploration and checked proof. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://www.siam.org/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://ocw.mit.edu/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 15: Dissertation architecture and mathematical exposition

**Learning outcomes:**
By the end of this session, learners should be able to explain dissertation architecture and mathematical exposition, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Organise definitions, propositions, proof dependencies, figures and computational evidence into a coherent thesis. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Reorder a fragmented proof narrative into a sequence of definitions, lemmas, theorem and consequences. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Prepare a chapter outline and notation table; test whether each chapter advances the central claim. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on dissertation architecture and mathematical exposition. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
What makes a mathematical exposition readable without sacrificing rigour?

**Self-check answer:**
Consistent notation, explicit dependencies, motivated definitions and complete proof steps make the argument auditable. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://ocw.mit.edu/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://dlmf.nist.gov/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 16: Peer review and response to mathematical criticism

**Learning outcomes:**
By the end of this session, learners should be able to explain peer review and response to mathematical criticism, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Interpret reviewer objections as questions about correctness, novelty, assumptions, exposition or evidence. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Draft a response to a hypothetical objection about a missing compactness assumption. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Prepare a claim-evidence-response matrix and identify revisions versus reasoned disagreement. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on peer review and response to mathematical criticism. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why should a response to criticism address the mathematical substance rather than tone?

**Self-check answer:**
The goal is to resolve correctness and clarity issues with evidence and precise revisions. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://dlmf.nist.gov/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://www.siam.org/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 17: Reproducible computational package

**Learning outcomes:**
By the end of this session, learners should be able to explain reproducible computational package, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Package source code, environments, data, tests, expected outputs and documentation for independent execution. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Re-run a project from a clean environment and compare numerical outputs within stated tolerances. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Prepare an archival package with README, dependency lockfile, licences, checksums and test script. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on reproducible computational package. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
What is the difference between code availability and computational reproducibility?

**Self-check answer:**
Availability provides code; reproducibility also requires inputs, environment, instructions and verification criteria. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://www.siam.org/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://ocw.mit.edu/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 18: Seminar communication and mathematical defence

**Learning outcomes:**
By the end of this session, learners should be able to explain seminar communication and mathematical defence, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Present a theorem or model to specialists and adjacent audiences while anticipating questions about assumptions and limitations. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Explain a technical result in a five-minute version and a twenty-minute version without changing its logical content. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Deliver a mock seminar and record questions that expose unclear definitions or missing steps. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on seminar communication and mathematical defence. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
Why should a defence explain failed approaches as well as final results?

**Self-check answer:**
Failed approaches clarify the problem structure, justify choices and demonstrate critical command of the research. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://ocw.mit.edu/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://dlmf.nist.gov/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 19: Dissertation integration and final quality assurance

**Learning outcomes:**
By the end of this session, learners should be able to explain dissertation integration and final quality assurance, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Integrate literature, original result, proof, computation, limitations and future work into a coherent thesis. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Audit each thesis claim against its proof, data, code or cited source and classify unsupported claims. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Complete a pre-submission checklist for notation, citations, theorem dependencies, code and appendices. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on dissertation integration and final quality assurance. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
What should happen when a central claim is weaker than originally expected?

**Self-check answer:**
Narrow the claim honestly, explain the evidence and revise conclusions rather than conceal the limitation. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://dlmf.nist.gov/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://www.siam.org/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Day 20: Final oral defence and research handover

**Learning outcomes:**
By the end of this session, learners should be able to explain final oral defence and research handover, select a suitable research method, apply it to a bounded chemical question and defend the result with traceable evidence and explicit uncertainty.

**Core study:**
Defend contribution, method, assumptions and limitations, then hand over reproducible materials. Define the target compound, material, process or measurement, and state the assumptions and operating conditions. Distinguish measured observations from calculated quantities and mechanistic interpretation. Identify controls, reference materials, uncertainty sources and alternative explanations before interpreting results. Record reagent or sample provenance, instrument settings, software versions and exact source editions.

Research-grade chemical work must preserve a chain from research question to protocol, raw observation, processing, uncertainty and conclusion. Where a result depends on calibration, matrix, solvent, temperature, pH, purity or surface condition, report that dependency. Do not generalise beyond the tested substrate, concentration range, instrument, material or scale. If evidence is incomplete, identify the additional measurement needed rather than treating a plausible mechanism as established.

**Worked example:**
Answer a challenge to a proof hypothesis or numerical result by tracing the relevant evidence and assumptions. Show intermediate calculations and justify the method. Include units, calibration or model assumptions and an independent consistency check. Distinguish analytical precision from accuracy and report uncertainty at the level justified by the data.

**Guided practice:**
Submit thesis, code/data archive, presentation and a concise future-work plan. Work in a supervised seminar or approved computational/laboratory environment. A second learner should challenge controls, provenance and interpretation. Retain the raw record and document every deviation. Wet-lab activity requires supervisor approval and institutional safety procedures.

**Independent work:**
Prepare a 700–1,000 word research note or analytical artefact on final oral defence and research handover. Include question, method, controls, evidence, analysis, uncertainty, limitations, safety/ethics and next step. Cite at least two sources and record the exact chapter, dataset, method or standard used.

**Check:**
What is the standard of a defensible mathematical contribution?

**Self-check answer:**
A precise claim supported by rigorous reasoning or transparent computational evidence, with limitations and provenance made explicit. A complete answer should show the evidence or calculation, state the conditions under which it holds and identify a limitation or competing explanation.

**Study references:**
- https://www.siam.org/ — authoritative chemical reference portal; select and cite the exact entry or dataset used.
- https://ocw.mit.edu/ — complementary resource for checking terminology, properties or literature context; verify item-level access and reuse terms.
- Additional primary material: peer-reviewed articles, validated methods, standards and safety documents must be cited by author/organisation, title, date, DOI or standard identifier.

**Evidence to retain:**
A dated protocol or computational record, raw and processed data, calibration or model settings, uncertainty analysis, source log, formative response and deviation record. Preserve raw files and do not upload restricted or copyrighted materials without permission.

## Integrated capstone

**Purpose:** Complete an original research investigation or validated analytical/process study with a defensible chemical contribution. The final claim must match the evidence and the conditions under which it was obtained.

**Required submission:** (1) research question and rationale; (2) literature and method review; (3) protocol and controls; (4) raw/processed data and provenance; (5) analysis, spectra or model outputs; (6) uncertainty, safety and ethics statement; (7) limitations and next work; and (8) oral defence.

**Assessment rubric (100 points):**
- Chemical understanding and originality: 20
- Experimental/computational method and controls: 20
- Data quality, characterisation and provenance: 20
- Analysis, uncertainty and interpretation: 15
- Safety, ethics and sustainability: 10
- Dissertation structure and citation: 10
- Oral defence: 5

**Faculty release gate:** Qualified lecturers must approve technical claims, procedures, standards, source access, workload, assessment, safety and ethics. This is an instructional draft, not an accredited qualification or permission to conduct laboratory work.
