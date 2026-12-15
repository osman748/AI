# Year 7 Mathematics — Dissertation Research, Proof and Computational Verification

**Programme level:** Final-year specialist research and dissertation preparation. Assumes completion of Year 6 advanced study.

**Study pattern:** 20 guided days leading from research question and proof planning through theorem development, computational verification, dissertation writing and oral defence. Typical workload is 2–3 hours daily, alongside independent mathematical work and supervisor consultation.

**Research integrity and computational safety:** Preserve proof provenance, source attribution, versioned code and data licences. Do not upload confidential or restricted datasets to public services. Computational experiments must state precision, assumptions and limitations; software output does not replace proof.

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
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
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
- MIT OpenCourseWare 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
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
- MIT OpenCourseWare 18.100B Real Analysis: https://ocw.mit.edu/courses/18-100b-real-analysis-spring-2025/ (consult the exact assigned section; verify publication status, version and item-level reuse terms).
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
- Design a computational experiment with a mathematical question, controlled parameters and predeclared diagnostics.
- Distinguish verification, validation, convergence testing and exploratory computation.
- Record random seeds, precision, solver settings, software versions and data provenance.
- Explain what a numerical experiment can and cannot establish.

**Core study:**

A numerical experiment is a controlled investigation of a mathematical or computational claim. It begins with a question and a testable prediction, not with an attractive plot. Specify the mathematical problem, parameter domain, initial and boundary conditions, algorithm, discretisation, stopping rule and diagnostics before running the experiment. Identify a baseline case with a known exact or independently computed solution wherever possible.

Verification asks whether the algorithm has been implemented and solved correctly for the stated mathematical model. Validation asks whether the model is an adequate representation of the phenomenon or application. Convergence testing studies what happens as a discretisation parameter or approximation order is refined. Sensitivity analysis studies how outputs change when assumptions or inputs vary. These questions are related but not interchangeable: a perfectly verified code can solve a poor model, and agreement with one benchmark does not validate every regime.

Reproducibility requires enough information for another person to rerun the computation. Record source code, package versions, compiler or interpreter, hardware where relevant, random-number generator and seed, precision, tolerances, input data, boundary conditions and exact commands. Preserve failed runs and explain exclusions. A numerical experiment should have a predeclared success criterion, an independent check and a record of uncertainty or error.

A mathematical research notebook should distinguish assumptions, derived statements, numerical observations and interpretation. State the domain and all parameter restrictions before applying a theorem. Keep exact results separate from finite-precision calculations. When a computation is used to support a claim, document the input, algorithm, precision and independent check so that the result can be reproduced and challenged.

**Worked example:**

Consider y'=−y, y(0)=1 on 0≤t≤1. The exact solution is y(t)=e^(−t). Apply forward Euler with step h: y_(k+1)=(1−h)y_k. Thus y_n=(1−h)^n at t_n=nh. For h=0.2, at t=1 there are five steps and y_5=0.8^5=0.32768, while e^(−1)≈0.367879. The absolute error is about 0.04020. With h=0.1, y_10=0.9^10≈0.348678 and the error is about 0.01920. The error decreases as the mesh is refined, consistent with first-order global convergence, but two values alone do not prove the asymptotic order.

A reproducible experiment stores h, the exact endpoint, the update formula, floating-point precision, software version and the calculation output. A second implementation or an independently derived expression should check the result. If the stopping rule changes or the final time is not exactly reached, the comparison is invalid unless that difference is documented.

In the worked derivation, identify the mathematical principle behind each transformation. Check units or dimensions when the model has physical quantities, and check limiting cases when it is purely mathematical. State whether the result is exact, asymptotic, estimated or empirical. A formula that is correct under one set of assumptions must not be reused after changing the domain, boundary conditions or regularity without a new argument.

**Guided practice:**

Build a small table for h=0.2, 0.1, 0.05 and 0.025. Compute the endpoint approximation and absolute error. Estimate the observed order p from the ratio E(h)/E(h/2). Check whether the ratios approach 2, as expected for a first-order method. Record the formula, precision and a reproducible script.

Compare your reasoning with a peer's independent solution. Identify one step where an assumption is needed and one step where an alternative method could be used. If the result disagrees with a reference calculation, preserve the discrepancy and locate its source rather than adjusting the output without explanation.

**Independent work:**

Design a numerical experiment for a mathematical problem in your chosen specialism. State the hypothesis before computation; define the exact test problem, parameter sweep, baseline, numerical method and expected behaviour. Separate implementation verification from model validation. Include at least one convergence or refinement table, one sensitivity check, an independent benchmark and a limitations section. Submit code or pseudocode, exact software versions, inputs, seeds and outputs.

Submit the derivation and a reproducible record of the investigation. State what has been established, what remains conjectural, and which conclusions depend on modelling or numerical assumptions. Include a limitations paragraph and a source record that identifies the exact section or documentation used.

**Check:** Why is a plot that looks smooth not sufficient evidence that a numerical method is accurate?

**Self-check answer:** Visual smoothness does not measure error or establish convergence. Accuracy requires a defined reference or error estimate, controlled refinement, stated tolerances and independent checks. A smooth plot can still represent a biased or unstable numerical solution.

**Study references:**
- MIT OpenCourseWare 18.335J Introduction to Numerical Methods: https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/ (consult the relevant lecture or section; verify version and item-level reuse terms).
- NIST Digital Library of Mathematical Functions, numerical methods and computation: https://dlmf.nist.gov/ (consult the relevant lecture or section; verify version and item-level reuse terms).

**Evidence to retain:** A dated mathematical notebook, derivation or model specification, code or calculation record where applicable, independent verification, and a concise limitations statement.

## Day 07: Error bounds and numerical verification

**Learning outcomes:**
- Separate truncation, discretisation, round-off, conditioning and model error.
- Derive or interpret an error bound for a finite-difference approximation.
- Estimate observed convergence order from refinement data.
- Explain why a small residual does not necessarily imply a small solution error.

**Core study:**

Numerical error has several sources. Truncation error arises when an infinite process or exact expression is replaced by a finite approximation. Discretisation error arises when a continuous problem is represented on a finite grid. Round-off error comes from finite-precision arithmetic. Conditioning describes how sensitive the exact problem is to perturbations in its data. Model error arises when the mathematical equations do not fully represent the target system. These components should be identified separately because they require different remedies.

An error bound is a mathematical statement relating an approximation to an exact quantity under stated assumptions. It may be an a priori bound, derived before the computation, or an a posteriori estimate, calculated from the numerical result. An observed convergence rate is empirical evidence from a sequence of refinements; it is not automatically a proof of the theoretical rate. If the problem is nonsmooth or the mesh is not yet in the asymptotic regime, observed rates may differ from the expected order.

Residuals and errors are different. For Ax=b and an approximate solution x_h, the residual is r=b−Ax_h. The solution error satisfies x−x_h=A^(-1)r when A is invertible. Therefore ||x−x_h||≤||A^(-1)|| ||r||. A small residual can coexist with a large solution error when A is ill-conditioned. A reliable numerical report considers both residual and conditioning, along with discretisation and modelling assumptions.

A mathematical research notebook should distinguish assumptions, derived statements, numerical observations and interpretation. State the domain and all parameter restrictions before applying a theorem. Keep exact results separate from finite-precision calculations. When a computation is used to support a claim, document the input, algorithm, precision and independent check so that the result can be reproduced and challenged.

**Worked example:**

For a smooth function f, the centred difference approximation to f'(x) is D_h f(x)=[f(x+h)−f(x−h)]/(2h). Taylor expansion about x gives f(x+h)=f(x)+hf'(x)+h²f''(x)/2+h³f'''(x)/6+O(h⁴), and f(x−h)=f(x)−hf'(x)+h²f''(x)/2−h³f'''(x)/6+O(h⁴). Subtracting and dividing by 2h yields D_h f(x)=f'(x)+(h²/6)f'''(x)+O(h⁴). Thus the leading truncation error is O(h²) when the required derivatives are bounded.

For f(x)=e^x at x=0, the exact derivative is 1. The centred difference is (e^h−e^(−h))/(2h)=sinh(h)/h. Its expansion is 1+h²/6+h⁴/120+…. Halving h should reduce the leading truncation error by approximately a factor of four, provided round-off has not begun to dominate.

In the worked derivation, identify the mathematical principle behind each transformation. Check units or dimensions when the model has physical quantities, and check limiting cases when it is purely mathematical. State whether the result is exact, asymptotic, estimated or empirical. A formula that is correct under one set of assumptions must not be reused after changing the domain, boundary conditions or regularity without a new argument.

**Guided practice:**

Compute the centred difference for e^x at zero for h=0.2, 0.1, 0.05 and 0.025. Record absolute errors and estimate the observed order. Then use much smaller h values and observe whether the error continues to decrease. Explain why subtractive cancellation and division by a small h can eventually increase round-off effects.

Compare your reasoning with a peer's independent solution. Identify one step where an assumption is needed and one step where an alternative method could be used. If the result disagrees with a reference calculation, preserve the discrepancy and locate its source rather than adjusting the output without explanation.

**Independent work:**

Choose a numerical method and derive one local or global error estimate under explicit smoothness and stability assumptions. Test the prediction on an exact benchmark. Report the refinement table, observed order, residual, conditioning estimate and precision. Identify which error source dominates in each tested regime and explain why the estimate may fail outside the stated assumptions.

Submit the derivation and a reproducible record of the investigation. State what has been established, what remains conjectural, and which conclusions depend on modelling or numerical assumptions. Include a limitations paragraph and a source record that identifies the exact section or documentation used.

**Check:** Does a small residual guarantee that an approximate solution is close to the exact solution?

**Self-check answer:** No. The error is bounded by the inverse operator or matrix norm times the residual. If the problem is ill-conditioned, a small residual can correspond to a large solution error. Conditioning and the residual must be considered together.

**Study references:**
- MIT OpenCourseWare 18.335J Introduction to Numerical Methods: https://ocw.mit.edu/courses/18-335j-introduction-to-numerical-methods-spring-2019/ (consult the relevant lecture or section; verify version and item-level reuse terms).
- NIST Digital Library of Mathematical Functions, numerical computation: https://dlmf.nist.gov/ (consult the relevant lecture or section; verify version and item-level reuse terms).

**Evidence to retain:** A dated mathematical notebook, derivation or model specification, code or calculation record where applicable, independent verification, and a concise limitations statement.

## Day 08: Stochastic model specification and inference

**Learning outcomes:**
- Define a probability model using a sample space, probability law and information structure.
- Distinguish independent increments, the Markov property and conditional dependence.
- Compute transition probabilities and stationary distributions for a finite Markov chain.
- State assumptions and limitations when inferring a stochastic model from data.

**Core study:**

A stochastic model represents uncertainty through a probability space (Ω,F,P). A random variable is a measurable function from outcomes to values. For processes indexed by time, the information available up to each time is represented by a filtration (F_t). The filtration matters because a conditional expectation or martingale statement depends on what information is available at the time of prediction. A stochastic model should define its state space, time index, transition or dependence structure, parameters and observation mechanism.

The Markov property states that, conditional on the present state, the future is independent of the past. It does not mean that successive states are unconditionally independent. A Markov chain is specified by an initial distribution and a transition matrix P whose entries are nonnegative and whose rows sum to one under the row-vector convention. A stationary distribution π satisfies πP=π and sums to one. Existence and uniqueness depend on properties such as irreducibility and aperiodicity in a finite chain; do not assume convergence to a unique stationary law without checking the conditions.

Inference adds another layer. Observed transitions are data generated under a model, not proof that the model is correct. Check state definitions, sampling interval, missing observations, structural breaks and alternative dependence. Uncertainty in estimated transition probabilities should be reported, especially with small samples or rare states.

A mathematical research notebook should distinguish assumptions, derived statements, numerical observations and interpretation. State the domain and all parameter restrictions before applying a theorem. Keep exact results separate from finite-precision calculations. When a computation is used to support a claim, document the input, algorithm, precision and independent check so that the result can be reproduced and challenged.

**Worked example:**

Consider a two-state Markov chain with states A and B and transition matrix P=[[0.8,0.2],[0.3,0.7]]. Let π=(p,1−p). The stationarity condition πP=π gives p=0.8p+0.3(1−p)=0.5p+0.3, so p=0.6. Therefore π=(0.6,0.4). Check: 0.6(0.8)+0.4(0.3)=0.6 and 0.6(0.2)+0.4(0.7)=0.4. The long-run state proportions are described by this stationary distribution under the chain's conditions; it does not mean every finite sample has exactly those proportions.

If the chain begins in A, the probability of being in B after one step is 0.2. After two steps it is 0.8(0.2)+0.2(0.7)=0.30. This calculation uses conditional transition probabilities. Treating the two steps as independent would give an incorrect result because the second transition depends on the intermediate state.

In the worked derivation, identify the mathematical principle behind each transformation. Check units or dimensions when the model has physical quantities, and check limiting cases when it is purely mathematical. State whether the result is exact, asymptotic, estimated or empirical. A formula that is correct under one set of assumptions must not be reused after changing the domain, boundary conditions or regularity without a new argument.

**Guided practice:**

For a three-state transition matrix, verify nonnegativity and row sums, solve πP=π with Σπ_i=1, and check the answer by multiplication. Simulate a long chain from two different initial states and compare empirical frequencies with π. Explain burn-in, finite-sample variation and why simulation is not a proof of convergence.

Compare your reasoning with a peer's independent solution. Identify one step where an assumption is needed and one step where an alternative method could be used. If the result disagrees with a reference calculation, preserve the discrepancy and locate its source rather than adjusting the output without explanation.

**Independent work:**

Specify a stochastic process for a bounded research question. Define the state space, filtration or information structure, transition law, initial distribution and observation model. Derive one quantity analytically, estimate a parameter from a clearly described dataset or synthetic sample, and report uncertainty. Test the Markov assumption against a plausible alternative and explain which conclusions depend on that assumption.

Submit the derivation and a reproducible record of the investigation. State what has been established, what remains conjectural, and which conclusions depend on modelling or numerical assumptions. Include a limitations paragraph and a source record that identifies the exact section or documentation used.

**Check:** Does the Markov property imply that consecutive states in a Markov chain are independent?

**Self-check answer:** No. It states that the future is conditionally independent of the past given the present state. Consecutive states are generally dependent because the transition law links the next state to the current one.

**Study references:**
- MIT OpenCourseWare 6.262 Discrete Stochastic Processes: https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/ (consult the relevant lecture or section; verify version and item-level reuse terms).
- MIT OpenCourseWare 18.445 Introduction to Stochastic Processes: https://ocw.mit.edu/courses/18-445-introduction-to-stochastic-processes-spring-2015/ (consult the relevant lecture or section; verify version and item-level reuse terms).

**Evidence to retain:** A dated mathematical notebook, derivation or model specification, code or calculation record where applicable, independent verification, and a concise limitations statement.

## Day 09: Optimisation and sensitivity analysis

**Learning outcomes:**
- Formulate an optimisation problem with a clear objective, feasible set and constraints.
- Derive first-order optimality conditions for a differentiable convex problem.
- Interpret Lagrange multipliers and Karush–Kuhn–Tucker conditions.
- Analyse how optimal values and solutions respond to parameter perturbations.

**Core study:**

An optimisation problem consists of an objective function and a feasible set. The global minimiser is a feasible point whose objective value is no larger than at any other feasible point. A local minimiser only has this property in a neighbourhood. Convexity is powerful because, for a convex objective over a convex feasible set, any local minimiser is global. Strict convexity often gives uniqueness, subject to the domain and constraints.

For equality constraints g(x)=0, the Lagrangian is L(x,λ)=f(x)+λᵀg(x). At a regular constrained optimum, stationarity requires ∇_x L=0 together with primal feasibility. Inequality constraints add dual feasibility and complementary slackness; the full Karush–Kuhn–Tucker conditions also require a constraint qualification for their necessity. KKT conditions are not automatically sufficient for nonconvex problems. For convex problems with suitable regularity, they provide a powerful characterisation.

Sensitivity analysis studies the effect of changing data, coefficients or constraints. A solution can be mathematically optimal but practically fragile if a small parameter change causes a large shift in the decision. Examine changes in the objective value, optimiser, active constraints and feasibility. Distinguish sensitivity of the optimiser from sensitivity of the optimal value, and state whether derivatives are local or global.

A mathematical research notebook should distinguish assumptions, derived statements, numerical observations and interpretation. State the domain and all parameter restrictions before applying a theorem. Keep exact results separate from finite-precision calculations. When a computation is used to support a claim, document the input, algorithm, precision and independent check so that the result can be reproduced and challenged.

**Worked example:**

Minimise f(x)=1/2 x²−3x subject to x≥0. The unconstrained derivative is f'(x)=x−3, so the stationary point is x=3. It is feasible and f''(x)=1>0, hence it is the unique global minimiser. Now perturb the linear coefficient: f_a(x)=1/2 x²−a x with x≥0. The minimiser is x*(a)=max(a,0). For a>0, dx*/da=1; for a<0, x*=0 and the derivative is zero. At a=0 the solution map has a kink. The active constraint changes at the boundary, so sensitivity is piecewise rather than described by one derivative everywhere.

For a general differentiable convex problem, the gradient condition ∇f(x*)=0 is sufficient for an unconstrained minimum. With constraints, the Lagrange or KKT conditions add the geometry of the feasible set. A multiplier can be interpreted as a local rate of change in the optimal value with respect to a constraint bound, under regularity and differentiability conditions.

In the worked derivation, identify the mathematical principle behind each transformation. Check units or dimensions when the model has physical quantities, and check limiting cases when it is purely mathematical. State whether the result is exact, asymptotic, estimated or empirical. A formula that is correct under one set of assumptions must not be reused after changing the domain, boundary conditions or regularity without a new argument.

**Guided practice:**

Solve a quadratic programme with two variables and one equality constraint by substitution and by the Lagrangian method. Confirm that both methods give the same point. Perturb the right-hand side of the constraint and record the change in the optimum and objective. Identify the active constraint and interpret its multiplier.

Compare your reasoning with a peer's independent solution. Identify one step where an assumption is needed and one step where an alternative method could be used. If the result disagrees with a reference calculation, preserve the discrepancy and locate its source rather than adjusting the output without explanation.

**Independent work:**

Formulate an optimisation problem from a mathematical or applied setting. State variables, units, objective, feasible set, constraints and assumptions. Establish convexity or explain why it is absent. Derive the relevant optimality conditions and solve a small instance analytically. Then perform a sensitivity study over at least three parameter values and explain whether the optimal decision is robust.

Submit the derivation and a reproducible record of the investigation. State what has been established, what remains conjectural, and which conclusions depend on modelling or numerical assumptions. Include a limitations paragraph and a source record that identifies the exact section or documentation used.

**Check:** When are KKT conditions sufficient to establish a global minimum?

**Self-check answer:** For a convex optimisation problem with a convex objective, convex inequality constraints and affine equality constraints, a feasible point satisfying KKT conditions is globally optimal, subject to the relevant regularity assumptions. In a general nonconvex problem, KKT conditions are usually only necessary under a constraint qualification.

**Study references:**
- MIT OpenCourseWare 15.093J Optimization Methods: https://ocw.mit.edu/courses/15-093j-optimization-methods-fall-2009/ (consult the relevant lecture or section; verify version and item-level reuse terms).
- MIT OpenCourseWare 18.06 Linear Algebra: https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ (consult the relevant lecture or section; verify version and item-level reuse terms).

**Evidence to retain:** A dated mathematical notebook, derivation or model specification, code or calculation record where applicable, independent verification, and a concise limitations statement.

## Day 10: PDE analysis and weak-solution validation

**Learning outcomes:**
- Classify a second-order linear PDE in two variables using its principal coefficients.
- Derive a weak formulation by multiplying by a test function and integrating by parts.
- Distinguish classical and weak solutions and state appropriate boundary conditions.
- Design basic analytical and numerical checks for a PDE solution.

**Core study:**

A partial differential equation relates an unknown function of several variables to its partial derivatives. For a second-order linear equation A u_xx+2B u_xy+C u_yy plus lower-order terms, the sign of B²−AC classifies the principal part: negative elliptic, zero parabolic and positive hyperbolic, when the coefficients are evaluated at the point and the equation is nondegenerate. The classification guides the expected behaviour and the type of boundary or initial data that can be prescribed. It does not by itself prove existence or uniqueness.

A classical solution has the derivatives required by the equation in the ordinary sense. Weak formulations allow less regular solutions by transferring derivatives from the unknown function to a test function through integration by parts. This is essential in variational methods and finite-element analysis. Boundary conditions must be treated carefully: essential (Dirichlet) conditions are imposed on the admissible function space, while natural (Neumann or flux) conditions often appear in the boundary term.

Verification requires more than a numerical plot. Check the governing equation or weak residual, boundary conditions, conservation or energy identities where relevant, mesh refinement, solver tolerance and comparison with a known solution. A weak solution satisfies an integral identity for all admissible test functions; it need not possess classical second derivatives everywhere.

A mathematical research notebook should distinguish assumptions, derived statements, numerical observations and interpretation. State the domain and all parameter restrictions before applying a theorem. Keep exact results separate from finite-precision calculations. When a computation is used to support a claim, document the input, algorithm, precision and independent check so that the result can be reproduced and challenged.

**Worked example:**

Consider −u''(x)=f(x) on 0<x<1 with u(0)=u(1)=0. Multiply by a smooth test function v that vanishes at the endpoints and integrate: ∫_0^1(−u'')v dx=∫_0^1 f v dx. Integration by parts gives ∫_0^1 u'v' dx=[−u'v]_0^1+∫_0^1u'v' dx. Since v(0)=v(1)=0, the boundary term vanishes. The weak problem is: find u in H_0^1(0,1) such that ∫u'v'=∫fv for every v in H_0^1(0,1).

For f=1, u(x)=x(1−x)/2 is a classical solution because u''=−1 and u(0)=u(1)=0. Substituting into the weak identity and integrating by parts confirms the same result. This provides an analytical benchmark for a finite-element approximation.

In the worked derivation, identify the mathematical principle behind each transformation. Check units or dimensions when the model has physical quantities, and check limiting cases when it is purely mathematical. State whether the result is exact, asymptotic, estimated or empirical. A formula that is correct under one set of assumptions must not be reused after changing the domain, boundary conditions or regularity without a new argument.

**Guided practice:**

Classify Laplace's equation, the heat equation and the one-dimensional wave equation. Then derive the weak form of −u''=f with homogeneous Dirichlet conditions. Identify the trial space, test space and boundary term. Explain how the derivation changes if a nonzero Neumann flux is prescribed.

Compare your reasoning with a peer's independent solution. Identify one step where an assumption is needed and one step where an alternative method could be used. If the result disagrees with a reference calculation, preserve the discrepancy and locate its source rather than adjusting the output without explanation.

**Independent work:**

Choose a PDE model and state its domain, coefficients, initial or boundary data and regularity assumptions. Classify the principal part where applicable. Derive a weak formulation and identify the function spaces and boundary terms. Solve a simple benchmark analytically or by a trusted reference method. If using a numerical solver, report mesh refinement, residuals, boundary-condition checks and a comparison against the benchmark.

Submit the derivation and a reproducible record of the investigation. State what has been established, what remains conjectural, and which conclusions depend on modelling or numerical assumptions. Include a limitations paragraph and a source record that identifies the exact section or documentation used.

**Check:** Why can a weak solution exist even when the unknown function does not have classical second derivatives everywhere?

**Self-check answer:** The weak formulation transfers derivatives onto smooth test functions through integration by parts. It requires weaker regularity of the unknown function, often membership in a Sobolev space, rather than pointwise existence of all classical derivatives.

**Study references:**
- MIT OpenCourseWare 18.303 Linear Partial Differential Equations: https://ocw.mit.edu/courses/18-303-linear-partial-differential-equations-fall-2006/ (consult the relevant lecture or section; verify version and item-level reuse terms).
- FEniCS Project documentation, variational problems: https://fenicsproject.org/documentation/ (consult the relevant lecture or section; verify version and item-level reuse terms).

**Evidence to retain:** A dated mathematical notebook, derivation or model specification, code or calculation record where applicable, independent verification, and a concise limitations statement.

## Day 11: Geometry and topology methods; invariant interpretation

**Learning outcomes:**
- Distinguish geometric properties from topological properties.
- Compute or interpret a basic fundamental group or homology invariant in simple examples.
- Explain what an invariant can distinguish and what it cannot establish.
- State the hypotheses and equivalence relation under which an invariant is preserved.

**Core study:**

Geometry studies structures involving distance, angle, curvature and shape; topology studies properties preserved under continuous deformation of the relevant kind. A topological invariant assigns the same mathematical object or value to spaces that are equivalent under the chosen notion, such as homeomorphism or homotopy equivalence. Invariants are useful because they can rule out equivalence: if two spaces have non-isomorphic fundamental groups, they cannot be homotopy equivalent. The converse is generally false; equality of one invariant rarely proves that two spaces are equivalent.

The fundamental group records homotopy classes of loops based at a point, with composition given by concatenation. For a path-connected space, the group is independent of base point up to isomorphism, though a chosen base point is part of the construction. The circle has fundamental group isomorphic to the integers, while an interval is contractible and has trivial fundamental group. Homology provides a family of abelian invariants that can be easier to compute. The Euler characteristic, when defined from a finite cell structure, is an alternating sum of cell counts or Betti numbers.

For geometric research, metric quantities and topological invariants answer different questions. Two spaces may be homeomorphic but have very different distances or curvature. A theorem about curvature may require smoothness and a Riemannian metric; a topological theorem may require only continuity or a suitable topological structure. State the category of spaces and maps before using an invariant.

A strong mathematical submission distinguishes definitions, assumptions, propositions, computational observations and conclusions. It should be possible for another mathematician to locate the exact step on which a claim depends. Where a proof uses an external theorem, name it and verify its hypotheses. Where computation is used, state the domain searched, arithmetic precision, implementation and what the computation does not prove.

**Worked example:**

Compare the interval I=[0,1] and the circle S¹. The interval is contractible: the homotopy H(x,t)=(1−t)x+t/2 continuously deforms every point to 1/2. A contractible space has trivial fundamental group, so π₁(I)=0. The circle is not contractible; loops can wind around it an integer number of times, and π₁(S¹)≅Z. Since the fundamental groups are not isomorphic, I and S¹ are not homotopy equivalent and therefore cannot be homeomorphic.

The argument is a one-way obstruction. If two spaces have isomorphic fundamental groups, that alone does not prove they are homeomorphic. For example, different spaces can share simple invariants. Stronger classification may require homology, cohomology, characteristic classes, local structure or geometric information.

The example should be checked independently. Re-derive the key expression or conclusion rather than relying on a software output alone. If an invariant, algorithm or proof method is applied outside its assumptions, identify the failure and state what additional condition would be needed.

**Guided practice:**

Compute the Euler characteristic of a circle using a cell decomposition with one vertex and one edge, and of a sphere using one 0-cell and one 2-cell. Explain why the alternating sum is unchanged by subdividing a cell structure. Then identify what additional information is lost when only the Euler characteristic is retained.

In peer discussion, challenge one definition, one hypothesis and one inference. Record the response and revise the mathematical statement or exposition where necessary. An unresolved objection should be listed openly rather than hidden in the final draft.

**Independent work:**

Choose two spaces or geometric objects and select an invariant appropriate to the question. Define the objects and equivalence relation; compute the invariant with every step shown; state what a difference proves; and explain why equality does not necessarily prove equivalence. Include a diagram or computational representation only as an aid to the mathematical argument.

Submit a complete mathematical artefact with definitions, exact claims, intermediate reasoning, source attribution and limitations. Preserve code, data or proof scripts where they form part of the evidence. State which conclusions are established deductively and which remain computational or empirical observations.

**Check:** If two spaces have isomorphic fundamental groups, have you proved that they are homeomorphic?

**Self-check answer:** No. Isomorphic fundamental groups are a necessary condition for homotopy equivalence, but many non-equivalent spaces can share the same fundamental group. An invariant can obstruct equivalence when it differs; equality of one invariant is usually insufficient for classification.

**Study references:**
- MIT OpenCourseWare 18.901 Introduction to Topology: https://ocw.mit.edu/courses/18-901-introduction-to-topology-fall-2004/ (consult the relevant section and verify current version, publication status and item-level reuse terms).
- MIT OpenCourseWare 18.905 Algebraic Topology I: https://ocw.mit.edu/courses/18-905-algebraic-topology-i-fall-2016/ (consult the relevant section and verify current version, publication status and item-level reuse terms).

**Evidence to retain:** A dated proof or research note, peer comments and revisions, source and attribution record, and reproducible computational materials where relevant.

## Day 12: Data-driven mathematical discovery

**Learning outcomes:**
- Use computational exploration to identify patterns and candidate mathematical relationships.
- Distinguish conjecture generation from proof and from statistical inference.
- Design searches that record domains, precision, exclusions and reproducibility.
- Use counterexample search and independent checks to assess a candidate statement.

**Core study:**

Data-driven mathematical discovery uses computation, symbolic algebra, numerical experiments or datasets to suggest patterns and candidate theorems. It is valuable in combinatorics, number theory, dynamical systems, geometry and applied mathematics, but the evidential role must be stated. A finite table can reveal a pattern; it cannot establish an infinite universal statement without a theorem that reduces the problem to finitely many cases. A numerical fit can suggest a formula; it does not prove that the formula is exact.

Search design affects what is found. Specify the object class, parameter range, sampling method, precision, arithmetic type and stopping condition. Exact integer or rational arithmetic should be used when the question is exact; floating-point arithmetic can create false equalities or conceal small counterexamples. Random search may find a counterexample quickly but cannot prove none exists. A failed search is evidence only about the searched region.

A robust discovery workflow separates exploration, conjecture formulation, proof and verification. Keep raw output and code, record failed cases, use an independent implementation where feasible, and test boundary and degenerate cases. If a machine-learning model or heuristic is used to suggest a pattern, explain its training data and failure modes. A computational result should be reproducible and accompanied by a proof or a clear statement that it remains conjectural.

A strong mathematical submission distinguishes definitions, assumptions, propositions, computational observations and conclusions. It should be possible for another mathematician to locate the exact step on which a claim depends. Where a proof uses an external theorem, name it and verify its hypotheses. Where computation is used, state the domain searched, arithmetic precision, implementation and what the computation does not prove.

**Worked example:**

Suppose computation suggests that the number of regions formed by n lines in general position in the plane is R(n)=1+n(n+1)/2. Test n=0,1,2,3: the counts are 1,2,4,7. The pattern is plausible. To prove it, add the nth line. In general position it intersects the previous n−1 lines at distinct points, so it is divided into n segments. Each segment splits one existing region, adding n regions. Thus R(n)=R(n−1)+n with R(0)=1. Summing gives R(n)=1+n(n+1)/2. The computation suggested the formula; the recurrence and induction establish it.

If lines are parallel or three or more meet at one point, the “general position” condition fails and the formula may overcount. The condition is part of the theorem, not a cosmetic phrase.

The example should be checked independently. Re-derive the key expression or conclusion rather than relying on a software output alone. If an invariant, algorithm or proof method is applied outside its assumptions, identify the failure and state what additional condition would be needed.

**Guided practice:**

Write a short script to compute the first 15 values of a sequence defined recursively. Search for a simple closed form and test it using exact integer arithmetic. Then derive a recurrence or induction proof. Introduce one boundary case that violates the pattern and revise the conjecture with explicit hypotheses.

In peer discussion, challenge one definition, one hypothesis and one inference. Record the response and revise the mathematical statement or exposition where necessary. An unresolved objection should be listed openly rather than hidden in the final draft.

**Independent work:**

Prepare a computational discovery dossier: state the conjecture with quantifiers; define the explored object class; provide code and exact input range; distinguish exact from floating-point calculations; record counterexamples and failed runs; formulate a proof strategy; and identify what remains unproved. Where the result is statistical rather than exact, state the sampling model and uncertainty instead of using theorem language.

Submit a complete mathematical artefact with definitions, exact claims, intermediate reasoning, source attribution and limitations. Preserve code, data or proof scripts where they form part of the evidence. State which conclusions are established deductively and which remain computational or empirical observations.

**Check:** What is the difference between computational evidence for a conjecture and a proof of the conjecture?

**Self-check answer:** Computational evidence checks finitely many cases or estimates behaviour under a specified algorithm and precision. A proof establishes the statement for every object covered by its quantifiers, using valid mathematical reasoning or a theorem reducing the claim to a finite verified set.

**Study references:**
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/ (consult the relevant section and verify current version, publication status and item-level reuse terms).
- OEIS, The On-Line Encyclopedia of Integer Sequences: https://oeis.org/ (a discovery aid; verify definitions and prove any claimed identity independently) (consult the relevant section and verify current version, publication status and item-level reuse terms).

**Evidence to retain:** A dated proof or research note, peer comments and revisions, source and attribution record, and reproducible computational materials where relevant.

## Day 13: Software verification and formal methods

**Learning outcomes:**
- Translate a mathematical specification into executable properties and invariants.
- Distinguish testing, verification, validation and formal proof.
- Use boundary cases and property-based tests to detect implementation errors.
- Explain the limits of floating-point computation and computer-assisted proof.

**Core study:**

Mathematical software is part of the evidence chain when a result depends on computation. Verification asks whether the implementation satisfies its specification; validation asks whether the specification represents the intended mathematical problem. Unit tests check selected examples. Property-based tests check general properties over generated inputs. Formal verification uses logic, types, proof assistants or model checking to establish properties under explicit assumptions. None of these should be described as a substitute for understanding the mathematical statement.

A specification should define inputs, outputs, domain restrictions, invariants, preconditions and postconditions. For a sorting algorithm, the postcondition includes both sorted order and preservation of the input multiset. For a matrix routine, dimensions and rank assumptions matter. For a numerical solver, residual tolerances and conditioning must be reported. Tests should include empty inputs, degenerate cases, extreme values and cases close to a mathematical boundary.

Floating-point arithmetic follows finite-precision rules and can violate familiar algebraic identities because rounding occurs after operations. For example, floating-point addition may not be associative. Exact integer, rational or interval arithmetic may be more appropriate for some claims. Computer-assisted proof can establish a theorem when the finite reduction, code, arithmetic and trusted proof kernel are documented; a plot or a program returning “true” is not by itself a proof.

A strong mathematical submission distinguishes definitions, assumptions, propositions, computational observations and conclusions. It should be possible for another mathematician to locate the exact step on which a claim depends. Where a proof uses an external theorem, name it and verify its hypotheses. Where computation is used, state the domain searched, arithmetic precision, implementation and what the computation does not prove.

**Worked example:**

Consider a function that checks whether a square matrix is invertible by testing whether its computed determinant is nonzero. The mathematical specification is that a real square matrix is invertible exactly when its determinant is nonzero. But a floating-point determinant close to zero may be rounded to zero or to a small nonzero value. A robust numerical implementation should not treat an arbitrary tolerance as a proof of singularity. It should examine rank-revealing factorizations, condition estimates and the scale of the matrix.

A property-based test can generate random matrices with known structure: duplicate rows must produce singular matrices; a diagonal matrix with nonzero diagonal entries must be invertible; multiplying a matrix by a nonzero scalar changes its determinant by a predictable power. These tests do not prove the implementation correct, but they detect common defects and complement a mathematical specification.

The example should be checked independently. Re-derive the key expression or conclusion rather than relying on a software output alone. If an invariant, algorithm or proof method is applied outside its assumptions, identify the failure and state what additional condition would be needed.

**Guided practice:**

Specify a matrix multiplication routine. State dimension preconditions and the postcondition for each output entry. Write tests for identity matrices, zero matrices, rectangular compatible matrices and dimension mismatch. Add a property test for associativity using exact integer matrices, then explain why floating-point implementations require tolerances and may not satisfy exact associativity.

In peer discussion, challenge one definition, one hypothesis and one inference. Record the response and revise the mathematical statement or exposition where necessary. An unresolved objection should be listed openly rather than hidden in the final draft.

**Independent work:**

Choose a mathematical algorithm used in your research. Write a formal or semi-formal specification; identify preconditions, invariants and postconditions; create unit and property-based tests; include boundary and adversarial cases; compare with an independent implementation or exact small case; and document numeric precision and software dependencies. State clearly which properties are tested and which are proved.

Submit a complete mathematical artefact with definitions, exact claims, intermediate reasoning, source attribution and limitations. Preserve code, data or proof scripts where they form part of the evidence. State which conclusions are established deductively and which remain computational or empirical observations.

**Check:** Does a program passing one thousand tests prove that its algorithm is correct for every permitted input?

**Self-check answer:** No. Tests sample inputs and can expose defects, but do not establish a universal property unless the problem has been reduced to a finite exhaustive set with a valid proof. A formal specification and proof or verified algorithmic argument are needed for a general correctness claim.

**Study references:**
- The Lean theorem prover documentation: https://lean-lang.org/documentation/ (formal proof environment; record version and trusted assumptions) (consult the relevant section and verify current version, publication status and item-level reuse terms).
- Python documentation, floating-point arithmetic: https://docs.python.org/3/tutorial/floatingpoint.html (implementation-specific numerical behaviour; use exact arithmetic where required) (consult the relevant section and verify current version, publication status and item-level reuse terms).

**Evidence to retain:** A dated proof or research note, peer comments and revisions, source and attribution record, and reproducible computational materials where relevant.

## Day 14: Research ethics, open mathematics and attribution

**Learning outcomes:**
- Apply attribution and citation standards to proofs, data, code and computational tools.
- Distinguish open access from open licensing and permission to reuse.
- Document collaboration and automated assistance transparently.
- Assess reproducibility, research integrity and responsible disclosure of errors.

**Core study:**

Mathematical research ethics includes honest attribution of definitions, lemmas, proof ideas, code, datasets and computational assistance. A result may be mathematically correct yet improperly presented if borrowed reasoning is not acknowledged. Cite the source of a theorem and identify whether the proof is original, adapted or reproduced. If a proof assistant, symbolic algebra system or generative tool contributes to a derivation, disclose the role and independently verify the mathematical content under the institution's policy.

Open access means that a reader can access a work; it does not automatically mean the work can be copied, modified or redistributed. A licence specifies permitted reuse. Check the exact licence attached to a paper, dataset, software package or image. Respect copyright, software licences, privacy and data-use restrictions. Keep confidential or restricted research data out of public repositories unless permission and governance are in place.

Reproducibility requires durable records: versioned code, dependencies, exact inputs, proof scripts, random seeds, computational settings and a clear description of the mathematical method. Preserve negative results and corrections. If an error is discovered, assess which claims depend on it, notify collaborators or readers where appropriate, and issue a transparent correction. A culture of correction strengthens mathematical reliability.

A strong mathematical submission distinguishes definitions, assumptions, propositions, computational observations and conclusions. It should be possible for another mathematician to locate the exact step on which a claim depends. Where a proof uses an external theorem, name it and verify its hypotheses. Where computation is used, state the domain searched, arithmetic precision, implementation and what the computation does not prove.

**Worked example:**

Suppose a dissertation uses a lemma from a published paper, adapts its proof to a different normed space and verifies a finite set of examples with a computer algebra system. The author should cite the original lemma, state the changed assumptions, identify which proof steps are adapted, and distinguish the new argument from the source result. The computational check should be described as verification of examples, not proof of the general lemma.

If the paper is freely available online under a restrictive copyright notice, its availability does not grant permission to reproduce large sections. Quote only what is permitted, paraphrase with attribution and check the licence before redistributing figures or code. If a software package is used, include its licence and version in the project record.

The example should be checked independently. Re-derive the key expression or conclusion rather than relying on a software output alone. If an invariant, algorithm or proof method is applied outside its assumptions, identify the failure and state what additional condition would be needed.

**Guided practice:**

Audit a sample mathematical paper or computational notebook. Mark every imported theorem, copied definition, adapted proof, external code dependency and dataset. Create an attribution table with source, material used, licence or access condition, modification and citation location. Draft a disclosure statement for any automated assistance used.

In peer discussion, challenge one definition, one hypothesis and one inference. Record the response and revise the mathematical statement or exposition where necessary. An unresolved objection should be listed openly rather than hidden in the final draft.

**Independent work:**

Prepare a research-integrity and reproducibility statement for your proposed dissertation. Include source attribution, proof provenance, code and data licences, collaboration contributions, use of automated tools, privacy or confidentiality constraints, version control and a correction procedure. Identify one plausible integrity risk and explain how your workflow prevents it.

Submit a complete mathematical artefact with definitions, exact claims, intermediate reasoning, source attribution and limitations. Preserve code, data or proof scripts where they form part of the evidence. State which conclusions are established deductively and which remain computational or empirical observations.

**Check:** Does a freely downloadable mathematical paper automatically permit unrestricted copying and redistribution?

**Self-check answer:** No. Free access and reuse rights are different. The work's copyright notice or licence governs copying, modification and redistribution. Check the item-specific terms and attribute all borrowed mathematical ideas and text.

**Study references:**
- Committee on Publication Ethics, guidance and resources: https://publicationethics.org/resources (consult the relevant section and verify current version, publication status and item-level reuse terms).
- MIT Libraries, scholarly publishing and open access resources: https://libraries.mit.edu/scholarly/ (consult the relevant section and verify current version, publication status and item-level reuse terms).

**Evidence to retain:** A dated proof or research note, peer comments and revisions, source and attribution record, and reproducible computational materials where relevant.

## Day 15: Dissertation architecture and mathematical exposition

**Learning outcomes:**
- Organise a mathematical dissertation around a precise central claim and logical dependency structure.
- Write definitions, lemmas, propositions and theorems with consistent notation and explicit hypotheses.
- Present proofs with enough intermediate reasoning for independent verification.
- Integrate computational evidence without confusing it with deductive proof.

**Core study:**

A mathematical dissertation is an argument, not a diary of everything attempted. Its structure should guide the reader from the problem and definitions to the main result, proof dependencies, examples, computational evidence and limitations. The introduction states the question, context, contribution and scope. The preliminaries chapter defines notation and records results that will be used. Main chapters develop lemmas and theorems in a dependency order. A final discussion states what has been established, what remains open and how the work relates to prior literature.

Mathematical exposition requires precision and economy. Every symbol should be defined before or at first use. State domains and quantifiers explicitly. A theorem should have a clear hypothesis-conclusion structure. A proof should explain the strategy, justify non-obvious steps and identify where each hypothesis is used. Avoid phrases such as “obviously” when a reader may need a calculation or lemma. Diagrams and numerical experiments can support intuition, but they do not replace a proof when the claim is universal.

Notation should be stable. Do not use the same symbol for unrelated objects in adjacent sections without warning. Distinguish vectors, scalars, operators, random variables and functions through consistent conventions. Number equations that are referenced later. Use cross-references to avoid repeating long arguments, and include a notation table when the project contains many spaces, indices or parameters.

A strong mathematical submission distinguishes definitions, assumptions, propositions, computational observations and conclusions. It should be possible for another mathematician to locate the exact step on which a claim depends. Where a proof uses an external theorem, name it and verify its hypotheses. Where computation is used, state the domain searched, arithmetic precision, implementation and what the computation does not prove.

**Worked example:**

Consider a dissertation whose main result is a convergence theorem for an iterative method. A coherent dependency chain might be: define the normed space and iteration map; prove the map is well-defined; establish a contraction estimate; invoke the contraction mapping theorem to obtain a unique fixed point; derive an error bound; then test the bound on a numerical example. The theorem must state that the space is complete and that the map sends the space into itself. The proof should show the contraction constant q satisfies 0≤q<1.

A weak exposition might state “the iteration converges by Banach” without specifying the space, completeness, self-map property or contraction constant. A strong exposition names each hypothesis and points to the lemma that verifies it. The computational example illustrates the rate but is not the proof of convergence.

The example should be checked independently. Re-derive the key expression or conclusion rather than relying on a software output alone. If an invariant, algorithm or proof method is applied outside its assumptions, identify the failure and state what additional condition would be needed.

**Guided practice:**

Take a proof you have written and restructure it into definitions, assumptions, lemma, theorem and proof. Remove undefined notation, add missing hypotheses and mark every invocation of an external result. Ask a peer to identify the first point at which the argument becomes unclear or unsupported.

In peer discussion, challenge one definition, one hypothesis and one inference. Record the response and revise the mathematical statement or exposition where necessary. An unresolved objection should be listed openly rather than hidden in the final draft.

**Independent work:**

Prepare a dissertation architecture with a one-paragraph contribution statement, chapter outline, notation table, theorem dependency graph and a sample polished proof. Include a section explaining the role of computational evidence and a limitations statement. Provide a cross-reference plan so that each main theorem can be traced to the definitions and lemmas it requires.

Submit a complete mathematical artefact with definitions, exact claims, intermediate reasoning, source attribution and limitations. Preserve code, data or proof scripts where they form part of the evidence. State which conclusions are established deductively and which remain computational or empirical observations.

**Check:** Why is “the result follows by a standard theorem” inadequate in a dissertation proof?

**Self-check answer:** The reader must know which theorem is used, its exact hypotheses, why those hypotheses hold in the current setting and how its conclusion yields the stated result. Without those details, the logical dependency cannot be independently checked.

**Study references:**
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/ (consult the relevant section and verify current version, publication status and item-level reuse terms).
- Society for Industrial and Applied Mathematics, SIAM Journal on Applied Mathematics: https://www.siam.org/publications/siam-journals/ (consult the relevant section and verify current version, publication status and item-level reuse terms).

**Evidence to retain:** A dated proof or research note, peer comments and revisions, source and attribution record, and reproducible computational materials where relevant.

## Day 16: Peer review and response to mathematical criticism

**Learning outcomes:**
- Classify mathematical criticism as a question about correctness, novelty, assumptions, exposition or evidence.
- Respond to a proof objection by checking the exact disputed inference.
- Distinguish a valid correction from a disagreement about convention or scope.
- Prepare a point-by-point response that preserves an auditable revision history.

**Core study:**

Peer review tests a mathematical argument through independent scrutiny. A reviewer may challenge a definition, identify a missing hypothesis, question novelty, find a counterexample, dispute a computational result or ask for clearer exposition. Treat each comment as a mathematical claim to be assessed, not as a personal judgement. The first task is to identify the exact statement and proof line under discussion.

A valid objection requires a correction. If a lemma is false, withdraw or revise it and determine which later results depend on it. If a proof step is incomplete, supply the missing argument or cite a theorem with verified hypotheses. If the reviewer has misunderstood the notation, improve the exposition so the intended meaning is explicit. If the disagreement concerns a convention, state the convention and explain whether the result changes under the alternative.

A response matrix should record the reviewer's comment, the mathematical issue, the response, the location of the change and any remaining limitation. Do not claim that a reviewer has been answered merely because the prose has changed. Recompute affected examples, rerun relevant tests and update theorem dependencies. If the criticism is not correct, respond with a precise counterargument and supporting proof rather than dismissive language.

The researcher should retain an auditable distinction between what is proved, what is computed, what is conjectured and what is taken from prior literature. The strongest form of mathematical communication makes this distinction visible to a reader or examiner. Do not replace a missing proof with confidence, a software result or an unqualified citation.

**Worked example:**

Suppose a dissertation claims that an iteration x_(n+1)=T(x_n) converges because T is a contraction. A reviewer observes that the proof never establishes that T maps the proposed complete metric space X into itself. This is a valid objection: the contraction mapping theorem applies to a self-map of a complete metric space. A corrected proof must verify T(X)⊆X before using the theorem. If that condition fails, choose a different invariant subset, strengthen the hypotheses or withdraw the convergence claim.

A second reviewer says the proof should use a different norm. That is not automatically a correctness defect. The author should explain why the chosen norm is appropriate, whether the contraction constant is below one in that norm, and whether an equivalent norm could strengthen the result. The response must address the mathematical substance, not simply agree or disagree.

Check the logical dependencies and reproduce any calculation that supports the example. If the result depends on a theorem, verify its hypotheses. If it depends on computation, state the exact method and tolerances. If an objection exposes a genuine gap, revise the claim and preserve the revision history.

**Guided practice:**

Review a peer's proof of a convergence theorem. Mark every invocation of a definition or external theorem. Identify one potential missing hypothesis and one exposition issue. Write a response matrix and check whether the proposed correction changes the theorem statement, proof or only notation.

Use peer challenge to improve the argument. Record the question, the mathematical response and any change to the written work. A disagreement should be resolved by definitions, proof and evidence rather than authority or rhetorical confidence.

**Independent work:**

Prepare a mock referee report on a mathematical paper or dissertation chapter. State the main claim, list major and minor comments, identify one issue that affects validity and one that affects clarity, and propose a revision. Then write the author's point-by-point response, including exact replacement text or proof steps and a record of unresolved limitations.

Submit a complete mathematical artefact with definitions, exact statements, supporting proof or computational evidence, source attribution and limitations. The record should allow an independent reader to check the central claim without guessing at omitted steps.

**Check:** If a reviewer identifies a missing hypothesis in a theorem application, is it enough to add a citation to the theorem?

**Self-check answer:** No. The author must show that the missing hypothesis actually holds in the current problem, strengthen the assumptions, or revise the claim. A citation cannot repair a logical gap.

**Study references:**
- Society for Industrial and Applied Mathematics, publication ethics and journal resources: https://www.siam.org/publications/ (consult the relevant section and verify current version, publication status and reuse terms).
- Committee on Publication Ethics, peer-review guidance: https://publicationethics.org/resources/guidelines (consult the relevant section and verify current version, publication status and reuse terms).

**Evidence to retain:** A dated final proof or research record, independent review comments, revision history, source and licence register, and reproducible project archive where applicable.

## Day 17: Reproducible computational package

**Learning outcomes:**
- Organise code, inputs, proof scripts, tests and documentation for independent execution.
- Record software versions, dependencies, data provenance and numerical settings.
- Separate source-code availability from reproducibility and independent verification.
- Create a clean-run procedure and compare outputs using justified exact or numerical criteria.

**Core study:**

A reproducible mathematical project is an executable record of how computational claims were obtained. It should include the research question, mathematical specification, source code, input data or data-generation procedure, dependency versions, commands, tests, expected outputs and interpretation. A repository without a working run procedure is not automatically reproducible. A notebook that depends on hidden state or unrecorded local files may fail when executed from a clean environment.

Use version control for source and configuration. Pin dependencies where practical and record the operating system, language and package versions. Keep raw data immutable and document transformations. For generated data, record the random-number generator, seed and parameter settings. For numerical work, record precision, tolerances, discretisation, solver choice and stopping rule. For symbolic or formal proof tools, record the version and the assumptions imported into the proof environment.

A clean-run test starts from a fresh checkout or isolated environment. Execute the documented commands in order, verify outputs and run the tests. Compare floating-point results with tolerances justified by conditioning and numerical error; do not demand bitwise equality when the method is nondeterministic or hardware-dependent. For exact mathematical claims, preserve exact inputs and proof steps.

The researcher should retain an auditable distinction between what is proved, what is computed, what is conjectured and what is taken from prior literature. The strongest form of mathematical communication makes this distinction visible to a reader or examiner. Do not replace a missing proof with confidence, a software result or an unqualified citation.

**Worked example:**

A project studies the convergence of Newton's method for a polynomial. A reproducible package includes the polynomial and starting values as machine-readable input; the iteration implementation; a test for a known root; a record of derivative-zero cases; a convergence tolerance and maximum iteration count; the language and package versions; and a script that regenerates the tables and figures.

A clean run should regenerate the same iteration count and residual within the stated numerical tolerance. The package should also include a case where Newton's method fails or leaves the intended basin, so the reader can see that the method is not guaranteed to converge from every initial value. If the figure was edited manually after generation, that step must be documented or automated.

Check the logical dependencies and reproduce any calculation that supports the example. If the result depends on a theorem, verify its hypotheses. If it depends on computation, state the exact method and tolerances. If an objection exposes a genuine gap, revise the claim and preserve the revision history.

**Guided practice:**

Create a minimal project structure with README, source, tests, inputs, outputs and environment specification. Add one exact test case and one floating-point test case. Remove local cached outputs, create a clean environment and follow the README exactly. Record any missing dependency or undocumented step.

Use peer challenge to improve the argument. Record the question, the mathematical response and any change to the written work. A disagreement should be resolved by definitions, proof and evidence rather than authority or rhetorical confidence.

**Independent work:**

Package a computational component of your mathematical research. Include a one-command or clearly ordered reproduction procedure, pinned dependencies, input provenance, tests, expected output, numerical tolerance and limitations. Provide a checksum or version identifier for any data artifact that can be redistributed. Ask another learner to reproduce the result without oral help and record the problems encountered.

Submit a complete mathematical artefact with definitions, exact statements, supporting proof or computational evidence, source attribution and limitations. The record should allow an independent reader to check the central claim without guessing at omitted steps.

**Check:** Does publishing source code alone make a computational result reproducible?

**Self-check answer:** No. Reproduction also requires inputs, dependencies, versions, execution instructions, numerical settings, tests and an explanation of expected outputs. Hidden state or unavailable data can make public code impossible to rerun.

**Study references:**
- The Turing Way, reproducible research guidance: https://the-turing-way.netlify.app/ (consult the relevant section and verify current version, publication status and reuse terms).
- Git documentation, version control and reproducible project history: https://git-scm.com/doc (consult the relevant section and verify current version, publication status and reuse terms).

**Evidence to retain:** A dated final proof or research record, independent review comments, revision history, source and licence register, and reproducible project archive where applicable.

## Day 18: Seminar communication and mathematical defence

**Learning outcomes:**
- Present a mathematical claim with its definitions, assumptions and proof strategy.
- Adapt technical explanation for specialist and interdisciplinary audiences without changing the result.
- Defend a derivation by reconstructing intermediate steps and addressing counterexamples.
- Communicate uncertainty and limitations in computational or applied claims.

**Core study:**

A mathematical seminar should make the logical structure of a result visible. Begin with the question and why it matters, define the objects, state the main theorem or model and explain the proof strategy before presenting technical detail. Use examples to motivate definitions, but distinguish intuition from proof. A diagram can clarify geometry or dependency, but it must not replace a necessary argument.

A specialist audience may expect precise hypotheses, notation and references. An interdisciplinary audience may need a motivating model, interpretation of variables and a clear statement of what the theorem guarantees. Adapt the route into the result, not the mathematical content. Do not simplify a theorem by silently dropping assumptions. If a result is conditional, state the conditions in the summary slide and repeat them when interpreting the conclusion.

Defence questions often target hidden assumptions, edge cases, alternative methods, novelty and failure modes. A strong response identifies the relevant definition or theorem, reconstructs the disputed step and acknowledges when the result does not cover the question. For computational claims, report convergence, error and reproducibility evidence. For a conjecture, state that it remains unproved.

The researcher should retain an auditable distinction between what is proved, what is computed, what is conjectured and what is taken from prior literature. The strongest form of mathematical communication makes this distinction visible to a reader or examiner. Do not replace a missing proof with confidence, a software result or an unqualified citation.

**Worked example:**

Present the contraction mapping theorem as a short seminar result. State: if (X,d) is complete and T:X→X satisfies d(Tx,Ty)≤q d(x,y) for all x,y with 0≤q<1, then T has a unique fixed point and iteration from any x_0 converges to it. Explain the roles of completeness, self-map property and contraction constant. Show the estimate d(x_n,x*)≤q^n d(x_0,x*)/(1−q). Then give an example where q=1, explaining why the theorem no longer guarantees convergence.

For an interdisciplinary audience, motivate the theorem as a stability result for repeated updates, then return to the exact hypotheses. Do not say that every iterative algorithm converges.

Check the logical dependencies and reproduce any calculation that supports the example. If the result depends on a theorem, verify its hypotheses. If it depends on computation, state the exact method and tolerances. If an objection exposes a genuine gap, revise the claim and preserve the revision history.

**Guided practice:**

Prepare two versions of a five-minute explanation of one theorem: a specialist version and an interdisciplinary version. Ask a listener to identify the assumptions in each. If the simplified version omits a hypothesis or overstates the conclusion, revise it.

Use peer challenge to improve the argument. Record the question, the mathematical response and any change to the written work. A disagreement should be resolved by definitions, proof and evidence rather than authority or rhetorical confidence.

**Independent work:**

Deliver a 10–15 minute mock defence of a central mathematical result. Include the question, definitions, theorem, proof strategy, one detailed derivation, one counterexample or boundary case, computational evidence where relevant and limitations. Answer two adversarial questions without changing the theorem's assumptions. Submit slides and a short transcript of the questions and revisions.

Submit a complete mathematical artefact with definitions, exact statements, supporting proof or computational evidence, source attribution and limitations. The record should allow an independent reader to check the central claim without guessing at omitted steps.

**Check:** How can a mathematical presentation become more accessible without weakening the theorem?

**Self-check answer:** Explain the motivation, define terms, use examples and separate intuition from proof, while retaining the exact hypotheses and conclusion. Accessibility changes the explanation, not the truth conditions of the theorem.

**Study references:**
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/ (consult the relevant section and verify current version, publication status and reuse terms).
- American Mathematical Society, mathematical communication resources: https://www.ams.org/ (consult the relevant section and verify current version, publication status and reuse terms).

**Evidence to retain:** A dated final proof or research record, independent review comments, revision history, source and licence register, and reproducible project archive where applicable.

## Day 19: Dissertation integration and final mathematical quality assurance

**Learning outcomes:**
- Audit every dissertation claim against a proof, derivation, data source or computational record.
- Check theorem hypotheses, notation, references, calculations and cross-chapter dependencies.
- Distinguish established results, conjectures, numerical evidence and open questions.
- Prepare a final limitations and reproducibility statement.

**Core study:**

Final mathematical quality assurance checks the logical chain from the research question to the final conclusion. Create a claim-evidence register: each theorem or substantive claim is linked to its proof, each numerical statement to code and data, and each contextual claim to a source. A claim without supporting evidence must be proved, qualified, removed or explicitly labelled as conjecture. Verify that definitions are consistent across chapters and that every symbol has one unambiguous meaning in context.

Recheck all hypotheses in theorem applications. Verify domains, boundary conditions, regularity, integrability, rank, positivity, independence and other conditions relevant to the field. Recompute algebraic steps and numerical tables independently. Check limiting cases and counterexamples. For numerical results, inspect mesh or step refinement, residuals, conditioning, precision and solver tolerances. For probability results, verify normalisation and conditioning. For optimisation, check feasibility and optimality conditions.

Reference quality is part of mathematical validity. Confirm theorem numbers, page references, publication status, edition and links. Distinguish original sources from expository sources. Check licences before reproducing code, diagrams or text. A final audit should also verify that the abstract and conclusion do not claim more than the proved results support.

The researcher should retain an auditable distinction between what is proved, what is computed, what is conjectured and what is taken from prior literature. The strongest form of mathematical communication makes this distinction visible to a reader or examiner. Do not replace a missing proof with confidence, a software result or an unqualified citation.

**Worked example:**

Suppose the dissertation states: “The proposed algorithm converges for all inputs.” The claim-evidence audit asks: what is the input domain? Is the iteration map well-defined there? Does it preserve the domain? Is the relevant space complete? Is there a contraction or another convergence argument? Are exceptional initial conditions excluded? Does the numerical evidence test only a finite set of cases? If the proof establishes convergence only for initial values in a neighbourhood of a fixed point, the abstract must say local convergence, not convergence for all inputs.

This audit often changes the wording of the conclusion rather than the theorem. A narrower, correct claim is stronger scholarly work than a broad claim unsupported by the argument.

Check the logical dependencies and reproduce any calculation that supports the example. If the result depends on a theorem, verify its hypotheses. If it depends on computation, state the exact method and tolerances. If an objection exposes a genuine gap, revise the claim and preserve the revision history.

**Guided practice:**

Exchange a dissertation chapter with a peer. Build a table of every theorem, lemma, numerical result and external factual claim. For each, record the exact supporting proof, computation or citation. Mark any missing hypothesis, unsupported inference, undefined symbol or overstatement. Resolve each item or add it to the limitations register.

Use peer challenge to improve the argument. Record the question, the mathematical response and any change to the written work. A disagreement should be resolved by definitions, proof and evidence rather than authority or rhetorical confidence.

**Independent work:**

Complete a final dissertation audit. Submit the claim-evidence register, notation consistency check, theorem-hypothesis checklist, independent calculation results, source and licence check, software reproduction report, limitations statement and revised abstract. Identify at least one claim that was narrowed or corrected during the audit and explain why.

Submit a complete mathematical artefact with definitions, exact statements, supporting proof or computational evidence, source attribution and limitations. The record should allow an independent reader to check the central claim without guessing at omitted steps.

**Check:** What should be done if the final audit finds that a central conclusion is broader than the proof supports?

**Self-check answer:** Narrow or revise the conclusion to match what has actually been established, strengthen the proof if possible, or clearly label the unsupported extension as conjecture or future work. Do not preserve an overclaim for rhetorical effect.

**Study references:**
- MIT OpenCourseWare 18.821 Project Laboratory in Mathematics: https://ocw.mit.edu/courses/18-821-project-laboratory-in-mathematics-spring-2013/ (consult the relevant section and verify current version, publication status and reuse terms).
- Society for Industrial and Applied Mathematics, publication resources: https://www.siam.org/publications/ (consult the relevant section and verify current version, publication status and reuse terms).

**Evidence to retain:** A dated final proof or research record, independent review comments, revision history, source and licence register, and reproducible project archive where applicable.

## Day 20: Final oral defence and mathematical research handover

**Learning outcomes:**
- Defend the central mathematical contribution with a precise statement and complete proof or evidence chain.
- Respond to questions about assumptions, counterexamples, alternative methods and limitations.
- Hand over a reproducible archive of proofs, code, data and documentation.
- Identify open problems and a responsible path for future research.

**Core study:**

The final oral defence tests whether the researcher understands the mathematical contribution and can justify it independently. Begin with a precise statement of the problem and contribution. State the main theorem or model, define all essential notation and explain the proof architecture. The examiner may ask why a hypothesis is necessary, whether a counterexample exists, how the result relates to prior work, or what changes under a different norm, boundary condition or parameter regime.

A defensible contribution is not necessarily a theorem of broad generality. It may be a carefully proved special case, a new counterexample, a sharper estimate, a validated numerical method or a transparent model comparison. Its value depends on correctness, clarity and honest scope. A candidate should be able to identify the strongest established result and the most important unresolved question without conflating them.

Research handover ensures that the work can be continued. Preserve the final dissertation, proof notes, code, data, software environment, references, licences, version history and a README describing the reproduction process. Remove confidential or restricted data unless lawful permission and governance allow transfer. Record known defects and unfinished tasks. A research handover is complete when another qualified reader can locate the evidence and understand what remains to be done.

The researcher should retain an auditable distinction between what is proved, what is computed, what is conjectured and what is taken from prior literature. The strongest form of mathematical communication makes this distinction visible to a reader or examiner. Do not replace a missing proof with confidence, a software result or an unqualified citation.

**Worked example:**

A candidate defends a theorem about convergence of an iterative scheme. The examiner asks whether completeness is essential. The candidate gives a counterexample or explains the role of completeness in the proof, then identifies the exact point where the Cauchy sequence must converge within the space. The examiner asks whether numerical experiments prove the theorem. The candidate distinguishes the analytic proof from computational illustrations and describes the tested parameter range and precision. The answer demonstrates control of both the result and its limitations.

After the defence, the candidate provides the exact theorem statement, proof dependencies, code repository tag, dependency file, sample input, expected output and a list of open questions. The archive should not depend on a personal laptop path or an undocumented software package.

Check the logical dependencies and reproduce any calculation that supports the example. If the result depends on a theorem, verify its hypotheses. If it depends on computation, state the exact method and tolerances. If an objection exposes a genuine gap, revise the claim and preserve the revision history.

**Guided practice:**

Conduct a mock viva in which one learner presents a theorem and another challenges a hypothesis, a boundary case and the novelty claim. A third learner checks the reproduction package. Record the questions, answers and any correction required before final submission.

Use peer challenge to improve the argument. Record the question, the mathematical response and any change to the written work. A disagreement should be resolved by definitions, proof and evidence rather than authority or rhetorical confidence.

**Independent work:**

Submit the final dissertation and oral-defence materials, together with a research handover archive. Include a one-page contribution statement, exact theorem or model specification, proof or validation record, code/data documentation, reference and licence register, known limitations, unresolved conjectures and recommended next steps. The handover must be independently reproducible where computation is part of the evidence.

Submit a complete mathematical artefact with definitions, exact statements, supporting proof or computational evidence, source attribution and limitations. The record should allow an independent reader to check the central claim without guessing at omitted steps.

**Check:** What is the essential standard for a successful mathematical research handover?

**Self-check answer:** A qualified successor must be able to identify the exact contribution, inspect its proof or evidence, reproduce computational results where applicable, understand assumptions and limitations, and continue the work without relying on undocumented personal knowledge.

**Study references:**
- The Turing Way, reproducible research and project handover guidance: https://the-turing-way.netlify.app/ (consult the relevant section and verify current version, publication status and reuse terms).
- Git documentation, repositories and release history: https://git-scm.com/doc (consult the relevant section and verify current version, publication status and reuse terms).

**Evidence to retain:** A dated final proof or research record, independent review comments, revision history, source and licence register, and reproducible project archive where applicable.


## Integrated capstone

**Purpose:** Complete a defensible mathematical contribution: a proved theorem or special case, counterexample, sharper bound, verified algorithm, rigorous model analysis or reproducible computational investigation. The final claim must match the proof and evidence actually supplied.

**Required submission:** (1) precise research question and contribution statement; (2) literature map and theorem dependency graph; (3) definitions, assumptions and proof strategy; (4) complete proofs, derivations or counterexamples; (5) code, exact inputs and reproducible outputs where computation is used; (6) error, sensitivity or uncertainty analysis where relevant; (7) limitations and open questions; and (8) oral defence.

**Assessment rubric (100 points):**
- Mathematical understanding and originality: 20
- Proof strategy, mathematical method and verification: 20
- Proof, code, data provenance and reproducibility: 20
- Analysis, error bounds, sensitivity and interpretation: 15
- Research ethics, attribution and responsible computation: 10
- Dissertation structure and citation: 10
- Oral defence: 5

**Faculty release gate:** Qualified mathematics reviewers must check theorem statements, proofs, examples, assessment solutions, source assignments, workload, notation accessibility and computational reproducibility. This is an instructional draft, not an accredited qualification or degree-equivalence claim.
