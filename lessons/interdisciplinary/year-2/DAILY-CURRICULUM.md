# Nova interdisciplinary Year 2 curricula

**Open resources:** [Nova's curated open academic resource catalogue](../https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](../https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


Year 2 assumes the Year 1 foundations in each discipline. Each study day includes a conceptual target, an applied task and a check for understanding. Instructors should adapt examples to local context and verify jurisdiction-specific requirements before teaching regulated practice.

## Mathematics · Day 01: Proof, definitions and mathematical structure
**Learning outcomes:** distinguish definitions, axioms, conjectures and theorems; construct a direct proof.
**Core study:** A proof is a finite argument in which each inference follows from stated premises. Definitions fix the meaning of terms; examples illustrate but do not prove universal claims.
**Worked application:** To prove that the sum of two even integers is even, write them as 2a and 2b; their sum is 2(a+b), which is divisible by two.
**Practice:** Prove that the sum of two odd integers is even, then give a counterexample to the claim that every prime is odd.
**Check:** Explain why testing one hundred cases cannot establish a universal theorem.
**Study references:** OpenStax *Precalculus*; MIT OpenCourseWare 18.06 and proof-oriented discrete mathematics materials.

**Extended instruction and practical:** Separate a statement's hypotheses from its conclusion before attempting a proof. Practise direct proof, contrapositive, contradiction and induction, and identify which method fits the logical form. In a proof clinic, annotate every inference and mark where a definition is used. **Evidence:** submit two complete proofs and one counterexample, each with a short explanation of why the argument is valid. **Further study:** [Book of Proof](https://www.people.vcu.edu/~rhammack/BookOfProof/) (free online text) and [MIT 6.042J Mathematics for Computer Science](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Rewrite the theorem using explicit quantifiers, then identify whether the proof depends on a hidden assumption such as non-zero denominator or integer domain. Exchange proofs for peer review and ask the reviewer to find the first unsupported inference. Marking criteria: logical validity, definition use, notation and counterexample quality.

**Extended worked application:** Construct a proof about a finite set or a divisibility relation. State the domain, definitions and quantifiers, then identify whether direct proof, contradiction or induction is most efficient. Rewrite an informal claim as a precise proposition and test the converse separately. **Common error:** Assuming that examples establish a universal theorem. **Further practice:** Produce a counterexample to one false converse and explain exactly which hypothesis is missing.

**Evidence:** Submit the proposition, proof outline, counterexample and a short note distinguishing theorem from conjecture.

**Instructor extension:** Ask learners to identify the exact point where the proof would fail if one hypothesis were removed. Require a second proof strategy or a counterexample, and have them annotate the logical dependency of each step. The submitted work should make quantifiers, domain restrictions and the conclusion visible to a reader who has not seen the classroom discussion.

**Review note:** Preserve the statement, definitions and dependency of each proof step so a second reader can verify the logic without reconstructing hidden assumptions.
## Mathematics · Day 02: Linear algebra and vector spaces
**Learning outcomes:** interpret vectors, linear combinations, span and linear independence.
**Core study:** Vectors represent quantities with components. A linear combination scales and adds vectors; a set spans a space when every vector in that space can be expressed by such a combination.
**Worked application:** In R², (3,5)=3(1,0)+5(0,1), so the standard basis spans the plane.
**Practice:** Test whether (1,2) and (2,4) are linearly independent; justify the result using a scalar equation.
**Check:** Distinguish span from linear independence.
**Study references:** 3Blue1Brown *Essence of Linear Algebra*; MIT OCW 18.06.

**Extended instruction and practical:** Test whether a proposed set is a subspace by checking the zero vector, closure under addition and closure under scalar multiplication. Connect span, basis and dimension: a basis is an independent spanning set, not merely a convenient list of vectors. Use row reduction to verify independence. **Evidence:** submit a subspace test, a basis for a stated span and a geometric sketch. **Further study:** [MIT 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [3Blue1Brown Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a spanning set with a basis by removing dependent vectors and checking whether the span changes. Relate the number of basis vectors to dimension, and explain why different bases can represent the same vector space. Submit a basis-reduction table and a geometric interpretation.

**Extended worked application:** Test whether a proposed set of vectors is a subspace by checking zero inclusion, closure under addition and closure under scalar multiplication. Then express one vector in two candidate spanning sets and determine whether coordinates are unique. **Common error:** Treating linear independence and spanning as interchangeable. **Further practice:** Construct a basis, state its dimension and explain how a change of basis alters coordinates without changing the underlying vector.

**Evidence:** Submit the subspace test, basis and coordinate calculation with a clear independence argument.

**Instructor extension:** Have learners compare two bases for the same vector space and calculate the coordinate-change matrix. Ask them to verify that transforming to the new coordinates and back recovers the original vector. Discuss why a basis is a representational choice rather than a change in the underlying geometric object.

**Review note:** Keep the basis, coordinate convention and transformation matrix together; a coordinate list without its basis is not a complete mathematical description.
## Mathematics · Day 03: Matrices and linear systems
**Learning outcomes:** perform matrix operations and interpret a system geometrically.
**Core study:** A matrix encodes a linear transformation or a system of equations. Row operations preserve the solution set when applied correctly.
**Worked application:** Solve x+y=5 and x−y=1 by elimination to obtain x=3, y=2.
**Practice:** Solve a three-variable system and identify whether it has one, no or infinitely many solutions.
**Check:** Explain what a pivot column indicates.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.06.

**Extended instruction and practical:** Use Gaussian elimination to classify a system as having one solution, no solution or infinitely many solutions. Explain the role of pivots, free variables and rank; do not infer uniqueness merely because a matrix is square. Repeat the calculation in GNU Octave and compare exact row operations with floating-point output. **Evidence:** provide the augmented matrix, row-reduction steps and a check by substitution. **Further study:** [GNU Octave](https://octave.org/) and [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Connect pivot positions to rank and free variables, then explain the rank condition for consistency. Test the solution with substitution and use a numerical solver only as a cross-check, not as a replacement for reasoning. Submit row operations, rank and solution classification.

**Extended worked application:** Solve a parameterised linear system using row reduction and identify the values of the parameter that change rank. Interpret the solution as unique, inconsistent or infinitely many solutions, and verify by substitution into the original equations. **Common error:** Dividing by a parameter before checking whether it may be zero. **Further practice:** Report pivot columns, free variables and the rank–nullity relationship.

**Evidence:** Submit the row-reduction steps, parameter cases, rank and substitution check.

**Instructor extension:** Give learners a system whose rank changes at one parameter value. Require a case split before division, a geometric interpretation of the solution set and a verification in the original equations. Ask them to explain how the null space describes the family of solutions when the system is consistent.

**Review note:** Retain the row operations and parameter cases. A final vector alone does not show whether the system was solved consistently.
## Mathematics · Day 04: Eigenvalues and applications
**Learning outcomes:** explain eigenvectors and eigenvalues and compute a simple example.
**Core study:** For a square matrix A, a nonzero vector v is an eigenvector when Av=λv. The direction is preserved while its magnitude is scaled or reversed.
**Worked application:** For A=diag(2,3), the coordinate vectors are eigenvectors with eigenvalues 2 and 3.
**Practice:** Find eigenvalues of a 2×2 diagonal matrix and interpret repeated eigenvalues carefully.
**Check:** Why must an eigenvector be nonzero?
**Study references:** MIT OCW 18.06; 3Blue1Brown linear algebra series.

**Extended instruction and practical:** Interpret an eigenvector as a direction preserved by a linear transformation and an eigenvalue as its scale factor. Calculate eigenpairs for a 2×2 matrix, then test diagonalisation and explain what changes when eigenvalues repeat or the matrix is not diagonalisable. Apply the idea to a simple transition matrix. **Evidence:** submit the characteristic polynomial, eigenvectors and a short stability interpretation. **Further study:** [MIT 18.06 eigenvalue lectures](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [GNU Octave](https://octave.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare diagonalisation with repeated matrix multiplication and explain when an eigenbasis simplifies a recurrence. Use a small transition matrix to inspect long-run behaviour, while checking whether the matrix is stochastic under the chosen convention. Submit a short stability note.

**Extended worked application:** Find eigenvalues and eigenvectors of a small matrix, then use diagonalisation to compute a matrix power or describe repeated system evolution. Compare the result with direct multiplication and explain why repeated eigenvalues do not guarantee a complete eigenbasis. **Common error:** Confusing algebraic multiplicity with geometric multiplicity. **Further practice:** State the conditions under which diagonalisation is valid.

**Evidence:** Submit eigenpairs, diagonalisation conditions and an independent matrix-power check.

**Instructor extension:** Compare a diagonalizable matrix with a defective matrix of the same size. Ask learners to determine whether independent eigenvectors exist and explain what Jordan structure contributes when diagonalisation fails. Require an explicit check by multiplying the proposed eigenvector or basis matrix.

**Review note:** Verify each eigenpair by direct substitution and state whether the eigenvectors span the full space.
## Mathematics · Day 05: Multivariable functions and partial derivatives
**Learning outcomes:** read a function of several variables and compute partial derivatives.
**Core study:** A multivariable function maps an input tuple to an output. A partial derivative measures local change in one variable while holding the others fixed.
**Worked application:** For f(x,y)=x²y+3y, ∂f/∂x=2xy and ∂f/∂y=x²+3.
**Practice:** Compute both partial derivatives for g(x,y)=x²+xy+y² and interpret them at (1,2).
**Check:** State what is held constant in a partial derivative.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.02.

**Extended instruction and practical:** Interpret a partial derivative as a rate of change while other variables are held fixed. Compare partial derivatives with the total differential and directional derivative; use contour plots to connect the gradient to the direction of steepest increase. **Evidence:** calculate a gradient at a point, estimate a directional derivative and explain the units of each quantity. **Further study:** [OpenStax Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3) and [GeoGebra 3D Calculator](https://www.geogebra.org/3d).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Apply the multivariable chain rule to a composite function and compare the result with a numerical finite-difference estimate. Explain the role of the gradient and the conditions under which a local linear approximation is useful. Submit symbolic steps and an error comparison.

**Extended worked application:** For a two-variable function, compute partial derivatives, gradient and directional derivative at a stated point. Use the gradient to identify the direction of steepest increase and compare a local linear approximation with the actual function nearby. **Common error:** Treating a partial derivative as the full rate of change in every direction. **Further practice:** State the point, direction vector and normalisation used.

**Evidence:** Submit the gradient calculation, directional derivative and approximation-error comparison.

**Instructor extension:** Ask learners to compare a directional derivative with a finite difference along the same direction. They should state the step size, estimate truncation effects and explain why a local linear approximation becomes less accurate farther from the expansion point.

**Review note:** Record the evaluation point, direction vector and units so the local derivative can be independently reproduced.
## Mathematics · Day 06: Optimisation and constrained reasoning
**Learning outcomes:** identify stationary points and explain the role of constraints.
**Core study:** Optimisation seeks extrema of an objective over a feasible set. First-order conditions locate candidates; second-order analysis and boundary checks help classify them.
**Worked application:** For f(x)=x²−4x+7, f'(x)=2x−4 gives x=2, and f''(x)=2 confirms a minimum.
**Practice:** Optimise a simple rectangular-area model with a fixed perimeter; state the domain.
**Check:** Why can an unconstrained stationary point fail to solve a constrained problem?
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW optimisation notes.

**Extended instruction and practical:** Distinguish an unconstrained stationary point from a constrained optimum. Use the Hessian to classify local behaviour and Lagrange multipliers to handle an equality constraint; state when boundary checks are also required. Model a simple resource-allocation problem and test how the solution changes when a constraint is tightened. **Evidence:** submit the objective, constraints, stationary conditions and a reasonableness check. **Further study:** [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [SageMath](https://www.sagemath.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare an unconstrained optimum with the best feasible point when a boundary is active. State whether the objective is convex and whether the feasible region is convex before claiming a global optimum. Submit a plot, candidate points and a reasoned optimality statement.

**Extended worked application:** Solve a constrained optimisation problem using a Lagrange multiplier and compare it with a numerical grid search. Interpret the multiplier as a local marginal value of relaxing the constraint, then test whether the candidate is a maximum, minimum or saddle. **Common error:** Reporting stationary points without checking feasibility or second-order behaviour. **Further practice:** State the constraint qualification and boundary cases.

**Evidence:** Submit the Lagrange system, feasible candidates and a boundary/second-order check.

**Instructor extension:** Ask learners to interpret the multiplier under a small relaxation of the constraint and compare the predicted change in the optimum with a re-solved numerical case. Discuss the assumptions required for this marginal-value interpretation and how active constraints can change.

**Review note:** Keep the feasible set and boundary analysis visible alongside the stationary-point calculation.
## Mathematics · Day 07: Probability distributions
**Learning outcomes:** distinguish discrete and continuous random variables and calculate expectations.
**Core study:** A probability model assigns probabilities to outcomes. Expected value is a long-run average, not a prediction that one trial must equal the mean.
**Worked application:** For a fair six-sided die, E[X]=(1+2+3+4+5+6)/6=3.5.
**Practice:** Compute variance for a two-outcome variable and explain what it measures.
**Check:** Why can an expected value be non-integer?
**Study references:** OpenStax *Introductory Statistics*; Harvard Stat 110.

**Extended instruction and practical:** Identify the support, parameters, expectation and variance of discrete and continuous random variables. Compare Bernoulli, binomial, Poisson and normal models, and explain why a distributional assumption must be justified by the data-generating process. **Evidence:** choose a model for a stated scenario, calculate a probability and explain one limitation. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [R Project](https://www.r-project.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Use a probability mass or density plot to explain support, tail behaviour and parameter changes. Calculate expectation as a weighted average and variance as spread around the mean. Compare a theoretical probability with a simulated estimate and explain sampling variation.

**Extended worked application:** Compare a discrete distribution with a continuous density. Calculate expectation and variance, then use a cumulative distribution to answer a probability question. Explain why a density value is not itself the probability at a single point. **Common error:** Confusing probability mass with probability density. **Further practice:** Verify that total probability is one and interpret units.

**Evidence:** Submit the distribution table, expectation, variance and probability calculation with units.

**Instructor extension:** Have learners simulate repeated samples from the distribution and compare empirical mean and variance with theoretical values. Require them to explain sampling variability and why a finite simulation may not match the exact expectation.

**Review note:** Distinguish exact probabilities from simulated frequencies and state the sample size used in any computational check.
## Mathematics · Day 08: Statistical inference
**Learning outcomes:** interpret sampling distributions, confidence intervals and hypothesis tests.
**Core study:** Inference quantifies uncertainty under a sampling model. A p-value is the probability, assuming the null and model, of data at least as extreme as observed; it is not the probability the null is true.
**Worked application:** Interpret a 95% confidence procedure through repeated-sampling coverage rather than assigning a 95% probability to a fixed parameter.
**Practice:** Critique a report that calls p=0.04 a 96% chance that its hypothesis is correct.
**Check:** Name two assumptions that can undermine an interval.
**Study references:** OpenIntro *Statistics*; OpenStax *Introductory Statistics*.

**Extended instruction and practical:** Distinguish a population parameter from a sample statistic. Build and interpret a confidence interval, state the null and alternative hypotheses, and explain what a p-value does and does not mean. Check assumptions before interpreting a test; statistical significance is not the same as practical importance. **Evidence:** submit a short analysis with assumptions, interval, test result and plain-language conclusion. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [JASP](https://jasp-stats.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Distinguish confidence-interval coverage from the probability that a fixed parameter lies in one realised interval. State the sampling and model assumptions behind a test, and report effect size alongside uncertainty. Submit a plain-language interpretation that avoids the phrase 'probability the null is true'.

**Extended worked application:** Construct a confidence interval for a mean and explain how sample size, variability and confidence level affect its width. Compare a confidence interval with a prediction interval and state which question each answers. **Common error:** Interpreting a 95% confidence interval as a 95% probability statement about a fixed parameter after observing the data. **Further practice:** Include assumptions about sampling and distribution.

**Evidence:** Submit the confidence interval, interpretation and sampling assumptions.

**Instructor extension:** Ask learners to explain the repeated-sampling meaning of the confidence procedure and construct a second interval under a different confidence level. Compare interval width and the practical consequence of choosing a larger sample rather than a higher confidence level.

**Review note:** Report the sampling procedure, standard error and interval interpretation together; do not detach a confidence statement from its design assumptions.
## Mathematics · Day 09: Numerical methods and error
**Learning outcomes:** explain approximation error and apply a basic iterative method.
**Core study:** Numerical methods approximate solutions when exact solutions are unavailable or inefficient. Distinguish truncation error, rounding error, stability and convergence.
**Worked application:** Use bisection on a continuous function with opposite signs at interval endpoints; each iteration halves the bracket.
**Practice:** Approximate a root to three decimal places and report the final interval and stopping criterion.
**Check:** Why does a small residual not always guarantee a small solution error?
**Study references:** *Fundamentals of Numerical Computation* (Driscoll & Braun); MIT OCW numerical methods.

**Extended instruction and practical:** Compare bisection and Newton's method for root finding, and explain convergence, stopping criteria, conditioning and round-off. Use a deliberately ill-conditioned example to show why a small residual does not always imply a small error in the solution. **Evidence:** submit iteration tables, an error estimate and a method-selection justification. **Further study:** [GNU Octave](https://octave.org/) and [NIST Digital Library of Mathematical Functions](https://dlmf.nist.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Separate truncation error, round-off and conditioning. Compare absolute and relative error and explain why tolerance should reflect the scale and purpose of the calculation. Submit a short numerical-method note identifying the stopping rule and one failure mode.

**Extended worked application:** Approximate a definite integral using two numerical methods and compare the error as the step size changes. Solve a nonlinear equation with a bracketed method and a Newton iteration, documenting convergence and stopping criteria. **Common error:** Assuming that a small residual guarantees a small solution error for an ill-conditioned problem. **Further practice:** Report truncation, rounding and conditioning separately.

**Evidence:** Submit numerical outputs, convergence table and separate error/conditioning notes.

**Instructor extension:** Require a convergence table with at least three resolutions and an explanation of whether the error decreases at the expected rate. Ask learners to identify when a root is poorly conditioned and how a bracketed method can provide a safer guarantee than an unconstrained iteration.

**Review note:** Include the method, tolerance, step size and independent check with every numerical result.
## Mathematics · Day 10: Discrete structures and graph theory
**Learning outcomes:** model networks with graphs and distinguish paths, cycles and connectivity.
**Core study:** A graph consists of vertices and edges. Directed/undirected and weighted/unweighted choices encode different relationships.
**Worked application:** Represent a transport network as a weighted graph and explain why shortest distance and shortest travel time can differ.
**Practice:** Apply breadth-first search to a small unweighted graph and record the discovery order.
**Check:** What property makes a tree different from a general connected graph?
**Study references:** MIT OCW 6.042J; *Discrete Mathematics and Its Applications* (Rosen).

**Extended instruction and practical:** Represent a network using vertices, edges, adjacency lists and matrices. Compare breadth-first search, depth-first search and shortest-path reasoning, and distinguish a tree from a general connected graph. **Evidence:** model a small Ghanaian transport or campus network, calculate a shortest route and discuss how an unavailable edge changes the result. **Further study:** [OpenDSA](https://opendsa-server.cs.vt.edu/) and [MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare adjacency-list and adjacency-matrix storage for sparse and dense graphs. Estimate the time cost of breadth-first search and explain why the representation affects memory use. Submit a small graph, traversal trace and complexity explanation.

**Extended worked application:** Model a small network as a graph and calculate degree, path length, connected components and a shortest path. Compare an unweighted path with a weighted path and explain how the edge definition changes the interpretation. **Common error:** Treating a graph drawing as the mathematical object rather than the vertex and edge sets. **Further practice:** State whether the graph is directed, weighted or multigraph.

**Evidence:** Submit the graph model, path calculation and interpretation of the edge definition.

**Instructor extension:** Ask learners to compare a graph with the same vertices but a different edge rule. Discuss how degree, reachability and centrality change, and why the interpretation of a network depends on the meaning and provenance of the recorded relationship.

**Review note:** State what vertices and edges represent and how the network was constructed before interpreting graph statistics.
## Mathematics · Day 11: Mathematical modelling and sensitivity
**Learning outcomes:** formulate a model, state assumptions and test parameter sensitivity.
**Core study:** A model is a purposeful simplification, not reality itself. Sensitivity analysis asks how outputs change when inputs or assumptions change.
**Worked application:** Build a linear cost model C(q)=F+vq and compare how a 10% change in v affects total cost at two production levels.
**Practice:** Write a model for household energy use; list omitted variables and explain likely bias.
**Check:** Why should model assumptions be reported alongside results?
**Study references:** SIAM educational modelling resources; OpenStax quantitative texts.

**Extended instruction and practical:** Translate a real question into variables, parameters, equations and explicit assumptions. Perform dimensional checks and vary one parameter at a time to identify sensitivity; distinguish uncertainty in inputs from uncertainty in model structure. **Evidence:** submit a one-page model card containing assumptions, parameter ranges, sensitivity results and limitations. **Further study:** [OpenStax Calculus](https://openstax.org/subjects/math) and [R Project](https://www.r-project.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Perform a one-at-a-time parameter sweep, then explain why interactions between parameters may require a joint sensitivity analysis. Identify which assumptions are empirical and which are structural. Submit a model card and a short recommendation about what data would improve the model.

**Extended worked application:** Build a mathematical model for a quantity that depends on two inputs. Vary one parameter at a time, then perform a small sensitivity analysis to identify which assumption drives the output most strongly. **Common error:** Changing several parameters at once and attributing the result to one factor. **Further practice:** Record baseline, units, ranges and a reproducible calculation.

**Evidence:** Submit the baseline model, sensitivity table and explanation of the dominant parameter.

**Instructor extension:** Require learners to vary both a high-sensitivity and a low-sensitivity parameter, then compare one-at-a-time analysis with a two-factor scenario. Discuss interactions, uncertainty ranges and why a local derivative should not be extrapolated across a large parameter change.

**Review note:** Record baseline inputs, parameter ranges and output units so sensitivity claims can be compared across scenarios.
## Mathematics · Day 12: Year 2 synthesis and reproducible investigation
**Learning outcomes:** integrate proof, linear algebra, calculus, probability and computation in a defensible analysis.
**Core study:** A rigorous mathematical report defines notation, states assumptions, shows derivations, checks units/domains and separates exact results from numerical approximations.
**Worked application:** Analyse a small synthetic dataset with a linear model, report residuals and explain why association alone is not causal evidence.
**Practice:** Submit a short reproducible notebook or handwritten derivation with an independent verification.
**Check:** Identify one mathematical claim, its assumptions and a possible counterexample.
**Assessment:** Portfolio: proof, matrix problem, optimisation model, uncertainty analysis and reflective limitations statement.
**Study references:** OpenIntro Statistics; MIT OCW 18.06/18.02; *Fundamentals of Numerical Computation*.

**Extended instruction and practical:** Combine proof, linear algebra, probability, inference and numerical computation in one small investigation. Keep source data, assumptions, calculations and plots in a reproducible notebook; another learner should be able to rerun the work and obtain the same result. **Evidence:** submit the notebook, a concise report and a reflection identifying one limitation. **Further study:** [Jupyter](https://jupyter.org/) and [Zotero](https://www.zotero.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Include a clear research question, a mathematical method, a validation check and a reproducibility statement. Ask a peer to rerun the notebook from a clean session and record any missing dependency or undocumented step. Submit the notebook, report and peer-review response.

**Extended worked application:** Develop a short investigation from question to model, assumptions, derivation, numerical check and interpretation. Compare a theorem-based conclusion with a computational observation and state what additional proof would be required to generalise. **Common error:** Presenting code output as proof. **Further practice:** Include a clear data or code provenance record and a limitation statement.

**Evidence:** Submit the investigation report, reproducibility record and limits on generalisation.

**Instructor extension:** Ask learners to provide a reproducible appendix containing assumptions, definitions, source data, calculation steps and code or pseudocode. A reviewer should be able to recreate the result and identify which conclusion depends most strongly on an assumption.

**Review note:** Separate observed data, mathematical deduction and conjecture in the final investigation report.
## Physics · Day 01: Mathematical tools and physical modelling
**Learning outcomes:** use vectors, dimensions and approximations to represent physical systems.
**Core study:** Physical models connect measurable quantities through assumptions. Dimensional consistency is necessary but not sufficient for correctness.
**Worked application:** Check that v²=u²+2as is dimensionally consistent: every term has units m²s⁻².
**Practice:** Resolve a force into perpendicular components and state the chosen coordinate system.
**Check:** What can dimensional analysis detect, and what can it not prove?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

**Extended instruction and practical:** Choose a coordinate system before resolving vectors and state the idealisations in the model (point mass, rigid body, negligible drag or steady state). Use dimensional analysis to detect inconsistent equations, then explain why dimensional agreement alone cannot prove a model. **Evidence:** submit a free-body diagram, unit check and assumptions table. **Further study:** [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1) and [PhET](https://phet.colorado.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare two models of the same motion, such as constant acceleration and drag-influenced motion, and state which assumptions change the prediction. Check limiting cases and units before interpreting results. Submit a model-selection paragraph supported by a calculation.

**Extended worked application:** Resolve a two-dimensional motion problem by separating vector components and checking units at every step. Compare the analytic trajectory with a numerical trace and explain how the chosen coordinate frame simplifies the equations. **Model check:** State the inertial frame, initial conditions and forces included; a plotted path cannot validate a model whose assumptions are unstated.

**Evidence:** Submit the vector derivation, trajectory comparison and assumption register.

**Further practice:** Change the coordinate origin and show that the physical prediction remains invariant even though the component equations change.

**Model-limit note:** The coordinate choice should simplify the equations without changing the physical prediction. State whether air resistance, frame acceleration or other forces are neglected and explain how each could alter the trajectory.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 02: Rotational dynamics
**Learning outcomes:** calculate torque and relate angular acceleration to moment of inertia.
**Core study:** Torque depends on force, lever arm and angle. Rotational dynamics parallels translation but uses angular variables and moment of inertia.
**Worked application:** A perpendicular 10 N force applied 0.20 m from a pivot produces 2 N·m torque.
**Practice:** Compare two mass distributions with equal total mass but different rotational inertia.
**Check:** Why does moving mass farther from an axis increase rotational inertia?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

**Extended instruction and practical:** Relate torque to angular acceleration through the moment of inertia and distinguish torque from angular momentum. Compare a solid disk and a hoop with equal mass and radius, then explain how mass distribution changes rotational response. **Evidence:** submit a free-body diagram, torque balance and calculation with SI units. **Further study:** [OpenStax University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1) and [Tracker](https://physlets.org/tracker/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Apply conservation of angular momentum to a system whose moment of inertia changes, and distinguish external torque from internal redistribution. Use a diagram to state the system boundary. Submit an energy-versus-angular-momentum comparison and explain when rotational kinetic energy changes.

**Extended worked application:** Analyse a rigid body under a torque couple and a changing moment of inertia. Use angular momentum and rotational energy to explain how angular speed changes, then compare the result with a point-mass approximation. **Model check:** State the rotation axis and whether external torque is negligible; angular momentum conservation applies to the selected system.

**Evidence:** Submit the torque diagram, angular-momentum balance and rotational-energy comparison.

**Further practice:** Compare angular momentum about two reference points and explain which choice makes the calculation simplest.

**Model-limit note:** A rigid-body model assumes internal deformation is negligible. State whether the body can be treated as rigid and identify when bearing friction, shaft flexibility or changing geometry matters.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 03: Oscillations and resonance
**Learning outcomes:** model simple harmonic motion and identify resonance conditions.
**Core study:** Restoring forces proportional to displacement produce simple harmonic motion. Damping removes energy; driving can amplify response near resonance.
**Worked application:** For a mass-spring system, angular frequency is ω=√(k/m).
**Practice:** Predict how doubling mass changes the oscillation period when the spring constant is fixed.
**Check:** Distinguish natural frequency from driving frequency.
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

**Extended instruction and practical:** Compare free, damped and driven oscillations. Identify how damping changes amplitude and resonance width; do not treat resonance as unlimited growth because real systems dissipate energy. **Evidence:** use a spring-mass or pendulum simulation to plot displacement against time and estimate period and damping. **Further study:** [PhET](https://phet.colorado.edu/) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare amplitude and phase across driving frequencies and identify the resonance region for a damped oscillator. Explain why the maximum response shifts with damping and why the ideal undamped model is not a realistic prediction. Submit a frequency-response plot and interpretation.

**Extended worked application:** Determine the natural frequency and damping ratio of a mass–spring system from supplied parameters, then predict the response to a step input. Compare underdamped and overdamped cases and explain the physical meaning of the decay envelope. **Model check:** State the linear restoring-force and small-displacement assumptions.

**Evidence:** Submit the natural-frequency calculation and response plot for two damping cases.

**Further practice:** Estimate damping from a logarithmic decrement and compare it with the supplied damping coefficient.

**Model-limit note:** The linear oscillator is a local approximation near equilibrium. Large displacement, nonlinear stiffness and amplitude-dependent damping can change frequency and waveform.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 04: Waves and Fourier ideas
**Learning outcomes:** relate wave speed, frequency and wavelength and interpret superposition.
**Core study:** A travelling wave transports energy. Superposition explains interference; Fourier analysis represents complex periodic signals as component frequencies.
**Worked application:** A 500 Hz sound wave travelling at 340 m/s has wavelength 0.68 m.
**Practice:** Sketch constructive and destructive interference for two coherent waves.
**Check:** Does a wave transport matter over a full cycle in a uniform medium?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

**Extended instruction and practical:** Connect wavelength, frequency, phase and propagation speed, then interpret superposition and standing-wave boundary conditions. Use a simple Fourier decomposition to show how a complex periodic signal can be represented by sinusoidal components. **Evidence:** submit a labelled wave diagram and a short spectrum interpretation. **Further study:** [PhET Wave Interference](https://phet.colorado.edu/en/simulations/wave-interference) and [MIT OCW 8.03](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a pure sinusoid with a composite waveform and identify the frequencies present in its spectrum. Explain how boundary conditions select allowed standing-wave modes. Submit a waveform, spectrum and a statement of what the model omits.

**Extended worked application:** Combine two waves with different amplitudes and phase and calculate the resulting interference pattern. Use a short Fourier spectrum to identify dominant frequencies and explain how finite record length and windowing affect spectral resolution. **Model check:** Distinguish a frequency component from a time-localised transient.

**Evidence:** Submit the interference calculation, Fourier plot and windowing note.

**Further practice:** Compare two window functions and explain how spectral leakage affects a weak frequency component.

**Model-limit note:** Fourier analysis assumes a finite sampled record and a chosen window. State sampling rate, record length and aliasing controls before assigning physical meaning to spectral peaks.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 05: Thermodynamic laws
**Learning outcomes:** apply energy conservation and distinguish state variables from path-dependent quantities.
**Core study:** The first law relates internal-energy change to heat and work under a stated sign convention. The second law constrains spontaneous processes and entropy.
**Worked application:** For a closed system receiving 500 J heat and doing 120 J work, ΔU=380 J under ΔU=Q−W.
**Practice:** Analyse an idealised cycle and identify where waste heat must be rejected.
**Check:** Why can heat not be treated as a state property?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 2.005.

**Extended instruction and practical:** State the system boundary and sign convention before applying the first law. Distinguish heat, work and internal energy, and use the second law to explain why energy conservation does not imply that all energy is available for useful work. **Evidence:** solve a simple cycle and annotate energy transfers on a PV diagram. **Further study:** [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) and [MIT OCW thermodynamics](https://ocw.mit.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Draw a system boundary for an engine or refrigerator and label heat and work transfers. Compare an ideal reversible cycle with an irreversible process and explain where entropy is generated. Submit an energy balance and a second-law explanation.

**Extended worked application:** Compare an isothermal, adiabatic and cyclic process using a pressure–volume diagram and a first-law energy balance. Calculate work for one path and explain why heat and work depend on path while state functions do not. **Model check:** State the system boundary and sign convention.

**Evidence:** Submit the process diagrams, work calculation and first-law balance.

**Further practice:** Compare the same initial and final states along two paths and explain why work differs.

**Model-limit note:** A thermodynamic path model depends on equilibrium assumptions and the chosen system boundary. Real gradients, friction and finite-rate processes generate entropy.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 06: Electric fields and potential
**Learning outcomes:** distinguish field and potential and apply superposition.
**Core study:** Electric field describes force per unit charge; electric potential describes potential energy per unit charge. Field is vector-valued, potential scalar-valued.
**Worked application:** For a point charge, E=kQ/r² radially and V=kQ/r.
**Practice:** Sketch field direction and potential sign around positive and negative point charges.
**Check:** Can electric potential be zero where electric field is nonzero?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Distinguish electric field as force per unit charge from electric potential as energy per unit charge. Use equipotential lines to infer field direction and compare the field of a point charge with a parallel-plate approximation. **Evidence:** submit field-line and equipotential sketches with a calculation and boundary assumptions. **Further study:** [PhET Charges and Fields](https://phet.colorado.edu/en/simulations/charges-and-fields) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Use symmetry and superposition to predict the field at a selected point, then compare the result with a potential-based argument. Explain why field is a vector and potential is a scalar. Submit a diagram with a sign convention and limiting-case check.

**Extended worked application:** Calculate electric field and potential for a simple point-charge arrangement, then compare field direction with the gradient of potential. Use superposition and a symmetry argument to simplify the result. **Model check:** Distinguish vector field from scalar potential and state the reference for potential.

**Evidence:** Submit the field/potential diagrams and a superposition check.

**Further practice:** Choose a different zero of potential and show that the electric field remains unchanged.

**Model-limit note:** Electric potential is defined relative to a reference and field superposition assumes linear media. State whether dielectric polarisation or boundary effects are included.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 07: Circuits and transient response
**Learning outcomes:** analyse RC circuits and explain time constants.
**Core study:** Kirchhoff's laws express charge conservation and energy conservation in lumped circuits. Capacitor voltage changes exponentially in a first-order RC response.
**Worked application:** For R=10 kΩ and C=100 μF, τ=RC=1 s.
**Practice:** Sketch charging voltage at t=τ and t=3τ; state approximate fractions of final voltage.
**Check:** What physical change occurs when capacitance increases?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Apply Kirchhoff's laws with a consistent current direction, then interpret the time constant of an RC circuit as the scale over which voltage changes. Compare the ideal model with component tolerance and measurement loading. **Evidence:** simulate a low-voltage RC response and submit a labelled graph with fitted time constant. **Further study:** [Falstad Circuit Simulator](https://www.falstad.com/circuit/) and [PhET Circuit Construction Kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare charging and discharging curves and estimate the RC time constant from both the component values and graph. Explain the initial and final conditions and how measurement loading could alter the response. Submit a fit and residual note.

**Extended worked application:** Solve a series RC transient after a switch changes state. Derive the time constant, calculate the voltage at selected times and compare the analytic curve with a numerical step response. **Safety boundary:** Use low-voltage simulation or approved training equipment only; real electrical testing requires isolation and qualified supervision.

**Evidence:** Submit the RC derivation, transient table and electrical safety note.

**Further practice:** Compare a charging and discharging transient and explain the continuity of capacitor voltage.

**Model-limit note:** Ideal circuit elements omit parasitic resistance, inductance and leakage. State the operating range and why the lumped-element approximation is reasonable.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 08: Magnetism and induction
**Learning outcomes:** explain magnetic forces and Faraday's law.
**Core study:** Magnetic force acts on moving charges and currents. Changing magnetic flux induces electromotive force; Lenz's law sets the direction opposing the flux change.
**Worked application:** Predict induced-current direction when a magnet approaches a conducting loop, stating the viewing direction.
**Practice:** Compare transformer operation with a direct-current steady state.
**Check:** Why is a changing flux central to induction?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Use the right-hand rule to establish magnetic-force direction and Faraday's law to relate changing magnetic flux to induced emf. Explain Lenz's law as a consequence of energy conservation rather than a memorised direction rule. **Evidence:** model a coil-and-magnet experiment and predict how speed, turns and orientation affect the induced signal. **Further study:** [PhET Faraday's Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Change one factor at a time—coil turns, magnet speed or orientation—and predict the induced emf before inspecting a simulation. Relate the direction to Lenz's law and energy conservation. Submit a prediction table and an explanation of any mismatch.

**Extended worked application:** Use the Biot–Savart or Ampère framework to predict a magnetic field for a symmetric current geometry, then apply Faraday's law to a changing flux. Explain how loop orientation determines the sign of induced emf. **Model check:** State the symmetry and quasi-static assumptions.

**Evidence:** Submit the field derivation, flux change and induced-emf sign convention.

**Further practice:** Reverse the loop orientation and explain how the sign convention for induced emf changes.

**Model-limit note:** Magnetostatic and quasi-static approximations have limits when fields vary rapidly or radiation matters. State the current distribution and geometry assumptions.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 09: Geometrical and physical optics
**Learning outcomes:** apply ray diagrams and explain interference/diffraction limits.
**Core study:** Ray optics approximates propagation when features are large relative to wavelength. Wave optics explains interference and diffraction.
**Worked application:** Use the thin-lens equation with a stated sign convention to locate an image.
**Practice:** Draw a converging-lens ray diagram for an object beyond twice the focal length.
**Check:** When does a ray approximation become unreliable?
**Study references:** OpenStax *University Physics Volume 3*.

**Extended instruction and practical:** Distinguish ray optics from wave optics and state when each approximation is valid. Use the thin-lens equation with a sign convention, then explain diffraction and interference where aperture size is comparable to wavelength. **Evidence:** construct a ray diagram and interpret a double-slit or diffraction simulation. **Further study:** [PhET Bending Light](https://phet.colorado.edu/en/simulations/bending-light) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare image size and position from a ray diagram with the resolution limit introduced by diffraction. State the approximation under which the thin-lens model is valid. Submit a lens calculation and a short discussion of why apertures matter.

**Extended worked application:** Trace image formation through a two-lens system and calculate magnification and image position. Compare ray diagrams with a wave-optics explanation of diffraction or interference when aperture size becomes important. **Model check:** State the paraxial approximation and distinguish real from virtual images.

**Evidence:** Submit the ray diagram, magnification calculation and wave-optics comparison.

**Further practice:** Identify the condition under which the thin-lens approximation fails and what model would be more appropriate.

**Model-limit note:** Ray optics neglects diffraction and interference; wave optics may be needed when apertures or feature sizes approach the wavelength.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 10: Modern physics foundations
**Learning outcomes:** interpret photon energy, matter waves and quantisation.
**Core study:** Quantum theory predicts discrete outcomes and wave-like behaviour. Classical intuition is limited at atomic scales.
**Worked application:** Use E=hf to compare photon energies at two frequencies.
**Practice:** Explain why increasing light intensity differs from increasing photon frequency in the photoelectric effect.
**Check:** What observation challenges a purely classical wave explanation of photoemission?
**Study references:** OpenStax *University Physics Volume 3*; MIT OCW 8.04.

**Extended instruction and practical:** Explain why classical models fail for selected atomic and photoelectric observations. Relate photon energy to frequency and distinguish a model's predictive success from a complete physical explanation. **Evidence:** interpret a photoelectric-effect dataset and identify which observations support the quantum model. **Further study:** [PhET Photoelectric Effect](https://phet.colorado.edu/en/simulations/photoelectric) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare classical and quantum predictions for a photoelectric observation and identify which measured variable discriminates between them. State the role of frequency, intensity and work function. Submit a claim-evidence-reasoning response using the supplied data.

**Extended worked application:** Calculate photon energy for a stated wavelength and compare it with a simple atomic transition or photoelectric threshold. Explain how quantisation differs from a classical continuous-energy model. **Model check:** Keep electron-volts and joules consistent and state the idealised model.

**Evidence:** Submit the photon-energy calculation and model comparison with units.

**Further practice:** Compare the photoelectric threshold with a classical prediction and identify the observation that discriminates between them.

**Model-limit note:** The simple quantum model omits electron interactions and detailed structure. Treat it as a conceptual or one-electron approximation, not a complete atomic prediction.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 11: Experimental design and uncertainty
**Learning outcomes:** plan a controlled measurement and report uncertainty transparently.
**Core study:** Random and systematic effects require different treatment. Calibration, repeated measurements, uncertainty propagation and clear plots support reproducibility.
**Worked application:** For independent uncertainties in x and y, propagate uncertainty for z=xy using relative uncertainties for small errors.
**Practice:** Design an experiment to estimate g using video timing; identify confounders and calibration steps.
**Check:** Why do repeated measurements not remove a fixed calibration bias?
**Study references:** NIST measurement uncertainty guidance; OpenStax laboratory materials.

**Extended instruction and practical:** Separate random uncertainty, systematic bias and instrument resolution. Plan repeated measurements, calculate mean and spread, and propagate uncertainty through a derived quantity using an appropriate approximation. **Evidence:** submit a lab notebook page, uncertainty budget and a graph with units and error bars. **Further study:** [NIST measurement resources](https://www.nist.gov/pml) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Design repeated measurements that can reveal random variation while identifying a possible systematic bias. Explain why increasing repeats does not remove a calibration error. Submit a measurement plan with uncertainty sources ranked by likely impact.

**Extended worked application:** Design a measurement plan for a physical quantity with repeated readings, calibration and a stated resolution. Calculate mean, spread and uncertainty, then identify systematic and random contributions. **Model check:** More repeated readings reduce some random uncertainty but do not remove calibration bias.

**Evidence:** Submit the measurement plan, uncertainty budget and calibration note.

**Further practice:** Repeat the uncertainty calculation with a calibration offset and explain why more repeats do not remove that systematic term.

**Model-limit note:** Uncertainty calculations depend on a valid measurement model and traceable calibration. State whether the reported uncertainty is standard, expanded or a confidence interval.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 12: Physics investigation and synthesis
**Learning outcomes:** connect a model, measurement, uncertainty and physical interpretation.
**Core study:** A defensible report states the model, assumptions, apparatus, raw observations, analysis method, uncertainty, deviations and limits.
**Worked application:** Compare a measured oscillator period with a theoretical prediction and discuss damping and timing resolution.
**Practice:** Submit a data table, plot with units, uncertainty estimate and a short evidence-based conclusion.
**Check:** Distinguish agreement within uncertainty from proof of a model.
**Assessment:** Reproducible experimental report using safe, low-voltage or simulation-based apparatus.
**Study references:** OpenStax University Physics; NIST uncertainty guidance.

**Extended instruction and practical:** Frame a testable question, identify independent/dependent variables and specify controls before collecting or simulating data. Compare a theoretical prediction with observed values and discuss model limitations. **Evidence:** submit a reproducible mini-report with method, raw data, calculations, uncertainty and conclusion. **Further study:** [Tracker Video Analysis](https://physlets.org/tracker/) and [PhET](https://phet.colorado.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Separate observation, calculation and interpretation in the report. Include a graph with axis units, uncertainty and an appropriate fit; explain whether the evidence supports the original hypothesis. Submit a reproducible report and a one-paragraph limitations statement.

**Extended worked application:** Develop a physics investigation from a testable question to a model, apparatus plan, controlled variables, data analysis and conclusion. Compare a theoretical prediction with supplied or simulated observations and explain any residual pattern. **Safety boundary:** Real experiments require equipment-specific risk assessment and supervision.

**Evidence:** Submit the investigation protocol, data table and residual interpretation.

**Further practice:** Identify one uncontrolled variable that could explain the residual pattern and propose a measurement to test it.

**Model-limit note:** A physical experiment must control relevant variables and document apparatus limitations. Simulated or supplied observations must not be described as measurements made by the learner.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Engineering · Day 01: Requirements and systems architecture
**Learning outcomes:** translate stakeholder needs into verifiable engineering requirements.
**Core study:** A requirement should be necessary, unambiguous, feasible and testable. Architecture decomposes a system into functions, interfaces and constraints.
**Worked application:** Convert “low-cost water monitor” into measurable accuracy, power, service-life and safety requirements.
**Practice:** Create a traceability matrix linking five stakeholder needs to design requirements and tests.
**Check:** Explain the difference between a need and a specification.
**Study references:** NASA Systems Engineering Handbook; INCOSE systems engineering overview.

**Extended instruction and practical:** Translate stakeholder language into measurable acceptance criteria and trace each requirement to a design element and verification method. Distinguish functional requirements from constraints, interfaces and non-functional requirements. **Evidence:** submit a context diagram, requirements traceability matrix and three testable acceptance criteria for a Ghana-relevant water-monitoring or energy system. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Convert a vague requirement into a measurable threshold, test method and acceptance condition. Trace one requirement through function, subsystem and interface, then identify a verification risk. Submit a requirements-to-test matrix and a short design review note.

**Extended worked application:** Translate a stakeholder brief into measurable engineering requirements and a system context diagram. Separate functional, performance, interface, safety, maintainability and regulatory requirements, then rank them by consequence and verifiability. **Design check:** Avoid ambiguous words such as “fast” or “robust” without a measurable acceptance criterion.

**Evidence:** Submit the requirements table, context diagram, acceptance criteria and traceability plan.

**Further practice:** Rewrite one requirement as a measurable acceptance test and explain how it will be verified at system level.

**Engineering review:** Verify that each requirement has a defined owner, test method and acceptance threshold. Requirements that cannot be verified should be rewritten before design work proceeds.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 02: Engineering materials and selection
**Learning outcomes:** compare materials using properties, environment and lifecycle constraints.
**Core study:** Material selection balances stiffness, strength, toughness, corrosion resistance, manufacturability, cost and environmental impacts.
**Worked application:** Compare aluminium and carbon steel for a lightweight bracket using density, corrosion exposure and joining constraints.
**Practice:** Build a weighted decision matrix and test how changing weights changes the result.
**Check:** Why is the material with the highest strength not always the best choice?
**Study references:** *Materials Science and Engineering* (Callister & Rethwisch); MIT OCW materials courses.

**Extended instruction and practical:** Compare stiffness, strength, toughness, density, corrosion behaviour, joining and lifecycle cost rather than selecting by one property. State service temperature, loading and environmental exposure before ranking candidate materials. **Evidence:** submit a weighted decision matrix and sensitivity test showing whether the preferred material changes when cost or durability is prioritised. **Further study:** [MIT OpenCourseWare Materials Science](https://ocw.mit.edu/) and [Engineering LibreTexts](https://eng.libretexts.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare two candidate materials under the actual loading and environment rather than using generic property rankings. Include availability, repairability and end-of-life. Submit a material-selection record that explains trade-offs and names the evidence needed before procurement.

**Extended worked application:** Compare two candidate materials for a bracket using strength-to-mass ratio, stiffness, corrosion, temperature, cost and manufacturing route. Apply hard constraints before weighted scoring and test whether the ranking changes when one criterion is prioritised. **Design check:** Verify grade, temper and test condition rather than relying on a generic material name.

**Evidence:** Submit the material-selection matrix, source data and sensitivity test.

**Further practice:** Compare a second material condition and explain how manufacturing process changes the available property data.

**Engineering review:** Confirm the material data match the grade, condition, temperature and manufacturing route. Generic datasheet values are not interchangeable with certified design allowables.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 03: Solid mechanics and failure
**Learning outcomes:** calculate stress/strain and identify failure modes.
**Core study:** Normal stress approximates force per area; strain measures relative deformation. Design requires safety factors and attention to fatigue, buckling and fracture.
**Worked application:** A 2 kN axial load on a 100 mm² section gives nominal stress 20 MPa.
**Practice:** Compare tensile failure and Euler buckling conceptually; state assumptions for each model.
**Check:** Why can a slender column fail below material yield stress?
**Study references:** OpenStax *University Physics*; MIT OCW mechanics of materials.

**Extended instruction and practical:** Draw a free-body diagram before calculating axial stress, strain or bending response. Compare yielding, brittle fracture, fatigue and buckling, and explain why a nominal stress calculation alone cannot establish safe design. **Evidence:** submit a worked loading case, a failure-mode table and an explicit safety-factor assumption. **Further study:** [MIT Mechanical Engineering](https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2/) and [FreeCAD](https://www.freecad.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a simple axial member with a bending member and identify where stress is non-uniform. Explain why a stress concentration or fatigue cycle may invalidate a simple static calculation. Submit a free-body diagram and a list of assumptions requiring verification.

**Extended worked application:** Calculate nominal stress in a loaded member and compare it with a stated allowable. Then introduce a notch or eccentric load and explain how local stress concentration changes the failure assessment. **Design check:** Distinguish yielding, fatigue, buckling and fracture; a single factor of safety does not replace failure-mode analysis.

**Evidence:** Submit the stress calculation, failure-mode comparison and assumption register.

**Further practice:** Identify the failure mode that dominates the consequence and explain what additional analysis or test is needed.

**Engineering review:** State the loading regime and failure consequence. A classroom stress estimate is not a certified structural design or substitute for the relevant code.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 04: Thermofluids and energy systems
**Learning outcomes:** apply conservation of mass and energy to simple flow/thermal systems.
**Core study:** Control-volume analysis tracks mass and energy crossing system boundaries. Real devices include losses and non-ideal behaviour.
**Worked application:** Estimate heat required to warm a known water mass using Q=mcΔT and state the neglected losses.
**Practice:** Draw a boundary around a pump or heat exchanger and list energy interactions.
**Check:** Why must system boundaries be explicit?
**Study references:** NPTEL thermodynamics and fluid mechanics courses; OpenStax physics.

**Extended instruction and practical:** Define the control volume and sign convention before applying mass and energy balances. Compare conduction, convection and radiation, then use continuity and pressure/height terms to analyse a simple flow system. **Evidence:** submit a labelled control-volume diagram, a calculation with units and a short statement of model assumptions. **Further study:** [OpenModelica](https://openmodelica.org/) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-2).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare an ideal energy balance with a real system that loses heat or pressure. State whether the flow is steady, incompressible and one-dimensional before using simplified equations. Submit a control-volume diagram and a sensitivity check for one assumed parameter.

**Extended worked application:** Write a control-volume energy balance for a pump, heat exchanger or duct and estimate the effect of pressure loss or heat transfer. Compare ideal and measured or supplied performance and identify where a simplified model breaks down. **Design check:** State fluid properties, boundary conditions and sign convention.

**Evidence:** Submit the energy balance, property assumptions and loss estimate.

**Further practice:** Vary one operating parameter and explain how the energy balance and equipment sizing change.

**Engineering review:** Identify which energy terms are neglected and justify each simplification with the operating range. Record the source of fluid-property data.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 05: Circuits, sensors and signal conditioning
**Learning outcomes:** design a safe measurement chain from sensor to recorded value.
**Core study:** Sensors convert physical quantities into signals. Calibration, range, resolution, noise and loading affect measurement quality.
**Worked application:** Map temperature → sensor resistance → divider voltage → ADC reading → calibrated temperature.
**Practice:** Specify a low-voltage sensor system and identify its error sources.
**Check:** Distinguish resolution from accuracy.
**Study references:** All About Circuits; NPTEL instrumentation courses.

**Extended instruction and practical:** Trace the complete measurement chain from physical quantity to sensor, conditioning, analogue-to-digital conversion and recorded value. Include sensor range, calibration, noise, resolution and grounding; do not treat a displayed number as automatically accurate. **Evidence:** produce a block diagram and a calibration table using a simulated low-voltage sensor. **Further study:** [KiCad](https://www.kicad.org/) and [Qucs-S](https://ra3xdh.github.io/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare sensor resolution, accuracy, range and response time for a defined application. Identify where noise, grounding or poor calibration could dominate the measured signal. Submit a sensor-selection note and a calibration plan with reference points.

**Extended worked application:** Condition a low-voltage sensor signal with a simple divider or amplifier and calculate the output range. Compare resolution, noise, offset and saturation, then explain how grounding and shielding influence measurement quality. **Safety boundary:** Use simulation or isolated training equipment; real electrical systems require approved isolation and qualified supervision.

**Evidence:** Submit the signal-conditioning calculation, output-range plot and electrical safety note.

**Further practice:** Add a sensor fault or supply variation and explain how the signal-conditioning design responds.

**Engineering review:** Check electrical isolation, current limit, grounding and enclosure before any physical test. Never treat a simulated circuit as evidence of safe mains operation.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 06: Control systems
**Learning outcomes:** explain feedback, stability and controller trade-offs.
**Core study:** A feedback controller compares measured output with a setpoint. Proportional, integral and derivative actions have different effects on error and response.
**Worked application:** Trace how a thermostat responds to a temperature below its setpoint.
**Practice:** Sketch a block diagram and identify sensor, controller, actuator, plant and disturbance.
**Check:** Why can excessive controller gain cause oscillation?
**Study references:** MIT OCW control systems; NPTEL control engineering.

**Extended instruction and practical:** Distinguish open-loop from closed-loop control and identify the plant, sensor, controller, actuator and feedback signal. Use a first-order response to interpret time constant, overshoot and settling time before tuning gains. **Evidence:** submit a block diagram, step-response plot and explanation of one stability/performance trade-off. **Further study:** [Scilab/Xcos](https://www.scilab.org/) and [GNU Octave](https://octave.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare proportional-only and PI control on the same simulated plant. Explain the trade-off between response speed, overshoot and steady-state error, and state why controller tuning must be validated on the actual system. Submit plots and a tuning rationale.

**Extended worked application:** Model a first-order control plant and compare open-loop and closed-loop step response. Explain the effects of gain, time constant and feedback on steady-state error and stability, then test actuator saturation. **Design check:** A faster response is not automatically safer; include sensor delay, noise and operating limits.

**Evidence:** Submit the block diagram, step-response plot and stability/actuator-limit discussion.

**Further practice:** Introduce a delay or disturbance and compare robustness with the original controller.

**Engineering review:** Confirm controller performance under disturbance, sensor fault and actuator saturation. State the stability criterion and operating envelope.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 07: CAD, drawings and tolerances
**Learning outcomes:** communicate design intent through dimensioned drawings and tolerance schemes.
**Core study:** Drawings define geometry, datums, fits, surface finish and inspection requirements. Tolerances must reflect function and process capability.
**Worked application:** Specify a shaft-hole fit for a rotating assembly using a recognised tolerance system, then identify the inspection method.
**Practice:** Produce a dimensioned sketch with datums and a tolerance rationale.
**Check:** Why does tighter tolerance usually increase cost?
**Study references:** NPTEL engineering drawing; ASME Y14 overview (consult licensed standards where required).

**Extended instruction and practical:** Model a simple part with constrained sketches and parametric features, then communicate it through orthographic views, dimensions and a tolerance scheme. Explain how datum choice and tolerance stack-up affect assembly. **Evidence:** submit a native CAD file, a dimensioned drawing and a short design-intent note. **Further study:** [FreeCAD](https://www.freecad.org/) and [LibreCAD](https://librecad.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Calculate a simple tolerance stack and explain how worst-case and statistical approaches differ. Identify a datum scheme and inspect whether the drawing communicates manufacturing intent. Submit a dimensioned drawing and a fit/function review.

**Extended worked application:** Create an orthographic drawing with datums and functional dimensions for a simple component. Calculate a tolerance stack for an assembly and explain how inspection method and datum choice affect acceptance. **Design check:** Distinguish nominal dimensions from tolerances and identify the applicable drawing convention.

**Evidence:** Submit the drawing, datum scheme and tolerance-stack calculation.

**Further practice:** Identify one dimension that should be inspected functionally rather than only by direct measurement.

**Engineering review:** Tie every critical tolerance to function and inspection capability. A drawing is incomplete if its datums or acceptance method are ambiguous.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 08: Manufacturing and process planning
**Learning outcomes:** select a manufacturing process based on geometry, material, volume and quality.
**Core study:** Casting, machining, forming, joining and additive processes have different design limits, costs and quality controls.
**Worked application:** Compare machining and additive manufacture for a one-off complex bracket versus a high-volume simple component.
**Practice:** Create a process plan with inspection gates and likely defects.
**Check:** Why should design for manufacture be considered early?
**Study references:** NPTEL manufacturing processes; MIT manufacturing resources.

**Extended instruction and practical:** Select a manufacturing route by geometry, material, batch size, tolerance, finish, tooling and quality requirements. Compare subtractive, forming, joining and additive processes; identify inspection points and likely defects. **Evidence:** submit a process flow, operation sequence and inspection plan for a small component. **Further study:** [MIT OpenCourseWare Mechanical Engineering](https://ocw.mit.edu/) and [Engineering LibreTexts](https://eng.libretexts.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Identify a critical-to-quality feature and choose an inspection method suitable for its tolerance. Compare prototype and production routes, including tooling and repeatability. Submit a process plan with inspection frequency and defect response.

**Extended worked application:** Compare machining, forming and additive manufacture for a component using geometry, volume, material, surface finish, tolerance, tooling and waste. Develop a process sequence and identify inspection points. **Design check:** Include setup, rework and post-processing rather than comparing only machine time.

**Evidence:** Submit the process-selection matrix, route sequence and inspection plan.

**Further practice:** Compare process capability with the drawing tolerance and explain the cost of rework or scrap.

**Engineering review:** Verify process capability and machine-specific hazards before production. A process plan must include operator training and quality control.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 09: Reliability, safety and risk
**Learning outcomes:** identify hazards and prioritise risk reduction.
**Core study:** Risk analysis considers severity and likelihood but should not rely only on a numerical score. The hierarchy of controls prioritises elimination and engineering controls over warnings and PPE.
**Worked application:** Use a simple FMEA to identify failure mode, effect, cause, detection and mitigation for a pump.
**Practice:** Develop a hazard register and verify that each control has an owner and test.
**Check:** Why is PPE lower in the hierarchy than elimination?
**Study references:** OSHA hierarchy of controls; NASA risk management handbook.

**Extended instruction and practical:** Use a hazard register and failure-mode-and-effects analysis to separate severity, likelihood and detectability. Apply the hierarchy of controls and show how design changes reduce risk before relying on warnings or personal protective equipment. **Evidence:** submit an FMEA with ranked risks, mitigations, owners and residual-risk statements. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Distinguish hazard, hazardous situation and harm, then trace a mitigation to a verification activity. Reassess residual risk after controls rather than assuming the risk is eliminated. Submit an updated risk register and a safety-case claim with supporting evidence.

**Extended worked application:** Build a simple FMEA for a subsystem and score severity, occurrence and detectability using stated scales. Link each high-priority failure mode to a prevention, detection or mitigation control. **Safety boundary:** A classroom FMEA is not a substitute for a formal site-specific risk assessment or statutory review.

**Evidence:** Submit the FMEA, risk-priority rationale and linked controls.

**Further practice:** Identify one common-cause failure that the simple FMEA might miss.

**Engineering review:** Treat risk scores as prioritisation aids, not absolute predictions. Record evidence, responsible owners and review dates for each control.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 10: Software, data and digital engineering
**Learning outcomes:** explain how simulation, version control and data provenance support engineering.
**Core study:** Models and simulations are only as reliable as assumptions, input data, validation and implementation. Versioned design records improve traceability.
**Worked application:** Compare a simulated beam deflection with a hand calculation and explain why agreement alone is not validation.
**Practice:** Write a verification plan for a small simulation.
**Check:** Distinguish verification from validation.
**Study references:** NASA Systems Engineering Handbook; NPTEL computational engineering.

**Extended instruction and practical:** Treat engineering software as part of the evidence chain: document version, inputs, units, assumptions and validation checks. Compare analytical estimates with a numerical model and test sensitivity to mesh, time step or solver tolerance where applicable. **Evidence:** submit a reproducible calculation notebook and a verification note. **Further study:** [GNU Octave](https://octave.org/), [Python](https://www.python.org/) and [Jupyter](https://jupyter.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Record code or model version, dependency versions, input data and solver settings. Compare simulation output with an analytical estimate or independent check and identify the source of any difference. Submit a reproducibility manifest and verification note.

**Extended worked application:** Map data from a sensor to a digital model and identify sampling, validation, versioning and access-control needs. Compare a simple simulation with measured data and document the assumptions. **Design check:** A digital twin is only as trustworthy as its data provenance and model validation.

**Evidence:** Submit the data-flow diagram, validation plan and model/data limitations.

**Further practice:** Identify a data-quality failure that would make the digital model unsafe to use for a decision.

**Engineering review:** Validate the digital model against independent measurements and preserve versioned inputs. A dashboard is not a substitute for a controlled engineering record.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 11: Sustainability and lifecycle thinking
**Learning outcomes:** compare design alternatives across lifecycle stages.
**Core study:** Lifecycle assessment considers extraction, production, transport, use and end-of-life. Functional units and system boundaries determine what comparisons mean.
**Worked application:** Compare two lighting options per lumen-hour, stating lifetime and electricity assumptions.
**Practice:** Identify burden shifting in a product redesign.
**Check:** Why can a product with lower use-phase energy still have higher total impact?
**Study references:** UNEP lifecycle initiative; openLCA learning resources.

**Extended instruction and practical:** Evaluate a design across material extraction, manufacture, transport, operation, maintenance and end-of-life. Avoid claiming that one option is greener without declaring the functional unit and system boundary. **Evidence:** submit a simplified lifecycle comparison and identify data gaps that could reverse the result. **Further study:** [UNEP Life Cycle Initiative](https://www.lifecycleinitiative.org/) and [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare alternatives using the same functional unit and system boundary. Test how transport distance, service life or repair rate changes the preferred design. Submit a lifecycle sensitivity chart and state which data are measured versus assumed.

**Extended worked application:** Compare two design options across energy, material use, maintenance, repairability, end-of-life and lifecycle cost. Define a functional unit and system boundary, then identify a trade-off hidden by a single efficiency metric. **Design check:** Disclose data gaps and avoid unsupported sustainability claims.

**Evidence:** Submit the lifecycle comparison, functional unit and boundary statement.

**Further practice:** Recalculate the lifecycle ranking under a different electricity mix or maintenance interval.

**Engineering review:** State the lifecycle boundary and data quality. Avoid comparing options using incompatible functional units or undisclosed assumptions.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 12: Integrated design review
**Learning outcomes:** present a traceable concept with evidence, risks and test strategy.
**Core study:** Design reviews evaluate requirements coverage, interfaces, calculations, manufacturability, safety, maintainability and lifecycle consequences.
**Worked application:** Build a verification matrix that links each critical requirement to a test, analysis or inspection.
**Practice:** Submit concept drawings, calculations, risk register, bill of materials and validation plan for a low-risk community need.
**Check:** What evidence would cause you to reject your preferred design?
**Assessment:** Team or individual design dossier with explicit assumptions and review response.
**Study references:** NASA Systems Engineering Handbook; INCOSE overview.

**Extended instruction and practical:** Present a design as a traceable response to requirements, not as a collection of attractive drawings. Review interfaces, manufacturability, maintainability, safety, cost, verification and unresolved assumptions. **Evidence:** submit a design-review pack containing drawings, risk register, bill of materials, test plan and decision log. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Conduct a design gate review: requirements met, interfaces controlled, hazards reduced, tests passed and unresolved issues assigned. Distinguish a design presentation from evidence of design validation. Submit a decision log and action register.

**Extended worked application:** Integrate requirements, architecture, material choice, calculations, manufacturing plan, verification and risk into a design review. Use a traceability matrix to show which evidence supports each requirement. **Release gate:** Identify unresolved hazards, standards and specialist approvals before any real fabrication.

**Evidence:** Submit the traceability matrix, design review and unresolved-risk register.

**Further practice:** Identify the test that would most reduce uncertainty before design release.

**Engineering review:** Separate verified requirements from assumptions and unresolved hazards. Physical release requires applicable standards and qualified sign-off.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Chemistry · Day 01: Chemical thermodynamics
**Learning outcomes:** distinguish enthalpy, entropy and Gibbs energy.
**Core study:** Thermodynamics describes energy and spontaneity. A negative Gibbs energy change indicates thermodynamic favourability under stated conditions, not necessarily a fast reaction.
**Worked application:** Explain why a reaction can be spontaneous but kinetically slow.
**Practice:** Interpret signs of ΔH and ΔS at different temperatures using ΔG=ΔH−TΔS.
**Check:** Why does thermodynamic favourability not specify reaction rate?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

**Extended instruction and practical:** Define the system and surroundings, select a sign convention and distinguish state functions from path-dependent heat and work. Use Gibbs energy to discuss spontaneity only at the stated temperature, pressure and composition; kinetics determines how quickly change occurs. **Evidence:** solve a ΔG calculation and explain why a favourable reaction may be slow. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Use a reaction energy diagram to distinguish thermodynamic favourability from activation barrier. Explain how temperature affects the Gibbs-energy term and why a catalyst changes rate without changing the equilibrium position. Submit a concise comparison of thermodynamics and kinetics.

**Extended worked application:** Calculate reaction enthalpy from formation data and compare it with a calorimetric estimate. Then combine enthalpy and entropy to discuss Gibbs energy at two temperatures. **Model check:** State standard conditions and sign convention; a favourable ΔG does not establish a fast reaction.

**Evidence:** Submit the thermochemical calculation, temperature comparison and assumptions.

**Further practice:** Compare the thermodynamic result with an equilibrium measurement and explain any difference caused by non-standard conditions.

**Chemistry review:** State standard conditions, thermodynamic data source and sign convention. A computed spontaneity result is conditional on the stated state and does not establish kinetic feasibility.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 02: Molecular structure and spectroscopy
**Learning outcomes:** connect molecular energy levels to absorption spectra.
**Core study:** Spectroscopy measures interaction of matter with electromagnetic radiation. Different regions reveal electronic, vibrational or rotational transitions.
**Worked application:** Interpret a simplified IR spectrum by matching broad functional-group regions, while noting overlapping bands.
**Practice:** Compare what UV-Vis and IR can reveal about an unknown sample.
**Check:** Why should a spectrum be interpreted with reference standards and sample context?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

**Extended instruction and practical:** Connect molecular symmetry and bond environment to spectral features. Compare UV-Vis electronic transitions with IR vibrational modes and explain why sample preparation, concentration and reference spectra matter. **Evidence:** annotate a supplied IR spectrum and justify two candidate functional groups while identifying one ambiguity. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/) and [Chemistry LibreTexts](https://chem.libretexts.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a spectrum with a reference and identify at least one overlapping or ambiguous feature. Explain how concentration, path length and instrument baseline affect interpretation. Submit a peak table with evidence strength and alternative assignments.

**Extended worked application:** Use IR, NMR or UV-visible features from a supplied spectrum to distinguish two candidate structures. Explain how functional groups, symmetry and chemical environment influence the signal. **Model check:** A single peak is rarely unique; use multiple independent spectral features and reference data.

**Evidence:** Submit annotated spectra, candidate structures and a justified identification.

**Further practice:** Identify a spectral feature that would falsify the preferred structure and explain which reference would resolve it.

**Chemistry review:** Spectral interpretation depends on instrument calibration, solvent and sample purity. Cite the reference data and explain why overlapping bands or peaks remain possible.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 03: Reaction mechanisms and kinetics
**Learning outcomes:** infer rate laws from data and distinguish mechanisms from net equations.
**Core study:** Mechanisms are sequences of elementary steps. The experimentally determined rate law is not generally obtained by reading coefficients from the overall balanced equation.
**Worked application:** Use initial-rate data to infer reaction orders for a hypothetical reaction.
**Practice:** Propose a mechanism consistent with a supplied rate law and identify what experiment could distinguish alternatives.
**Check:** What is the rate-determining step in a simplified mechanism?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

**Extended instruction and practical:** Distinguish an overall balanced equation from a proposed sequence of elementary steps. Use initial-rate data to infer reaction orders, then identify what additional experiment could distinguish two plausible mechanisms. **Evidence:** submit a rate-law derivation, units for the rate constant and a mechanism-evidence note. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [Chemistry LibreTexts](https://chem.libretexts.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare two mechanisms that produce the same overall equation and identify which rate or intermediate observation could distinguish them. State the conditions under which a steady-state or pre-equilibrium approximation is used. Submit a mechanism critique.

**Extended worked application:** Determine a rate law from initial-rate data and compare integrated plots for different reaction orders. Use a temperature series to estimate activation energy and discuss the effect of a catalyst. **Model check:** A rate law is experimental evidence, not a unique mechanism.

**Evidence:** Submit the rate-law fit, activation-energy estimate and mechanism limitation.

**Further practice:** Compare the fitted rate law with a candidate mechanism and state what additional evidence is needed.

**Chemistry review:** Rate laws are empirical within a measured range. State temperature, mixing and concentration controls before proposing a molecular mechanism.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 04: Advanced equilibrium and acid-base systems
**Learning outcomes:** analyse coupled equilibria and buffer capacity qualitatively.
**Core study:** Equilibrium constants depend on temperature; activities provide a more rigorous treatment than concentrations in non-ideal systems.
**Worked application:** Use Henderson-Hasselbalch only within its appropriate buffer assumptions and explain its limitations near extreme dilution.
**Practice:** Compare buffer response when acid/base is added at two different buffer concentrations.
**Check:** Why is pH not a direct measure of total acid concentration?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

**Extended instruction and practical:** Compare reaction quotient Q with equilibrium constant K and predict the direction of net change. For buffer systems, state the valid range of the Henderson–Hasselbalch approximation and explain why dilution and strong-acid addition affect capacity differently. **Evidence:** calculate a buffer pH before and after a small addition and discuss the model limits. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [ChemCollective](https://chemcollective.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare buffer capacity with pH and explain why a buffer is most effective near its pKa. Interpret a titration curve and identify the region where an indicator would give a reliable endpoint. Submit a curve annotation and a short uncertainty note.

**Extended worked application:** Calculate Q and compare with K for a weak-acid buffer or gas equilibrium. Predict the direction of change and calculate pH after a small addition of strong acid or base. **Model check:** State activity and concentration assumptions and verify buffer capacity.

**Evidence:** Submit the equilibrium calculation, buffer response and activity assumptions.

**Further practice:** Repeat the pH calculation at a different buffer concentration and explain how capacity changes.

**Chemistry review:** Equilibrium calculations should use activities when non-ideal behaviour matters. State the concentration range and the approximation used.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 05: Electrochemistry and energy storage
**Learning outcomes:** connect cell potential, free energy and electrochemical operation.
**Core study:** Cell voltage reflects redox driving force under defined conditions. Concentration, temperature and electrode state affect real-cell performance.
**Worked application:** Use E°cell to determine the sign of ΔG° via ΔG°=−nFE°cell.
**Practice:** Compare battery capacity, voltage, energy density, power and cycle life as distinct metrics.
**Check:** Why is voltage alone insufficient to compare batteries?
**Study references:** OpenStax *Chemistry 2e*; NPTEL electrochemistry.

**Extended instruction and practical:** Balance oxidation and reduction half-reactions, identify anode/cathode and relate cell potential to Gibbs energy. Compare ideal cell voltage with practical battery constraints such as internal resistance, capacity, cycle life and safety. **Evidence:** submit a galvanic-cell diagram, balanced reaction and a comparison of two storage chemistries. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Connect cell potential, electron transfer and free-energy change, then distinguish voltage from capacity and power. Explain why battery chemistry selection must also consider safety, cycle life and supply chain. Submit a comparison matrix for two storage technologies.

**Extended worked application:** Calculate standard cell potential from balanced half-reactions and use the Nernst equation to estimate a non-standard voltage. Compare the energy stored in an idealised cell with a real battery loss budget. **Safety boundary:** Use supplied data or low-voltage simulation; practical cells require approved materials and supervision.

**Evidence:** Submit balanced half-reactions, Nernst calculation and practical safety boundary.

**Further practice:** Compare open-circuit voltage with loaded voltage and identify the main source of internal loss.

**Chemistry review:** Electrochemical potential depends on temperature and ion activity. Distinguish equilibrium potential from practical voltage under load.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 06: Organic reaction pathways
**Learning outcomes:** recognise functional-group transformations and reason about selectivity.
**Core study:** Organic mechanisms track electron movement, intermediates and reaction conditions. Regioselectivity and stereoselectivity influence products.
**Worked application:** Draw curved-arrow electron flow for a simple nucleophilic substitution and state assumptions about substrate and solvent.
**Practice:** Compare SN1 and SN2 pathways using substrate structure and solvent effects.
**Check:** Why should reaction conditions accompany a proposed mechanism?
**Study references:** OpenStax *Organic Chemistry*; LibreTexts organic chemistry.

**Extended instruction and practical:** Track electron movement using curved-arrow notation and identify nucleophile, electrophile, leaving group and reaction conditions. Compare substitution and elimination pathways while stating how substrate structure, solvent and temperature affect the outcome. **Evidence:** submit a mechanism with arrows, products and a brief selectivity explanation. **Further study:** [Chemistry LibreTexts Organic Chemistry](https://chem.libretexts.org/Bookshelves/Organic_Chemistry) and [OpenStax Organic Chemistry](https://openstax.org/subjects/science).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Draw curved arrows from electron-rich to electron-poor sites and check formal charges after each step. Compare kinetic and thermodynamic product formation under stated conditions. Submit a mechanism with stereochemical outcome and an explanation of selectivity.

**Extended worked application:** Propose a reaction sequence for a target functional-group transformation and identify chemoselectivity, regioselectivity and likely competing pathways. Compare a protecting-group route with a more direct route. **Model check:** Do not infer a mechanism from product identity alone.

**Evidence:** Submit the reaction sequence, selectivity comparison and competing-pathway note.

**Further practice:** Identify one competing reaction and explain how the chosen conditions affect selectivity.

**Chemistry review:** Reaction predictions depend on substrate, reagent, solvent and competing functional groups. Do not claim a unique mechanism from the product alone.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 07: Stereochemistry and biomolecular chemistry
**Learning outcomes:** interpret stereoisomers and explain why three-dimensional structure matters.
**Core study:** Enantiomers and diastereomers differ in their spatial relationships; biological systems can respond differently to stereoisomers.
**Worked application:** Assign R/S configuration for a simple molecule using priority rules.
**Practice:** Identify chiral centres in supplied structures and discuss a biological consequence of stereospecific binding.
**Check:** Are all molecules with a chiral centre optically active mixtures? Explain.
**Study references:** OpenStax Organic Chemistry; OpenStax Biochemistry.

**Extended instruction and practical:** Assign stereochemical descriptors from a three-dimensional structure and distinguish enantiomers, diastereomers and constitutional isomers. Relate molecular shape and non-covalent interactions to binding without assuming that a drawing alone proves biological activity. **Evidence:** submit labelled stereochemical structures and an explanation of one structure–function relationship. **Further study:** [Avogadro](https://avogadro.cc/) and [RCSB Protein Data Bank](https://www.rcsb.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Rotate a molecular representation and verify whether two drawings are identical, enantiomeric or diastereomeric. Relate stereochemistry to receptor recognition while separating a plausible binding model from experimental proof. Submit labelled structures and a short structure–function critique.

**Extended worked application:** Compare enantiomers and diastereomers using stereochemical descriptors and a chiral environment. Explain how molecular recognition can produce different biological interactions even when formula and connectivity are the same. **Model check:** State the stereochemical assignment method and avoid assuming biological effect from chirality alone.

**Evidence:** Submit stereochemical assignments and a molecular-recognition discussion.

**Further practice:** Explain how solvent, temperature or receptor structure could change the observed stereochemical interaction.

**Chemistry review:** Stereochemical assignment requires a stated convention and evidence. A predicted receptor interaction is not proof of a clinical or biological effect.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 08: Analytical method validation
**Learning outcomes:** evaluate calibration, selectivity, precision, accuracy and detection limits.
**Core study:** Analytical methods require validation appropriate to intended use. Calibration range, blanks, controls, matrix effects and uncertainty matter.
**Worked application:** Fit a calibration line to synthetic standards and inspect residuals rather than relying only on R².
**Practice:** Draft a validation plan for measuring a water-quality analyte using safe standards or simulated data.
**Check:** Why does high R² not establish absence of bias?
**Study references:** Eurachem method validation guide; IUPAC analytical terminology.

**Extended instruction and practical:** Distinguish accuracy, precision, selectivity, sensitivity, detection limit, quantification limit and recovery. Use a calibration curve to estimate an unknown and inspect residuals before accepting a linear model. **Evidence:** submit calibration data, regression, residual plot and a validation checklist. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Explain why a high correlation coefficient alone does not validate a calibration model. Inspect residuals, replicate precision, blank response and recovery; identify the concentration range where the method is defensible. Submit a method-validation summary.

**Extended worked application:** Validate an analytical method using calibration, precision, accuracy, selectivity, detection limit and robustness. Compare a matrix-matched calibration with an external standard. **Model check:** Validation criteria depend on intended use and sample matrix.

**Evidence:** Submit the validation matrix, calibration plot and intended-use statement.

**Further practice:** Identify which validation criterion is most important for the intended decision and justify its acceptance range.

**Chemistry review:** Validation is specific to the sample matrix and decision purpose. State the acceptance criteria and the method's limitations.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 09: Environmental and green chemistry
**Learning outcomes:** assess chemical processes through hazard, waste and lifecycle lenses.
**Core study:** Green chemistry prioritises prevention, safer solvents, energy efficiency and renewable feedstocks where feasible. Hazard and exposure are related but distinct.
**Worked application:** Compare two hypothetical synthesis routes by atom economy, solvent hazard and waste treatment.
**Practice:** Redesign a process to reduce hazardous inputs without hiding trade-offs.
**Check:** Why is “natural” not equivalent to “safe”?
**Study references:** US EPA green chemistry; ACS Green Chemistry Institute.

**Extended instruction and practical:** Evaluate a chemical process using atom economy, waste, hazard, solvent choice and energy demand. Distinguish hazard from exposure and avoid describing a substance as safe without context. **Evidence:** compare two hypothetical synthesis routes using a transparent metric table and identify missing environmental data. **Further study:** [Royal Society of Chemistry Education](https://edu.rsc.org/) and [UNEP](https://www.unep.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare hazard, exposure and risk for a solvent or reagent and identify substitution opportunities. Explain why atom economy, toxicity and lifecycle impacts answer different questions. Submit a process improvement proposal with a transparent metric and limitation.

**Extended worked application:** Compare two synthesis routes using atom economy, reaction mass efficiency, solvent hazard and energy demand. Define the system boundary and identify where waste treatment changes the ranking. **Model check:** A single green metric cannot establish overall sustainability.

**Evidence:** Submit the route comparison, system boundary and waste analysis.

**Further practice:** Recalculate the route under a different energy source or solvent-recovery assumption.

**Chemistry review:** Green-chemistry metrics require consistent system boundaries. Disclose energy source, recovery, waste treatment and any excluded process stage.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 10: Materials and polymer chemistry
**Learning outcomes:** connect structure, processing and properties in materials.
**Core study:** Polymer properties depend on chain architecture, molecular weight, crystallinity, crosslinking and additives.
**Worked application:** Explain how crosslink density affects elasticity and solvent response in a conceptual comparison.
**Practice:** Compare thermoplastics, thermosets and elastomers for a defined application.
**Check:** Why can recycling a polymer be technically difficult even when it is thermoplastic?
**Study references:** OpenStax Chemistry; MIT OCW materials science.

**Extended instruction and practical:** Relate monomer structure, chain architecture, crystallinity and cross-linking to polymer properties. Compare thermoplastics, thermosets and elastomers and connect material choice to temperature, load, degradation and recycling constraints. **Evidence:** submit a structure–property comparison for a packaging or water-system application. **Further study:** [Materials Project](https://materialsproject.org/) and [Chemistry LibreTexts](https://chem.libretexts.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Relate polymer chain mobility and intermolecular forces to glass transition, melting and mechanical behaviour. Compare recycling challenges for thermoplastics and thermosets. Submit a material choice for a stated use and explain the end-of-life pathway.

**Extended worked application:** Compare polymer materials by molecular weight, crystallinity, glass-transition temperature and mechanical response. Explain how processing and additives change properties. **Model check:** Datasheet values depend on grade, temperature, orientation and test method.

**Evidence:** Submit the polymer property comparison and processing-condition note.

**Further practice:** Compare two processing conditions and explain how morphology changes the measured property.

**Chemistry review:** Polymer properties vary with molecular weight, additives, processing and test conditions. Cite the exact grade and measurement standard.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 11: Computational chemistry and data literacy
**Learning outcomes:** interpret model outputs and understand limits of computational prediction.
**Core study:** Molecular models depend on approximations, parameterisation and validation. Visualisation is not experimental proof.
**Worked application:** Compare a predicted molecular geometry with known qualitative bonding expectations and flag unsupported precision.
**Practice:** Document inputs, method, software version and uncertainty for a small open-source modelling exercise.
**Check:** Why must a computational result be benchmarked?
**Study references:** NIST Chemistry WebBook; Avogadro documentation; computational chemistry open course notes.

**Extended instruction and practical:** Treat computational outputs as model-dependent predictions. Record molecular geometry, method, basis set or software assumptions where available, and compare predicted properties with experimental evidence. **Evidence:** build and inspect a small molecule in Avogadro and submit a reproducible record of the input and output. **Further study:** [Avogadro](https://avogadro.cc/) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a predicted molecular property with an experimental database value and record differences in structure, conditions and method. Explain why a computational model is not a direct measurement. Submit an input/output record and an uncertainty statement.

**Extended worked application:** Use a simple molecular modelling workflow to compare conformers or estimate a relative energy difference. Explain the effect of geometry optimisation, basis set or force-field choice. **Model check:** A computational result is model-dependent and requires calibration or comparison with experimental evidence.

**Evidence:** Submit the computational workflow, parameter record and experimental comparison.

**Further practice:** Repeat the calculation with a different model setting and explain whether the ranking is robust.

**Chemistry review:** Computational predictions depend on model, parameterisation and conformational sampling. Treat relative energies as estimates requiring comparison with data.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 12: Integrated analytical investigation
**Learning outcomes:** design a safe, reproducible chemical investigation and communicate uncertainty.
**Core study:** Chemical investigations require risk assessment, appropriate controls, traceable calculations, waste planning and transparent reporting.
**Worked application:** Analyse a synthetic calibration dataset and report concentration with uncertainty and limitations.
**Practice:** Submit a method, risk assessment, synthetic or approved low-risk data, calculations, plots and conclusion.
**Check:** Identify the strongest limitation in your method and how to reduce it.
**Assessment:** Evidence-based analytical report; no hazardous synthesis or unsupervised wet-lab activity.
**Study references:** Eurachem; NIST Chemistry WebBook; OpenStax Chemistry 2e.

**Extended instruction and practical:** Design a bounded investigation that combines sample preparation, calibration, measurement, uncertainty and interpretation. Include blanks, standards, replicates and contamination controls; no hazardous wet-lab work should be attempted without qualified supervision. **Evidence:** submit a method plan, risk assessment, sample data analysis and limitations statement. **Further study:** [ChemCollective](https://chemcollective.org/) and [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Plan blank, standard, sample and replicate measurements before interpreting an unknown. Define acceptance criteria for calibration and explain how contamination or sample degradation could bias the result. Submit a method plan and a data-quality checklist.

**Extended worked application:** Design an analytical investigation from question to sample preparation, calibration, measurement, uncertainty and conclusion. Compare an expected result with a supplied dataset and identify possible matrix effects. **Safety boundary:** Use simulated or approved low-risk data unless an institutionally authorised laboratory protocol is in place.

**Evidence:** Submit the analytical protocol, uncertainty budget and matrix-effect discussion.

**Further practice:** Identify a control that would detect contamination, drift or sample-preparation bias.

**Chemistry review:** Analytical results depend on sampling, preparation and matrix effects as well as instrument response. Preserve blanks, controls and raw records.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Biology · Day 01: Molecular genetics and genome organisation
**Learning outcomes:** explain genome structure, gene regulation and variation.
**Core study:** Genomes include coding and non-coding regions, regulatory elements and structural variation. Gene expression depends on cellular context.
**Worked application:** Trace a hypothetical regulatory change through transcription and protein abundance without assuming a one-gene/one-trait relationship.
**Practice:** Annotate a simple gene model and identify promoter, exons, introns and regulatory sequence.
**Check:** Why does a gene's presence not guarantee its expression?
**Study references:** OpenStax *Biology 2e*; NCBI Bookshelf.

**Extended instruction and practical:** Distinguish gene, allele, regulatory element, chromosome and genome, and trace how transcription and translation depend on cell type and regulation. Compare a reference genome with variation data without treating a reference sequence as a universal human norm. **Evidence:** annotate a gene model and explain one regulatory variant cautiously. **Further study:** [NCBI](https://www.ncbi.nlm.nih.gov/) and [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Trace a variant from DNA sequence to possible RNA/protein consequence, then identify regulatory and environmental factors that prevent a deterministic one-gene/one-trait conclusion. Submit a labelled pathway and a statement separating known evidence from hypothesis.

**Extended worked application:** Interpret a gene-expression table across two cell states and explain how promoter activity, chromatin accessibility and transcript stability could contribute to the difference. Distinguish gene presence, transcript abundance and protein function. **Validation:** State the reference genome/transcript and assay conditions.

**Evidence:** Submit the expression comparison, regulatory hypothesis and assay limitation note.

**Further practice:** Identify an experiment that distinguishes transcriptional regulation from transcript degradation.

**Biology review:** Gene-expression measurements depend on tissue, cell composition, assay and reference annotation. Do not infer protein abundance or functional effect from transcript count alone.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 02: Cell signalling and regulation
**Learning outcomes:** describe receptor signalling and feedback.
**Core study:** Cells detect signals through receptors and transduction pathways. Amplification, feedback and cross-talk shape responses.
**Worked application:** Map ligand → receptor → intracellular relay → response and identify a negative-feedback point.
**Practice:** Compare endocrine and local signalling using distance, duration and target specificity.
**Check:** How can the same signal produce different effects in different cell types?
**Study references:** OpenStax Biology 2e; NCBI Bookshelf cell biology.

**Extended instruction and practical:** Map receptor activation, second messengers, kinase cascades and feedback. Compare endocrine, paracrine and autocrine signalling, and explain how receptor expression and pathway cross-talk can change a cell's response. **Evidence:** produce a pathway diagram with one amplification and one negative-feedback point. **Further study:** [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/) and [HHMI BioInteractive](https://www.biointeractive.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a receptor mutation with a downstream signalling defect and predict how each could alter pathway response. Identify a control that would distinguish receptor abundance from pathway activity. Submit a pathway diagram and a testable prediction.

**Extended worked application:** Draw a receptor-to-nucleus signalling pathway and predict the effect of inhibiting one kinase or removing a negative-feedback regulator. Compare early and late response measurements. **Validation:** Consider pathway crosstalk, cell type and dose; a pathway diagram is a simplified model.

**Evidence:** Submit the pathway diagram, perturbation prediction and time-course interpretation.

**Further practice:** Predict the effect of a second perturbation and explain how feedback or redundancy changes the result.

**Biology review:** A signalling pathway is context-dependent and includes feedback and crosstalk. State the cell type, dose and timing before interpreting a perturbation.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 03: Evolutionary mechanisms and phylogenomics
**Learning outcomes:** distinguish selection, drift, gene flow and mutation and interpret trees.
**Core study:** Evolution changes heritable variation in populations. Phylogenetic trees represent hypotheses of shared ancestry, not ladders of progress.
**Worked application:** Interpret a small tree and identify the most recent common ancestor of two taxa.
**Practice:** Explain how population bottlenecks alter genetic diversity.
**Check:** Does a longer branch necessarily mean an organism is “more evolved”?
**Study references:** OpenStax Biology 2e; Understanding Evolution (UC Berkeley).

**Extended instruction and practical:** Compare natural selection, genetic drift, mutation and gene flow using population-level examples. Read a phylogenetic tree as a hypothesis of shared ancestry and distinguish a node from a taxon or a measure of progress. **Evidence:** interpret a tree and explain how sampling or gene choice could alter the inference. **Further study:** [Understanding Evolution — UC Berkeley](https://evolution.berkeley.edu/) and [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare selection and drift in populations of different sizes and explain how sampling changes inferred allele frequencies. Identify why a phylogenetic tree is sensitive to gene choice and model assumptions. Submit a short inference with uncertainty.

**Extended worked application:** Compare two phylogenetic trees built from different markers and identify where topology changes. Explain how sampling, model choice, convergence and horizontal gene transfer affect the inferred relationship. **Validation:** A tree is a hypothesis about ancestry, not a ladder of progress.

**Evidence:** Submit both trees, marker comparison and sampling/model limitation.

**Further practice:** Identify a marker or taxon that could resolve the topology disagreement.

**Biology review:** Phylogenetic results depend on marker selection, sampling and evolutionary model. Distinguish tree topology from a claim about direct ancestry.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 04: Microbial ecology and host interactions
**Learning outcomes:** explain microbial communities and host-microbe interactions.
**Core study:** Microbes participate in nutrient cycles and host ecosystems. Interactions range from mutualism to pathogenicity; context shapes outcomes.
**Worked application:** Analyse a conceptual food-web role for nitrogen-fixing microbes.
**Practice:** Evaluate a microbiome claim and identify whether evidence is observational or experimental.
**Check:** Why is correlation between a microbe and a disease insufficient to establish causation?
**Study references:** OpenStax Microbiology; NCBI Bookshelf.

**Extended instruction and practical:** Distinguish commensalism, mutualism, competition and pathogenic interaction, while recognising that host–microbe relationships can depend on context. Use a food-web or microbiome dataset to identify sampling bias and avoid inferring causation from association alone. **Evidence:** submit an interaction map and a critique of one dataset's limitations. **Further study:** [NCBI](https://www.ncbi.nlm.nih.gov/) and [Microbiology Society](https://microbiologysociety.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare microbiome composition with microbial function and explain why relative abundance data can be compositional. Identify confounders such as diet, environment and medication in a host–microbe association. Submit a cautious interpretation of a supplied dataset.

**Extended worked application:** Interpret a microbial community table and compare relative abundance with a growth or activity measure. Explain how nutrient availability and host environment may shift community structure. **Safety boundary:** Use published or synthetic datasets; do not culture unknown organisms.

**Evidence:** Submit the community analysis and measurement-proxy note.

**Further practice:** Compare the community profile with a negative control and discuss contamination risk.

**Biology review:** Relative-abundance data are compositional and sensitive to sequencing depth and contamination. State the data-generation method and its limitations.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 05: Immunity, infection and public health
**Learning outcomes:** compare immune mechanisms and interpret population-level prevention.
**Core study:** Innate and adaptive immunity interact. Public-health interventions require evidence, equity analysis and careful risk communication.
**Worked application:** Trace antigen recognition to clonal expansion at a conceptual level.
**Practice:** Interpret a hypothetical vaccine-effectiveness table and identify confounding.
**Check:** Distinguish individual protection from population-level impact.
**Study references:** OpenStax Microbiology; WHO public-health learning resources.

**Extended instruction and practical:** Compare innate and adaptive immunity, antigen recognition, immune memory and population-level prevention. Separate laboratory evidence, clinical evidence and public-health inference; do not use classroom activities to diagnose or prescribe treatment. **Evidence:** create a labelled immune-response sequence and interpret a public-health dataset with uncertainty. **Further study:** [WHO](https://www.who.int/) and [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Trace antigen presentation, lymphocyte activation and immune memory at a conceptual level. Compare individual protection with population-level transmission effects and state the limitations of a simple herd-immunity calculation. Submit a labelled immune sequence.

**Extended worked application:** Map an innate-to-adaptive immune response from pathogen recognition to antigen presentation and memory. Compare protective response with immunopathology and explain how vaccine evidence is measured. **Validation:** Antibody titre is not a complete measure of protection.

**Evidence:** Submit the immune-response map and evidence interpretation.

**Further practice:** Explain which immune endpoint is most relevant to the question and what it cannot establish.

**Biology review:** Immune responses vary by host, antigen and time. Distinguish immune activation, protection and pathology.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 06: Human physiology and homeostasis
**Learning outcomes:** model physiological regulation across organ systems.
**Core study:** Homeostasis maintains variables within viable ranges through sensors, control centres and effectors. Physiological systems interact rather than operate independently.
**Worked application:** Diagram negative feedback for thermoregulation.
**Practice:** Explain how respiratory and circulatory systems jointly support oxygen delivery.
**Check:** Why is homeostasis dynamic rather than a perfectly fixed state?
**Study references:** OpenStax *Anatomy and Physiology*.

**Extended instruction and practical:** Model homeostasis as feedback control, identifying sensor, integrator, effector and regulated variable. Compare negative and positive feedback and explain how a system can compensate before clinical symptoms appear. **Evidence:** diagram thermoregulation or blood-glucose regulation and predict the effect of disrupting one component. **Further study:** [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology-2e) and [NCBI Bookshelf](https://www.ncbi.nlm.nih.gov/books/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Use a feedback diagram to predict how a system responds to a perturbation and distinguish compensation from restoration. Compare short-term regulation with long-term adaptation. Submit a case analysis of one homeostatic variable and a feedback diagram.

**Extended worked application:** Use a negative-feedback model to explain blood glucose or thermoregulation. Identify sensor, integrator, effector and controlled variable, then predict the response to a disturbance. **Validation:** State physiological context and timescale; a simplified loop omits interacting controls.

**Evidence:** Submit the feedback diagram and disturbance-response explanation.

**Further practice:** Compare the feedback response at two time scales and identify a delayed effect.

**Biology review:** Physiological models simplify interacting systems. State species, age, condition and timescale before generalising a feedback response.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 07: Plant physiology and agriculture
**Learning outcomes:** connect plant transport, photosynthesis and environmental response.
**Core study:** Plant function depends on water potential, stomatal regulation, light, carbon availability and nutrient status.
**Worked application:** Explain how drought can affect stomatal conductance and carbon assimilation.
**Practice:** Design a non-destructive observational study of plant growth with controls.
**Check:** Why can fertiliser additions fail to increase yield?
**Study references:** OpenStax Biology 2e; FAO open learning resources.

**Extended instruction and practical:** Relate water potential, transpiration, stomatal control, photosynthesis and nutrient availability to plant performance. Compare a controlled experiment with field observations and identify weather, soil and cultivar as possible confounders. **Evidence:** design a low-risk plant-growth investigation with control, measurement schedule and data table. **Further study:** [FAO](https://www.fao.org/) and [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare photosynthetic rate, stomatal conductance and water-use efficiency under changing light or water availability. Identify why one measurement cannot represent whole-plant productivity. Submit a simple experiment design and a data interpretation.

**Extended worked application:** Compare plant water potential, stomatal conductance and photosynthetic response under well-watered and drought conditions. Explain the trade-off between CO₂ uptake and water loss. **Validation:** Species and environment affect the response.

**Evidence:** Submit the water-potential comparison and stomatal trade-off analysis.

**Further practice:** Identify a measurement that distinguishes stomatal limitation from nutrient or temperature stress.

**Biology review:** Plant responses depend on genotype, soil, climate and management. Avoid extrapolating one species' response to every crop or ecosystem.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 08: Ecology, conservation and climate
**Learning outcomes:** evaluate ecosystem change and conservation evidence.
**Core study:** Ecosystem responses involve species interactions, habitat connectivity, disturbance and climate. Conservation decisions include social and governance dimensions.
**Worked application:** Interpret a hypothetical species occupancy dataset with detection limitations.
**Practice:** Propose indicators for monitoring a local habitat without disturbing wildlife.
**Check:** Why does non-detection not prove absence?
**Study references:** IPBES assessments; OpenStax Biology 2e.

**Extended instruction and practical:** Interpret population, community and ecosystem measures and distinguish species richness from evenness. Evaluate conservation claims using sampling effort, habitat fragmentation, climate trends and local livelihood context. **Evidence:** analyse a biodiversity dataset and propose a conservation action with measurable indicators. **Further study:** [GBIF](https://www.gbif.org/) and [Our World in Data — Biodiversity](https://ourworldindata.org/biodiversity).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare species richness, abundance and evenness and explain why survey effort must be standardised. Identify a local habitat pressure and propose an indicator that can be measured repeatedly. Submit a conservation monitoring plan.

**Extended worked application:** Interpret a population time series and habitat map to assess a conservation question. Distinguish population size, effective population size, habitat connectivity and ecosystem function. **Validation:** One diversity index cannot establish population viability.

**Evidence:** Submit the population/habitat analysis and conservation evidence note.

**Further practice:** Propose a second population metric and explain what it adds beyond the observed count.

**Biology review:** Conservation decisions require demographic, genetic and habitat evidence. A single diversity or abundance measure is insufficient.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 09: Biotechnology and genome analysis
**Learning outcomes:** explain PCR, sequencing and responsible interpretation of genomic data.
**Core study:** Molecular tools amplify or read nucleic acids but require controls, quality assessment and careful interpretation. Genetic information has privacy and equity implications.
**Worked application:** Interpret a synthetic sequence-quality summary and identify low-confidence regions.
**Practice:** Draft an ethical data-management plan for a public reference-genome exercise.
**Check:** Why is a sequence match not automatically a clinical diagnosis?
**Study references:** NCBI training; EMBL-EBI training.

**Extended instruction and practical:** Compare PCR, sequencing, gene expression analysis and genome editing at the level of purpose, evidence and limitations. Explain why off-target effects, contamination, sample identity and ethical consent matter. **Evidence:** prepare a method-comparison table and interpret a provided sequence or expression result; no wet-lab genetic modification is authorised by this lesson. **Further study:** [NCBI](https://www.ncbi.nlm.nih.gov/) and [Ensembl](https://www.ensembl.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare PCR amplification with sequencing and gene-expression assays by the question each can answer. Identify positive, negative and no-template controls and explain how contamination can create false evidence. Submit a method decision table.

**Extended worked application:** Compare a PCR-based assay with a sequencing-based workflow for a defined genetic question. Explain primer specificity, controls, reference sequence and the difference between detecting a variant and interpreting its effect. **Safety boundary:** Use supplied or public sequence data unless a qualified, approved laboratory protocol exists.

**Evidence:** Submit the assay comparison, controls and reference-sequence record.

**Further practice:** Identify a control that detects contamination or assay inhibition.

**Biology review:** Diagnostic and genetic assays require controls, validated reference sequences and clear interpretation limits. Detection does not establish causation.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 10: Bioinformatics and reproducible analysis
**Learning outcomes:** use reference databases conceptually and document computational workflows.
**Core study:** Bioinformatics combines biological questions with data structures, algorithms and statistical inference. Database version, metadata and preprocessing affect reproducibility.
**Worked application:** Outline a BLAST-style similarity search and distinguish similarity from homology.
**Practice:** Record accession, database release, parameters and limitations for a public sequence analysis.
**Check:** Why is “similarity” not interchangeable with “homology”?
**Study references:** EMBL-EBI training; NCBI BLAST tutorials.

**Extended instruction and practical:** Document database version, accession, search parameters, reference genome and analysis software. Distinguish sequence similarity from proof of identical function and record uncertainty in annotation. **Evidence:** submit a reproducible sequence-search workflow with source identifiers and interpretation. **Further study:** [Ensembl](https://www.ensembl.org/), [UniProt](https://www.uniprot.org/) and [NCBI](https://www.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Record the exact database, accession, reference build and search parameters so another learner can reproduce the result. Compare alignment quality with biological plausibility and flag missing or low-quality sequence regions. Submit a reproducibility checklist.

**Extended worked application:** Build a reproducible bioinformatics workflow from raw sequence data through quality control, alignment, quantification and interpretation. Identify software versions, reference genome, parameters and batch effects. **Validation:** A pipeline is reproducible only when data provenance and analysis choices are preserved.

**Evidence:** Submit the workflow, version record and reproducibility checklist.

**Further practice:** Re-run the analysis with a second parameter choice and explain whether the conclusion is robust.

**Biology review:** Preserve raw data, software versions, parameters and reference files. Batch effects and annotation changes can alter downstream results.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 11: Research ethics, biosafety and evidence
**Learning outcomes:** identify ethical approval, consent, biosafety and data-integrity obligations.
**Core study:** Research involving people, animals, pathogens or genetic modification requires appropriate oversight and facilities. Student work should use simulations, public data or approved low-risk activities.
**Worked application:** Evaluate whether a proposed study needs institutional ethics review and biosafety assessment before any activity begins.
**Practice:** Write a risk/ethics checklist for a public-data project.
**Check:** Why is “educational purpose” not an exemption from safety rules?
**Study references:** WHO Laboratory Biosafety Manual; institutional ethics guidance; NCBI research integrity resources.

**Extended instruction and practical:** Assess risk before handling biological materials and distinguish biosafety containment from biosecurity. For human/animal research, address consent, privacy, welfare, ethics approval and data minimisation. **Evidence:** complete a scenario-based risk assessment and ethics checklist; no pathogen culture or unsupervised human/animal experimentation. **Further study:** [WHO Laboratory Biosafety Manual](https://www.who.int/publications/i/item/9789240011311) and [NCBI](https://www.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Work through a risk scenario by identifying agent/material, exposure route, likelihood, consequence and control. Distinguish ethical approval from biosafety approval and state when institutional supervision is mandatory. Submit a risk decision with escalation conditions.

**Extended worked application:** Review a hypothetical biological study for consent, privacy, biosafety, sample provenance and data sharing. Identify hazards and governance requirements before choosing methods. **Release gate:** Live biological work requires institutional biosafety approval, ethics review and qualified supervision.

**Evidence:** Submit the governance review, risk assessment and approval requirements.

**Further practice:** Identify who must approve the study and what incident or data-sharing controls are required.

**Biology review:** Biosafety and ethics are procedure-specific. A generic teaching note does not replace institutional review or facility approval.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 12: Integrative life-sciences investigation
**Learning outcomes:** combine biological theory, data analysis, ethics and reproducibility.
**Core study:** Strong biological conclusions match the design and data; they state uncertainty, limitations and alternative explanations.
**Worked application:** Analyse a synthetic ecology or gene-expression dataset and distinguish descriptive from causal claims.
**Practice:** Submit a proposal, data dictionary, analysis plan, ethical safeguards and reproducible report.
**Check:** Identify one source of bias and a feasible mitigation.
**Assessment:** Public-data or simulated-data project; no human/animal experimentation, pathogen culture or genetic modification.
**Study references:** NCBI; EMBL-EBI; WHO biosafety resources.

**Extended instruction and practical:** Frame a biological question, define variables and controls, choose a defensible sample and specify analysis before collecting data. Distinguish biological variation from technical error and report null or ambiguous results honestly. **Evidence:** submit a protocol, data table, analysis and limitations statement. **Further study:** [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e) and [JASP](https://jasp-stats.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Build an investigation from question to variables, sampling, control, analysis and communication. Include a plan for unexpected or null results and explain how they will be reported. Submit a protocol synopsis and an evidence-quality reflection.

**Extended worked application:** Design an integrative study linking a molecular mechanism to an organismal or ecological outcome. Specify controls, biological replicates, analysis plan and alternative explanations. **Validation:** Separate hypotheses from observed evidence and disclose limits.

**Evidence:** Submit the research design, controls and alternative hypotheses.

**Further practice:** State what additional evidence would be required before the hypothesis could be treated as a supported conclusion.

**Biology review:** The study design must match the causal or descriptive question. Separate observed association from a mechanism or intervention effect.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Arts & Humanities · Day 01: Advanced interpretation and theory
**Learning outcomes:** compare interpretive frameworks and justify a method.
**Core study:** Interpretive frameworks foreground different questions; no framework removes the need for textual, historical and material evidence.
**Worked application:** Read a short text through formalist and historical lenses, noting what each explains and overlooks.
**Practice:** Write a thesis with evidence and a plausible counter-reading.
**Check:** How does a theoretical lens shape what counts as relevant evidence?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn humanities courses.

**Extended instruction and practical:** Compare formalist, historical, feminist, postcolonial and reception-based readings without treating any lens as a substitute for evidence. Identify the claim, textual/material evidence and interpretive assumption in each reading. **Evidence:** submit a thesis-led close reading with one counter-reading and cited passages. **Further study:** [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [OpenLearn Arts and Humanities](https://www.open.edu/openlearn/history-the-arts).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Separate an interpretive claim from the evidence that supports it and identify what would count against the reading. Compare two theoretical approaches without forcing them into a false consensus. Submit an annotated passage and a counter-reading.

**Extended interpretive application:** Read a passage through two theoretical lenses and identify what each makes visible, what it assumes and what it leaves unexplained. Support each claim with precise textual evidence and a short counter-reading. **Method check:** Theory is a method for asking questions, not a label that replaces close reading.

**Evidence:** Submit the two-lens reading, textual evidence and counter-reading.

**Further practice:** Identify a passage that resists the selected theory and explain how it changes the interpretation.

**Interpretive review:** Identify the historical context and source edition for each theoretical term. Explain how a different audience or genre could change the interpretation, and state which claim is directly supported by the passage rather than by the framework.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 02: Archives, memory and historiography
**Learning outcomes:** assess archival silences, provenance and competing historical narratives.
**Core study:** Archives are shaped by institutions, preservation and power. Absence in a record is not proof an event did not occur.
**Worked application:** Compare two accounts of one event and trace differences in audience, date and source access.
**Practice:** Build a source map and identify missing voices without inventing testimony.
**Check:** What can oral testimony contribute and what limits remain?
**Study references:** UNESCO Memory of the World; OpenLearn history courses.

**Extended instruction and practical:** Record creator, date, provenance, intended audience, preservation context and access conditions for each source. Distinguish archival silence from evidence of absence and handle oral testimony with consent and contextual care. **Evidence:** submit a source provenance table and a paragraph identifying whose perspectives are missing. **Further study:** [UNESCO Memory of the World](https://www.unesco.org/en/memory-world) and [Europeana](https://www.europeana.eu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare primary and secondary sources and explain how authorship, purpose, preservation and access shape the historical record. Identify one archival silence and propose a responsible way to investigate it. Submit a provenance note and source hierarchy.

**Extended interpretive application:** Compare an archival record with a later historical account and identify authorship, audience, purpose, omission and provenance. Explain how cataloguing and preservation decisions shape what survives. **Method check:** Archival silence is not proof that an event or community did not exist.

**Evidence:** Submit the source comparison, provenance table and archive-limit note.

**Further practice:** Identify a second archive or oral source that could challenge the record and explain its own limits.

**Interpretive review:** Record who created, preserved and catalogued the archive. Explain how institutional selection and access restrictions shape the available evidence, and identify whose activity is underrepresented.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 03: Comparative literature and world texts
**Learning outcomes:** compare texts across contexts without flattening cultural differences.
**Core study:** Comparative reading attends to translation, genre, circulation, historical setting and unequal power.
**Worked application:** Compare a translated passage with its translator's note and discuss interpretive choices.
**Practice:** Prepare a comparative close reading with cited textual evidence.
**Check:** Why should a translation be treated as an interpretation?
**Study references:** OpenLearn literature; public-domain texts at Project Gutenberg.

**Extended instruction and practical:** Compare genre, voice, form, translation choices, historical circulation and unequal power relations. Avoid treating translated wording as transparent access to the original. **Evidence:** submit a comparative close reading that cites both the translation and translator/editor notes. **Further study:** [Project Gutenberg](https://www.gutenberg.org/) and [Perseus Digital Library](https://www.perseus.tufts.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare narrative voice, genre, imagery and historical context across two texts, then identify where translation changes tone or ambiguity. Submit a comparative paragraph with precise textual references and a note on translation limits.

**Extended interpretive application:** Compare two literary texts from different linguistic or cultural settings through genre, narrative voice, form and historical context. Identify a shared theme and a meaningful difference without flattening either work into a universal template. **Method check:** Translation and publication context affect comparison.

**Evidence:** Submit the comparative reading and a note on translation/context.

**Further practice:** Compare a third work or translation and explain whether the proposed theme remains meaningful.

**Interpretive review:** State the language, translation and publication context for each text. Explain whether the comparison is based on original wording, a translation or a secondary interpretation.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 04: Language, discourse and society
**Learning outcomes:** analyse language variation, discourse and language ideology.
**Core study:** Language variation is patterned and socially situated; dialect difference is not evidence of cognitive deficiency.
**Worked application:** Analyse how register and audience change a public announcement.
**Practice:** Collect no personal data; use public texts to compare framing and vocabulary.
**Check:** Distinguish descriptive linguistics from prescriptive judgement.
**Study references:** OpenLearn linguistics; Linguistic Society of America resources.

**Extended instruction and practical:** Analyse register, audience, code-switching, language ideology and institutional power without labelling dialects as deficient. Use a small ethical text sample and anonymise personal identifiers. **Evidence:** submit a discourse annotation and a reflection on positionality and sampling. **Further study:** [CNRTL](https://www.cnrtl.fr/), [WordReference](https://www.wordreference.com/) and [RFI Savoirs](https://savoirs.rfi.fr/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Annotate a short public text for register, stance, metaphor and implied audience. Explain how language choices can signal identity or institutional authority without making assumptions about an individual speaker. Submit an anonymised discourse annotation.

**Extended interpretive application:** Analyse how a social group is represented through language, register, metaphor and institutional discourse. Compare a media text with a participant or community account and explain how naming shapes public understanding. **Method check:** Distinguish description from evaluation and identify whose voice is absent.

**Evidence:** Submit the discourse analysis and representation map.

**Further practice:** Identify a term that changes meaning across audiences and explain its social effect.

**Interpretive review:** Identify who uses the discourse and who is described by it. Explain how power, register and institutional context shape the meaning of a category.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 05: Philosophy of knowledge and science
**Learning outcomes:** evaluate evidence, explanation and limits of knowledge claims.
**Core study:** Epistemology examines knowledge and justification; philosophy of science studies models, explanation, evidence and theory change.
**Worked application:** Compare falsifiability, explanatory scope and evidence for two competing claims.
**Practice:** Reconstruct an argument and identify hidden premises.
**Check:** Does a theory become true merely because it is widely accepted?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn philosophy.

**Extended instruction and practical:** Distinguish empirical evidence, logical validity, explanation and interpretation. Compare falsifiability, underdetermination and the role of background assumptions using a specific scientific case. **Evidence:** submit an argument map with premises, conclusion, counterexample and a reasoned response. **Further study:** [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [OpenLearn Philosophy](https://www.open.edu/openlearn/history-the-arts).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Reconstruct an argument as premises and conclusion, then test validity separately from truth of premises. Identify one counterexample or alternative explanation. Submit an argument map and a paragraph explaining what evidence would change your view.

**Extended interpretive application:** Compare empirical, interpretive and testimonial claims in a philosophy-of-science case. Identify what counts as evidence, how a claim could be challenged and why methods differ across disciplines. **Method check:** Avoid treating one method as suitable for every question or every claim as equally justified.

**Evidence:** Submit the claim/evidence table and methodological comparison.

**Further practice:** Propose a test or observation that could challenge the claim and state the method's limits.

**Interpretive review:** Distinguish a methodological standard from a philosophical position about knowledge. Explain why a claim's evidence should be judged in relation to the question it addresses.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 06: Ethics, aesthetics and public reasoning
**Learning outcomes:** apply ethical frameworks and analyse aesthetic judgement.
**Core study:** Ethical theories illuminate different dimensions of a dilemma. Aesthetic judgements can be reasoned while remaining sensitive to context and disagreement.
**Worked application:** Evaluate a public-art controversy through consequences, duties and care.
**Practice:** Present a reasoned position and respond fairly to a strong objection.
**Check:** Why is disagreement not the same as “anything goes”?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn ethics.

**Extended instruction and practical:** Compare consequentialist, deontological, virtue-ethical and care-based reasoning, then apply each to a public cultural or artistic decision. Separate moral judgement from factual claims and identify whose interests are represented. **Evidence:** submit a structured argument with a counterargument and response. **Further study:** [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [Internet Encyclopedia of Philosophy](https://iep.utm.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare two ethical frameworks on the same cultural-policy dilemma and identify where their assumptions differ. Include affected stakeholders and foreseeable consequences. Submit a balanced argument that acknowledges the strongest objection.

**Extended interpretive application:** Evaluate a public ethical dilemma using two normative frameworks and identify the affected parties, duties, consequences and counterarguments. Connect aesthetic judgement to formal features and historical context. **Method check:** Separate a personal preference from a reasoned public argument.

**Evidence:** Submit the ethical argument, counterargument and aesthetic analysis.

**Further practice:** Identify an affected group whose perspective is missing and explain how it could be represented ethically.

**Interpretive review:** State the ethical framework and affected parties. Explain how a reasonable counterargument could alter the recommendation without making the issue purely subjective.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 07: Visual culture and material analysis
**Learning outcomes:** analyse images and objects with attention to material, circulation and power.
**Core study:** Visual analysis includes composition, medium, patronage, display, reproduction and reception.
**Worked application:** Compare an artwork's original context with its current online circulation.
**Practice:** Produce an accessible visual analysis with alt text and image-rights notes.
**Check:** Why does provenance matter for cultural objects?
**Study references:** Smarthistory; UNESCO cultural heritage resources.

**Extended instruction and practical:** Analyse composition, scale, medium, material, patronage, display context and provenance. Do not infer artist intention or cultural meaning from an image alone; corroborate with catalogue records and scholarship. **Evidence:** submit a visual analysis using a rights-cleared image and source citation. **Further study:** [The Met Open Access](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access) and [Smithsonian Open Access](https://www.si.edu/openaccess).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Describe observable features before interpreting symbolism or intention. Verify creator, date, medium and provenance using a collection record and distinguish catalogue facts from scholarly interpretation. Submit a visual analysis with rights/attribution details.

**Extended interpretive application:** Analyse an image or object through composition, medium, scale, circulation, patronage and display context. Compare a catalogue description with the object's visible features and identify where interpretation begins. **Method check:** Do not infer intention from present-day reception alone.

**Evidence:** Submit the visual/object analysis and catalogue comparison.

**Further practice:** Compare the original display setting with the current digital or museum context.

**Interpretive review:** Record the object's catalogue identifier and provenance. Separate visible features from historical claims about maker, patronage and intended use.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 08: Music, performance and sound studies
**Learning outcomes:** analyse performance as embodied, social and time-based practice.
**Core study:** Music analysis can address rhythm, timbre, form and performance context; recordings do not capture every aspect of live practice.
**Worked application:** Compare two public-domain recordings or licensed excerpts and describe differences without claiming one is culturally superior.
**Practice:** Create a listening map with timestamps and contextual notes.
**Check:** What is lost when performance is reduced to a recording?
**Study references:** OpenLearn music; Smithsonian Folkways educational resources.

**Extended instruction and practical:** Listen for rhythm, timbre, texture, form and performance context. Distinguish score-based analysis from recorded performance and consider how recording technology changes what is heard. **Evidence:** submit a timestamped listening analysis using a lawful recording or public-domain example. **Further study:** [Sonic Visualiser](https://www.sonicvisualiser.org/) and [MuseScore](https://musescore.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare a score, performance and recording as different forms of evidence. Identify tempo, timbre, texture and production choices and explain how context changes interpretation. Submit a timestamped listening log and a short analytical claim.

**Extended interpretive application:** Compare a score, recording or performance through rhythm, timbre, structure, space and audience. Explain how recording technology changes what can be heard and what a live performance adds. **Method check:** State the version, date and medium of the evidence.

**Evidence:** Submit the performance analysis and version metadata.

**Further practice:** Compare a live performance with a recording and explain what each medium excludes.

**Interpretive review:** Identify the performance version, recording date and medium. Explain why a recording is one situated interpretation rather than a complete representation of the work.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 09: Media, rhetoric and digital publics
**Learning outcomes:** evaluate framing, platform incentives and multimodal persuasion.
**Core study:** Media messages combine language, image, sound and distribution systems. Engagement metrics do not establish accuracy or public value.
**Worked application:** Compare headlines about the same public event and identify framing differences.
**Practice:** Create a source-verification checklist for a public claim.
**Check:** Why is virality not a credibility signal?
**Study references:** UNESCO media and information literacy resources; First Draft archive materials.

**Extended instruction and practical:** Analyse claim, audience, framing, visual evidence, platform incentives and source provenance. Use lateral reading to verify an image or claim before sharing it, and distinguish persuasion from proof. **Evidence:** submit a media-analysis worksheet with two independent source checks. **Further study:** [Stanford History Education Group](https://sheg.stanford.edu/) and [Wikimedia Commons](https://commons.wikimedia.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Trace a media claim to its earliest accessible source and compare headline, image and full context. Identify emotional framing and missing evidence without assuming that all persuasion is misinformation. Submit a lateral-reading verification record.

**Extended interpretive application:** Analyse a persuasive media message for framing, evidence, emotional appeal, omission and audience targeting. Compare a headline with the underlying source and identify what the headline leaves out. **Method check:** Popularity and repetition do not establish factual accuracy.

**Evidence:** Submit the media analysis and source-verification record.

**Further practice:** Verify one claim against a primary source and explain whether the headline is fair.

**Interpretive review:** Verify the headline claim against the underlying source. Record the publication context and distinguish evidence, inference and persuasive framing.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 10: Heritage, restitution and cultural rights
**Learning outcomes:** assess heritage debates through law, ethics, community authority and provenance.
**Core study:** Cultural heritage debates involve historical acquisition, ownership, stewardship, access and living community interests.
**Worked application:** Map stakeholders and evidence in a hypothetical restitution case.
**Practice:** Draft a balanced public interpretation that distinguishes established facts from contested claims.
**Check:** Why should affected communities participate in decisions about their heritage?
**Study references:** UNESCO 1970 Convention materials; ICOM resources.

**Extended instruction and practical:** Examine provenance, acquisition history, ownership, community authority and legal/ethical claims without reducing restitution to a simple property question. Include source communities and affected stakeholders in the analysis. **Evidence:** submit a case brief with competing claims, evidence gaps and respectful engagement questions. **Further study:** [UNESCO Culture](https://www.unesco.org/en/culture) and [The Met Open Access](https://www.metmuseum.org/about-the-met/policies-and-documents/open-access).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Separate legal title, ethical legitimacy, community authority and conservation arguments. Identify the evidence needed to evaluate an object's acquisition history and avoid speaking on behalf of source communities. Submit a balanced case note.

**Extended interpretive application:** Trace an object's provenance and compare legal title, ethical claim, cultural authority and current custody. Identify gaps in the record and the stakeholders whose positions must be heard. **Method check:** Do not present a contested claim as a settled legal outcome.

**Evidence:** Submit the provenance timeline and stakeholder map.

**Further practice:** Identify a missing provenance record and explain how it could change the custody argument.

**Interpretive review:** Separate legal title, cultural authority and ethical claim. Mark provenance gaps and represent stakeholder positions without implying a settled outcome.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 11: Creative research and public scholarship
**Learning outcomes:** combine research, creative practice and accessible communication.
**Core study:** Practice-led research documents process and reflection; public scholarship adapts form without weakening evidence.
**Worked application:** Turn a researched question into a small exhibition, podcast outline or annotated digital essay.
**Practice:** Include citations, rights clearance, accessibility and audience rationale.
**Check:** How can creative form change interpretation?
**Study references:** OpenLearn; Humanities Commons.

**Extended instruction and practical:** Treat creative work as a research process: define a question, document sources, explain methods and reflect on audience. Distinguish inspiration from appropriation and obtain permission where required. **Evidence:** submit a small creative artefact with process notes, source log and public-facing explanation. **Further study:** [OpenLearn Arts and Humanities](https://www.open.edu/openlearn/history-the-arts) and [Inkscape](https://inkscape.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Document the research question, source material, creative decisions and revision history behind an artefact. Explain how permission, attribution and cultural context affect reuse. Submit a process log and a short public-facing interpretation.

**Extended interpretive application:** Develop a public humanities output such as a short exhibit, podcast or digital story. Define audience, source permissions, accessibility and review process, then explain how the output preserves scholarly nuance. **Method check:** Public communication should not exaggerate certainty.

**Evidence:** Submit the public output plan, permissions and accessibility checklist.

**Further practice:** Explain how a community reviewer could correct or contest the output.

**Interpretive review:** Obtain permission for images, recordings and quotations. Explain how accessibility and community review influence the final public output.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 12: Humanities capstone studio
**Learning outcomes:** produce a sourced, ethical and accessible interpretation.
**Core study:** A strong humanities project makes a bounded claim, explains method, cites primary and secondary evidence, addresses counter-interpretations and respects rights.
**Worked application:** Prepare an exhibit label and longer research note from the same evidence base.
**Practice:** Submit a research dossier, annotated bibliography, prototype and reflective revision log.
**Check:** Identify the strongest counter-reading and how your evidence responds.
**Assessment:** Public-facing humanities portfolio with citation, consent and rights audit.
**Study references:** Humanities Commons; UNESCO; Stanford Encyclopedia of Philosophy.

**Extended instruction and practical:** Develop a research question that can be answered with accessible primary and secondary sources. Plan a claim-evidence structure, bibliography, ethical considerations and revision schedule before drafting. **Evidence:** submit a proposal, annotated bibliography and a sample analytical section. **Further study:** [Zotero](https://www.zotero.org/) and [DOAB](https://www.doabooks.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Narrow the topic to a question that can be answered with accessible sources in the available time. Draft a provisional thesis, outline counterarguments and schedule feedback and revision. Submit a proposal and annotated bibliography.

**Extended interpretive application:** Formulate a bounded humanities question, select a source set and defend an interpretive method. Present a claim, evidence chain, alternative reading and public-facing output. **Method check:** Disclose rights, privacy, translation and access limits.

**Evidence:** Submit the research question, source log and public-facing output.

**Further practice:** State one conclusion that remains provisional because the source set is incomplete.

**Interpretive review:** State the research scope and identify which sources were not accessible. Do not claim archival or community consultation that did not occur.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Social Sciences · Day 01: Research design and causal questions
**Learning outcomes:** distinguish descriptive, associational and causal questions.
**Core study:** Design begins with a question, unit of analysis, target population and estimand. Causal claims require explicit assumptions and defensible comparison.
**Worked application:** Convert “does transport improve attendance?” into a measurable population, intervention and outcome.
**Practice:** Draw a causal diagram and identify plausible confounders.
**Check:** Why does controlling for every available variable sometimes introduce bias?
**Study references:** OpenStax *Research Methods in Psychology*; World Bank DIME resources.

**Extended instruction and practical:** Define unit of analysis, target population, treatment/exposure, outcome and estimand before choosing a method. Draw a causal diagram and identify confounders, mediators and colliders rather than adding every available variable to a regression. **Evidence:** submit a one-page research design for a Ghana-relevant policy question. **Further study:** [World Bank DIME](https://www.worldbank.org/en/research/dime) and [OpenIntro Statistics](https://www.openintro.org/book/os/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Distinguish a descriptive estimate from a causal effect and state the counterfactual needed for the latter. Identify the target population and time horizon before choosing a design. Submit a research question and causal diagram.

**Extended worked application:** Define a causal question with treatment, outcome, unit and time horizon. Draw a directed acyclic graph and identify confounders, mediators and colliders. Explain which estimand is being targeted and what unobserved counterfactual is required. **Method check:** A correlation or before/after change is not automatically a causal effect.

**Evidence:** Submit the causal graph, estimand and identification assumptions.

**Further practice:** Identify a plausible unmeasured confounder and explain how it could change the estimated direction or size of effect.

**Research quality review:** State whether the question is descriptive, explanatory, causal or normative. Each requires a different evidence standard. Identify the target population, time horizon and plausible alternative explanations before interpreting the result.

**Further review:** Identify one additional data source that could test the proposed explanation and explain its independence and limitations.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 02: Sampling and measurement
**Learning outcomes:** evaluate sampling frames, nonresponse and construct validity.
**Core study:** Measures operationalise constructs but may omit important dimensions. Sampling and response processes shape generalisability.
**Worked application:** Compare simple random, stratified and cluster sampling for a multi-region household study.
**Practice:** Draft a survey item and identify leading wording and response burden.
**Check:** Why can a very large convenience sample be biased?
**Study references:** OpenIntro Statistics; World Bank survey methods resources.

**Extended instruction and practical:** Compare probability and non-probability sampling, frame coverage, nonresponse and weighting. Assess whether an indicator measures the intended construct and whether respondents interpret the question consistently. **Evidence:** draft a short questionnaire, sampling plan and measurement-validity note. **Further study:** [Ghana Statistical Service](https://statsghana.gov.gh/) and [OpenIntro Statistics](https://www.openintro.org/book/os/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare sampling error with non-sampling error and explain why weighting cannot repair every form of bias. Pilot a survey item for ambiguity and response burden. Submit a revised question and a sampling limitation note.

**Extended worked application:** Design a sample for a defined population and compare probability, stratified and purposive approaches. Calculate a weighted estimate from a small dataset and explain coverage, non-response and design effects. **Method check:** State the sampling frame, unit and field period; a large convenience sample is not automatically representative.

**Evidence:** Submit the sampling design, weighted estimate and non-response note.

**Further practice:** Identify a group missing from the sampling frame and explain how its absence changes the target population.

**Research quality review:** Explain how the sampling frame was built and which groups may be systematically missing. Report the selection process and do not imply population representativeness without a defensible probability design or explicit adjustment assumptions.

**Further review:** Compare the estimate with a second sampling strategy and explain which population claim remains defensible.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 03: Regression and statistical inference
**Learning outcomes:** interpret regression coefficients, uncertainty and model diagnostics.
**Core study:** Regression describes conditional relationships under model assumptions. Omitted variables, measurement error and selection threaten interpretation.
**Worked application:** Interpret a slope in a model with units and a defined reference group.
**Practice:** Inspect residual plots and explain one violation and its consequence.
**Check:** Does statistical significance imply policy importance?
**Study references:** OpenIntro Statistics; UCLA IDRE regression resources.

**Extended instruction and practical:** Interpret coefficients in units and with a defined reference group; inspect residuals, leverage and heteroskedasticity. Explain why a regression coefficient is not automatically a causal effect. **Evidence:** submit a reproducible model summary and diagnostic plots using a public dataset. **Further study:** [R Project](https://www.r-project.org/) and [UCLA IDRE](https://stats.oarc.ucla.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Interpret a coefficient with units, reference category and uncertainty. Compare statistical significance with effect size and policy relevance, then identify a plausible omitted variable. Submit a model interpretation and a diagnostic limitation.

**Extended worked application:** Interpret a regression coefficient with units and a stated reference category. Compare a model with and without a plausible confounder and inspect residuals, multicollinearity and influential observations. **Method check:** Statistical significance does not establish causation or practical importance.

**Evidence:** Submit the regression interpretation, diagnostic table and confounding discussion.

**Further practice:** Re-estimate with a second defensible specification and explain whether the substantive conclusion changes.

**Research quality review:** Explain the model's functional form, unit of analysis and uncertainty estimator. Identify omitted-variable risk and distinguish a conditional association from a causal effect.

**Further review:** Refit with a justified alternative specification and explain whether the substantive interpretation changes.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 04: Qualitative methods and mixed methods
**Learning outcomes:** compare interviews, observation, document analysis and mixed-method designs.
**Core study:** Qualitative methods examine meaning and process; rigour includes transparent sampling, reflexivity, coding decisions and ethical care.
**Worked application:** Build a codebook from a short public document and record an ambiguous coding decision.
**Practice:** Design an interview guide without collecting sensitive data or recruiting participants without approval.
**Check:** What is the role of reflexivity?
**Study references:** SAGE Research Methods open resources; OpenLearn social science.

**Extended instruction and practical:** Compare interviews, focus groups, observation and document analysis by question, sampling and researcher role. Explain coding, reflexivity, saturation debates and how qualitative and quantitative evidence can be integrated without forcing agreement. **Evidence:** prepare a mock coding framework and a mixed-methods joint display. **Further study:** [SAGE Research Methods](https://methods.sagepub.com/) and [OpenLearn](https://www.open.edu/openlearn/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Explain how researcher positionality affects access, questioning and interpretation. Compare thematic coding with a priori coding and identify how a negative case can refine a theme. Submit a reflexive memo and a small codebook.

**Extended worked application:** Develop an interview guide and a thematic coding frame, then compare qualitative themes with a survey pattern. Explain how researcher position, sample selection and timing affect interpretation. **Ethics boundary:** Real human-participant work requires appropriate review, consent and privacy protection.

**Evidence:** Submit the interview guide, codebook and ethics plan.

**Further practice:** Identify a negative case that challenges the emerging theme and explain how the codebook should respond.

**Research quality review:** Preserve the difference between participant testimony, observation and researcher interpretation. Explain consent, confidentiality and the risk of identifying a participant through contextual details.

**Further review:** Identify one confidentiality risk and explain how the reporting format can reduce it without erasing the finding.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 05: Sociology, inequality and institutions
**Learning outcomes:** analyse social stratification and institutional mechanisms.
**Core study:** Inequality is multidimensional and produced through interacting institutions, policies and histories. Avoid treating group averages as individual traits.
**Worked application:** Map mechanisms connecting school resources, geography and educational outcomes.
**Practice:** Critique an aggregate statistic and propose a disaggregated but privacy-safe analysis.
**Check:** Explain ecological fallacy.
**Study references:** OpenStax *Introduction to Sociology 3e*; World Inequality Database.

**Extended instruction and practical:** Distinguish individual-level explanations from structural and institutional accounts of inequality. Examine how class, gender, ethnicity, disability, place and policy interact without assuming a single causal pathway. **Evidence:** submit a concept map and an evidence-based short essay using official statistics. **Further study:** [LSE Sociology](https://www.lse.ac.uk/study-at-lse/undergraduate/bsc-sociology) and [Ghana Statistical Service](https://statsghana.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare individual, organisational and structural explanations for an observed inequality. Identify how institutional rules and resource distribution can create unequal outcomes even without explicit discriminatory intent. Submit an evidence-based case note.

**Extended worked application:** Compare two explanations of inequality using class, gender, education and institutional access. Identify how group averages can hide intersectional variation and explain the risk of ecological inference. **Method check:** Categories are constructed and context-dependent.

**Evidence:** Submit the inequality comparison and category/denominator notes.

**Further practice:** Compare the group average with a within-group distribution and explain what becomes visible.

**Research quality review:** State how social categories were defined and measured. Explain how intersectional variation, changing identities and missing categories affect the interpretation.

**Further review:** Compare two category definitions and explain how each changes the visibility of inequality.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 06: Economics and public policy
**Learning outcomes:** apply incentives, opportunity cost and market-failure concepts.
**Core study:** Economic models clarify trade-offs but depend on assumptions. Externalities, information asymmetry and public goods can motivate policy intervention.
**Worked application:** Diagram a negative externality and compare tax, regulation and information approaches.
**Practice:** Identify distributional effects and implementation constraints of a proposed policy.
**Check:** Why does efficiency not settle every equity question?
**Study references:** OpenStax *Principles of Economics 3e*; CORE Econ.

**Extended instruction and practical:** Identify incentives, externalities, public goods, information asymmetry and distributional effects in a policy intervention. Distinguish efficiency from equity and identify who bears costs and who receives benefits. **Evidence:** submit a policy option table with assumptions and a simple welfare analysis. **Further study:** [World Bank Open Data](https://data.worldbank.org/) and [OpenStax Economics](https://openstax.org/subjects/social-sciences).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Identify the relevant market failure or distributional concern and compare policy instruments by incentives, administrative burden and unintended effects. Submit a policy comparison table with beneficiaries, costs and implementation risks.

**Extended worked application:** Build a policy scenario using supply, demand, public goods or externalities. Compare the intended benefit with distributional effects and identify who bears costs under the policy. **Method check:** A model's assumptions about information, incentives and institutions must be stated.

**Evidence:** Submit the policy model, distributional table and assumption register.

**Further practice:** Identify an externality or information problem not represented in the model and explain its effect.

**Research quality review:** Identify the assumptions about information, incentives and institutions. Explain how distributional outcomes differ across stakeholders and why a model may not describe the full policy context.

**Further review:** Identify an externality or institutional constraint that could reverse the model's predicted outcome.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 07: Political institutions and governance
**Learning outcomes:** compare institutions, accountability and collective-action problems.
**Core study:** Governance includes formal rules and informal practices. Institutional comparisons require attention to historical and contextual differences.
**Worked application:** Map accountability relationships in a local public-service delivery chain.
**Practice:** Analyse a public policy document and distinguish stated objectives from implementation evidence.
**Check:** Why is a written policy not proof of effective implementation?
**Study references:** OpenStax *American Government* (conceptual use only); International IDEA resources.

**Extended instruction and practical:** Compare formal rules with informal institutions and examine accountability, representation, state capacity and legitimacy. Use primary legal/policy sources and distinguish descriptive institutional analysis from normative judgement. **Evidence:** prepare a comparative governance brief with cited primary documents. **Further study:** [LSE](https://www.lse.ac.uk/) and [World Bank Governance](https://www.worldbank.org/en/publication/worldwide-governance-indicators).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Trace how formal authority, informal networks and enforcement shape an institutional outcome. Compare constitutional or statutory rules with observed implementation using primary sources. Submit a short institutional analysis and a counterargument.

**Extended worked application:** Map formal authority, informal influence and accountability in a public institution. Compare a constitutional rule with evidence of actual implementation and identify where discretion enters. **Method check:** Written rules alone do not establish how power operates.

**Evidence:** Submit the power map and formal/informal authority comparison.

**Further practice:** Identify one informal actor or resource flow that could alter the implementation.

**Research quality review:** Distinguish formal authority from implementation power. Identify which decision record, budget or accountability mechanism supports the conclusion.

**Further review:** Identify a decision or budget record that could challenge the assumed power map.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 08: Psychology and behavioural evidence
**Learning outcomes:** evaluate behavioural claims and research designs.
**Core study:** Psychological findings depend on sampling, measurement, replication and context. Avoid generalising narrow samples to all populations.
**Worked application:** Critique a hypothetical experiment for demand characteristics and selection.
**Practice:** Propose a preregistered, low-risk analysis of an existing public dataset.
**Check:** What does replication add to confidence in a finding?
**Study references:** OpenStax *Psychology 2e*; Psychological Science Accelerator resources.

**Extended instruction and practical:** Distinguish experimental, observational and correlational evidence and identify demand characteristics, sampling bias and measurement reliability. Avoid turning group-level findings into diagnoses of individuals. **Evidence:** critique a published behavioural study using a structured validity checklist. **Further study:** [OpenStax Psychology](https://openstax.org/details/books/psychology-2e) and [PsyArXiv](https://psyarxiv.com/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Distinguish reliability, construct validity and external validity in a behavioural study. Identify whether the sample and context support generalisation beyond the study. Submit a structured critique and one replication question.

**Extended worked application:** Interpret a behavioural experiment or survey and distinguish descriptive patterns from causal claims. Explain demand characteristics, selection, measurement and cultural context. **Method check:** Avoid generalising a small convenience sample to all people.

**Evidence:** Submit the behavioural evidence summary and generalisation limits.

**Further practice:** Propose a replication in a different population and explain which assumptions may not transfer.

**Research quality review:** State the study population, instrument and context. Behavioural findings from one sample should not be generalised to all cultures or institutions without replication.

**Further review:** Propose a replication in a different setting and state what would need to remain comparable.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 09: Human geography and spatial analysis
**Learning outcomes:** interpret spatial patterns and geographic data limitations.
**Core study:** Spatial data reflect boundaries, scale, mobility and uneven measurement. Maps can create misleading impressions through classification and denominator choices.
**Worked application:** Compare rates and counts on a choropleth map and explain the difference.
**Practice:** Design a privacy-safe map using aggregated public data.
**Check:** What is the modifiable areal unit problem?
**Study references:** QGIS Training Manual; WorldPop data documentation.

**Extended instruction and practical:** Interpret scale, spatial autocorrelation, boundary effects and the modifiable areal unit problem. Explain why maps can mislead when denominators, projections or geographic units differ. **Evidence:** create a QGIS map using a public dataset and add a note on spatial limitations. **Further study:** [QGIS](https://qgis.org/) and [World Bank Data](https://data.worldbank.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare raw counts with population-standardised rates and explain how map classification can alter visual impressions. State projection, boundary and missing-data limitations. Submit a map caption that prevents a misleading interpretation.

**Extended worked application:** Compare spatial patterns using a choropleth or point map and explain the effect of geographic unit choice. Identify a plausible spatial confounder and distinguish correlation from neighbourhood-level causation. **Method check:** Aggregation can hide local variation and create ecological fallacy.

**Evidence:** Submit the spatial map and geographic-unit interpretation.

**Further practice:** Re-map the data using a different geographic unit and explain the change in pattern.

**Research quality review:** State the geographic unit and check whether aggregation creates an ecological inference risk. Compare the map with a non-spatial source where possible.

**Further review:** Re-map the data with a second geographic unit and explain which conclusions are robust.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 10: Development, environment and global systems
**Learning outcomes:** analyse development indicators and environmental justice.
**Core study:** Composite indicators hide weighting choices. Development is multidimensional and environmental costs/benefits are unevenly distributed.
**Worked application:** Compare GDP per capita with health and education indicators for a cautious interpretation.
**Practice:** Create an indicator dashboard and explain missingness and comparability limits.
**Check:** Why is GDP not a complete welfare measure?
**Study references:** UNDP Human Development Reports; World Bank Open Data.

**Extended instruction and practical:** Compare economic, social and environmental indicators and examine trade-offs across time and population groups. Check source definitions, base years and missing data before drawing a trend. **Evidence:** submit a Ghana-focused indicator brief with a chart and data provenance. **Further study:** [Our World in Data](https://ourworldindata.org/) and [Ghana Statistical Service](https://statsghana.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare national averages with regional and household-level distributions. Explain how a development indicator's definition and collection method affect cross-country comparison. Submit a chart with metadata and a short data-quality note.

**Extended worked application:** Compare development indicators across two regions and identify the data source, denominator and time period. Explain how environment, infrastructure and institutional capacity interact. **Method check:** A single composite index cannot capture every dimension of wellbeing.

**Evidence:** Submit the indicator comparison and data-source statement.

**Further practice:** Compare the index with a non-composite measure and explain what the composite hides.

**Research quality review:** Cite the data source, collection period and indicator definition. Composite indices depend on weights and missing-data choices that should be visible.

**Further review:** Test whether the ranking changes under a different defensible weighting scheme.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 11: Ethics, privacy and policy evaluation
**Learning outcomes:** protect participants and evaluate policy evidence.
**Core study:** Consent, confidentiality, minimisation, secure storage and equitable treatment matter. Evaluation design must consider spillovers and unintended effects.
**Worked application:** Assess privacy risk in a small-area dataset and propose aggregation or suppression.
**Practice:** Draft an ethics protocol for public-data analysis and a theory of change.
**Check:** Why can de-identified data still carry re-identification risk?
**Study references:** Belmont Report; UK Data Service ethics resources; World Bank DIME.

**Extended instruction and practical:** Apply informed consent, confidentiality, data minimisation and harm reduction to a proposed study. Separate monitoring from causal evaluation and explain when a comparison group or counterfactual is needed. **Evidence:** submit an ethics checklist and a policy-evaluation logic model. **Further study:** [World Bank DIME](https://www.worldbank.org/en/research/dime) and [UK Data Service](https://ukdataservice.ac.uk/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Identify direct and indirect identifiers in a dataset and assess re-identification risk. Distinguish consent to participate from permission for future data reuse. Submit a data-management plan and an evaluation ethics checklist.

**Extended worked application:** Review a hypothetical study for consent, privacy, re-identification and data retention. Build a theory of change for a policy intervention and identify an evaluation design. **Release gate:** Real participant data require appropriate ethics review and data governance.

**Evidence:** Submit the privacy review, theory of change and evaluation plan.

**Further practice:** Identify one indirect identifier and propose a privacy-preserving aggregation.

**Research quality review:** Human-participant data require purpose limitation, access controls, retention rules and appropriate consent. De-identification does not eliminate every re-identification risk.

**Further review:** Identify an indirect identifier and propose aggregation or access controls.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 12: Evidence-to-policy capstone
**Learning outcomes:** produce a transparent research brief with proportionate recommendations.
**Core study:** A policy brief should separate evidence, uncertainty, values and recommendation; state who benefits, who bears costs and what would change the conclusion.
**Worked application:** Convert a regression or qualitative finding into a bounded recommendation with implementation assumptions.
**Practice:** Submit a reproducible analysis plan, evidence table, equity review and two-page brief using public or synthetic data.
**Check:** State the strongest alternative explanation and a follow-up evaluation.
**Assessment:** Research and policy portfolio; no unapproved human-subject recruitment.
**Study references:** World Bank DIME; UNDP; OpenIntro Statistics.

**Extended instruction and practical:** Translate an empirical finding into a policy recommendation while stating uncertainty, feasibility, distributional impact and implementation risks. Identify what additional evidence would change the recommendation. **Evidence:** submit a two-page policy brief, a chart and a source appendix. **Further study:** [World Bank Open Data](https://data.worldbank.org/) and [Ghana Statistical Service](https://statsghana.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Make the recommendation conditional on evidence strength and implementation capacity. Identify a monitoring indicator, an unintended consequence and a trigger for policy revision. Submit a policy brief with a one-paragraph uncertainty statement.

**Extended worked application:** Convert a policy question into an evidence-to-decision brief. Present descriptive findings, a causal or interpretive claim, stakeholder impacts, alternative explanations and a proportionate recommendation. **Method check:** State what the evidence cannot establish.

**Evidence:** Submit the evidence-to-decision brief and uncertainty statement.

**Further practice:** State a decision threshold and explain what new evidence would justify changing the recommendation.

**Research quality review:** Separate empirical findings from value judgements and recommendations. State the evidence threshold that would justify a policy change.

**Further review:** State one recommendation that should remain provisional until the causal evidence improves.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Business & Management · Day 01: Financial statements and accounting analysis
**Learning outcomes:** interpret income statements, balance sheets and cash-flow statements.
**Core study:** Accrual profit differs from cash. Accounting policies, estimates and reporting periods shape interpretation.
**Worked application:** Trace a credit sale through revenue, receivables and later cash collection.
**Practice:** Calculate working capital and identify one liquidity warning from a synthetic set of statements.
**Check:** How can profit rise while operating cash falls?
**Study references:** OpenStax *Principles of Accounting*; IFRS educational materials.

**Extended instruction and practical:** Link the income statement, balance sheet and cash-flow statement and explain how accrual accounting creates timing differences. Compare liquidity, profitability and leverage ratios without treating any one ratio as a complete diagnosis. **Evidence:** analyse a synthetic Ghanaian SME statement and identify two questions requiring notes/disclosures. **Further study:** [OpenStax Principles of Accounting](https://openstax.org/details/books/principles-financial-accounting) and [IFRS](https://www.ifrs.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Trace one transaction through the accounting equation and explain its effects on profit, assets and cash. Compare accrual and cash-basis interpretations and inspect notes before drawing a conclusion. Submit a reconciled mini-case and a question for management.

**Extended worked application:** Trace a credit sale, supplier invoice and depreciation adjustment through journals and the three financial statements. Explain why accrual profit and cash flow differ and how working capital changes the liquidity picture. **Control check:** Keep the accounting equation balanced and state the reporting period.

**Evidence:** Submit the journal entries, statement effects and working-capital explanation.

**Further practice:** Reconcile net profit to operating cash flow using non-cash adjustments and working-capital movements.

**Business review:** Check that recognition, measurement and disclosure follow the stated accounting framework. Preserve source documents and explain estimates that materially affect reported performance.

**Further analysis:** Identify one accounting estimate that could materially change the result and explain the supporting evidence required.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 02: Managerial accounting and decisions
**Learning outcomes:** use contribution margin, break-even and relevant-cost reasoning.
**Core study:** Decision models separate fixed and variable costs within a relevant range. Sunk costs should not determine forward-looking choices.
**Worked application:** Break-even quantity equals fixed cost divided by contribution per unit under stated assumptions.
**Practice:** Compare make-or-buy alternatives and identify omitted qualitative factors.
**Check:** Why can average cost mislead a short-run decision?
**Study references:** OpenStax managerial accounting; MIT OCW management accounting.

**Extended instruction and practical:** Separate relevant from sunk costs and distinguish contribution margin, break-even volume and margin of safety. State the relevant range and qualitative constraints before recommending make-or-buy or product-mix decisions. **Evidence:** submit a decision worksheet with sensitivity to price, variable cost and demand. **Further study:** [OpenStax Managerial Accounting](https://openstax.org/details/books/principles-managerial-accounting).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Identify avoidable and unavoidable costs for a short-run decision and explain why allocated fixed overhead may be irrelevant. Test the recommendation under a demand or capacity change. Submit a decision memo with quantitative and qualitative factors.

**Extended worked application:** Separate fixed, variable and mixed costs for a product line. Calculate contribution margin and break-even volume, then test a special order under spare-capacity and constrained-capacity cases. **Decision check:** Identify avoidable, sunk and opportunity costs rather than allocating every overhead to the decision.

**Evidence:** Submit contribution and break-even calculations with both capacity scenarios.

**Further practice:** Identify which costs change in the long run and explain how capacity constraints affect the decision.

**Business review:** State the relevant cost range and capacity assumption. A short-run contribution decision should not be presented as a complete long-run pricing policy.

**Further analysis:** Compare the special-order decision with a long-run capacity decision and explain how fixed costs change relevance.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 03: Corporate finance and investment appraisal
**Learning outcomes:** explain time value of money, NPV and risk.
**Core study:** Discounted cash flow compares cash flows at a common valuation date. Forecast uncertainty and discount-rate assumptions matter.
**Worked application:** Calculate a simple NPV from a small set of hypothetical cash flows and a stated discount rate.
**Practice:** Sensitivity-test the NPV to lower revenue and higher cost assumptions.
**Check:** Why is a positive NPV not a guarantee of realised returns?
**Study references:** OpenStax *Principles of Finance*; Corporate Finance Institute free concepts.

**Extended instruction and practical:** Compare net present value, internal rate of return and payback while explaining why NPV is generally the clearest value-add measure under consistent assumptions. Test cash-flow, discount-rate and project-life uncertainty. **Evidence:** submit a spreadsheet with transparent formulas and a sensitivity table. **Further study:** [OpenStax Principles of Finance](https://openstax.org/details/books/principles-finance) and [Bank of Ghana](https://www.bog.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare nominal and real cash flows and ensure the discount rate is consistent with the cash-flow basis. Explain how working capital and terminal assumptions affect NPV. Submit a model audit checklist and downside scenario.

**Extended worked application:** Build a flexible budget and compare actual with budgeted results. Separate price, volume and efficiency variances and explain why a favourable cost variance may result from underinvestment or lower quality. **Control check:** Distinguish controllable and uncontrollable factors.

**Evidence:** Submit the flexible budget, variance bridge and quality-risk note.

**Further practice:** Add a non-financial indicator that prevents the variance target from undermining service quality.

**Business review:** Separate price, volume, mix and efficiency effects. Explain how incentive design could encourage cost shifting or reduced quality.

**Further analysis:** Propose a balanced performance measure that would reveal quality or service damage hidden by the cost variance.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 04: Marketing research and customer insight
**Learning outcomes:** design ethical customer research and distinguish stated preference from behaviour.
**Core study:** Segmentation and positioning require evidence. Surveys, interviews and behavioural data each have biases and limits.
**Worked application:** Draft a problem interview guide that asks about past behaviour rather than leading respondents.
**Practice:** Create a segment hypothesis and specify evidence that would falsify it.
**Check:** Why are compliments not equivalent to willingness to pay?
**Study references:** OpenStax *Principles of Marketing*; Strategyzer free resources.

**Extended instruction and practical:** Distinguish market size, target segment, positioning and customer insight. Design research questions that reduce leading wording and separate stated preference from observed behaviour. **Evidence:** submit a customer interview guide, sampling note and a one-page insight summary. **Further study:** [OpenStax Principles of Marketing](https://openstax.org/details/books/principles-marketing) and [Google Trends](https://trends.google.com/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Separate exploratory research from measurement and causal testing. Identify selection bias in online surveys and compare stated purchase intent with observed behaviour. Submit a research design with a clear target segment and limitation.

**Extended worked application:** Use supply and demand curves to explain a market shock and calculate the direction of price and quantity changes. Compare elasticity across two products and explain the revenue effect. **Model check:** State the market boundary and assumptions about substitutes and time.

**Evidence:** Submit the market-shock diagram, elasticity calculation and assumptions.

**Further practice:** Identify a substitute and explain how its availability changes elasticity over time.

**Business review:** Define the market and time horizon before interpreting elasticity. A short-run response may differ from a long-run response as substitutes emerge.

**Further analysis:** Identify a substitute or time horizon that could reverse the demand response.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 05: Operations and process improvement
**Learning outcomes:** model process flow, capacity and bottlenecks.
**Core study:** Throughput is constrained by bottlenecks; local efficiency improvements can worsen overall flow if they shift queues.
**Worked application:** Calculate throughput for a three-stage process and identify the limiting stage.
**Practice:** Map a service process and propose a measurable improvement with a balancing metric.
**Check:** Why should quality and safety be balancing measures?
**Study references:** OpenStax *Principles of Management*; MIT OCW operations management.

**Extended instruction and practical:** Map a process from customer request to delivery and calculate throughput, cycle time and bottleneck capacity. Distinguish local utilisation from whole-system performance; improving a non-bottleneck step may not increase output. **Evidence:** submit a process map, baseline measures and one testable improvement. **Further study:** [OpenStax Principles of Management](https://openstax.org/details/books/principles-management).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Calculate capacity at each process step and identify the bottleneck under current demand. Explain why adding capacity elsewhere may increase work-in-progress without improving delivery. Submit a before/after process map and test metric.

**Extended worked application:** Compare competition, monopolistic competition, oligopoly and monopoly using entry barriers, product differentiation and strategic interdependence. Explain how regulation or technology may change the market structure. **Model check:** Define the product and geographic market.

**Evidence:** Submit the market-structure comparison and market-boundary statement.

**Further practice:** Compare the market under a new regulatory or technological condition.

**Business review:** Market labels are simplified analytical tools. Explain the geographic and product boundaries and any regulation or platform effects.

**Further analysis:** Explain how a new entrant or regulatory change could alter the market boundary.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 06: Supply chains and procurement
**Learning outcomes:** evaluate suppliers, inventory and resilience.
**Core study:** Supply chains trade off cost, lead time, quality, resilience and environmental impact. Procurement requires transparent criteria and conflict-of-interest controls.
**Worked application:** Compare reorder-point scenarios using demand and lead-time assumptions.
**Practice:** Build a supplier scorecard and stress-test a single-source disruption.
**Check:** Why is lowest unit price not always lowest total cost?
**Study references:** OpenLearn supply chain management; World Bank procurement framework.

**Extended instruction and practical:** Compare lead time, demand variability, inventory cost, supplier concentration and service level. Use a simple reorder-point model and explain why safety stock depends on uncertainty and target service. **Evidence:** submit a supplier scorecard and a small inventory policy calculation. **Further study:** [OpenStax Principles of Management](https://openstax.org/details/books/principles-management) and [World Bank Logistics](https://lpi.worldbank.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare supplier price with total cost of ownership, including quality, lead time, reliability and currency risk. Identify ethical sourcing and continuity concerns. Submit a supplier evaluation matrix with a contingency option.

**Extended worked application:** Interpret inflation, interest rates, exchange rates and unemployment indicators for a business decision. Compare nominal revenue with real purchasing power and explain how policy changes may affect demand and financing. **Data check:** State dates, units and sources.

**Evidence:** Submit the macro indicator summary with dates, units and real/nominal comparison.

**Further practice:** Compare the same macro indicator across two periods and explain the policy context.

**Business review:** Use current, dated macroeconomic sources and distinguish nominal from real values. Avoid attributing every business outcome to one macro indicator.

**Further analysis:** Compare a second macro data source and explain any difference in revision or definition.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 07: Strategy and competitive analysis
**Learning outcomes:** assess industry structure, capabilities and strategic fit.
**Core study:** Frameworks organise inquiry but do not replace evidence. Competitive advantage depends on capabilities and context, not slogans.
**Worked application:** Apply a value-chain analysis to a small service organisation.
**Practice:** Compare two strategic options with explicit assumptions and execution risks.
**Check:** What evidence would disconfirm a proposed competitive advantage?
**Study references:** OpenStax *Principles of Management*; OpenLearn strategy.

**Extended instruction and practical:** Analyse industry structure, resources, capabilities, value chain and stakeholder context. Distinguish a sustainable advantage from a temporary tactic and test the strategy against competitor response and implementation capacity. **Evidence:** submit a strategy canvas and a one-page recommendation with assumptions. **Further study:** [OpenStax Principles of Management](https://openstax.org/details/books/principles-management) and [Wharton](https://undergrad.wharton.upenn.edu/academics/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Distinguish resources, capabilities and activities and test whether they create value that competitors cannot easily replicate. Include customer evidence and implementation constraints. Submit a strategy recommendation with one plausible competitor response.

**Extended worked application:** Segment a market using needs, behaviour and context, then develop a value proposition for one target group. Compare acquisition cost, contribution margin and retention assumptions. **Ethics check:** Avoid sensitive profiling and unsupported stereotypes.

**Evidence:** Submit the segment definition, value proposition and unit-economics assumptions.

**Further practice:** Compare the target group with an adjacent segment and explain why the value proposition may not transfer.

**Business review:** Define the segment using proportionate evidence and avoid sensitive profiling. Check whether the value proposition is viable after service and retention costs.

**Further analysis:** Identify one retention or service cost that changes the economics of the target segment.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 08: People management and organisational behaviour
**Learning outcomes:** analyse motivation, teams, performance and organisational culture.
**Core study:** Management practices interact with incentives, power, job design and psychological safety. Avoid universal claims from narrow studies.
**Worked application:** Diagnose a team coordination failure using role clarity, information flow and incentives.
**Practice:** Design a fair performance-feedback process with an appeal route.
**Check:** Why can individual incentives undermine team outcomes?
**Study references:** OpenStax *Organizational Behavior*; CIPD open resources.

**Extended instruction and practical:** Compare motivation, job design, team dynamics, organisational culture and performance feedback. Address fairness, inclusion, power and worker wellbeing rather than reducing management to output targets. **Evidence:** prepare a case analysis and a fair performance-feedback plan. **Further study:** [OpenStax Organizational Behavior](https://openstax.org/details/books/organizational-behavior).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Compare individual performance with team and system outcomes. Identify how unclear goals, workload, incentives or bias may distort appraisal. Submit a feedback plan with observable behaviours, support and a fair review process.

**Extended worked application:** Map a consumer decision journey from need recognition to post-purchase evaluation. Explain how social influence, information search and perceived risk affect choices, then compare stated preference with observed behaviour. **Evidence check:** A survey response is not proof of a purchase.

**Evidence:** Submit the customer journey and a comparison of stated and observed behaviour.

**Further practice:** Identify a behavioural measure that could validate the survey result without unnecessary personal data.

**Business review:** Explain the sample, question wording and behavioural evidence. Self-reported intentions can differ from actual purchasing decisions.

**Further analysis:** Design a test that compares stated preference with observed behaviour while protecting customer privacy.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 09: Entrepreneurship and business-model validation
**Learning outcomes:** test assumptions before committing resources.
**Core study:** A business model links customers, value, delivery and revenue. Experiments should test the riskiest assumptions at low cost.
**Worked application:** Design a landing-page or prototype test with a defined success metric and ethical disclosure.
**Practice:** Build a 90-day validation plan and cash runway model using conservative assumptions.
**Check:** Why is early interest not the same as repeat demand?
**Study references:** Strategyzer; MIT entrepreneurship open materials.

**Extended instruction and practical:** Separate a business idea from evidence of customer need. Test assumptions through interviews, landing-page or prototype experiments, and calculate unit economics before projecting scale. **Evidence:** submit a lean business model, validation log and a decision to pivot, persist or stop. **Further study:** [MIT OpenCourseWare Entrepreneurship](https://ocw.mit.edu/) and [OpenStax Entrepreneurship](https://openstax.org/subjects/business).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Rank business-model assumptions by uncertainty and consequence, then design the cheapest ethical experiment that could disprove the riskiest assumption. Submit a validation log with result, decision and next test.

**Extended worked application:** Design a recruitment and performance process with transparent role criteria, structured interviews and feedback. Compare turnover and absence measures while considering job quality, fairness and employee voice. **Ethics check:** Protect confidentiality and test for adverse impact.

**Evidence:** Submit the HR process map, scoring criteria and privacy/equity safeguards.

**Further practice:** Identify one accessibility or adverse-impact risk and explain how the process would be reviewed.

**Business review:** Use consistent job-related criteria and protect applicant and employee data. Verify current employment and accessibility obligations before implementation.

**Further analysis:** Identify a fair selection safeguard and explain how an adverse-impact review would be conducted.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 10: Governance, law and responsible conduct
**Learning outcomes:** identify governance duties, conflicts and compliance questions.
**Core study:** Governance assigns oversight and accountability. Legal requirements vary by jurisdiction and must be checked against current official sources.
**Worked application:** Map decision rights and escalation paths for a small organisation.
**Practice:** Create a risk register covering privacy, consumer protection, employment, tax and conflicts; verify Ghana-specific obligations from official sources before action.
**Check:** Why is a generic online checklist not legal advice?
**Study references:** OECD corporate governance principles; Ghana Revenue Authority and Office of the Registrar of Companies official guidance.

**Extended instruction and practical:** Distinguish board oversight, management control, compliance, fiduciary responsibility and ethical judgement. Use Ghana-specific regulatory sources and avoid treating a general learning module as legal advice. **Evidence:** submit a governance map and a case-based conflict-of-interest analysis. **Further study:** [Ghana Revenue Authority](https://gra.gov.gh/) and [Bank of Ghana](https://www.bog.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Identify who has authority to approve, monitor and challenge a decision. Distinguish a policy document from evidence that controls operate in practice. Submit a control map and a case response that records escalation.

**Extended worked application:** Compare leadership approaches in a team scenario and explain how goal clarity, autonomy, feedback and psychological safety affect performance. Identify a measure that includes quality and collaboration rather than output volume alone. **Context check:** No single leadership style is universal.

**Evidence:** Submit the leadership comparison and balanced team-performance measure.

**Further practice:** Propose a feedback mechanism that protects employee voice and avoids retaliation.

**Business review:** Consider culture, role clarity and worker wellbeing alongside output. Do not assume one leadership approach fits every team.

**Further analysis:** Identify a team-level feedback measure that can reveal psychological safety and role clarity.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 11: Digital business, analytics and sustainability
**Learning outcomes:** use metrics responsibly and assess digital operating risks.
**Core study:** Metrics can create perverse incentives. Data governance, cybersecurity, accessibility and lifecycle impacts are part of digital strategy.
**Worked application:** Distinguish acquisition, activation, retention and revenue metrics for a hypothetical platform.
**Practice:** Draft a dashboard specification with metric definitions, privacy safeguards and sustainability indicators.
**Check:** How can a vanity metric conceal poor retention?
**Study references:** OECD digital economy resources; Google Analytics demo data documentation; UN SDGs.

**Extended instruction and practical:** Link digital business models to data governance, privacy, cybersecurity, platform incentives and measurable sustainability impacts. Distinguish correlation in dashboards from causal evidence and check the quality of source data. **Evidence:** submit a simple KPI dashboard specification and a data/privacy risk note. **Further study:** [World Bank Open Data](https://data.worldbank.org/) and [R Project](https://www.r-project.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Define each KPI, its data source, update frequency and owner. Check for privacy, security, accessibility and incentive effects before using a metric to reward performance. Submit a dashboard specification and data-governance note.

**Extended worked application:** Map an operating process, calculate throughput and identify a bottleneck. Compare a process redesign with extra capacity and inventory buffer, then explain effects on quality and lead time. **Control check:** High utilisation can increase queues and reduce resilience.

**Evidence:** Submit the process map, bottleneck calculation and quality measure.

**Further practice:** Compare the proposed process change with a capacity buffer under demand uncertainty.

**Business review:** Measure customer quality and process reliability as well as throughput. A local efficiency improvement may shift delays or defects elsewhere.

**Further analysis:** Compare the process change with a second system-level measure to detect displaced defects or delays.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 12: Integrated venture and management portfolio
**Learning outcomes:** integrate customer evidence, operations, finance, governance and impact.
**Core study:** A credible plan separates verified facts, estimates and hypotheses; includes downside scenarios and clear decision gates.
**Worked application:** Stress-test a simple cash-flow forecast and explain what assumptions dominate the outcome.
**Practice:** Submit a concise business plan, customer evidence, operating workflow, cash forecast, risk register and validation milestones.
**Check:** Name the three assumptions most likely to invalidate the plan.
**Assessment:** Responsible venture portfolio using synthetic or consented low-risk evidence; no unsupported market-size claims.
**Study references:** OpenStax accounting/finance/management; Strategyzer; OECD governance resources.

**Extended instruction and practical:** Combine customer evidence, operations, financial projections, people, governance and risk into a coherent business case. State assumptions, downside scenarios and what evidence would invalidate the proposal. **Evidence:** submit a portfolio with an executive summary, model, validation log and presentation. **Further study:** [OpenStax Business](https://openstax.org/subjects/business) and [Zotero](https://www.zotero.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Deepening activity and assessment:** Test consistency between customer demand, capacity, staffing, cash flow and governance assumptions. Identify the condition under which the venture should not proceed. Submit a decision-ready portfolio with risks and evidence gaps.

**Extended worked application:** Develop a short investigation from question to model, assumptions, derivation, numerical check and interpretation. Compare a theorem-based conclusion with a computational observation and state what additional proof would be required to generalise. **Common error:** Presenting code output as proof. **Further practice:** Include a clear data or code provenance record and a limitation statement.

**Evidence:** Submit the investigation report, reproducibility record and limits on generalisation.

**Instructor extension:** Ask learners to provide a reproducible appendix containing assumptions, definitions, source data, calculation steps and code or pseudocode. A reviewer should be able to recreate the result and identify which conclusion depends most strongly on an assumption.

**Extended worked application:** Calculate reorder point using demand during lead time and safety stock. Compare just-in-time inventory with a buffer strategy under supplier uncertainty and explain who bears the stockout risk. **Evidence check:** State demand variability and service-level assumptions.

**Evidence:** Submit the reorder calculation and supplier-resilience comparison.

**Further practice:** Test a longer lead-time scenario and explain how the safety stock changes.

**Business review:** State the demand distribution, lead-time range and service target. Supplier risk and resilience may justify inventory that appears inefficient in a simple cost model.

**Further analysis:** Test a disruption scenario and explain which supplier dependency is most consequential.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Mathematics · Day 13: Multivariable optimisation and constraints: Advanced concept and worked method

**Learning outcomes:** explain the principles of multivariable optimisation and constraints; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Multivariable optimisation and constraints**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Multivariable optimisation and constraints**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Multivariable optimisation and constraints**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying multivariable optimisation and constraints, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare gradient-based stationary conditions with constrained Lagrange conditions. Work a two-variable problem, check the Hessian and test boundary points before claiming a global optimum. **Evidence:** submit a fully annotated derivation and a plot of the feasible region. **Further study:** [SageMath](https://www.sagemath.org/) and [GeoGebra](https://www.geogebra.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Solve a constrained multivariable optimisation problem with two constraints and compare the Lagrange system with a geometric interpretation of feasible directions. Test candidate points on the boundary and identify whether the optimum is local or global. **Common error:** Ignoring boundary extrema or assuming every stationary point is feasible. **Further practice:** Explain the role of constraint regularity.

**Evidence:** Submit the constrained solution, boundary analysis and explanation of local/global status.

**Instructor extension:** Ask learners to check whether the candidate satisfies every constraint and to compare feasible boundary points. Discuss how the geometry of the feasible region affects the interpretation of a stationary point and why a numerical optimiser needs a stopping and feasibility check.

**Review note:** State all constraints and verify feasibility before comparing objective values or claiming an optimum.
## Mathematics · Day 14: Probability distributions and expectation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of probability distributions and expectation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Probability distributions and expectation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Probability distributions and expectation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Probability distributions and expectation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying probability distributions and expectation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Derive expectation and variance for a discrete example, then compare a binomial model with a Poisson approximation and state the conditions under which the approximation is reasonable. **Evidence:** submit calculations, a simulation and a brief comparison between theoretical and simulated frequencies. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [R](https://www.r-project.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Calculate expectation and variance for a transformed random variable and compare analytic values with a reproducible simulation. Explain the law of total expectation or variance in a two-stage model. **Common error:** Using simulation agreement as proof of the exact distribution. **Further practice:** State the random seed, sample size and Monte Carlo uncertainty.

**Evidence:** Submit the analytic derivation and simulation comparison with uncertainty statement.

**Instructor extension:** Have learners compare the simulated distribution with the theoretical distribution using a plot and a simple discrepancy measure. Require a note on random seed, sample size and Monte Carlo error, and prohibit claims of exact proof from numerical agreement.

**Review note:** Preserve the random seed, distribution assumptions and Monte Carlo uncertainty for reproducible simulation.
## Mathematics · Day 15: Statistical estimation and confidence intervals: Advanced concept and worked method

**Learning outcomes:** explain the principles of statistical estimation and confidence intervals; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Statistical estimation and confidence intervals**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Statistical estimation and confidence intervals**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Statistical estimation and confidence intervals**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying statistical estimation and confidence intervals, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare point estimates with interval estimates and explain how sample size and variability affect interval width. Use a bootstrap resampling exercise to explore uncertainty without treating resamples as new independent observations. **Evidence:** submit the estimate, interval, assumptions and a bootstrap plot. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [JASP](https://jasp-stats.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Estimate a population parameter from a sample and compare a point estimate with a confidence interval. Explain the effect of standard error, sample design and non-response, then interpret a difference between two estimates without equating statistical significance with practical importance. **Common error:** Ignoring the sampling mechanism. **Further practice:** State the estimand and assumptions.

**Evidence:** Submit the estimand, point estimate, interval and sampling-design note.

**Instructor extension:** Ask learners to explain how interval estimates change under a different sampling design or variance estimator. Require them to distinguish uncertainty due to sampling from uncertainty due to model specification and missing data.

**Review note:** Identify the estimand and sampling frame before interpreting an interval or comparing two estimates.
## Mathematics · Day 16: Numerical integration and root finding: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of numerical integration and root finding; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Numerical integration and root finding**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Numerical integration and root finding**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Numerical integration and root finding**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying numerical integration and root finding, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare trapezoidal and Simpson integration on a smooth function and discuss how step size affects approximation error. For root finding, compare bisection's reliability with Newton's faster local convergence. **Evidence:** provide a convergence table and justify a stopping tolerance for the problem. **Further study:** [GNU Octave](https://octave.org/) and [NIST DLMF](https://dlmf.nist.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Apply a numerical integration rule and a root-finding method to the same model, then halve the step size or tolerance to assess convergence. Compare computational cost with error reduction. **Common error:** Reporting many decimal places without an error estimate. **Further practice:** Include an independent limiting-case check.

**Evidence:** Submit the numerical method comparison, tolerance and independent check.

**Instructor extension:** Ask learners to compare the numerical root with an analytic limiting case and document the effect of tightening tolerance. Discuss when extra computation produces no meaningful accuracy because input data or model parameters are uncertain.

**Review note:** Report convergence behaviour and error estimates rather than relying on displayed numerical precision.
## Mathematics · Day 17: Differential equations and stability: Advanced concept and worked method

**Learning outcomes:** explain the principles of differential equations and stability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Differential equations and stability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Differential equations and stability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Differential equations and stability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying differential equations and stability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Interpret a first-order differential equation as a rule for how a state changes over time. Solve a simple linear model, identify equilibrium points and use a direction field to discuss stability. **Evidence:** submit an analytic solution, a numerical approximation and a comparison of their errors. **Further study:** [OpenStax Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3) and [GNU Octave](https://octave.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Solve a first-order differential equation and classify equilibrium stability from the sign of the derivative near the fixed point. Compare the analytic solution with a numerical time step and explain how step size affects stability. **Common error:** Confusing a numerical oscillation with physical oscillation. **Further practice:** State initial conditions and the time interval.

**Evidence:** Submit the differential-equation solution, stability classification and step-size comparison.

**Instructor extension:** Require learners to compare phase-line reasoning with a numerical solution from two nearby initial conditions. Ask them to identify stable, unstable or semi-stable equilibria and explain how numerical step size can create false oscillation or overshoot.

**Review note:** State the initial condition, equilibrium point and time step used to classify stability.
## Mathematics · Day 18: Linear transformations and eigenstructure: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of linear transformations and eigenstructure; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Linear transformations and eigenstructure**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Linear transformations and eigenstructure**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Linear transformations and eigenstructure**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying linear transformations and eigenstructure, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Connect matrix multiplication to composition of transformations. Use eigenstructure to explain invariant directions and repeated application of a matrix; test a transition matrix while checking whether its entries and column/row convention are consistent. **Evidence:** submit a diagram, eigen-analysis and interpretation of long-run behaviour. **Further study:** [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [3Blue1Brown](https://www.3blue1brown.com/topics/linear-algebra/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Interpret a linear transformation geometrically and compute its eigenstructure. Compare the action on basis vectors with the matrix representation, then explain invariant subspaces and the effect of repeated eigenvalues. **Common error:** Treating eigenvectors as a basis when they are not independent. **Further practice:** Verify each eigenpair directly.

**Evidence:** Submit the transformation matrix, invariant-subspace analysis and verified eigenpairs.

**Instructor extension:** Ask learners to identify invariant directions and explain the effect of the transformation on each eigenspace. If the matrix is not diagonalizable, require them to explain what the missing eigenvector means for repeated application of the transformation.

**Review note:** Distinguish an invariant subspace from an eigenvector and verify the transformation on a basis.
## Mathematics · Day 19: Mathematical modelling and sensitivity analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of mathematical modelling and sensitivity analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Mathematical modelling and sensitivity analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Mathematical modelling and sensitivity analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Mathematical modelling and sensitivity analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying mathematical modelling and sensitivity analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use local sensitivity, scenario analysis and parameter sweeps to distinguish robust conclusions from fragile ones. Record the range over which the model remains meaningful and identify when a nonlinear effect invalidates a linear approximation. **Evidence:** submit a sensitivity chart, parameter table and limitations statement. **Further study:** [R](https://www.r-project.org/) and [Jupyter](https://jupyter.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.


**Extended worked application:** Perform a sensitivity analysis on a model with uncertain inputs. Compare local derivatives with a finite-difference estimate and explain when nonlinear interactions make one-at-a-time sensitivity insufficient. **Common error:** Reporting sensitivity without a baseline or input scale. **Further practice:** Include a small scenario table and identify uncertainty that dominates the output.

**Evidence:** Submit the sensitivity/scenario table and explain the limits of local derivatives.

**Instructor extension:** Ask learners to compare local and global sensitivity measures and identify a parameter interaction that a one-at-a-time method misses. Require a clear statement of the baseline, units, range and uncertainty distribution used.

**Review note:** Explain the baseline and scale for each sensitivity measure and identify any interactions omitted.
## Mathematics · Day 20: Proof writing and counterexamples: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of proof writing and counterexamples; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Proof writing and counterexamples**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Proof writing and counterexamples**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Proof writing and counterexamples**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying proof writing and counterexamples, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Revise a proof for logical completeness, not rhetorical confidence. Test a universal claim by identifying its quantifiers and constructing the smallest counterexample; use induction only after defining the base case and induction hypothesis precisely. **Evidence:** submit one polished proof, one refutation and a peer-review checklist. **Further study:** [Book of Proof](https://www.people.vcu.edu/~rhammack/BookOfProof/) and [MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Write a proof with explicit assumptions, intermediate lemmas and a conclusion. Test a proposed converse and a boundary case, then use a small computation only to discover patterns or counterexamples. **Common error:** Hiding a key inference behind phrases such as “clearly” or “obviously”. **Further practice:** Ask a peer to identify the first unsupported step.

**Evidence:** Submit the proof, converse test, counterexample search and peer-review response.

**Instructor extension:** Require a proof audit in which each claim is labelled as definition, assumption, lemma or inference. Ask learners to provide one counterexample to a tempting but false generalisation and to revise the theorem statement accordingly.

**Review note:** Label definitions, assumptions, lemmas and conclusions separately so the proof can be audited.
## Physics · Day 13: Electrostatic fields and potential: Advanced concept and worked method

**Learning outcomes:** explain the principles of electrostatic fields and potential; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Electrostatic fields and potential**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Electrostatic fields and potential**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Electrostatic fields and potential**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying electrostatic fields and potential, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use superposition to combine fields from multiple charges and distinguish the vector sum of fields from the scalar sum of potentials. Test a symmetric arrangement before attempting a general configuration. **Evidence:** submit a field map and an explanation of symmetry assumptions. **Further study:** [PhET Charges and Fields](https://phet.colorado.edu/en/simulations/charges-and-fields) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Use Gauss's law for a spherical or cylindrical charge distribution and explain why symmetry allows a simple field expression. Compare the field inside and outside the distribution and check continuity at the boundary. **Model check:** The Gaussian surface is a mathematical tool; the physical charge distribution and symmetry must be justified.

**Evidence:** Submit the Gaussian surface, field expression and boundary check.

**Further practice:** Compare a Gaussian surface with a numerical field calculation where symmetry is absent.

**Model-limit note:** Gauss's law is always valid, but solving for the field by symmetry is not. Explain which symmetry makes the field constant or zero on parts of the Gaussian surface.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 14: Magnetic forces and induction: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of magnetic forces and induction; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Magnetic forces and induction**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Magnetic forces and induction**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Magnetic forces and induction**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying magnetic forces and induction, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Apply magnetic force to a moving charge and current-carrying wire, then calculate induced emf from a changing flux. State orientation and sign conventions explicitly. **Evidence:** submit a diagram, numerical solution and a prediction for how changing coil turns affects the result. **Further study:** [PhET Faraday's Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate the force on a moving charge in a magnetic field and predict the radius of circular motion for a perpendicular velocity. Then consider a non-perpendicular component and explain the resulting helical path. **Model check:** State the charge sign, field direction and non-relativistic assumption.

**Evidence:** Submit the Lorentz-force calculation and trajectory sketch.

**Further practice:** Reverse the charge sign and field direction separately and predict the force direction in each case.

**Model-limit note:** The Lorentz-force calculation assumes a specified field and particle velocity. Relativistic effects and field variation may matter outside the stated regime.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 15: Geometrical and wave optics: Advanced concept and worked method

**Learning outcomes:** explain the principles of geometrical and wave optics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Geometrical and wave optics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Geometrical and wave optics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Geometrical and wave optics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying geometrical and wave optics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare image formation in lenses with interference and diffraction patterns. Use a ray approximation for imaging, then identify where the wave model is necessary to explain resolution limits. **Evidence:** submit a lens calculation and a diffraction interpretation using stated wavelength and aperture. **Further study:** [PhET Bending Light](https://phet.colorado.edu/en/simulations/bending-light) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare image resolution for a lens with a finite aperture and explain how wavelength and aperture affect diffraction. Use a simple two-slit pattern to connect fringe spacing with wavelength and geometry. **Model check:** State coherence and small-angle assumptions.

**Evidence:** Submit the diffraction/interference calculation and approximation statement.

**Further practice:** Compare fringe spacing for two wavelengths and explain the role of coherence length.

**Model-limit note:** Interference predictions depend on coherence, geometry and detector resolution. State the small-angle or far-field assumptions before using a simplified fringe formula.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 16: Quantum models and atomic spectra: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of quantum models and atomic spectra; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Quantum models and atomic spectra**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Quantum models and atomic spectra**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Quantum models and atomic spectra**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying quantum models and atomic spectra, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Relate discrete spectral lines to quantised energy differences and use ΔE=hf to calculate photon frequency or wavelength. Explain why an emission spectrum is a fingerprint of allowed transitions, while avoiding claims that one line alone uniquely identifies a sample. **Evidence:** analyse a simple spectrum and document uncertainty. **Further study:** [NIST Atomic Spectra Database](https://physics.nist.gov/asd) and [PhET Models of the Hydrogen Atom](https://phet.colorado.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Interpret a simple atomic spectrum by calculating transition energy and comparing predicted wavelength with supplied data. Explain why a quantum state is described by a probability amplitude rather than a classical orbit. **Model check:** State the one-electron or simplified atom assumption.

**Evidence:** Submit the transition calculation and simplified-model limitation.

**Further practice:** Identify one spectral feature that the simplified atom cannot explain and state what additional model is needed.

**Model-limit note:** Spectral assignments require calibrated wavelength data and a stated atomic model. Avoid treating a single matching line as unique identification.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 17: Thermodynamic cycles and entropy: Advanced concept and worked method

**Learning outcomes:** explain the principles of thermodynamic cycles and entropy; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Thermodynamic cycles and entropy**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Thermodynamic cycles and entropy**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Thermodynamic cycles and entropy**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying thermodynamic cycles and entropy, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare reversible and irreversible processes and interpret entropy change for a system and surroundings. Use a heat-engine cycle to calculate efficiency and explain why no real engine reaches the ideal limit. **Evidence:** submit a PV-cycle sketch, energy balance and an efficiency comparison. **Further study:** [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) and [MIT OCW](https://ocw.mit.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare ideal and non-ideal heat-engine cycles using efficiency and entropy generation. Explain why a reversible Carnot limit is an upper bound rather than a practical operating target. **Model check:** Identify the hot and cold reservoirs and the irreversibilities omitted.

**Evidence:** Submit the cycle comparison and entropy-generation explanation.

**Further practice:** Add one component inefficiency and explain how the cycle efficiency and entropy balance change.

**Model-limit note:** The Carnot limit assumes reversible processes between fixed reservoirs. Real engines have finite temperature differences, friction and auxiliary energy demands.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 18: Measurement uncertainty and error propagation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of measurement uncertainty and error propagation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Measurement uncertainty and error propagation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Measurement uncertainty and error propagation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Measurement uncertainty and error propagation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying measurement uncertainty and error propagation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Propagate independent uncertainties through products, quotients and powers using relative uncertainty, and explain when correlated errors require a different treatment. Distinguish significant figures from uncertainty itself. **Evidence:** submit an uncertainty calculation and a short interpretation of whether two measured values agree within uncertainty. **Further study:** [NIST measurement resources](https://www.nist.gov/pml).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Propagate independent measurement uncertainties through a derived quantity using partial derivatives, then compare with a simple Monte Carlo simulation. Explain when correlated inputs require covariance terms. **Model check:** State the distribution assumptions and distinguish uncertainty from instrument resolution.

**Evidence:** Submit the uncertainty propagation and simulation comparison.

**Further practice:** Repeat propagation with correlated inputs and explain the covariance contribution.

**Model-limit note:** First-order uncertainty propagation assumes small uncertainties and local linearity. Nonlinear models or non-Gaussian inputs may require a different method.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 19: Computational modelling of physical systems: Advanced concept and worked method

**Learning outcomes:** explain the principles of computational modelling of physical systems; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Computational modelling of physical systems**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Computational modelling of physical systems**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Computational modelling of physical systems**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying computational modelling of physical systems, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Translate a physical law into a numerical update rule, check units and compare time-step sensitivity. Identify numerical instability and distinguish discretisation error from model error. **Evidence:** submit code or spreadsheet, parameter table, convergence comparison and a plot. **Further study:** [GNU Octave](https://octave.org/) and [Jupyter](https://jupyter.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Build a numerical model of a damped oscillator or projectile with explicit equations, initial conditions and step size. Compare two resolutions and validate against an analytic limiting case. **Model check:** Report numerical stability, convergence and parameter uncertainty separately.

**Evidence:** Submit the numerical model, convergence table and analytic check.

**Further practice:** Halve the time step and compare both trajectory and conserved quantities.

**Model-limit note:** Numerical stability depends on the method, step size and system dynamics. A converged numerical output can still represent an incomplete physical model.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Physics · Day 20: Experimental design and technical reporting: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of experimental design and technical reporting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Experimental design and technical reporting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Experimental design and technical reporting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Experimental design and technical reporting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying experimental design and technical reporting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Write a method that another learner could reproduce, including apparatus or simulation settings, calibration, variables, safety, raw-data handling and uncertainty analysis. Present results without overstating causality or precision. **Evidence:** submit a concise lab report with abstract, method, results, discussion, limitations and references. **Further study:** [NIST](https://www.nist.gov/pml) and [Tracker](https://physlets.org/tracker/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Prepare a technical report from a supplied dataset, including hypothesis, method, uncertainty, graph, residual analysis and conclusion. Identify one result that is supported and one that remains uncertain. **Integrity check:** Preserve raw data and document exclusions or deviations from the plan.

**Evidence:** Submit the technical report, raw-data record and uncertainty statement.

**Further practice:** Write a short reproducibility checklist so another learner can reproduce the graph and uncertainty calculation.

**Model-limit note:** A technical report must distinguish observation, calculation and interpretation. Preserve raw data, calibration records and any excluded measurements with reasons.

**Reproducibility check:** Record the coordinate convention, equations, units, input values and model assumptions so the calculation can be independently repeated.
## Engineering · Day 13: Control-system response and stability: Advanced concept and worked method

**Learning outcomes:** explain the principles of control-system response and stability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Control-system response and stability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Control-system response and stability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Control-system response and stability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying control-system response and stability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare transient and steady-state response and relate pole locations to stability for a simple linear system. Test how proportional gain changes speed and overshoot, and explain why integral action can remove steady-state error while increasing instability risk. **Evidence:** submit a simulated step response and a justified controller choice. **Further study:** [Scilab/Xcos](https://www.scilab.org/) and [GNU Octave](https://octave.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Use a transfer function to estimate step response, overshoot and settling time for a second-order system. Compare two damping ratios and explain the stability margin under a parameter change. **Design check:** State the model order and validate the response against a limiting case.

**Evidence:** Submit the transfer-function calculation, response metrics and stability margin.

**Further practice:** Compare the model prediction with a time-domain simulation and state the numerical tolerance.

**Engineering review:** Check model stability and robustness across parameter uncertainty, not just one nominal response. Report the chosen performance criteria.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 14: Manufacturing process selection: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of manufacturing process selection; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Manufacturing process selection**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Manufacturing process selection**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Manufacturing process selection**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying manufacturing process selection, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Select a process using a decision matrix that includes material, geometry, quantity, tolerance, surface finish, lead time and local capability. Identify one process that appears attractive but fails a stated constraint. **Evidence:** submit a process-selection memo and a simple quality-control plan. **Further study:** [MIT Mechanical Engineering Course 2](https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Select a manufacturing process for two production volumes and compare unit cost, setup, tooling, quality and lead time. Explain why the preferred route can change with demand uncertainty. **Design check:** Include supply availability and worker safety in the selection matrix.

**Evidence:** Submit the process-volume comparison and cost/lead-time assumptions.

**Further practice:** Test a low-volume and high-volume demand case and explain the break-even point between processes.

**Engineering review:** Include setup, tooling, inspection, rework, waste and worker exposure in the process comparison.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 15: Reliability, maintainability and failure analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of reliability, maintainability and failure analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Reliability, maintainability and failure analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Reliability, maintainability and failure analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Reliability, maintainability and failure analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying reliability, maintainability and failure analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish reliability from availability and maintainability. Use a simple series-system model to calculate combined reliability, then identify how redundancy changes system behaviour and introduces common-cause failure concerns. **Evidence:** submit a reliability block diagram, calculation and maintenance recommendation. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate a simple reliability measure from component failure data and compare series and parallel system reliability. Discuss maintainability, spare parts and inspection intervals. **Design check:** State whether failure rates are constant and whether the data are independent.

**Evidence:** Submit the reliability calculation and maintenance/inspection strategy.

**Further practice:** Explain how a maintenance interval changes availability and whole-life cost.

**Engineering review:** Explain the failure-data source and whether the assumed hazard rate is constant. Maintenance decisions require consequence and spare-part context.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 16: Engineering economics and lifecycle costing: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of engineering economics and lifecycle costing; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Engineering economics and lifecycle costing**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Engineering economics and lifecycle costing**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Engineering economics and lifecycle costing**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying engineering economics and lifecycle costing, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare alternatives using initial cost, operating energy, maintenance, replacement and disposal over a stated analysis period. Discount future costs only after declaring the rate, price basis and uncertainty. **Evidence:** submit a lifecycle-cost spreadsheet and a sensitivity analysis for energy price and service life. **Further study:** [World Bank Open Data](https://data.worldbank.org/) for contextual energy and development indicators.
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare two engineering options using discounted lifecycle cost, including capital, energy, maintenance, downtime and disposal. Test a sensitivity to discount rate and service life. **Decision check:** Explain which costs are estimates and how uncertainty affects the preferred option.

**Evidence:** Submit the discounted lifecycle-cost model and sensitivity table.

**Further practice:** Identify which lifecycle cost is most uncertain and how a supplier quote or field record could improve it.

**Engineering review:** Discount rate, service life and downtime assumptions can reverse the ranking. Show a scenario range rather than a single point estimate.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 17: Power conversion and electrical safety: Advanced concept and worked method

**Learning outcomes:** explain the principles of power conversion and electrical safety; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Power conversion and electrical safety**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Power conversion and electrical safety**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Power conversion and electrical safety**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying power conversion and electrical safety, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Trace energy through a simple rectifier or DC conversion model and calculate efficiency from input/output power. Identify shock, short-circuit, thermal and stored-energy hazards; practical work must remain low-voltage and supervised where physical circuits are used. **Evidence:** submit a circuit simulation, efficiency calculation and hazard checklist. **Further study:** [KiCad](https://www.kicad.org/) and [LTspice](https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Analyse a low-voltage converter or motor drive using input/output power and efficiency. Identify switching, conduction and thermal losses and explain the protective functions needed. **Safety boundary:** Keep exercises in simulation or isolated low-voltage training setups; mains work requires qualified supervision.

**Evidence:** Submit the power balance, loss budget and protection-function explanation.

**Further practice:** Identify a thermal or electrical protection limit and explain how it would be monitored.

**Engineering review:** Include overcurrent, overtemperature and isolation requirements in the safety case. Real equipment must be reviewed against the relevant electrical standards.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 18: Instrumentation calibration and uncertainty: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of instrumentation calibration and uncertainty; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Instrumentation calibration and uncertainty**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Instrumentation calibration and uncertainty**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Instrumentation calibration and uncertainty**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying instrumentation calibration and uncertainty, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish calibration, adjustment, resolution, repeatability and traceability. Use reference points to fit a calibration line, inspect residuals and estimate uncertainty over the instrument range. **Evidence:** submit raw readings, calibration plot, residual check and a statement of valid operating range. **Further study:** [NIST](https://www.nist.gov/) and [GNU Octave](https://octave.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Create a calibration curve for a sensor using reference points, fit an appropriate model and inspect residuals. Propagate uncertainty into the derived engineering quantity and explain when recalibration is needed. **Design check:** Resolution, accuracy, repeatability and traceability are different measurement properties.

**Evidence:** Submit the calibration curve, residual analysis and uncertainty budget.

**Further practice:** Recalibrate using a withheld reference point and report whether the fitted model remains valid.

**Engineering review:** Calibration validity is limited to the range and conditions tested. Preserve traceability and define a recalibration trigger.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 19: Systems integration and verification: Advanced concept and worked method

**Learning outcomes:** explain the principles of systems integration and verification; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Systems integration and verification**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Systems integration and verification**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Systems integration and verification**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying systems integration and verification, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Define interfaces between subsystems and test them at component, integration and system level. Distinguish verification (built to specification) from validation (meets stakeholder need), and plan for failure injection where safe. **Evidence:** submit an interface-control table, test cases and traceability from requirements to results. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Decompose a system into interfaces and verify one interface contract using a test matrix. Compare component-level tests with system-level acceptance and identify failure modes that appear only after integration. **Design check:** Maintain configuration control and trace each result to a requirement.

**Evidence:** Submit the interface test matrix and system acceptance evidence.

**Further practice:** Add one integration failure scenario and explain which interface test would detect it.

**Engineering review:** Verify system behaviour at interfaces and under realistic operating conditions. Component-level success does not guarantee system-level acceptance.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Engineering · Day 20: Sustainable design and risk assessment: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of sustainable design and risk assessment; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Sustainable design and risk assessment**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Sustainable design and risk assessment**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Sustainable design and risk assessment**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying sustainable design and risk assessment, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Combine lifecycle thinking with hazard analysis and engineering trade-offs. State which impacts are quantified, which are qualitative and which remain unknown; do not hide safety or environmental risk inside a single weighted score. **Evidence:** submit a design recommendation, residual-risk register and monitoring plan. **Further study:** [UNEP Life Cycle Initiative](https://www.lifecycleinitiative.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare design options using lifecycle assessment, risk and resilience. Identify the most material environmental impact and a safety-critical failure mode, then propose controls and monitoring. **Release gate:** Do not claim a design is safe or sustainable without evidence, standards review and qualified sign-off.

**Evidence:** Submit the lifecycle/risk matrix, proposed controls and release conditions.

**Further practice:** State the evidence needed for a qualified engineer to approve the proposed physical implementation.

**Engineering review:** A sustainability or safety claim must be traceable to evidence, system boundary and responsible review. State what remains unverified.

**Reproducibility record:** Keep the requirement, model, input data, calculation, test evidence and unresolved assumptions together for independent review.
## Chemistry · Day 13: Organic functional groups and mechanisms: Advanced concept and worked method

**Learning outcomes:** explain the principles of organic functional groups and mechanisms; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Organic functional groups and mechanisms**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Organic functional groups and mechanisms**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Organic functional groups and mechanisms**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying organic functional groups and mechanisms, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Predict plausible reaction pathways from functional groups and conditions, then compare regioselectivity and stereoselectivity. Explain why a proposed mechanism is a hypothesis requiring evidence, not merely a plausible arrow-pushing diagram. **Evidence:** submit two competing mechanisms and identify a diagnostic experiment or spectral feature. **Further study:** [Chemistry LibreTexts](https://chem.libretexts.org/Bookshelves/Organic_Chemistry).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Identify a functional group from structure and predict a plausible reaction class. Write a balanced transformation and explain the role of reagent, solvent and reaction conditions. **Model check:** Functional-group reactivity depends on molecular context and competing sites.

**Evidence:** Submit the structure, balanced reaction and reaction-condition rationale.

**Further practice:** Compare the proposed route with an alternative that reduces steps or avoids a protecting group.

**Chemistry review:** Reaction conditions may change selectivity and product distribution. Identify competing sites and do not overstate the generality of one example.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 14: Spectroscopic identification of compounds: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of spectroscopic identification of compounds; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Spectroscopic identification of compounds**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Spectroscopic identification of compounds**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Spectroscopic identification of compounds**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying spectroscopic identification of compounds, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Combine IR, UV-Vis and available NMR evidence rather than assigning a structure from one peak. Record diagnostic signals, alternative assignments and missing information. **Evidence:** submit a spectrum table and a justified candidate structure with confidence limits. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Combine IR and NMR evidence to discriminate between two isomers. Explain which signals are diagnostic and which are ambiguous, then propose one additional experiment that would resolve the ambiguity. **Model check:** Include solvent, field strength and reference conventions.

**Evidence:** Submit the combined spectral assignment and proposed confirmatory test.

**Further practice:** Explain what additional NMR or mass-spectrometric evidence would distinguish the candidate isomers.

**Chemistry review:** Spectral assignments should be supported by multiple features and appropriate reference standards. State the uncertainty in each assignment.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 15: Electrochemical cells and applications: Advanced concept and worked method

**Learning outcomes:** explain the principles of electrochemical cells and applications; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Electrochemical cells and applications**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Electrochemical cells and applications**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Electrochemical cells and applications**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying electrochemical cells and applications, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use standard reduction potentials to calculate cell voltage and relate it to reaction spontaneity. Discuss how concentration, temperature, electrode materials and internal resistance change practical performance. **Evidence:** submit a cell diagram, Nernst-equation calculation and a battery-performance comparison. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate cell voltage for a concentration cell and relate the result to ion activity. Compare an ideal electrochemical response with a case including internal resistance and polarisation. **Model check:** Distinguish equilibrium potential from loaded terminal voltage.

**Evidence:** Submit the cell-potential calculation and loaded-voltage comparison.

**Further practice:** Estimate how internal resistance changes terminal voltage as current increases.

**Chemistry review:** Nernst calculations assume equilibrium at the electrode interface. Polarisation and internal resistance can change the voltage under current.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 16: Chemical kinetics and rate laws: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of chemical kinetics and rate laws; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Chemical kinetics and rate laws**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Chemical kinetics and rate laws**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Chemical kinetics and rate laws**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying chemical kinetics and rate laws, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use concentration–time or initial-rate data to distinguish zero-, first- and second-order behaviour. Explain how temperature and catalysts affect activation energy without changing the equilibrium constant for a given thermodynamic state. **Evidence:** submit a rate plot, fitted order and a mechanism limitation. **Further study:** [ChemCollective](https://chemcollective.org/) and [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare zero-, first- and second-order integrated rate models using a time-course dataset. Estimate the rate constant and inspect residuals before choosing a model. **Model check:** State the concentration range and sampling assumptions.

**Evidence:** Submit the model comparison, rate constant and residual plot.

**Further practice:** Test whether the selected kinetic model predicts an independent time point accurately.

**Chemistry review:** Model selection should consider residuals and independent prediction, not only a high fit statistic.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 17: Acid-base buffers and titration curves: Advanced concept and worked method

**Learning outcomes:** explain the principles of acid-base buffers and titration curves; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Acid-base buffers and titration curves**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Acid-base buffers and titration curves**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Acid-base buffers and titration curves**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying acid-base buffers and titration curves, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Identify equivalence and half-equivalence points and connect the curve shape to acid/base strength. State when an indicator is suitable and when instrumental pH measurement is needed. **Evidence:** annotate a titration curve, estimate pKa and explain uncertainty near the endpoint. **Further study:** [ChemCollective Virtual Labs](https://chemcollective.org/) and [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Construct a titration curve for a weak acid and strong base, estimate the equivalence point and choose an indicator based on transition range. Compare the buffer region with the equivalence region. **Model check:** The indicator choice depends on the steepness and location of the pH change.

**Evidence:** Submit the titration curve, equivalence estimate and indicator justification.

**Further practice:** Compare the predicted indicator endpoint with the equivalence point and explain the titration error.

**Chemistry review:** Titration curves depend on concentration, temperature and activity. The equivalence point and indicator endpoint are not identical by definition.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 18: Analytical calibration and validation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of analytical calibration and validation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Analytical calibration and validation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Analytical calibration and validation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Analytical calibration and validation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying analytical calibration and validation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare external calibration, standard addition and internal-standard approaches. Check linearity, residuals, blank response and replicate precision before reporting a concentration. **Evidence:** submit a calibration model, residual plot, uncertainty estimate and a statement of method suitability. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Build a multi-point calibration curve and compare linear and weighted regression. Propagate calibration uncertainty into an unknown concentration and explain how blank correction affects low-level measurements. **Model check:** Do not extrapolate outside the validated range.

**Evidence:** Submit the calibration model, uncertainty propagation and range statement.

**Further practice:** Test a withheld calibration standard and report the prediction error.

**Chemistry review:** Calibration uncertainty, blank variability and sample matrix all affect the final concentration. Report the validated range and decision threshold.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 19: Green chemistry metrics and solvent selection: Advanced concept and worked method

**Learning outcomes:** explain the principles of green chemistry metrics and solvent selection; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Green chemistry metrics and solvent selection**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Green chemistry metrics and solvent selection**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Green chemistry metrics and solvent selection**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying green chemistry metrics and solvent selection, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare reaction mass efficiency, atom economy, E-factor and solvent hazard using a stated process boundary. Explain why a lower waste mass does not automatically mean a lower overall environmental impact. **Evidence:** submit a transparent metric calculation and a solvent-selection justification. **Further study:** [Royal Society of Chemistry](https://edu.rsc.org/) and [UNEP](https://www.unep.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare solvents using toxicity, volatility, renewability, recovery and process performance. Calculate a simple mass-intensity metric and discuss why solvent recovery and waste treatment matter. **Model check:** State the functional unit and avoid labelling a solvent green on one property alone.

**Evidence:** Submit the solvent decision matrix and mass-intensity calculation.

**Further practice:** Compare solvent recovery with replacement and include energy and waste consequences.

**Chemistry review:** Solvent sustainability depends on toxicity, recovery energy, volatility and process context. Avoid broad claims based on a single score.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Chemistry · Day 20: Laboratory safety and reproducible reporting: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of laboratory safety and reproducible reporting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Laboratory safety and reproducible reporting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Laboratory safety and reproducible reporting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Laboratory safety and reproducible reporting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying laboratory safety and reproducible reporting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Prepare a risk assessment that identifies chemical hazards, exposure routes, controls, waste handling and emergency response. Record reagent grade, quantities, instrument settings and deviations so another qualified learner could reproduce the method. **Evidence:** submit a lab notebook extract, safety checklist and reproducibility review. **Further study:** [PubChem](https://pubchem.ncbi.nlm.nih.gov/) and [NIST](https://www.nist.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Create a laboratory risk and data-integrity plan for a hypothetical analytical exercise. Identify hazards, controls, waste route, calibration, raw-data retention and deviations. **Release gate:** Do not conduct chemical work without an approved risk assessment, suitable facilities and qualified supervision.

**Evidence:** Submit the risk assessment, data-integrity plan and release conditions.

**Further practice:** Identify one control that reduces risk and one record that supports reproducibility.

**Chemistry review:** Laboratory safety requires a substance- and apparatus-specific assessment. This educational material does not authorise unsupervised chemical handling.

**Reproducibility record:** Retain the balanced equation, sample or input data, calibration details, units, assumptions and calculation steps for independent review.

**Source check:** Cite the reference edition and verify the stated conditions before applying the result.
## Biology · Day 13: Human and comparative physiology: Advanced concept and worked method

**Learning outcomes:** explain the principles of human and comparative physiology; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Human and comparative physiology**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Human and comparative physiology**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Human and comparative physiology**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying human and comparative physiology, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare how two organisms regulate the same physiological variable under different environmental constraints. Relate structure to function while avoiding claims that one species is a direct model for another without evidence. **Evidence:** submit a comparative table and a feedback-system diagram. **Further study:** [OpenStax Anatomy and Physiology](https://openstax.org/details/books/anatomy-and-physiology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare oxygen transport, cardiovascular response and tissue demand under two physiological conditions. Use partial-pressure gradients and haemoglobin saturation to explain the predicted change. **Validation:** Include ventilation, perfusion and extraction, not diffusion alone.

**Evidence:** Submit the oxygen-transport model and physiological assumptions.

**Further practice:** Compare oxygen delivery when cardiac output changes but lung diffusion remains constant.

**Biology review:** Oxygen delivery depends on circulation and tissue extraction as well as pulmonary exchange. State the physiological boundary being analysed.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 14: Immune response and vaccination evidence: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of immune response and vaccination evidence; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Immune response and vaccination evidence**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Immune response and vaccination evidence**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Immune response and vaccination evidence**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying immune response and vaccination evidence, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish individual immune response from population-level vaccine effectiveness and explain confounding, selection and time effects in observational data. Use official surveillance evidence and communicate uncertainty without giving personal medical advice. **Evidence:** submit a graph interpretation and an evidence-quality appraisal. **Further study:** [WHO Immunization](https://www.who.int/health-topics/vaccines-and-immunization) and [Our World in Data](https://ourworldindata.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare primary and booster immune-response curves and explain memory-cell contribution, waning and population coverage. Distinguish immunogenicity, efficacy and effectiveness. **Validation:** State the endpoint, population and follow-up period.

**Evidence:** Submit the response curves and endpoint/population comparison.

**Further practice:** Explain how variant, age or prior exposure could alter the response curve.

**Biology review:** Vaccine effectiveness depends on population, variant, outcome and time. Antibody measurements are only one part of the evidence.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 15: Plant transport and stress physiology: Advanced concept and worked method

**Learning outcomes:** explain the principles of plant transport and stress physiology; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Plant transport and stress physiology**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Plant transport and stress physiology**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Plant transport and stress physiology**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying plant transport and stress physiology, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Relate xylem transport, phloem translocation and stomatal regulation to water stress. Compare short-term physiological response with longer-term acclimation and genetic adaptation. **Evidence:** design a controlled drought-response dataset exercise and identify at least two confounders. **Further study:** [FAO](https://www.fao.org/) and [OpenStax Biology 2e](https://openstax.org/details/books/biology-2e).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Interpret a plant water-transport dataset and relate root uptake, xylem tension and stomatal response to environmental stress. Explain how soil salinity or heat may alter the pattern. **Validation:** Use species-specific evidence and state the environmental conditions.

**Evidence:** Submit the plant transport analysis and environmental context.

**Further practice:** Compare two species or cultivars and explain why the response cannot be generalised.

**Biology review:** Plant transport depends on water potential, hydraulic resistance and environmental stress. Include the conditions under which measurements were made.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 16: Population ecology and conservation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of population ecology and conservation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Population ecology and conservation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Population ecology and conservation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Population ecology and conservation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying population ecology and conservation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare exponential and logistic growth and identify the assumptions behind carrying capacity. Interpret a species-occurrence dataset while considering sampling bias, spatial scale and missing observations. **Evidence:** submit a population model, sensitivity test and conservation recommendation. **Further study:** [GBIF](https://www.gbif.org/) and [IUCN Red List](https://www.iucnredlist.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate a simple population growth rate and compare it with habitat fragmentation or resource availability. Explain how migration, recruitment and mortality influence the trend. **Validation:** Distinguish census count from effective population size.

**Evidence:** Submit the growth calculation and population-size distinction.

**Further practice:** Identify the demographic variable most likely to change the forecast and explain why.

**Biology review:** Population estimates depend on sampling and detection probability. Distinguish observed abundance from the underlying population size.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 17: Microbial growth and antimicrobial resistance: Advanced concept and worked method

**Learning outcomes:** explain the principles of microbial growth and antimicrobial resistance; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Microbial growth and antimicrobial resistance**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Microbial growth and antimicrobial resistance**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Microbial growth and antimicrobial resistance**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying microbial growth and antimicrobial resistance, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Interpret microbial growth curves and distinguish resistance, tolerance and persistence. Explain selection pressure and the limits of inferring resistance mechanisms from a single phenotype. Classroom work uses published datasets or simulations only; no pathogen culture or antibiotic susceptibility testing outside an approved supervised laboratory. **Evidence:** analyse a supplied growth/resistance dataset. **Further study:** [WHO AMR](https://www.who.int/health-topics/antimicrobial-resistance) and [NCBI](https://www.ncbi.nlm.nih.gov/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Interpret a synthetic antimicrobial susceptibility table and explain selection pressure at a population level. Compare stewardship and infection-prevention strategies. **Safety boundary:** Do not culture or select resistant organisms; use public or synthetic data only.

**Evidence:** Submit the susceptibility interpretation and safety boundary.

**Further practice:** Explain why a resistance marker does not by itself prove clinical resistance or treatment outcome.

**Biology review:** Antimicrobial resistance interpretation depends on organism, method and current breakpoint. Do not translate a synthetic exercise into clinical treatment advice.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 18: Biotechnology and genetic tools: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of biotechnology and genetic tools; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Biotechnology and genetic tools**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Biotechnology and genetic tools**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Biotechnology and genetic tools**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying biotechnology and genetic tools, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare the purpose and limitations of PCR, sequencing, cloning and genome editing, with emphasis on controls, reproducibility and ethical boundaries. Identify what a technique can measure and what it cannot establish. **Evidence:** produce a decision tree for selecting a method for a defined research question. **Further study:** [NCBI](https://www.ncbi.nlm.nih.gov/) and [Ensembl](https://www.ensembl.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare a gene-editing concept with a conventional breeding or screening approach. Explain target specificity, off-target uncertainty, delivery constraints and ethical governance. **Safety boundary:** No wet-lab editing protocol is provided or authorised.

**Evidence:** Submit the approach comparison, uncertainty register and ethics note.

**Further practice:** Identify a potential off-target or delivery issue and explain how governance addresses it.

**Biology review:** Gene-editing concepts involve off-target, delivery and governance risks. Do not treat a proposed design as permission for laboratory execution.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 19: Bioinformatics sequence interpretation: Advanced concept and worked method

**Learning outcomes:** explain the principles of bioinformatics sequence interpretation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Bioinformatics sequence interpretation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Bioinformatics sequence interpretation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Bioinformatics sequence interpretation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying bioinformatics sequence interpretation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Interpret alignment coverage, identity, gaps and database annotations. Explain why a high-scoring sequence match does not automatically prove a protein's biological role. **Evidence:** submit an annotated alignment with accession identifiers, database date and a cautious functional inference. **Further study:** [BLAST at NCBI](https://blast.ncbi.nlm.nih.gov/Blast.cgi) and [UniProt](https://www.uniprot.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Interpret a sequence alignment and identify conserved positions, variants and possible alignment artefacts. Explain how reference choice and sequence quality affect annotation. **Validation:** A variant annotation is not proof of pathogenicity or functional effect.

**Evidence:** Submit the alignment, variant annotation and evidence limits.

**Further practice:** Compare a second reference sequence and explain how alignment quality affects variant interpretation.

**Biology review:** Sequence annotation depends on quality, reference and database release. A variant's predicted consequence is not proof of phenotype.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Biology · Day 20: Experimental design and biological statistics: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of experimental design and biological statistics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Experimental design and biological statistics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Experimental design and biological statistics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Experimental design and biological statistics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying experimental design and biological statistics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Define experimental unit, biological replicate and technical replicate; choose a design that avoids pseudoreplication. State inclusion/exclusion rules and analysis before interpreting outcomes. **Evidence:** submit a protocol, sample-size rationale, data dictionary and analysis plan. **Further study:** [JASP](https://jasp-stats.org/) and [OpenIntro Statistics](https://www.openintro.org/book/os/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Design a biological experiment with a defined hypothesis, controls, randomisation, sample size and analysis plan. Explain biological versus technical replicates and how uncertainty affects interpretation. **Release gate:** Real participant, animal or biological-material work requires the relevant ethics and biosafety approvals.

**Evidence:** Submit the experiment protocol, statistical plan and approvals checklist.

**Further practice:** Identify one source of bias and explain how randomisation or blocking reduces it.

**Biology review:** Biological replicates represent independent biological units; technical repeats do not replace them. State the sampling unit and analysis assumptions.

**Evidence record:** Preserve sample metadata, controls, reference versions, analysis parameters and uncertainty so another reviewer can reproduce the biological interpretation.

**Source check:** Cite the study or dataset and state its limits before extending the conclusion to another organism or population.
## Arts & Humanities · Day 13: Comparative rhetoric and persuasive argument: Advanced concept and worked method

**Learning outcomes:** explain the principles of comparative rhetoric and persuasive argument; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Comparative rhetoric and persuasive argument**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Comparative rhetoric and persuasive argument**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Comparative rhetoric and persuasive argument**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying comparative rhetoric and persuasive argument, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Identify ethos, pathos, logos, framing, evidence selection and omitted alternatives in a public argument. Evaluate whether the rhetorical strategy is fair and whether its factual claims are verifiable. **Evidence:** annotate two contrasting arguments and write a reasoned comparative judgement. **Further study:** [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/) and [OpenLearn](https://www.open.edu/openlearn/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Reconstruct an argument's premises and conclusion, then evaluate rhetorical strategy and evidence. Compare how the argument changes for two audiences and identify the ethical boundary between persuasion and manipulation. **Method check:** A strong rhetorical performance is not proof of validity.

**Evidence:** Submit the argument map and audience comparison.

**Further practice:** Identify a premise that the audience may reject and explain how the evidence can be clarified.

**Interpretive review:** Reconstruct the argument before judging it. Identify the premise most likely to be disputed and explain whether the evidence supports the conclusion.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 14: Translation, adaptation and cultural context: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of translation, adaptation and cultural context; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Translation, adaptation and cultural context**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Translation, adaptation and cultural context**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Translation, adaptation and cultural context**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying translation, adaptation and cultural context, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare literal, idiomatic and adaptive translation choices and document register, audience and cultural references. Use a bilingual dictionary and a monolingual reference rather than relying on machine translation alone. **Evidence:** submit a short annotated translation with alternatives and translator's note. **Further study:** [Collins French–English](https://www.collinsdictionary.com/dictionary/english-french), [Le Robert](https://www.lerobert.com/) and [CNRTL](https://www.cnrtl.fr/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Compare two translations of a short passage and document choices about idiom, register, ambiguity and cultural reference. Explain what is gained or lost in each version. **Method check:** A translation is an interpretive act, not a neutral substitution.

**Evidence:** Submit the translation comparison and decision log.

**Further practice:** Identify an ambiguity that cannot be fully preserved and explain the chosen compromise.

**Interpretive review:** Cite the source-language edition and translator. Explain how idiom, register and ambiguity affect the selected wording.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 15: Philosophy of science and evidence: Advanced concept and worked method

**Learning outcomes:** explain the principles of philosophy of science and evidence; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Philosophy of science and evidence**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Philosophy of science and evidence**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Philosophy of science and evidence**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying philosophy of science and evidence, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Evaluate how observation, measurement, model choice and background theory shape scientific claims. Distinguish a model's predictive usefulness from proof that it is the only possible explanation. **Evidence:** submit an argument map and a critique of one scientific model's assumptions. **Further study:** [Stanford Encyclopedia of Philosophy](https://plato.stanford.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Compare a scientific claim with the methods and evidence that support it. Identify reproducibility, falsifiability, model assumptions and the limits of generalisation. **Method check:** Distinguish a well-supported claim from a claim that is merely widely repeated.

**Evidence:** Submit the scientific claim analysis and evidence-quality note.

**Further practice:** Compare the claim with a counterexample or a limitation in the study design.

**Interpretive review:** Identify the study design, sample and reproducibility evidence. A scientific claim should be interpreted within the population and conditions actually tested.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 16: Media literacy and visual analysis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of media literacy and visual analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Media literacy and visual analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Media literacy and visual analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Media literacy and visual analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying media literacy and visual analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Verify image origin, date, cropping, caption and publication context before interpreting a visual claim. Use reverse-search alternatives or metadata where available, and avoid presenting uncertain identification as fact. **Evidence:** submit an image provenance report and a visual rhetoric analysis. **Further study:** [Wikimedia Commons](https://commons.wikimedia.org/) and [Europeana](https://www.europeana.eu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Evaluate a media image by tracing its source, crop, caption, publication context and circulation. Compare the image's implied claim with the evidence in the original report. **Method check:** Digital manipulation is only one risk; context collapse and selective framing also matter.

**Evidence:** Submit the image/source trace and context comparison.

**Further practice:** Identify how a different crop or caption changes the implied message.

**Interpretive review:** Preserve the original image link and context. Explain how caption, crop, platform and sequence influence the viewer's inference.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 17: Archives, provenance and oral history ethics: Advanced concept and worked method

**Learning outcomes:** explain the principles of archives, provenance and oral history ethics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Archives, provenance and oral history ethics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Archives, provenance and oral history ethics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Archives, provenance and oral history ethics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying archives, provenance and oral history ethics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Draft an oral-history consent script, storage plan and anonymisation approach. Explain ownership, withdrawal, access restrictions and the risk of retraumatisation; participation must be voluntary. **Evidence:** submit an ethics protocol and a mock interview guide without collecting real testimony for this exercise. **Further study:** [UNESCO Memory of the World](https://www.unesco.org/en/memory-world).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Design an oral-history protocol with consent, question framing, recording, transcription, access and withdrawal provisions. Compare testimony with an archival source while preserving the narrator's agency. **Ethics boundary:** Real interviews require appropriate ethics review and informed consent.

**Evidence:** Submit the interview protocol, consent plan and archive comparison.

**Further practice:** Explain how a participant could withdraw or restrict access to their contribution.

**Interpretive review:** Consent must cover recording, storage, access and reuse. Explain how withdrawal, anonymisation and contextual identification risks will be handled.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 18: African intellectual histories and decolonial critique: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of african intellectual histories and decolonial critique; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **African intellectual histories and decolonial critique**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **African intellectual histories and decolonial critique**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **African intellectual histories and decolonial critique**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying african intellectual histories and decolonial critique, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare primary texts and scholarship from African intellectual traditions while attending to language, colonial archives, translation and historical context. Avoid treating Africa as culturally or intellectually uniform. **Evidence:** submit a comparative source analysis that includes at least one African-authored primary or scholarly source. **Further study:** [SOAS](https://www.soas.ac.uk/) and [DOAB](https://www.doabooks.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Compare two African intellectual traditions or writers in their historical and institutional contexts. Identify how colonial categories, language, education and knowledge institutions shaped the debate. **Method check:** Avoid treating African thought as a single tradition or using decolonial critique as a substitute for evidence.

**Evidence:** Submit the contextual comparison and source-attribution note.

**Further practice:** Identify a second source that complicates the intellectual history and explain its context.

**Interpretive review:** Situate each intellectual source in its institution, language and historical moment. Avoid treating a continent or tradition as internally uniform.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 19: Digital humanities and textual interpretation: Advanced concept and worked method

**Learning outcomes:** explain the principles of digital humanities and textual interpretation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Digital humanities and textual interpretation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Digital humanities and textual interpretation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Digital humanities and textual interpretation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying digital humanities and textual interpretation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare close reading with corpus-based pattern discovery and explain why frequency is not equivalent to meaning. Document corpus selection, tokenisation, stop words and limitations. **Evidence:** submit a small reproducible text-analysis notebook and a close-reading check of its result. **Further study:** [Voyant Tools](https://voyant-tools.org/) and [Project Gutenberg](https://www.gutenberg.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Build a reproducible text-analysis exercise using a public-domain corpus. Compare word-frequency or topic patterns with close reading and document corpus selection, tokenisation and exclusions. **Method check:** A computational pattern is a prompt for interpretation, not proof of authorial intent.

**Evidence:** Submit the reproducible text-analysis workflow and close-reading comparison.

**Further practice:** Repeat the analysis with a second corpus sample and explain whether the pattern is robust.

**Interpretive review:** Record corpus version, query, tokenisation and exclusions. Digitised collections may overrepresent certain languages, publishers and periods.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Arts & Humanities · Day 20: Public scholarship and critical communication: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of public scholarship and critical communication; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Public scholarship and critical communication**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Public scholarship and critical communication**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Public scholarship and critical communication**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying public scholarship and critical communication, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Translate a research finding for a non-specialist audience without removing uncertainty or changing its meaning. Provide context, define terms, cite sources and separate established evidence from interpretation. **Evidence:** submit a 700-word public explainer and a short note describing editorial choices. **Further study:** [Zotero](https://www.zotero.org/) and [OpenLearn](https://www.open.edu/openlearn/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended interpretive application:** Prepare a public argument that communicates a humanities finding to a non-specialist audience. Include context, source links, a counterargument and a statement of uncertainty. **Method check:** Preserve complexity without hiding the central claim.

**Evidence:** Submit the public brief, source links and uncertainty statement.

**Further practice:** Identify one uncertainty that should remain visible in the public communication.

**Interpretive review:** Keep uncertainty visible in the final output. A public summary should not make a stronger claim than the sources and method support.

**Source discipline:** Cite stable page, item, line or timestamp locators and distinguish documented facts from interpretation, uncertainty and unresolved provenance.

**Citation check:** Preserve the source edition and access date for each cited item.
## Social Sciences · Day 13: Causal diagrams and confounding: Advanced concept and worked method

**Learning outcomes:** explain the principles of causal diagrams and confounding; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Causal diagrams and confounding**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Causal diagrams and confounding**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Causal diagrams and confounding**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying causal diagrams and confounding, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Draw directed acyclic graphs for confounding, mediation and collider bias. Use the graph to justify a minimal adjustment set and explain why controlling for a collider can create a spurious association. **Evidence:** submit two alternative DAGs and defend the adjustment strategy. **Further study:** [DAGitty](https://www.dagitty.net/) and [World Bank DIME](https://www.worldbank.org/en/research/dime).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Use a causal diagram to compare adjustment sets and explain why controlling for a mediator or collider can bias an estimate. Identify a sensitivity analysis for unmeasured confounding. **Method check:** A graph represents assumptions that must be defended.

**Evidence:** Submit the adjustment-set comparison and sensitivity plan.

**Further practice:** Identify a collider or mediator in the graph and show how inappropriate adjustment could bias the result.

**Research quality review:** Draw the graph before selecting controls. Explain why the adjustment set follows the causal question and how unmeasured confounding remains possible.

**Further review:** Identify a collider or mediator and show how inappropriate adjustment would change the interpretation.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 14: Regression interpretation and diagnostics: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of regression interpretation and diagnostics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Regression interpretation and diagnostics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Regression interpretation and diagnostics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Regression interpretation and diagnostics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying regression interpretation and diagnostics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare linear and logistic model interpretation and inspect residuals, influential observations and functional form. State the target population and avoid causal language when the design does not support it. **Evidence:** submit a reproducible R analysis with diagnostics and cautious interpretation. **Further study:** [R Project](https://www.r-project.org/) and [UCLA IDRE](https://stats.oarc.ucla.edu/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Interpret regression residuals and influence diagnostics. Compare robust and conventional standard errors and explain when clustered uncertainty is appropriate. **Method check:** Diagnostics do not automatically repair a misspecified model.

**Evidence:** Submit the residual/influence analysis and uncertainty method.

**Further practice:** Compare cluster-robust uncertainty with the conventional estimate and state the sampling structure.

**Research quality review:** Match the uncertainty method to the sample structure. Report influential observations and model limitations rather than hiding them through automated diagnostics.

**Further review:** Explain how a clustered sample changes the uncertainty estimate and reporting.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 15: Survey design, sampling and weighting: Advanced concept and worked method

**Learning outcomes:** explain the principles of survey design, sampling and weighting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Survey design, sampling and weighting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Survey design, sampling and weighting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Survey design, sampling and weighting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying survey design, sampling and weighting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Build a sampling plan that addresses strata, clusters, nonresponse and unequal selection probabilities. Explain how weights affect estimates and variance, and document questionnaire translation and pilot testing. **Evidence:** submit a sampling protocol and a data dictionary. **Further study:** [Ghana Statistical Service](https://statsghana.gov.gh/) and [UK Data Service](https://ukdataservice.ac.uk/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Design a survey with clear constructs, neutral questions and a sampling plan. Compare post-stratification weights and discuss how non-response adjustment depends on observed variables. **Method check:** Weighting cannot correct every source of coverage error.

**Evidence:** Submit the survey instrument, sampling frame and weighting note.

**Further practice:** Identify a question that could introduce leading or social-desirability bias and rewrite it neutrally.

**Research quality review:** Test question wording and response options. Explain how non-response, social desirability and mode effects could bias the observed pattern.

**Further review:** Pilot the survey question with a different audience and record any ambiguity or response bias.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 16: Qualitative coding and thematic analysis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of qualitative coding and thematic analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Qualitative coding and thematic analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Qualitative coding and thematic analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Qualitative coding and thematic analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying qualitative coding and thematic analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Create an initial codebook, apply it consistently to a short anonymised text sample and revise codes when evidence does not fit. Document reflexivity, disagreements and negative cases rather than forcing consensus. **Evidence:** submit the codebook, coded excerpt and analytic memo. **Further study:** [SAGE Research Methods](https://methods.sagepub.com/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Code a short interview excerpt using a transparent codebook and compare two coders' interpretations. Explain how reflexive memoing and negative cases improve analysis. **Method check:** Coding consistency does not remove researcher interpretation.

**Evidence:** Submit the codebook, coding comparison and reflexive memo.

**Further practice:** Explain how a second coder or participant feedback could challenge the interpretation.

**Research quality review:** Explain how codes were developed, revised and checked. A second coder can reveal disagreement but cannot remove interpretive judgement.

**Further review:** Identify a negative case that challenges the main theme and explain how it changes the coding.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 17: Policy implementation and evaluation: Advanced concept and worked method

**Learning outcomes:** explain the principles of policy implementation and evaluation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Policy implementation and evaluation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Policy implementation and evaluation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Policy implementation and evaluation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying policy implementation and evaluation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish policy design from implementation and identify actors, resources, incentives and bottlenecks. Build a logic model linking inputs, activities, outputs and outcomes, then define measurable indicators. **Evidence:** submit an implementation map and an evaluation question with a defensible comparison strategy. **Further study:** [World Bank DIME](https://www.worldbank.org/en/research/dime).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Evaluate a policy's implementation chain from inputs to outcomes. Identify implementation fidelity, external factors and unintended effects, then propose a credible comparison. **Method check:** Outputs are not outcomes and a theory of change still requires evidence.

**Evidence:** Submit the implementation map and outcome evaluation strategy.

**Further practice:** Identify an unintended effect and propose an indicator to detect it.

**Research quality review:** Distinguish implementation fidelity from programme impact. Identify the comparison strategy and external conditions that could explain the observed outcome.

**Further review:** Identify a plausible unintended effect and propose a monitoring indicator.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 18: Development indicators and inequality: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of development indicators and inequality; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Development indicators and inequality**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Development indicators and inequality**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Development indicators and inequality**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying development indicators and inequality, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare absolute and relative poverty, inequality measures and multidimensional indicators. Explain how aggregation can hide regional, gender or age differences and inspect disaggregation before making claims. **Evidence:** submit a Ghana data dashboard or chart with source notes and limitations. **Further study:** [Ghana Statistical Service](https://statsghana.gov.gh/) and [World Bank Data](https://data.worldbank.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare inequality indicators and explain the effect of denominator, inflation adjustment and category definition. Identify which dimension of deprivation remains unmeasured. **Method check:** Rankings can change when indicator weights or data quality change.

**Evidence:** Submit the indicator calculations and measurement limitations.

**Further practice:** Recalculate one indicator with a different denominator or weight and explain the ranking change.

**Research quality review:** State whether indicators are comparable across time and groups. Inflation, denominator and category changes can create apparent trends.

**Further review:** Recalculate the trend using a consistent denominator and explain any change.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 19: Governance, institutions and accountability: Advanced concept and worked method

**Learning outcomes:** explain the principles of governance, institutions and accountability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Governance, institutions and accountability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Governance, institutions and accountability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Governance, institutions and accountability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying governance, institutions and accountability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Analyse accountability through rules, information, enforcement and citizen voice. Compare formal oversight mechanisms with practical implementation and distinguish an institutional indicator from direct evidence of individual conduct. **Evidence:** submit a governance case brief supported by primary documents and a counterargument. **Further study:** [World Bank Worldwide Governance Indicators](https://www.worldbank.org/en/publication/worldwide-governance-indicators).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare two governance systems using institutional design, accountability, transparency and public participation. Explain how historical context limits direct ranking. **Method check:** Distinguish formal structure from observed performance.

**Evidence:** Submit the governance comparison and context statement.

**Further practice:** Identify a contextual difference that makes a direct institutional ranking misleading.

**Research quality review:** Compare institutional functions in their historical context. Avoid ranking systems with indicators that do not measure equivalent constructs.

**Further review:** Identify the contextual factor that makes a direct institutional comparison unreliable.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Social Sciences · Day 20: Research ethics and mixed-method synthesis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of research ethics and mixed-method synthesis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Research ethics and mixed-method synthesis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Research ethics and mixed-method synthesis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Research ethics and mixed-method synthesis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying research ethics and mixed-method synthesis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Integrate quantitative patterns with qualitative explanation while preserving contradictions and uncertainty. Protect identities, minimise sensitive data and obtain ethics review before real human-subject recruitment. **Evidence:** submit a mixed-methods synthesis matrix and a protocol appendix. **Further study:** [UK Data Service](https://ukdataservice.ac.uk/) and [World Bank DIME](https://www.worldbank.org/en/research/dime).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Integrate quantitative and qualitative evidence into a mixed-method conclusion. Identify convergence, divergence, uncertainty and one further study that would change the recommendation. **Ethics boundary:** Protect participants and disclose limitations.

**Evidence:** Submit the integrated evidence table, alternative explanation and further-study proposal.

**Further practice:** Identify the missing evidence that would most reduce uncertainty before policy action.

**Research quality review:** Preserve an audit trail from source data to recommendation. Identify the strongest alternative explanation and the evidence still needed.

**Further review:** State what evidence would cause the research team to revise or withdraw the recommendation.

**Reproducibility record:** Preserve the source date, sampling or coding decisions, variable definitions and analysis steps so another reviewer can reproduce the interpretation.
## Business & Management · Day 13: Financial ratio and cash-flow analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of financial ratio and cash-flow analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Financial ratio and cash-flow analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Financial ratio and cash-flow analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Financial ratio and cash-flow analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying financial ratio and cash-flow analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare current, quick, gross-margin, operating-margin and leverage ratios across time and peer context. Explain how accounting policy and seasonality can distort comparisons. **Evidence:** submit a ratio dashboard with a cash-flow interpretation and two caveats. **Further study:** [OpenStax Principles of Accounting](https://openstax.org/details/books/principles-financial-accounting).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Define a customer problem, riskiest assumption and low-cost test for a venture idea. Compare interview feedback with evidence of willingness to pay and operational feasibility. **Decision check:** Specify a result that would cause the idea to change or stop.

**Evidence:** Submit the riskiest-assumption test and a clear decision rule.

**Further practice:** Identify a customer test that would reveal a willingness-to-pay gap before scaling.

**Business review:** A venture test should be designed to disconfirm the riskiest assumption. Positive comments are not equivalent to willingness to pay.

**Further analysis:** Define a stop/go threshold before running the test and explain what result would falsify the idea.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 14: Capital budgeting and net present value: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of capital budgeting and net present value; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Capital budgeting and net present value**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Capital budgeting and net present value**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Capital budgeting and net present value**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying capital budgeting and net present value, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Build project cash flows with initial investment, working capital, tax assumptions and terminal value where appropriate. Test optimistic, base and downside cases and explain why an IRR can mis-rank mutually exclusive projects. **Evidence:** submit a model with sensitivity analysis and a recommendation. **Further study:** [OpenStax Principles of Finance](https://openstax.org/details/books/principles-finance).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Build a business-model canvas and trace how customer segments, value proposition, channels, revenue, costs and key partners fit together. Test the model under a downside scenario. **Validation check:** A canvas is a hypothesis map, not proof of demand.

**Evidence:** Submit the canvas, downside scenario and untested assumptions.

**Further practice:** Explain which business-model assumption is most likely to fail and what evidence would test it.

**Business review:** Validate customer, revenue and cost assumptions independently. A business-model canvas is a hypothesis map, not a forecast or proof of demand.

**Further analysis:** Identify the revenue assumption most sensitive to customer churn and propose a validation method.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 15: Market segmentation and positioning: Advanced concept and worked method

**Learning outcomes:** explain the principles of market segmentation and positioning; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Market segmentation and positioning**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Market segmentation and positioning**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Market segmentation and positioning**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying market segmentation and positioning, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Segment by needs and behaviour as well as demographics, assess segment attractiveness and choose a clear positioning proposition. Test whether the proposed differentiation is credible and relevant to the target customer. **Evidence:** submit a segmentation table, positioning statement and evidence plan. **Further study:** [OpenStax Principles of Marketing](https://openstax.org/details/books/principles-marketing).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate present value and future value for a cash flow at a stated rate and period. Compare nominal and real returns under inflation and explain compounding frequency. **Calculation check:** Match the rate period to the cash-flow timing.

**Evidence:** Submit present/future value calculations and the inflation assumption.

**Further practice:** Recalculate the real return under a second inflation scenario.

**Business review:** State nominal/real rate, compounding convention and timing. The calculation is educational and does not constitute a recommendation to invest.

**Further analysis:** Recalculate the value under a second inflation scenario and explain the real-return difference.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 16: Operations bottlenecks and quality control: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of operations bottlenecks and quality control; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Operations bottlenecks and quality control**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Operations bottlenecks and quality control**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Operations bottlenecks and quality control**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying operations bottlenecks and quality control, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Identify the constraint that limits throughput and distinguish common-cause variation from special-cause signals. Use a simple control chart cautiously and explain what action should follow a signal. **Evidence:** submit a process map, control chart and improvement hypothesis. **Further study:** [OpenStax Principles of Management](https://openstax.org/details/books/principles-management).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Calculate payback and NPV for a small project and compare a base and downside case. Explain why payback ignores cash flows after the cutoff and why the discount rate must match project risk. **Decision check:** Forecasts are conditional estimates.

**Evidence:** Submit payback and NPV calculations with sensitivity analysis.

**Further practice:** Identify a case where IRR can misrank projects and explain why NPV is more reliable.

**Business review:** Forecast uncertainty and project risk should inform the discount rate. Avoid false precision in cash-flow estimates.

**Further analysis:** Identify the assumption with the greatest NPV sensitivity and how a better estimate could be obtained.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 17: Supply-chain risk and inventory policy: Advanced concept and worked method

**Learning outcomes:** explain the principles of supply-chain risk and inventory policy; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Supply-chain risk and inventory policy**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Supply-chain risk and inventory policy**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Supply-chain risk and inventory policy**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying supply-chain risk and inventory policy, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare reorder point, safety stock and periodic review under demand and lead-time uncertainty. Assess supplier concentration, transport disruption, currency exposure and ethical sourcing. **Evidence:** submit an inventory calculation and a risk mitigation matrix. **Further study:** [World Bank Logistics Performance Index](https://lpi.worldbank.org/) and [Ghana Statistical Service](https://statsghana.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Analyse a business scenario involving contract terms, consumer protection or misleading advertising. Identify the legal question, relevant jurisdiction and evidence needed. **Verification boundary:** Check current Ghanaian law with qualified sources before any real legal action.

**Evidence:** Submit the issue map, jurisdiction statement and current-source verification plan.

**Further practice:** Identify the official authority or professional source that must be checked before action.

**Business review:** Legal obligations depend on jurisdiction and facts and can change. The exercise is not legal advice and must not be used as a filing or contract template.

**Further analysis:** Identify the current Ghanaian authority or qualified professional source needed to verify the issue.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 18: Human-resource performance and inclusion: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of human-resource performance and inclusion; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Human-resource performance and inclusion**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Human-resource performance and inclusion**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Human-resource performance and inclusion**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying human-resource performance and inclusion, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Design performance measures that are relevant, controllable and fair. Check for bias in recruitment, evaluation and promotion and consider reasonable accommodation and employee voice. **Evidence:** submit a balanced scorecard and an inclusion audit checklist. **Further study:** [OpenStax Organizational Behavior](https://openstax.org/details/books/organizational-behavior) and [ILO](https://www.ilo.org/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Map board oversight, management responsibility, internal controls and conflict-of-interest disclosure for a hypothetical failure. Explain how audit trails and safe reporting reduce recurrence. **Governance check:** A code of conduct alone does not prove effective oversight.

**Evidence:** Submit the governance map, control response and escalation route.

**Further practice:** Identify an independent control owner and a metric that would show whether remediation works.

**Business review:** Governance requires effective challenge, disclosure and enforcement. A formal code is not enough if incentives or reporting channels undermine it.

**Further analysis:** Propose an independent control owner and a measurable indicator of remediation effectiveness.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 19: Corporate governance and business ethics: Advanced concept and worked method

**Learning outcomes:** explain the principles of corporate governance and business ethics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Corporate governance and business ethics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Corporate governance and business ethics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Corporate governance and business ethics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying corporate governance and business ethics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Analyse conflicts of interest, disclosure, accountability and stakeholder duties in a realistic case. Distinguish legal compliance from ethical responsibility and document how decisions are escalated. **Evidence:** submit a board-level case memo and a conflict-of-interest register. **Further study:** [OECD Corporate Governance](https://www.oecd.org/corporate/) and [Ghana SEC](https://sec.gov.gh/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Compare a product or service across lifecycle energy, materials, labour, waste and end-of-life. Define a functional unit and system boundary and explain trade-offs between cost and impact. **Evidence check:** Disclose data gaps and avoid unsupported sustainability claims.

**Evidence:** Submit the functional-unit comparison, system boundary and impact trade-offs.

**Further practice:** Recalculate the comparison under a different boundary or energy mix.

**Business review:** Define the lifecycle boundary and functional unit and disclose estimates. Avoid claiming net positive impact without complete and credible evidence.

**Further analysis:** Recalculate the impact under a different functional unit or energy source.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
## Business & Management · Day 20: Strategy execution and performance measurement: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of strategy execution and performance measurement; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Strategy execution and performance measurement**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Strategy execution and performance measurement**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Strategy execution and performance measurement**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying strategy execution and performance measurement, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Translate strategy into objectives, leading and lagging indicators, owners, milestones and review cadence. Avoid KPI gaming by pairing quantity with quality, customer and risk measures. **Evidence:** submit a strategy map, balanced scorecard and quarterly review agenda. **Further study:** [OpenStax Principles of Management](https://openstax.org/details/books/principles-management) and [Wharton Academics](https://undergrad.wharton.upenn.edu/academics/).
**Access note:** These linked references are free to access or have a free/open learning route; redistribution rights, account limits and institutional requirements vary, so check the provider's current terms.

**Extended worked application:** Build an integrated business case linking market evidence, unit economics, operations, people, governance and sustainability. Compare two options under a downside scenario and defend the recommendation with a clear evidence trail. **Release gate:** Separate classroom analysis from professional legal, tax or investment advice.

**Evidence:** Submit the integrated case, alternative option and uncertainty statement.

**Further practice:** State the evidence threshold that would justify changing or withdrawing the recommendation.

**Business review:** Separate empirical findings, ethical judgement and recommendation. Identify the qualified professional review required for real-world decisions.

**Further analysis:** Identify a counterargument and explain what new evidence would cause the recommendation to change.

**Reproducibility record:** Preserve the data source, calculation, period, assumptions and decision rule so the analysis can be independently reviewed.

**Citation check:** Record the source edition and access date.
