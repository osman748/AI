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

## Mathematics · Day 02: Linear algebra and vector spaces
**Learning outcomes:** interpret vectors, linear combinations, span and linear independence.
**Core study:** Vectors represent quantities with components. A linear combination scales and adds vectors; a set spans a space when every vector in that space can be expressed by such a combination.
**Worked application:** In R², (3,5)=3(1,0)+5(0,1), so the standard basis spans the plane.
**Practice:** Test whether (1,2) and (2,4) are linearly independent; justify the result using a scalar equation.
**Check:** Distinguish span from linear independence.
**Study references:** 3Blue1Brown *Essence of Linear Algebra*; MIT OCW 18.06.

**Extended instruction and practical:** Test whether a proposed set is a subspace by checking the zero vector, closure under addition and closure under scalar multiplication. Connect span, basis and dimension: a basis is an independent spanning set, not merely a convenient list of vectors. Use row reduction to verify independence. **Evidence:** submit a subspace test, a basis for a stated span and a geometric sketch. **Further study:** [MIT 18.06 Linear Algebra](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [3Blue1Brown Linear Algebra](https://www.3blue1brown.com/topics/linear-algebra/).

## Mathematics · Day 03: Matrices and linear systems
**Learning outcomes:** perform matrix operations and interpret a system geometrically.
**Core study:** A matrix encodes a linear transformation or a system of equations. Row operations preserve the solution set when applied correctly.
**Worked application:** Solve x+y=5 and x−y=1 by elimination to obtain x=3, y=2.
**Practice:** Solve a three-variable system and identify whether it has one, no or infinitely many solutions.
**Check:** Explain what a pivot column indicates.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.06.

**Extended instruction and practical:** Use Gaussian elimination to classify a system as having one solution, no solution or infinitely many solutions. Explain the role of pivots, free variables and rank; do not infer uniqueness merely because a matrix is square. Repeat the calculation in GNU Octave and compare exact row operations with floating-point output. **Evidence:** provide the augmented matrix, row-reduction steps and a check by substitution. **Further study:** [GNU Octave](https://octave.org/) and [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/).

## Mathematics · Day 04: Eigenvalues and applications
**Learning outcomes:** explain eigenvectors and eigenvalues and compute a simple example.
**Core study:** For a square matrix A, a nonzero vector v is an eigenvector when Av=λv. The direction is preserved while its magnitude is scaled or reversed.
**Worked application:** For A=diag(2,3), the coordinate vectors are eigenvectors with eigenvalues 2 and 3.
**Practice:** Find eigenvalues of a 2×2 diagonal matrix and interpret repeated eigenvalues carefully.
**Check:** Why must an eigenvector be nonzero?
**Study references:** MIT OCW 18.06; 3Blue1Brown linear algebra series.

**Extended instruction and practical:** Interpret an eigenvector as a direction preserved by a linear transformation and an eigenvalue as its scale factor. Calculate eigenpairs for a 2×2 matrix, then test diagonalisation and explain what changes when eigenvalues repeat or the matrix is not diagonalisable. Apply the idea to a simple transition matrix. **Evidence:** submit the characteristic polynomial, eigenvectors and a short stability interpretation. **Further study:** [MIT 18.06 eigenvalue lectures](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [GNU Octave](https://octave.org/).

## Mathematics · Day 05: Multivariable functions and partial derivatives
**Learning outcomes:** read a function of several variables and compute partial derivatives.
**Core study:** A multivariable function maps an input tuple to an output. A partial derivative measures local change in one variable while holding the others fixed.
**Worked application:** For f(x,y)=x²y+3y, ∂f/∂x=2xy and ∂f/∂y=x²+3.
**Practice:** Compute both partial derivatives for g(x,y)=x²+xy+y² and interpret them at (1,2).
**Check:** State what is held constant in a partial derivative.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.02.

**Extended instruction and practical:** Interpret a partial derivative as a rate of change while other variables are held fixed. Compare partial derivatives with the total differential and directional derivative; use contour plots to connect the gradient to the direction of steepest increase. **Evidence:** calculate a gradient at a point, estimate a directional derivative and explain the units of each quantity. **Further study:** [OpenStax Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3) and [GeoGebra 3D Calculator](https://www.geogebra.org/3d).

## Mathematics · Day 06: Optimisation and constrained reasoning
**Learning outcomes:** identify stationary points and explain the role of constraints.
**Core study:** Optimisation seeks extrema of an objective over a feasible set. First-order conditions locate candidates; second-order analysis and boundary checks help classify them.
**Worked application:** For f(x)=x²−4x+7, f'(x)=2x−4 gives x=2, and f''(x)=2 confirms a minimum.
**Practice:** Optimise a simple rectangular-area model with a fixed perimeter; state the domain.
**Check:** Why can an unconstrained stationary point fail to solve a constrained problem?
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW optimisation notes.

**Extended instruction and practical:** Distinguish an unconstrained stationary point from a constrained optimum. Use the Hessian to classify local behaviour and Lagrange multipliers to handle an equality constraint; state when boundary checks are also required. Model a simple resource-allocation problem and test how the solution changes when a constraint is tightened. **Evidence:** submit the objective, constraints, stationary conditions and a reasonableness check. **Further study:** [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [SageMath](https://www.sagemath.org/).

## Mathematics · Day 07: Probability distributions
**Learning outcomes:** distinguish discrete and continuous random variables and calculate expectations.
**Core study:** A probability model assigns probabilities to outcomes. Expected value is a long-run average, not a prediction that one trial must equal the mean.
**Worked application:** For a fair six-sided die, E[X]=(1+2+3+4+5+6)/6=3.5.
**Practice:** Compute variance for a two-outcome variable and explain what it measures.
**Check:** Why can an expected value be non-integer?
**Study references:** OpenStax *Introductory Statistics*; Harvard Stat 110.

**Extended instruction and practical:** Identify the support, parameters, expectation and variance of discrete and continuous random variables. Compare Bernoulli, binomial, Poisson and normal models, and explain why a distributional assumption must be justified by the data-generating process. **Evidence:** choose a model for a stated scenario, calculate a probability and explain one limitation. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [R Project](https://www.r-project.org/).

## Mathematics · Day 08: Statistical inference
**Learning outcomes:** interpret sampling distributions, confidence intervals and hypothesis tests.
**Core study:** Inference quantifies uncertainty under a sampling model. A p-value is the probability, assuming the null and model, of data at least as extreme as observed; it is not the probability the null is true.
**Worked application:** Interpret a 95% confidence procedure through repeated-sampling coverage rather than assigning a 95% probability to a fixed parameter.
**Practice:** Critique a report that calls p=0.04 a 96% chance that its hypothesis is correct.
**Check:** Name two assumptions that can undermine an interval.
**Study references:** OpenIntro *Statistics*; OpenStax *Introductory Statistics*.

**Extended instruction and practical:** Distinguish a population parameter from a sample statistic. Build and interpret a confidence interval, state the null and alternative hypotheses, and explain what a p-value does and does not mean. Check assumptions before interpreting a test; statistical significance is not the same as practical importance. **Evidence:** submit a short analysis with assumptions, interval, test result and plain-language conclusion. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [JASP](https://jasp-stats.org/).

## Mathematics · Day 09: Numerical methods and error
**Learning outcomes:** explain approximation error and apply a basic iterative method.
**Core study:** Numerical methods approximate solutions when exact solutions are unavailable or inefficient. Distinguish truncation error, rounding error, stability and convergence.
**Worked application:** Use bisection on a continuous function with opposite signs at interval endpoints; each iteration halves the bracket.
**Practice:** Approximate a root to three decimal places and report the final interval and stopping criterion.
**Check:** Why does a small residual not always guarantee a small solution error?
**Study references:** *Fundamentals of Numerical Computation* (Driscoll & Braun); MIT OCW numerical methods.

**Extended instruction and practical:** Compare bisection and Newton's method for root finding, and explain convergence, stopping criteria, conditioning and round-off. Use a deliberately ill-conditioned example to show why a small residual does not always imply a small error in the solution. **Evidence:** submit iteration tables, an error estimate and a method-selection justification. **Further study:** [GNU Octave](https://octave.org/) and [NIST Digital Library of Mathematical Functions](https://dlmf.nist.gov/).

## Mathematics · Day 10: Discrete structures and graph theory
**Learning outcomes:** model networks with graphs and distinguish paths, cycles and connectivity.
**Core study:** A graph consists of vertices and edges. Directed/undirected and weighted/unweighted choices encode different relationships.
**Worked application:** Represent a transport network as a weighted graph and explain why shortest distance and shortest travel time can differ.
**Practice:** Apply breadth-first search to a small unweighted graph and record the discovery order.
**Check:** What property makes a tree different from a general connected graph?
**Study references:** MIT OCW 6.042J; *Discrete Mathematics and Its Applications* (Rosen).

**Extended instruction and practical:** Represent a network using vertices, edges, adjacency lists and matrices. Compare breadth-first search, depth-first search and shortest-path reasoning, and distinguish a tree from a general connected graph. **Evidence:** model a small Ghanaian transport or campus network, calculate a shortest route and discuss how an unavailable edge changes the result. **Further study:** [OpenDSA](https://opendsa-server.cs.vt.edu/) and [MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/).

## Mathematics · Day 11: Mathematical modelling and sensitivity
**Learning outcomes:** formulate a model, state assumptions and test parameter sensitivity.
**Core study:** A model is a purposeful simplification, not reality itself. Sensitivity analysis asks how outputs change when inputs or assumptions change.
**Worked application:** Build a linear cost model C(q)=F+vq and compare how a 10% change in v affects total cost at two production levels.
**Practice:** Write a model for household energy use; list omitted variables and explain likely bias.
**Check:** Why should model assumptions be reported alongside results?
**Study references:** SIAM educational modelling resources; OpenStax quantitative texts.

**Extended instruction and practical:** Translate a real question into variables, parameters, equations and explicit assumptions. Perform dimensional checks and vary one parameter at a time to identify sensitivity; distinguish uncertainty in inputs from uncertainty in model structure. **Evidence:** submit a one-page model card containing assumptions, parameter ranges, sensitivity results and limitations. **Further study:** [OpenStax Calculus](https://openstax.org/subjects/math) and [R Project](https://www.r-project.org/).

## Mathematics · Day 12: Year 2 synthesis and reproducible investigation
**Learning outcomes:** integrate proof, linear algebra, calculus, probability and computation in a defensible analysis.
**Core study:** A rigorous mathematical report defines notation, states assumptions, shows derivations, checks units/domains and separates exact results from numerical approximations.
**Worked application:** Analyse a small synthetic dataset with a linear model, report residuals and explain why association alone is not causal evidence.
**Practice:** Submit a short reproducible notebook or handwritten derivation with an independent verification.
**Check:** Identify one mathematical claim, its assumptions and a possible counterexample.
**Assessment:** Portfolio: proof, matrix problem, optimisation model, uncertainty analysis and reflective limitations statement.
**Study references:** OpenIntro Statistics; MIT OCW 18.06/18.02; *Fundamentals of Numerical Computation*.

**Extended instruction and practical:** Combine proof, linear algebra, probability, inference and numerical computation in one small investigation. Keep source data, assumptions, calculations and plots in a reproducible notebook; another learner should be able to rerun the work and obtain the same result. **Evidence:** submit the notebook, a concise report and a reflection identifying one limitation. **Further study:** [Jupyter](https://jupyter.org/) and [Zotero](https://www.zotero.org/).

## Physics · Day 01: Mathematical tools and physical modelling
**Learning outcomes:** use vectors, dimensions and approximations to represent physical systems.
**Core study:** Physical models connect measurable quantities through assumptions. Dimensional consistency is necessary but not sufficient for correctness.
**Worked application:** Check that v²=u²+2as is dimensionally consistent: every term has units m²s⁻².
**Practice:** Resolve a force into perpendicular components and state the chosen coordinate system.
**Check:** What can dimensional analysis detect, and what can it not prove?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

**Extended instruction and practical:** Choose a coordinate system before resolving vectors and state the idealisations in the model (point mass, rigid body, negligible drag or steady state). Use dimensional analysis to detect inconsistent equations, then explain why dimensional agreement alone cannot prove a model. **Evidence:** submit a free-body diagram, unit check and assumptions table. **Further study:** [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1) and [PhET](https://phet.colorado.edu/).

## Physics · Day 02: Rotational dynamics
**Learning outcomes:** calculate torque and relate angular acceleration to moment of inertia.
**Core study:** Torque depends on force, lever arm and angle. Rotational dynamics parallels translation but uses angular variables and moment of inertia.
**Worked application:** A perpendicular 10 N force applied 0.20 m from a pivot produces 2 N·m torque.
**Practice:** Compare two mass distributions with equal total mass but different rotational inertia.
**Check:** Why does moving mass farther from an axis increase rotational inertia?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

**Extended instruction and practical:** Relate torque to angular acceleration through the moment of inertia and distinguish torque from angular momentum. Compare a solid disk and a hoop with equal mass and radius, then explain how mass distribution changes rotational response. **Evidence:** submit a free-body diagram, torque balance and calculation with SI units. **Further study:** [OpenStax University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1) and [Tracker](https://physlets.org/tracker/).

## Physics · Day 03: Oscillations and resonance
**Learning outcomes:** model simple harmonic motion and identify resonance conditions.
**Core study:** Restoring forces proportional to displacement produce simple harmonic motion. Damping removes energy; driving can amplify response near resonance.
**Worked application:** For a mass-spring system, angular frequency is ω=√(k/m).
**Practice:** Predict how doubling mass changes the oscillation period when the spring constant is fixed.
**Check:** Distinguish natural frequency from driving frequency.
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

**Extended instruction and practical:** Compare free, damped and driven oscillations. Identify how damping changes amplitude and resonance width; do not treat resonance as unlimited growth because real systems dissipate energy. **Evidence:** use a spring-mass or pendulum simulation to plot displacement against time and estimate period and damping. **Further study:** [PhET](https://phet.colorado.edu/) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1).

## Physics · Day 04: Waves and Fourier ideas
**Learning outcomes:** relate wave speed, frequency and wavelength and interpret superposition.
**Core study:** A travelling wave transports energy. Superposition explains interference; Fourier analysis represents complex periodic signals as component frequencies.
**Worked application:** A 500 Hz sound wave travelling at 340 m/s has wavelength 0.68 m.
**Practice:** Sketch constructive and destructive interference for two coherent waves.
**Check:** Does a wave transport matter over a full cycle in a uniform medium?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

**Extended instruction and practical:** Connect wavelength, frequency, phase and propagation speed, then interpret superposition and standing-wave boundary conditions. Use a simple Fourier decomposition to show how a complex periodic signal can be represented by sinusoidal components. **Evidence:** submit a labelled wave diagram and a short spectrum interpretation. **Further study:** [PhET Wave Interference](https://phet.colorado.edu/en/simulations/wave-interference) and [MIT OCW 8.03](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/).

## Physics · Day 05: Thermodynamic laws
**Learning outcomes:** apply energy conservation and distinguish state variables from path-dependent quantities.
**Core study:** The first law relates internal-energy change to heat and work under a stated sign convention. The second law constrains spontaneous processes and entropy.
**Worked application:** For a closed system receiving 500 J heat and doing 120 J work, ΔU=380 J under ΔU=Q−W.
**Practice:** Analyse an idealised cycle and identify where waste heat must be rejected.
**Check:** Why can heat not be treated as a state property?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 2.005.

**Extended instruction and practical:** State the system boundary and sign convention before applying the first law. Distinguish heat, work and internal energy, and use the second law to explain why energy conservation does not imply that all energy is available for useful work. **Evidence:** solve a simple cycle and annotate energy transfers on a PV diagram. **Further study:** [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) and [MIT OCW thermodynamics](https://ocw.mit.edu/).

## Physics · Day 06: Electric fields and potential
**Learning outcomes:** distinguish field and potential and apply superposition.
**Core study:** Electric field describes force per unit charge; electric potential describes potential energy per unit charge. Field is vector-valued, potential scalar-valued.
**Worked application:** For a point charge, E=kQ/r² radially and V=kQ/r.
**Practice:** Sketch field direction and potential sign around positive and negative point charges.
**Check:** Can electric potential be zero where electric field is nonzero?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Distinguish electric field as force per unit charge from electric potential as energy per unit charge. Use equipotential lines to infer field direction and compare the field of a point charge with a parallel-plate approximation. **Evidence:** submit field-line and equipotential sketches with a calculation and boundary assumptions. **Further study:** [PhET Charges and Fields](https://phet.colorado.edu/en/simulations/charges-and-fields) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).

## Physics · Day 07: Circuits and transient response
**Learning outcomes:** analyse RC circuits and explain time constants.
**Core study:** Kirchhoff's laws express charge conservation and energy conservation in lumped circuits. Capacitor voltage changes exponentially in a first-order RC response.
**Worked application:** For R=10 kΩ and C=100 μF, τ=RC=1 s.
**Practice:** Sketch charging voltage at t=τ and t=3τ; state approximate fractions of final voltage.
**Check:** What physical change occurs when capacitance increases?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Apply Kirchhoff's laws with a consistent current direction, then interpret the time constant of an RC circuit as the scale over which voltage changes. Compare the ideal model with component tolerance and measurement loading. **Evidence:** simulate a low-voltage RC response and submit a labelled graph with fitted time constant. **Further study:** [Falstad Circuit Simulator](https://www.falstad.com/circuit/) and [PhET Circuit Construction Kit](https://phet.colorado.edu/en/simulations/circuit-construction-kit-dc).

## Physics · Day 08: Magnetism and induction
**Learning outcomes:** explain magnetic forces and Faraday's law.
**Core study:** Magnetic force acts on moving charges and currents. Changing magnetic flux induces electromotive force; Lenz's law sets the direction opposing the flux change.
**Worked application:** Predict induced-current direction when a magnet approaches a conducting loop, stating the viewing direction.
**Practice:** Compare transformer operation with a direct-current steady state.
**Check:** Why is a changing flux central to induction?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

**Extended instruction and practical:** Use the right-hand rule to establish magnetic-force direction and Faraday's law to relate changing magnetic flux to induced emf. Explain Lenz's law as a consequence of energy conservation rather than a memorised direction rule. **Evidence:** model a coil-and-magnet experiment and predict how speed, turns and orientation affect the induced signal. **Further study:** [PhET Faraday's Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).

## Physics · Day 09: Geometrical and physical optics
**Learning outcomes:** apply ray diagrams and explain interference/diffraction limits.
**Core study:** Ray optics approximates propagation when features are large relative to wavelength. Wave optics explains interference and diffraction.
**Worked application:** Use the thin-lens equation with a stated sign convention to locate an image.
**Practice:** Draw a converging-lens ray diagram for an object beyond twice the focal length.
**Check:** When does a ray approximation become unreliable?
**Study references:** OpenStax *University Physics Volume 3*.

**Extended instruction and practical:** Distinguish ray optics from wave optics and state when each approximation is valid. Use the thin-lens equation with a sign convention, then explain diffraction and interference where aperture size is comparable to wavelength. **Evidence:** construct a ray diagram and interpret a double-slit or diffraction simulation. **Further study:** [PhET Bending Light](https://phet.colorado.edu/en/simulations/bending-light) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).

## Physics · Day 10: Modern physics foundations
**Learning outcomes:** interpret photon energy, matter waves and quantisation.
**Core study:** Quantum theory predicts discrete outcomes and wave-like behaviour. Classical intuition is limited at atomic scales.
**Worked application:** Use E=hf to compare photon energies at two frequencies.
**Practice:** Explain why increasing light intensity differs from increasing photon frequency in the photoelectric effect.
**Check:** What observation challenges a purely classical wave explanation of photoemission?
**Study references:** OpenStax *University Physics Volume 3*; MIT OCW 8.04.

**Extended instruction and practical:** Explain why classical models fail for selected atomic and photoelectric observations. Relate photon energy to frequency and distinguish a model's predictive success from a complete physical explanation. **Evidence:** interpret a photoelectric-effect dataset and identify which observations support the quantum model. **Further study:** [PhET Photoelectric Effect](https://phet.colorado.edu/en/simulations/photoelectric) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).

## Physics · Day 11: Experimental design and uncertainty
**Learning outcomes:** plan a controlled measurement and report uncertainty transparently.
**Core study:** Random and systematic effects require different treatment. Calibration, repeated measurements, uncertainty propagation and clear plots support reproducibility.
**Worked application:** For independent uncertainties in x and y, propagate uncertainty for z=xy using relative uncertainties for small errors.
**Practice:** Design an experiment to estimate g using video timing; identify confounders and calibration steps.
**Check:** Why do repeated measurements not remove a fixed calibration bias?
**Study references:** NIST measurement uncertainty guidance; OpenStax laboratory materials.

**Extended instruction and practical:** Separate random uncertainty, systematic bias and instrument resolution. Plan repeated measurements, calculate mean and spread, and propagate uncertainty through a derived quantity using an appropriate approximation. **Evidence:** submit a lab notebook page, uncertainty budget and a graph with units and error bars. **Further study:** [NIST measurement resources](https://www.nist.gov/pml) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-1).

## Physics · Day 12: Physics investigation and synthesis
**Learning outcomes:** connect a model, measurement, uncertainty and physical interpretation.
**Core study:** A defensible report states the model, assumptions, apparatus, raw observations, analysis method, uncertainty, deviations and limits.
**Worked application:** Compare a measured oscillator period with a theoretical prediction and discuss damping and timing resolution.
**Practice:** Submit a data table, plot with units, uncertainty estimate and a short evidence-based conclusion.
**Check:** Distinguish agreement within uncertainty from proof of a model.
**Assessment:** Reproducible experimental report using safe, low-voltage or simulation-based apparatus.
**Study references:** OpenStax University Physics; NIST uncertainty guidance.

**Extended instruction and practical:** Frame a testable question, identify independent/dependent variables and specify controls before collecting or simulating data. Compare a theoretical prediction with observed values and discuss model limitations. **Evidence:** submit a reproducible mini-report with method, raw data, calculations, uncertainty and conclusion. **Further study:** [Tracker Video Analysis](https://physlets.org/tracker/) and [PhET](https://phet.colorado.edu/).

## Engineering · Day 01: Requirements and systems architecture
**Learning outcomes:** translate stakeholder needs into verifiable engineering requirements.
**Core study:** A requirement should be necessary, unambiguous, feasible and testable. Architecture decomposes a system into functions, interfaces and constraints.
**Worked application:** Convert “low-cost water monitor” into measurable accuracy, power, service-life and safety requirements.
**Practice:** Create a traceability matrix linking five stakeholder needs to design requirements and tests.
**Check:** Explain the difference between a need and a specification.
**Study references:** NASA Systems Engineering Handbook; INCOSE systems engineering overview.

**Extended instruction and practical:** Translate stakeholder language into measurable acceptance criteria and trace each requirement to a design element and verification method. Distinguish functional requirements from constraints, interfaces and non-functional requirements. **Evidence:** submit a context diagram, requirements traceability matrix and three testable acceptance criteria for a Ghana-relevant water-monitoring or energy system. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).

## Engineering · Day 02: Engineering materials and selection
**Learning outcomes:** compare materials using properties, environment and lifecycle constraints.
**Core study:** Material selection balances stiffness, strength, toughness, corrosion resistance, manufacturability, cost and environmental impacts.
**Worked application:** Compare aluminium and carbon steel for a lightweight bracket using density, corrosion exposure and joining constraints.
**Practice:** Build a weighted decision matrix and test how changing weights changes the result.
**Check:** Why is the material with the highest strength not always the best choice?
**Study references:** *Materials Science and Engineering* (Callister & Rethwisch); MIT OCW materials courses.

**Extended instruction and practical:** Compare stiffness, strength, toughness, density, corrosion behaviour, joining and lifecycle cost rather than selecting by one property. State service temperature, loading and environmental exposure before ranking candidate materials. **Evidence:** submit a weighted decision matrix and sensitivity test showing whether the preferred material changes when cost or durability is prioritised. **Further study:** [MIT OpenCourseWare Materials Science](https://ocw.mit.edu/) and [Engineering LibreTexts](https://eng.libretexts.org/).

## Engineering · Day 03: Solid mechanics and failure
**Learning outcomes:** calculate stress/strain and identify failure modes.
**Core study:** Normal stress approximates force per area; strain measures relative deformation. Design requires safety factors and attention to fatigue, buckling and fracture.
**Worked application:** A 2 kN axial load on a 100 mm² section gives nominal stress 20 MPa.
**Practice:** Compare tensile failure and Euler buckling conceptually; state assumptions for each model.
**Check:** Why can a slender column fail below material yield stress?
**Study references:** OpenStax *University Physics*; MIT OCW mechanics of materials.

**Extended instruction and practical:** Draw a free-body diagram before calculating axial stress, strain or bending response. Compare yielding, brittle fracture, fatigue and buckling, and explain why a nominal stress calculation alone cannot establish safe design. **Evidence:** submit a worked loading case, a failure-mode table and an explicit safety-factor assumption. **Further study:** [MIT Mechanical Engineering](https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2/) and [FreeCAD](https://www.freecad.org/).

## Engineering · Day 04: Thermofluids and energy systems
**Learning outcomes:** apply conservation of mass and energy to simple flow/thermal systems.
**Core study:** Control-volume analysis tracks mass and energy crossing system boundaries. Real devices include losses and non-ideal behaviour.
**Worked application:** Estimate heat required to warm a known water mass using Q=mcΔT and state the neglected losses.
**Practice:** Draw a boundary around a pump or heat exchanger and list energy interactions.
**Check:** Why must system boundaries be explicit?
**Study references:** NPTEL thermodynamics and fluid mechanics courses; OpenStax physics.

**Extended instruction and practical:** Define the control volume and sign convention before applying mass and energy balances. Compare conduction, convection and radiation, then use continuity and pressure/height terms to analyse a simple flow system. **Evidence:** submit a labelled control-volume diagram, a calculation with units and a short statement of model assumptions. **Further study:** [OpenModelica](https://openmodelica.org/) and [OpenStax University Physics](https://openstax.org/details/books/university-physics-volume-2).

## Engineering · Day 05: Circuits, sensors and signal conditioning
**Learning outcomes:** design a safe measurement chain from sensor to recorded value.
**Core study:** Sensors convert physical quantities into signals. Calibration, range, resolution, noise and loading affect measurement quality.
**Worked application:** Map temperature → sensor resistance → divider voltage → ADC reading → calibrated temperature.
**Practice:** Specify a low-voltage sensor system and identify its error sources.
**Check:** Distinguish resolution from accuracy.
**Study references:** All About Circuits; NPTEL instrumentation courses.

**Extended instruction and practical:** Trace the complete measurement chain from physical quantity to sensor, conditioning, analogue-to-digital conversion and recorded value. Include sensor range, calibration, noise, resolution and grounding; do not treat a displayed number as automatically accurate. **Evidence:** produce a block diagram and a calibration table using a simulated low-voltage sensor. **Further study:** [KiCad](https://www.kicad.org/) and [Qucs-S](https://ra3xdh.github.io/).

## Engineering · Day 06: Control systems
**Learning outcomes:** explain feedback, stability and controller trade-offs.
**Core study:** A feedback controller compares measured output with a setpoint. Proportional, integral and derivative actions have different effects on error and response.
**Worked application:** Trace how a thermostat responds to a temperature below its setpoint.
**Practice:** Sketch a block diagram and identify sensor, controller, actuator, plant and disturbance.
**Check:** Why can excessive controller gain cause oscillation?
**Study references:** MIT OCW control systems; NPTEL control engineering.

**Extended instruction and practical:** Distinguish open-loop from closed-loop control and identify the plant, sensor, controller, actuator and feedback signal. Use a first-order response to interpret time constant, overshoot and settling time before tuning gains. **Evidence:** submit a block diagram, step-response plot and explanation of one stability/performance trade-off. **Further study:** [Scilab/Xcos](https://www.scilab.org/) and [GNU Octave](https://octave.org/).

## Engineering · Day 07: CAD, drawings and tolerances
**Learning outcomes:** communicate design intent through dimensioned drawings and tolerance schemes.
**Core study:** Drawings define geometry, datums, fits, surface finish and inspection requirements. Tolerances must reflect function and process capability.
**Worked application:** Specify a shaft-hole fit for a rotating assembly using a recognised tolerance system, then identify the inspection method.
**Practice:** Produce a dimensioned sketch with datums and a tolerance rationale.
**Check:** Why does tighter tolerance usually increase cost?
**Study references:** NPTEL engineering drawing; ASME Y14 overview (consult licensed standards where required).

**Extended instruction and practical:** Model a simple part with constrained sketches and parametric features, then communicate it through orthographic views, dimensions and a tolerance scheme. Explain how datum choice and tolerance stack-up affect assembly. **Evidence:** submit a native CAD file, a dimensioned drawing and a short design-intent note. **Further study:** [FreeCAD](https://www.freecad.org/) and [LibreCAD](https://librecad.org/).

## Engineering · Day 08: Manufacturing and process planning
**Learning outcomes:** select a manufacturing process based on geometry, material, volume and quality.
**Core study:** Casting, machining, forming, joining and additive processes have different design limits, costs and quality controls.
**Worked application:** Compare machining and additive manufacture for a one-off complex bracket versus a high-volume simple component.
**Practice:** Create a process plan with inspection gates and likely defects.
**Check:** Why should design for manufacture be considered early?
**Study references:** NPTEL manufacturing processes; MIT manufacturing resources.

**Extended instruction and practical:** Select a manufacturing route by geometry, material, batch size, tolerance, finish, tooling and quality requirements. Compare subtractive, forming, joining and additive processes; identify inspection points and likely defects. **Evidence:** submit a process flow, operation sequence and inspection plan for a small component. **Further study:** [MIT OpenCourseWare Mechanical Engineering](https://ocw.mit.edu/) and [Engineering LibreTexts](https://eng.libretexts.org/).

## Engineering · Day 09: Reliability, safety and risk
**Learning outcomes:** identify hazards and prioritise risk reduction.
**Core study:** Risk analysis considers severity and likelihood but should not rely only on a numerical score. The hierarchy of controls prioritises elimination and engineering controls over warnings and PPE.
**Worked application:** Use a simple FMEA to identify failure mode, effect, cause, detection and mitigation for a pump.
**Practice:** Develop a hazard register and verify that each control has an owner and test.
**Check:** Why is PPE lower in the hierarchy than elimination?
**Study references:** OSHA hierarchy of controls; NASA risk management handbook.

**Extended instruction and practical:** Use a hazard register and failure-mode-and-effects analysis to separate severity, likelihood and detectability. Apply the hierarchy of controls and show how design changes reduce risk before relying on warnings or personal protective equipment. **Evidence:** submit an FMEA with ranked risks, mitigations, owners and residual-risk statements. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).

## Engineering · Day 10: Software, data and digital engineering
**Learning outcomes:** explain how simulation, version control and data provenance support engineering.
**Core study:** Models and simulations are only as reliable as assumptions, input data, validation and implementation. Versioned design records improve traceability.
**Worked application:** Compare a simulated beam deflection with a hand calculation and explain why agreement alone is not validation.
**Practice:** Write a verification plan for a small simulation.
**Check:** Distinguish verification from validation.
**Study references:** NASA Systems Engineering Handbook; NPTEL computational engineering.

**Extended instruction and practical:** Treat engineering software as part of the evidence chain: document version, inputs, units, assumptions and validation checks. Compare analytical estimates with a numerical model and test sensitivity to mesh, time step or solver tolerance where applicable. **Evidence:** submit a reproducible calculation notebook and a verification note. **Further study:** [GNU Octave](https://octave.org/), [Python](https://www.python.org/) and [Jupyter](https://jupyter.org/).

## Engineering · Day 11: Sustainability and lifecycle thinking
**Learning outcomes:** compare design alternatives across lifecycle stages.
**Core study:** Lifecycle assessment considers extraction, production, transport, use and end-of-life. Functional units and system boundaries determine what comparisons mean.
**Worked application:** Compare two lighting options per lumen-hour, stating lifetime and electricity assumptions.
**Practice:** Identify burden shifting in a product redesign.
**Check:** Why can a product with lower use-phase energy still have higher total impact?
**Study references:** UNEP lifecycle initiative; openLCA learning resources.

**Extended instruction and practical:** Evaluate a design across material extraction, manufacture, transport, operation, maintenance and end-of-life. Avoid claiming that one option is greener without declaring the functional unit and system boundary. **Evidence:** submit a simplified lifecycle comparison and identify data gaps that could reverse the result. **Further study:** [UNEP Life Cycle Initiative](https://www.lifecycleinitiative.org/) and [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).

## Engineering · Day 12: Integrated design review
**Learning outcomes:** present a traceable concept with evidence, risks and test strategy.
**Core study:** Design reviews evaluate requirements coverage, interfaces, calculations, manufacturability, safety, maintainability and lifecycle consequences.
**Worked application:** Build a verification matrix that links each critical requirement to a test, analysis or inspection.
**Practice:** Submit concept drawings, calculations, risk register, bill of materials and validation plan for a low-risk community need.
**Check:** What evidence would cause you to reject your preferred design?
**Assessment:** Team or individual design dossier with explicit assumptions and review response.
**Study references:** NASA Systems Engineering Handbook; INCOSE overview.

**Extended instruction and practical:** Present a design as a traceable response to requirements, not as a collection of attractive drawings. Review interfaces, manufacturability, maintainability, safety, cost, verification and unresolved assumptions. **Evidence:** submit a design-review pack containing drawings, risk register, bill of materials, test plan and decision log. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).

## Chemistry · Day 01: Chemical thermodynamics
**Learning outcomes:** distinguish enthalpy, entropy and Gibbs energy.
**Core study:** Thermodynamics describes energy and spontaneity. A negative Gibbs energy change indicates thermodynamic favourability under stated conditions, not necessarily a fast reaction.
**Worked application:** Explain why a reaction can be spontaneous but kinetically slow.
**Practice:** Interpret signs of ΔH and ΔS at different temperatures using ΔG=ΔH−TΔS.
**Check:** Why does thermodynamic favourability not specify reaction rate?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

**Extended instruction and practical:** Define the system and surroundings, select a sign convention and distinguish state functions from path-dependent heat and work. Use Gibbs energy to discuss spontaneity only at the stated temperature, pressure and composition; kinetics determines how quickly change occurs. **Evidence:** solve a ΔG calculation and explain why a favourable reaction may be slow. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).

## Chemistry · Day 02: Molecular structure and spectroscopy
**Learning outcomes:** connect molecular energy levels to absorption spectra.
**Core study:** Spectroscopy measures interaction of matter with electromagnetic radiation. Different regions reveal electronic, vibrational or rotational transitions.
**Worked application:** Interpret a simplified IR spectrum by matching broad functional-group regions, while noting overlapping bands.
**Practice:** Compare what UV-Vis and IR can reveal about an unknown sample.
**Check:** Why should a spectrum be interpreted with reference standards and sample context?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

**Extended instruction and practical:** Connect molecular symmetry and bond environment to spectral features. Compare UV-Vis electronic transitions with IR vibrational modes and explain why sample preparation, concentration and reference spectra matter. **Evidence:** annotate a supplied IR spectrum and justify two candidate functional groups while identifying one ambiguity. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/) and [Chemistry LibreTexts](https://chem.libretexts.org/).

## Chemistry · Day 03: Reaction mechanisms and kinetics
**Learning outcomes:** infer rate laws from data and distinguish mechanisms from net equations.
**Core study:** Mechanisms are sequences of elementary steps. The experimentally determined rate law is not generally obtained by reading coefficients from the overall balanced equation.
**Worked application:** Use initial-rate data to infer reaction orders for a hypothetical reaction.
**Practice:** Propose a mechanism consistent with a supplied rate law and identify what experiment could distinguish alternatives.
**Check:** What is the rate-determining step in a simplified mechanism?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

**Extended instruction and practical:** Distinguish an overall balanced equation from a proposed sequence of elementary steps. Use initial-rate data to infer reaction orders, then identify what additional experiment could distinguish two plausible mechanisms. **Evidence:** submit a rate-law derivation, units for the rate constant and a mechanism-evidence note. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [Chemistry LibreTexts](https://chem.libretexts.org/).

## Chemistry · Day 04: Advanced equilibrium and acid-base systems
**Learning outcomes:** analyse coupled equilibria and buffer capacity qualitatively.
**Core study:** Equilibrium constants depend on temperature; activities provide a more rigorous treatment than concentrations in non-ideal systems.
**Worked application:** Use Henderson-Hasselbalch only within its appropriate buffer assumptions and explain its limitations near extreme dilution.
**Practice:** Compare buffer response when acid/base is added at two different buffer concentrations.
**Check:** Why is pH not a direct measure of total acid concentration?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

**Extended instruction and practical:** Compare reaction quotient Q with equilibrium constant K and predict the direction of net change. For buffer systems, state the valid range of the Henderson–Hasselbalch approximation and explain why dilution and strong-acid addition affect capacity differently. **Evidence:** calculate a buffer pH before and after a small addition and discuss the model limits. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [ChemCollective](https://chemcollective.org/).

## Chemistry · Day 05: Electrochemistry and energy storage
**Learning outcomes:** connect cell potential, free energy and electrochemical operation.
**Core study:** Cell voltage reflects redox driving force under defined conditions. Concentration, temperature and electrode state affect real-cell performance.
**Worked application:** Use E°cell to determine the sign of ΔG° via ΔG°=−nFE°cell.
**Practice:** Compare battery capacity, voltage, energy density, power and cycle life as distinct metrics.
**Check:** Why is voltage alone insufficient to compare batteries?
**Study references:** OpenStax *Chemistry 2e*; NPTEL electrochemistry.

**Extended instruction and practical:** Balance oxidation and reduction half-reactions, identify anode/cathode and relate cell potential to Gibbs energy. Compare ideal cell voltage with practical battery constraints such as internal resistance, capacity, cycle life and safety. **Evidence:** submit a galvanic-cell diagram, balanced reaction and a comparison of two storage chemistries. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).

## Chemistry · Day 06: Organic reaction pathways
**Learning outcomes:** recognise functional-group transformations and reason about selectivity.
**Core study:** Organic mechanisms track electron movement, intermediates and reaction conditions. Regioselectivity and stereoselectivity influence products.
**Worked application:** Draw curved-arrow electron flow for a simple nucleophilic substitution and state assumptions about substrate and solvent.
**Practice:** Compare SN1 and SN2 pathways using substrate structure and solvent effects.
**Check:** Why should reaction conditions accompany a proposed mechanism?
**Study references:** OpenStax *Organic Chemistry*; LibreTexts organic chemistry.

**Extended instruction and practical:** Track electron movement using curved-arrow notation and identify nucleophile, electrophile, leaving group and reaction conditions. Compare substitution and elimination pathways while stating how substrate structure, solvent and temperature affect the outcome. **Evidence:** submit a mechanism with arrows, products and a brief selectivity explanation. **Further study:** [Chemistry LibreTexts Organic Chemistry](https://chem.libretexts.org/Bookshelves/Organic_Chemistry) and [OpenStax Organic Chemistry](https://openstax.org/subjects/science).

## Chemistry · Day 07: Stereochemistry and biomolecular chemistry
**Learning outcomes:** interpret stereoisomers and explain why three-dimensional structure matters.
**Core study:** Enantiomers and diastereomers differ in their spatial relationships; biological systems can respond differently to stereoisomers.
**Worked application:** Assign R/S configuration for a simple molecule using priority rules.
**Practice:** Identify chiral centres in supplied structures and discuss a biological consequence of stereospecific binding.
**Check:** Are all molecules with a chiral centre optically active mixtures? Explain.
**Study references:** OpenStax Organic Chemistry; OpenStax Biochemistry.

**Extended instruction and practical:** Assign stereochemical descriptors from a three-dimensional structure and distinguish enantiomers, diastereomers and constitutional isomers. Relate molecular shape and non-covalent interactions to binding without assuming that a drawing alone proves biological activity. **Evidence:** submit labelled stereochemical structures and an explanation of one structure–function relationship. **Further study:** [Avogadro](https://avogadro.cc/) and [RCSB Protein Data Bank](https://www.rcsb.org/).

## Chemistry · Day 08: Analytical method validation
**Learning outcomes:** evaluate calibration, selectivity, precision, accuracy and detection limits.
**Core study:** Analytical methods require validation appropriate to intended use. Calibration range, blanks, controls, matrix effects and uncertainty matter.
**Worked application:** Fit a calibration line to synthetic standards and inspect residuals rather than relying only on R².
**Practice:** Draft a validation plan for measuring a water-quality analyte using safe standards or simulated data.
**Check:** Why does high R² not establish absence of bias?
**Study references:** Eurachem method validation guide; IUPAC analytical terminology.

**Extended instruction and practical:** Distinguish accuracy, precision, selectivity, sensitivity, detection limit, quantification limit and recovery. Use a calibration curve to estimate an unknown and inspect residuals before accepting a linear model. **Evidence:** submit calibration data, regression, residual plot and a validation checklist. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).

## Chemistry · Day 09: Environmental and green chemistry
**Learning outcomes:** assess chemical processes through hazard, waste and lifecycle lenses.
**Core study:** Green chemistry prioritises prevention, safer solvents, energy efficiency and renewable feedstocks where feasible. Hazard and exposure are related but distinct.
**Worked application:** Compare two hypothetical synthesis routes by atom economy, solvent hazard and waste treatment.
**Practice:** Redesign a process to reduce hazardous inputs without hiding trade-offs.
**Check:** Why is “natural” not equivalent to “safe”?
**Study references:** US EPA green chemistry; ACS Green Chemistry Institute.

**Extended instruction and practical:** Evaluate a chemical process using atom economy, waste, hazard, solvent choice and energy demand. Distinguish hazard from exposure and avoid describing a substance as safe without context. **Evidence:** compare two hypothetical synthesis routes using a transparent metric table and identify missing environmental data. **Further study:** [Royal Society of Chemistry Education](https://edu.rsc.org/) and [UNEP](https://www.unep.org/).

## Chemistry · Day 10: Materials and polymer chemistry
**Learning outcomes:** connect structure, processing and properties in materials.
**Core study:** Polymer properties depend on chain architecture, molecular weight, crystallinity, crosslinking and additives.
**Worked application:** Explain how crosslink density affects elasticity and solvent response in a conceptual comparison.
**Practice:** Compare thermoplastics, thermosets and elastomers for a defined application.
**Check:** Why can recycling a polymer be technically difficult even when it is thermoplastic?
**Study references:** OpenStax Chemistry; MIT OCW materials science.

**Extended instruction and practical:** Relate monomer structure, chain architecture, crystallinity and cross-linking to polymer properties. Compare thermoplastics, thermosets and elastomers and connect material choice to temperature, load, degradation and recycling constraints. **Evidence:** submit a structure–property comparison for a packaging or water-system application. **Further study:** [Materials Project](https://materialsproject.org/) and [Chemistry LibreTexts](https://chem.libretexts.org/).

## Chemistry · Day 11: Computational chemistry and data literacy
**Learning outcomes:** interpret model outputs and understand limits of computational prediction.
**Core study:** Molecular models depend on approximations, parameterisation and validation. Visualisation is not experimental proof.
**Worked application:** Compare a predicted molecular geometry with known qualitative bonding expectations and flag unsupported precision.
**Practice:** Document inputs, method, software version and uncertainty for a small open-source modelling exercise.
**Check:** Why must a computational result be benchmarked?
**Study references:** NIST Chemistry WebBook; Avogadro documentation; computational chemistry open course notes.

**Extended instruction and practical:** Treat computational outputs as model-dependent predictions. Record molecular geometry, method, basis set or software assumptions where available, and compare predicted properties with experimental evidence. **Evidence:** build and inspect a small molecule in Avogadro and submit a reproducible record of the input and output. **Further study:** [Avogadro](https://avogadro.cc/) and [PubChem](https://pubchem.ncbi.nlm.nih.gov/).

## Chemistry · Day 12: Integrated analytical investigation
**Learning outcomes:** design a safe, reproducible chemical investigation and communicate uncertainty.
**Core study:** Chemical investigations require risk assessment, appropriate controls, traceable calculations, waste planning and transparent reporting.
**Worked application:** Analyse a synthetic calibration dataset and report concentration with uncertainty and limitations.
**Practice:** Submit a method, risk assessment, synthetic or approved low-risk data, calculations, plots and conclusion.
**Check:** Identify the strongest limitation in your method and how to reduce it.
**Assessment:** Evidence-based analytical report; no hazardous synthesis or unsupervised wet-lab activity.
**Study references:** Eurachem; NIST Chemistry WebBook; OpenStax Chemistry 2e.

**Extended instruction and practical:** Design a bounded investigation that combines sample preparation, calibration, measurement, uncertainty and interpretation. Include blanks, standards, replicates and contamination controls; no hazardous wet-lab work should be attempted without qualified supervision. **Evidence:** submit a method plan, risk assessment, sample data analysis and limitations statement. **Further study:** [ChemCollective](https://chemcollective.org/) and [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).

## Biology · Day 01: Molecular genetics and genome organisation
**Learning outcomes:** explain genome structure, gene regulation and variation.
**Core study:** Genomes include coding and non-coding regions, regulatory elements and structural variation. Gene expression depends on cellular context.
**Worked application:** Trace a hypothetical regulatory change through transcription and protein abundance without assuming a one-gene/one-trait relationship.
**Practice:** Annotate a simple gene model and identify promoter, exons, introns and regulatory sequence.
**Check:** Why does a gene's presence not guarantee its expression?
**Study references:** OpenStax *Biology 2e*; NCBI Bookshelf.

## Biology · Day 02: Cell signalling and regulation
**Learning outcomes:** describe receptor signalling and feedback.
**Core study:** Cells detect signals through receptors and transduction pathways. Amplification, feedback and cross-talk shape responses.
**Worked application:** Map ligand → receptor → intracellular relay → response and identify a negative-feedback point.
**Practice:** Compare endocrine and local signalling using distance, duration and target specificity.
**Check:** How can the same signal produce different effects in different cell types?
**Study references:** OpenStax Biology 2e; NCBI Bookshelf cell biology.

## Biology · Day 03: Evolutionary mechanisms and phylogenomics
**Learning outcomes:** distinguish selection, drift, gene flow and mutation and interpret trees.
**Core study:** Evolution changes heritable variation in populations. Phylogenetic trees represent hypotheses of shared ancestry, not ladders of progress.
**Worked application:** Interpret a small tree and identify the most recent common ancestor of two taxa.
**Practice:** Explain how population bottlenecks alter genetic diversity.
**Check:** Does a longer branch necessarily mean an organism is “more evolved”?
**Study references:** OpenStax Biology 2e; Understanding Evolution (UC Berkeley).

## Biology · Day 04: Microbial ecology and host interactions
**Learning outcomes:** explain microbial communities and host-microbe interactions.
**Core study:** Microbes participate in nutrient cycles and host ecosystems. Interactions range from mutualism to pathogenicity; context shapes outcomes.
**Worked application:** Analyse a conceptual food-web role for nitrogen-fixing microbes.
**Practice:** Evaluate a microbiome claim and identify whether evidence is observational or experimental.
**Check:** Why is correlation between a microbe and a disease insufficient to establish causation?
**Study references:** OpenStax Microbiology; NCBI Bookshelf.

## Biology · Day 05: Immunity, infection and public health
**Learning outcomes:** compare immune mechanisms and interpret population-level prevention.
**Core study:** Innate and adaptive immunity interact. Public-health interventions require evidence, equity analysis and careful risk communication.
**Worked application:** Trace antigen recognition to clonal expansion at a conceptual level.
**Practice:** Interpret a hypothetical vaccine-effectiveness table and identify confounding.
**Check:** Distinguish individual protection from population-level impact.
**Study references:** OpenStax Microbiology; WHO public-health learning resources.

## Biology · Day 06: Human physiology and homeostasis
**Learning outcomes:** model physiological regulation across organ systems.
**Core study:** Homeostasis maintains variables within viable ranges through sensors, control centres and effectors. Physiological systems interact rather than operate independently.
**Worked application:** Diagram negative feedback for thermoregulation.
**Practice:** Explain how respiratory and circulatory systems jointly support oxygen delivery.
**Check:** Why is homeostasis dynamic rather than a perfectly fixed state?
**Study references:** OpenStax *Anatomy and Physiology*.

## Biology · Day 07: Plant physiology and agriculture
**Learning outcomes:** connect plant transport, photosynthesis and environmental response.
**Core study:** Plant function depends on water potential, stomatal regulation, light, carbon availability and nutrient status.
**Worked application:** Explain how drought can affect stomatal conductance and carbon assimilation.
**Practice:** Design a non-destructive observational study of plant growth with controls.
**Check:** Why can fertiliser additions fail to increase yield?
**Study references:** OpenStax Biology 2e; FAO open learning resources.

## Biology · Day 08: Ecology, conservation and climate
**Learning outcomes:** evaluate ecosystem change and conservation evidence.
**Core study:** Ecosystem responses involve species interactions, habitat connectivity, disturbance and climate. Conservation decisions include social and governance dimensions.
**Worked application:** Interpret a hypothetical species occupancy dataset with detection limitations.
**Practice:** Propose indicators for monitoring a local habitat without disturbing wildlife.
**Check:** Why does non-detection not prove absence?
**Study references:** IPBES assessments; OpenStax Biology 2e.

## Biology · Day 09: Biotechnology and genome analysis
**Learning outcomes:** explain PCR, sequencing and responsible interpretation of genomic data.
**Core study:** Molecular tools amplify or read nucleic acids but require controls, quality assessment and careful interpretation. Genetic information has privacy and equity implications.
**Worked application:** Interpret a synthetic sequence-quality summary and identify low-confidence regions.
**Practice:** Draft an ethical data-management plan for a public reference-genome exercise.
**Check:** Why is a sequence match not automatically a clinical diagnosis?
**Study references:** NCBI training; EMBL-EBI training.

## Biology · Day 10: Bioinformatics and reproducible analysis
**Learning outcomes:** use reference databases conceptually and document computational workflows.
**Core study:** Bioinformatics combines biological questions with data structures, algorithms and statistical inference. Database version, metadata and preprocessing affect reproducibility.
**Worked application:** Outline a BLAST-style similarity search and distinguish similarity from homology.
**Practice:** Record accession, database release, parameters and limitations for a public sequence analysis.
**Check:** Why is “similarity” not interchangeable with “homology”?
**Study references:** EMBL-EBI training; NCBI BLAST tutorials.

## Biology · Day 11: Research ethics, biosafety and evidence
**Learning outcomes:** identify ethical approval, consent, biosafety and data-integrity obligations.
**Core study:** Research involving people, animals, pathogens or genetic modification requires appropriate oversight and facilities. Student work should use simulations, public data or approved low-risk activities.
**Worked application:** Evaluate whether a proposed study needs institutional ethics review and biosafety assessment before any activity begins.
**Practice:** Write a risk/ethics checklist for a public-data project.
**Check:** Why is “educational purpose” not an exemption from safety rules?
**Study references:** WHO Laboratory Biosafety Manual; institutional ethics guidance; NCBI research integrity resources.

## Biology · Day 12: Integrative life-sciences investigation
**Learning outcomes:** combine biological theory, data analysis, ethics and reproducibility.
**Core study:** Strong biological conclusions match the design and data; they state uncertainty, limitations and alternative explanations.
**Worked application:** Analyse a synthetic ecology or gene-expression dataset and distinguish descriptive from causal claims.
**Practice:** Submit a proposal, data dictionary, analysis plan, ethical safeguards and reproducible report.
**Check:** Identify one source of bias and a feasible mitigation.
**Assessment:** Public-data or simulated-data project; no human/animal experimentation, pathogen culture or genetic modification.
**Study references:** NCBI; EMBL-EBI; WHO biosafety resources.

## Arts & Humanities · Day 01: Advanced interpretation and theory
**Learning outcomes:** compare interpretive frameworks and justify a method.
**Core study:** Interpretive frameworks foreground different questions; no framework removes the need for textual, historical and material evidence.
**Worked application:** Read a short text through formalist and historical lenses, noting what each explains and overlooks.
**Practice:** Write a thesis with evidence and a plausible counter-reading.
**Check:** How does a theoretical lens shape what counts as relevant evidence?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn humanities courses.

## Arts & Humanities · Day 02: Archives, memory and historiography
**Learning outcomes:** assess archival silences, provenance and competing historical narratives.
**Core study:** Archives are shaped by institutions, preservation and power. Absence in a record is not proof an event did not occur.
**Worked application:** Compare two accounts of one event and trace differences in audience, date and source access.
**Practice:** Build a source map and identify missing voices without inventing testimony.
**Check:** What can oral testimony contribute and what limits remain?
**Study references:** UNESCO Memory of the World; OpenLearn history courses.

## Arts & Humanities · Day 03: Comparative literature and world texts
**Learning outcomes:** compare texts across contexts without flattening cultural differences.
**Core study:** Comparative reading attends to translation, genre, circulation, historical setting and unequal power.
**Worked application:** Compare a translated passage with its translator's note and discuss interpretive choices.
**Practice:** Prepare a comparative close reading with cited textual evidence.
**Check:** Why should a translation be treated as an interpretation?
**Study references:** OpenLearn literature; public-domain texts at Project Gutenberg.

## Arts & Humanities · Day 04: Language, discourse and society
**Learning outcomes:** analyse language variation, discourse and language ideology.
**Core study:** Language variation is patterned and socially situated; dialect difference is not evidence of cognitive deficiency.
**Worked application:** Analyse how register and audience change a public announcement.
**Practice:** Collect no personal data; use public texts to compare framing and vocabulary.
**Check:** Distinguish descriptive linguistics from prescriptive judgement.
**Study references:** OpenLearn linguistics; Linguistic Society of America resources.

## Arts & Humanities · Day 05: Philosophy of knowledge and science
**Learning outcomes:** evaluate evidence, explanation and limits of knowledge claims.
**Core study:** Epistemology examines knowledge and justification; philosophy of science studies models, explanation, evidence and theory change.
**Worked application:** Compare falsifiability, explanatory scope and evidence for two competing claims.
**Practice:** Reconstruct an argument and identify hidden premises.
**Check:** Does a theory become true merely because it is widely accepted?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn philosophy.

## Arts & Humanities · Day 06: Ethics, aesthetics and public reasoning
**Learning outcomes:** apply ethical frameworks and analyse aesthetic judgement.
**Core study:** Ethical theories illuminate different dimensions of a dilemma. Aesthetic judgements can be reasoned while remaining sensitive to context and disagreement.
**Worked application:** Evaluate a public-art controversy through consequences, duties and care.
**Practice:** Present a reasoned position and respond fairly to a strong objection.
**Check:** Why is disagreement not the same as “anything goes”?
**Study references:** Stanford Encyclopedia of Philosophy; OpenLearn ethics.

## Arts & Humanities · Day 07: Visual culture and material analysis
**Learning outcomes:** analyse images and objects with attention to material, circulation and power.
**Core study:** Visual analysis includes composition, medium, patronage, display, reproduction and reception.
**Worked application:** Compare an artwork's original context with its current online circulation.
**Practice:** Produce an accessible visual analysis with alt text and image-rights notes.
**Check:** Why does provenance matter for cultural objects?
**Study references:** Smarthistory; UNESCO cultural heritage resources.

## Arts & Humanities · Day 08: Music, performance and sound studies
**Learning outcomes:** analyse performance as embodied, social and time-based practice.
**Core study:** Music analysis can address rhythm, timbre, form and performance context; recordings do not capture every aspect of live practice.
**Worked application:** Compare two public-domain recordings or licensed excerpts and describe differences without claiming one is culturally superior.
**Practice:** Create a listening map with timestamps and contextual notes.
**Check:** What is lost when performance is reduced to a recording?
**Study references:** OpenLearn music; Smithsonian Folkways educational resources.

## Arts & Humanities · Day 09: Media, rhetoric and digital publics
**Learning outcomes:** evaluate framing, platform incentives and multimodal persuasion.
**Core study:** Media messages combine language, image, sound and distribution systems. Engagement metrics do not establish accuracy or public value.
**Worked application:** Compare headlines about the same public event and identify framing differences.
**Practice:** Create a source-verification checklist for a public claim.
**Check:** Why is virality not a credibility signal?
**Study references:** UNESCO media and information literacy resources; First Draft archive materials.

## Arts & Humanities · Day 10: Heritage, restitution and cultural rights
**Learning outcomes:** assess heritage debates through law, ethics, community authority and provenance.
**Core study:** Cultural heritage debates involve historical acquisition, ownership, stewardship, access and living community interests.
**Worked application:** Map stakeholders and evidence in a hypothetical restitution case.
**Practice:** Draft a balanced public interpretation that distinguishes established facts from contested claims.
**Check:** Why should affected communities participate in decisions about their heritage?
**Study references:** UNESCO 1970 Convention materials; ICOM resources.

## Arts & Humanities · Day 11: Creative research and public scholarship
**Learning outcomes:** combine research, creative practice and accessible communication.
**Core study:** Practice-led research documents process and reflection; public scholarship adapts form without weakening evidence.
**Worked application:** Turn a researched question into a small exhibition, podcast outline or annotated digital essay.
**Practice:** Include citations, rights clearance, accessibility and audience rationale.
**Check:** How can creative form change interpretation?
**Study references:** OpenLearn; Humanities Commons.

## Arts & Humanities · Day 12: Humanities capstone studio
**Learning outcomes:** produce a sourced, ethical and accessible interpretation.
**Core study:** A strong humanities project makes a bounded claim, explains method, cites primary and secondary evidence, addresses counter-interpretations and respects rights.
**Worked application:** Prepare an exhibit label and longer research note from the same evidence base.
**Practice:** Submit a research dossier, annotated bibliography, prototype and reflective revision log.
**Check:** Identify the strongest counter-reading and how your evidence responds.
**Assessment:** Public-facing humanities portfolio with citation, consent and rights audit.
**Study references:** Humanities Commons; UNESCO; Stanford Encyclopedia of Philosophy.

## Social Sciences · Day 01: Research design and causal questions
**Learning outcomes:** distinguish descriptive, associational and causal questions.
**Core study:** Design begins with a question, unit of analysis, target population and estimand. Causal claims require explicit assumptions and defensible comparison.
**Worked application:** Convert “does transport improve attendance?” into a measurable population, intervention and outcome.
**Practice:** Draw a causal diagram and identify plausible confounders.
**Check:** Why does controlling for every available variable sometimes introduce bias?
**Study references:** OpenStax *Research Methods in Psychology*; World Bank DIME resources.

## Social Sciences · Day 02: Sampling and measurement
**Learning outcomes:** evaluate sampling frames, nonresponse and construct validity.
**Core study:** Measures operationalise constructs but may omit important dimensions. Sampling and response processes shape generalisability.
**Worked application:** Compare simple random, stratified and cluster sampling for a multi-region household study.
**Practice:** Draft a survey item and identify leading wording and response burden.
**Check:** Why can a very large convenience sample be biased?
**Study references:** OpenIntro Statistics; World Bank survey methods resources.

## Social Sciences · Day 03: Regression and statistical inference
**Learning outcomes:** interpret regression coefficients, uncertainty and model diagnostics.
**Core study:** Regression describes conditional relationships under model assumptions. Omitted variables, measurement error and selection threaten interpretation.
**Worked application:** Interpret a slope in a model with units and a defined reference group.
**Practice:** Inspect residual plots and explain one violation and its consequence.
**Check:** Does statistical significance imply policy importance?
**Study references:** OpenIntro Statistics; UCLA IDRE regression resources.

## Social Sciences · Day 04: Qualitative methods and mixed methods
**Learning outcomes:** compare interviews, observation, document analysis and mixed-method designs.
**Core study:** Qualitative methods examine meaning and process; rigour includes transparent sampling, reflexivity, coding decisions and ethical care.
**Worked application:** Build a codebook from a short public document and record an ambiguous coding decision.
**Practice:** Design an interview guide without collecting sensitive data or recruiting participants without approval.
**Check:** What is the role of reflexivity?
**Study references:** SAGE Research Methods open resources; OpenLearn social science.

## Social Sciences · Day 05: Sociology, inequality and institutions
**Learning outcomes:** analyse social stratification and institutional mechanisms.
**Core study:** Inequality is multidimensional and produced through interacting institutions, policies and histories. Avoid treating group averages as individual traits.
**Worked application:** Map mechanisms connecting school resources, geography and educational outcomes.
**Practice:** Critique an aggregate statistic and propose a disaggregated but privacy-safe analysis.
**Check:** Explain ecological fallacy.
**Study references:** OpenStax *Introduction to Sociology 3e*; World Inequality Database.

## Social Sciences · Day 06: Economics and public policy
**Learning outcomes:** apply incentives, opportunity cost and market-failure concepts.
**Core study:** Economic models clarify trade-offs but depend on assumptions. Externalities, information asymmetry and public goods can motivate policy intervention.
**Worked application:** Diagram a negative externality and compare tax, regulation and information approaches.
**Practice:** Identify distributional effects and implementation constraints of a proposed policy.
**Check:** Why does efficiency not settle every equity question?
**Study references:** OpenStax *Principles of Economics 3e*; CORE Econ.

## Social Sciences · Day 07: Political institutions and governance
**Learning outcomes:** compare institutions, accountability and collective-action problems.
**Core study:** Governance includes formal rules and informal practices. Institutional comparisons require attention to historical and contextual differences.
**Worked application:** Map accountability relationships in a local public-service delivery chain.
**Practice:** Analyse a public policy document and distinguish stated objectives from implementation evidence.
**Check:** Why is a written policy not proof of effective implementation?
**Study references:** OpenStax *American Government* (conceptual use only); International IDEA resources.

## Social Sciences · Day 08: Psychology and behavioural evidence
**Learning outcomes:** evaluate behavioural claims and research designs.
**Core study:** Psychological findings depend on sampling, measurement, replication and context. Avoid generalising narrow samples to all populations.
**Worked application:** Critique a hypothetical experiment for demand characteristics and selection.
**Practice:** Propose a preregistered, low-risk analysis of an existing public dataset.
**Check:** What does replication add to confidence in a finding?
**Study references:** OpenStax *Psychology 2e*; Psychological Science Accelerator resources.

## Social Sciences · Day 09: Human geography and spatial analysis
**Learning outcomes:** interpret spatial patterns and geographic data limitations.
**Core study:** Spatial data reflect boundaries, scale, mobility and uneven measurement. Maps can create misleading impressions through classification and denominator choices.
**Worked application:** Compare rates and counts on a choropleth map and explain the difference.
**Practice:** Design a privacy-safe map using aggregated public data.
**Check:** What is the modifiable areal unit problem?
**Study references:** QGIS Training Manual; WorldPop data documentation.

## Social Sciences · Day 10: Development, environment and global systems
**Learning outcomes:** analyse development indicators and environmental justice.
**Core study:** Composite indicators hide weighting choices. Development is multidimensional and environmental costs/benefits are unevenly distributed.
**Worked application:** Compare GDP per capita with health and education indicators for a cautious interpretation.
**Practice:** Create an indicator dashboard and explain missingness and comparability limits.
**Check:** Why is GDP not a complete welfare measure?
**Study references:** UNDP Human Development Reports; World Bank Open Data.

## Social Sciences · Day 11: Ethics, privacy and policy evaluation
**Learning outcomes:** protect participants and evaluate policy evidence.
**Core study:** Consent, confidentiality, minimisation, secure storage and equitable treatment matter. Evaluation design must consider spillovers and unintended effects.
**Worked application:** Assess privacy risk in a small-area dataset and propose aggregation or suppression.
**Practice:** Draft an ethics protocol for public-data analysis and a theory of change.
**Check:** Why can de-identified data still carry re-identification risk?
**Study references:** Belmont Report; UK Data Service ethics resources; World Bank DIME.

## Social Sciences · Day 12: Evidence-to-policy capstone
**Learning outcomes:** produce a transparent research brief with proportionate recommendations.
**Core study:** A policy brief should separate evidence, uncertainty, values and recommendation; state who benefits, who bears costs and what would change the conclusion.
**Worked application:** Convert a regression or qualitative finding into a bounded recommendation with implementation assumptions.
**Practice:** Submit a reproducible analysis plan, evidence table, equity review and two-page brief using public or synthetic data.
**Check:** State the strongest alternative explanation and a follow-up evaluation.
**Assessment:** Research and policy portfolio; no unapproved human-subject recruitment.
**Study references:** World Bank DIME; UNDP; OpenIntro Statistics.

## Business & Management · Day 01: Financial statements and accounting analysis
**Learning outcomes:** interpret income statements, balance sheets and cash-flow statements.
**Core study:** Accrual profit differs from cash. Accounting policies, estimates and reporting periods shape interpretation.
**Worked application:** Trace a credit sale through revenue, receivables and later cash collection.
**Practice:** Calculate working capital and identify one liquidity warning from a synthetic set of statements.
**Check:** How can profit rise while operating cash falls?
**Study references:** OpenStax *Principles of Accounting*; IFRS educational materials.

## Business & Management · Day 02: Managerial accounting and decisions
**Learning outcomes:** use contribution margin, break-even and relevant-cost reasoning.
**Core study:** Decision models separate fixed and variable costs within a relevant range. Sunk costs should not determine forward-looking choices.
**Worked application:** Break-even quantity equals fixed cost divided by contribution per unit under stated assumptions.
**Practice:** Compare make-or-buy alternatives and identify omitted qualitative factors.
**Check:** Why can average cost mislead a short-run decision?
**Study references:** OpenStax managerial accounting; MIT OCW management accounting.

## Business & Management · Day 03: Corporate finance and investment appraisal
**Learning outcomes:** explain time value of money, NPV and risk.
**Core study:** Discounted cash flow compares cash flows at a common valuation date. Forecast uncertainty and discount-rate assumptions matter.
**Worked application:** Calculate a simple NPV from a small set of hypothetical cash flows and a stated discount rate.
**Practice:** Sensitivity-test the NPV to lower revenue and higher cost assumptions.
**Check:** Why is a positive NPV not a guarantee of realised returns?
**Study references:** OpenStax *Principles of Finance*; Corporate Finance Institute free concepts.

## Business & Management · Day 04: Marketing research and customer insight
**Learning outcomes:** design ethical customer research and distinguish stated preference from behaviour.
**Core study:** Segmentation and positioning require evidence. Surveys, interviews and behavioural data each have biases and limits.
**Worked application:** Draft a problem interview guide that asks about past behaviour rather than leading respondents.
**Practice:** Create a segment hypothesis and specify evidence that would falsify it.
**Check:** Why are compliments not equivalent to willingness to pay?
**Study references:** OpenStax *Principles of Marketing*; Strategyzer free resources.

## Business & Management · Day 05: Operations and process improvement
**Learning outcomes:** model process flow, capacity and bottlenecks.
**Core study:** Throughput is constrained by bottlenecks; local efficiency improvements can worsen overall flow if they shift queues.
**Worked application:** Calculate throughput for a three-stage process and identify the limiting stage.
**Practice:** Map a service process and propose a measurable improvement with a balancing metric.
**Check:** Why should quality and safety be balancing measures?
**Study references:** OpenStax *Principles of Management*; MIT OCW operations management.

## Business & Management · Day 06: Supply chains and procurement
**Learning outcomes:** evaluate suppliers, inventory and resilience.
**Core study:** Supply chains trade off cost, lead time, quality, resilience and environmental impact. Procurement requires transparent criteria and conflict-of-interest controls.
**Worked application:** Compare reorder-point scenarios using demand and lead-time assumptions.
**Practice:** Build a supplier scorecard and stress-test a single-source disruption.
**Check:** Why is lowest unit price not always lowest total cost?
**Study references:** OpenLearn supply chain management; World Bank procurement framework.

## Business & Management · Day 07: Strategy and competitive analysis
**Learning outcomes:** assess industry structure, capabilities and strategic fit.
**Core study:** Frameworks organise inquiry but do not replace evidence. Competitive advantage depends on capabilities and context, not slogans.
**Worked application:** Apply a value-chain analysis to a small service organisation.
**Practice:** Compare two strategic options with explicit assumptions and execution risks.
**Check:** What evidence would disconfirm a proposed competitive advantage?
**Study references:** OpenStax *Principles of Management*; OpenLearn strategy.

## Business & Management · Day 08: People management and organisational behaviour
**Learning outcomes:** analyse motivation, teams, performance and organisational culture.
**Core study:** Management practices interact with incentives, power, job design and psychological safety. Avoid universal claims from narrow studies.
**Worked application:** Diagnose a team coordination failure using role clarity, information flow and incentives.
**Practice:** Design a fair performance-feedback process with an appeal route.
**Check:** Why can individual incentives undermine team outcomes?
**Study references:** OpenStax *Organizational Behavior*; CIPD open resources.

## Business & Management · Day 09: Entrepreneurship and business-model validation
**Learning outcomes:** test assumptions before committing resources.
**Core study:** A business model links customers, value, delivery and revenue. Experiments should test the riskiest assumptions at low cost.
**Worked application:** Design a landing-page or prototype test with a defined success metric and ethical disclosure.
**Practice:** Build a 90-day validation plan and cash runway model using conservative assumptions.
**Check:** Why is early interest not the same as repeat demand?
**Study references:** Strategyzer; MIT entrepreneurship open materials.

## Business & Management · Day 10: Governance, law and responsible conduct
**Learning outcomes:** identify governance duties, conflicts and compliance questions.
**Core study:** Governance assigns oversight and accountability. Legal requirements vary by jurisdiction and must be checked against current official sources.
**Worked application:** Map decision rights and escalation paths for a small organisation.
**Practice:** Create a risk register covering privacy, consumer protection, employment, tax and conflicts; verify Ghana-specific obligations from official sources before action.
**Check:** Why is a generic online checklist not legal advice?
**Study references:** OECD corporate governance principles; Ghana Revenue Authority and Office of the Registrar of Companies official guidance.

## Business & Management · Day 11: Digital business, analytics and sustainability
**Learning outcomes:** use metrics responsibly and assess digital operating risks.
**Core study:** Metrics can create perverse incentives. Data governance, cybersecurity, accessibility and lifecycle impacts are part of digital strategy.
**Worked application:** Distinguish acquisition, activation, retention and revenue metrics for a hypothetical platform.
**Practice:** Draft a dashboard specification with metric definitions, privacy safeguards and sustainability indicators.
**Check:** How can a vanity metric conceal poor retention?
**Study references:** OECD digital economy resources; Google Analytics demo data documentation; UN SDGs.

## Business & Management · Day 12: Integrated venture and management portfolio
**Learning outcomes:** integrate customer evidence, operations, finance, governance and impact.
**Core study:** A credible plan separates verified facts, estimates and hypotheses; includes downside scenarios and clear decision gates.
**Worked application:** Stress-test a simple cash-flow forecast and explain what assumptions dominate the outcome.
**Practice:** Submit a concise business plan, customer evidence, operating workflow, cash forecast, risk register and validation milestones.
**Check:** Name the three assumptions most likely to invalidate the plan.
**Assessment:** Responsible venture portfolio using synthetic or consented low-risk evidence; no unsupported market-size claims.
**Study references:** OpenStax accounting/finance/management; Strategyzer; OECD governance resources.

## Mathematics · Day 13: Multivariable optimisation and constraints: Advanced concept and worked method

**Learning outcomes:** explain the principles of multivariable optimisation and constraints; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Multivariable optimisation and constraints**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Multivariable optimisation and constraints**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Multivariable optimisation and constraints**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying multivariable optimisation and constraints, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare gradient-based stationary conditions with constrained Lagrange conditions. Work a two-variable problem, check the Hessian and test boundary points before claiming a global optimum. **Evidence:** submit a fully annotated derivation and a plot of the feasible region. **Further study:** [SageMath](https://www.sagemath.org/) and [GeoGebra](https://www.geogebra.org/).


## Mathematics · Day 14: Probability distributions and expectation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of probability distributions and expectation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Probability distributions and expectation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Probability distributions and expectation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Probability distributions and expectation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying probability distributions and expectation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Derive expectation and variance for a discrete example, then compare a binomial model with a Poisson approximation and state the conditions under which the approximation is reasonable. **Evidence:** submit calculations, a simulation and a brief comparison between theoretical and simulated frequencies. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [R](https://www.r-project.org/).


## Mathematics · Day 15: Statistical estimation and confidence intervals: Advanced concept and worked method

**Learning outcomes:** explain the principles of statistical estimation and confidence intervals; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Statistical estimation and confidence intervals**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Statistical estimation and confidence intervals**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Statistical estimation and confidence intervals**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying statistical estimation and confidence intervals, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare point estimates with interval estimates and explain how sample size and variability affect interval width. Use a bootstrap resampling exercise to explore uncertainty without treating resamples as new independent observations. **Evidence:** submit the estimate, interval, assumptions and a bootstrap plot. **Further study:** [OpenIntro Statistics](https://www.openintro.org/book/os/) and [JASP](https://jasp-stats.org/).


## Mathematics · Day 16: Numerical integration and root finding: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of numerical integration and root finding; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Numerical integration and root finding**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Numerical integration and root finding**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Numerical integration and root finding**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying numerical integration and root finding, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare trapezoidal and Simpson integration on a smooth function and discuss how step size affects approximation error. For root finding, compare bisection's reliability with Newton's faster local convergence. **Evidence:** provide a convergence table and justify a stopping tolerance for the problem. **Further study:** [GNU Octave](https://octave.org/) and [NIST DLMF](https://dlmf.nist.gov/).


## Mathematics · Day 17: Differential equations and stability: Advanced concept and worked method

**Learning outcomes:** explain the principles of differential equations and stability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Differential equations and stability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Differential equations and stability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Differential equations and stability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying differential equations and stability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Interpret a first-order differential equation as a rule for how a state changes over time. Solve a simple linear model, identify equilibrium points and use a direction field to discuss stability. **Evidence:** submit an analytic solution, a numerical approximation and a comparison of their errors. **Further study:** [OpenStax Calculus Volume 3](https://openstax.org/details/books/calculus-volume-3) and [GNU Octave](https://octave.org/).


## Mathematics · Day 18: Linear transformations and eigenstructure: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of linear transformations and eigenstructure; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Linear transformations and eigenstructure**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Linear transformations and eigenstructure**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Linear transformations and eigenstructure**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying linear transformations and eigenstructure, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Connect matrix multiplication to composition of transformations. Use eigenstructure to explain invariant directions and repeated application of a matrix; test a transition matrix while checking whether its entries and column/row convention are consistent. **Evidence:** submit a diagram, eigen-analysis and interpretation of long-run behaviour. **Further study:** [MIT 18.06](https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/) and [3Blue1Brown](https://www.3blue1brown.com/topics/linear-algebra/).


## Mathematics · Day 19: Mathematical modelling and sensitivity analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of mathematical modelling and sensitivity analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Mathematical modelling and sensitivity analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Mathematical modelling and sensitivity analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Mathematical modelling and sensitivity analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying mathematical modelling and sensitivity analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use local sensitivity, scenario analysis and parameter sweeps to distinguish robust conclusions from fragile ones. Record the range over which the model remains meaningful and identify when a nonlinear effect invalidates a linear approximation. **Evidence:** submit a sensitivity chart, parameter table and limitations statement. **Further study:** [R](https://www.r-project.org/) and [Jupyter](https://jupyter.org/).


## Mathematics · Day 20: Proof writing and counterexamples: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of proof writing and counterexamples; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Define variables, domains and assumptions; show derivations, test edge cases and verify numerical results independently. Focus on **Proof writing and counterexamples**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Proof writing and counterexamples**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Proof writing and counterexamples**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying proof writing and counterexamples, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Revise a proof for logical completeness, not rhetorical confidence. Test a universal claim by identifying its quantifiers and constructing the smallest counterexample; use induction only after defining the base case and induction hypothesis precisely. **Evidence:** submit one polished proof, one refutation and a peer-review checklist. **Further study:** [Book of Proof](https://www.people.vcu.edu/~rhammack/BookOfProof/) and [MIT 6.042J](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/).


## Physics · Day 13: Electrostatic fields and potential: Advanced concept and worked method

**Learning outcomes:** explain the principles of electrostatic fields and potential; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Electrostatic fields and potential**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Electrostatic fields and potential**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Electrostatic fields and potential**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying electrostatic fields and potential, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use superposition to combine fields from multiple charges and distinguish the vector sum of fields from the scalar sum of potentials. Test a symmetric arrangement before attempting a general configuration. **Evidence:** submit a field map and an explanation of symmetry assumptions. **Further study:** [PhET Charges and Fields](https://phet.colorado.edu/en/simulations/charges-and-fields) and [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2).


## Physics · Day 14: Magnetic forces and induction: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of magnetic forces and induction; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Magnetic forces and induction**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Magnetic forces and induction**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Magnetic forces and induction**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying magnetic forces and induction, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Apply magnetic force to a moving charge and current-carrying wire, then calculate induced emf from a changing flux. State orientation and sign conventions explicitly. **Evidence:** submit a diagram, numerical solution and a prediction for how changing coil turns affects the result. **Further study:** [PhET Faraday's Electromagnetic Lab](https://phet.colorado.edu/en/simulations/faradays-electromagnetic-lab).


## Physics · Day 15: Geometrical and wave optics: Advanced concept and worked method

**Learning outcomes:** explain the principles of geometrical and wave optics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Geometrical and wave optics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Geometrical and wave optics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Geometrical and wave optics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying geometrical and wave optics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare image formation in lenses with interference and diffraction patterns. Use a ray approximation for imaging, then identify where the wave model is necessary to explain resolution limits. **Evidence:** submit a lens calculation and a diffraction interpretation using stated wavelength and aperture. **Further study:** [PhET Bending Light](https://phet.colorado.edu/en/simulations/bending-light) and [OpenStax University Physics Volume 3](https://openstax.org/details/books/university-physics-volume-3).


## Physics · Day 16: Quantum models and atomic spectra: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of quantum models and atomic spectra; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Quantum models and atomic spectra**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Quantum models and atomic spectra**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Quantum models and atomic spectra**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying quantum models and atomic spectra, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Relate discrete spectral lines to quantised energy differences and use ΔE=hf to calculate photon frequency or wavelength. Explain why an emission spectrum is a fingerprint of allowed transitions, while avoiding claims that one line alone uniquely identifies a sample. **Evidence:** analyse a simple spectrum and document uncertainty. **Further study:** [NIST Atomic Spectra Database](https://physics.nist.gov/asd) and [PhET Models of the Hydrogen Atom](https://phet.colorado.edu/).


## Physics · Day 17: Thermodynamic cycles and entropy: Advanced concept and worked method

**Learning outcomes:** explain the principles of thermodynamic cycles and entropy; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Thermodynamic cycles and entropy**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Thermodynamic cycles and entropy**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Thermodynamic cycles and entropy**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying thermodynamic cycles and entropy, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare reversible and irreversible processes and interpret entropy change for a system and surroundings. Use a heat-engine cycle to calculate efficiency and explain why no real engine reaches the ideal limit. **Evidence:** submit a PV-cycle sketch, energy balance and an efficiency comparison. **Further study:** [OpenStax University Physics Volume 2](https://openstax.org/details/books/university-physics-volume-2) and [MIT OCW](https://ocw.mit.edu/).


## Physics · Day 18: Measurement uncertainty and error propagation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of measurement uncertainty and error propagation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Measurement uncertainty and error propagation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Measurement uncertainty and error propagation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Measurement uncertainty and error propagation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying measurement uncertainty and error propagation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Propagate independent uncertainties through products, quotients and powers using relative uncertainty, and explain when correlated errors require a different treatment. Distinguish significant figures from uncertainty itself. **Evidence:** submit an uncertainty calculation and a short interpretation of whether two measured values agree within uncertainty. **Further study:** [NIST measurement resources](https://www.nist.gov/pml).


## Physics · Day 19: Computational modelling of physical systems: Advanced concept and worked method

**Learning outcomes:** explain the principles of computational modelling of physical systems; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Computational modelling of physical systems**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Computational modelling of physical systems**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Computational modelling of physical systems**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying computational modelling of physical systems, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Translate a physical law into a numerical update rule, check units and compare time-step sensitivity. Identify numerical instability and distinguish discretisation error from model error. **Evidence:** submit code or spreadsheet, parameter table, convergence comparison and a plot. **Further study:** [GNU Octave](https://octave.org/) and [Jupyter](https://jupyter.org/).


## Physics · Day 20: Experimental design and technical reporting: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of experimental design and technical reporting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Relate the model to measurable quantities, check units and conservation laws, and state the approximation and uncertainty. Focus on **Experimental design and technical reporting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Experimental design and technical reporting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Experimental design and technical reporting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying experimental design and technical reporting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Write a method that another learner could reproduce, including apparatus or simulation settings, calibration, variables, safety, raw-data handling and uncertainty analysis. Present results without overstating causality or precision. **Evidence:** submit a concise lab report with abstract, method, results, discussion, limitations and references. **Further study:** [NIST](https://www.nist.gov/pml) and [Tracker](https://physlets.org/tracker/).


## Engineering · Day 13: Control-system response and stability: Advanced concept and worked method

**Learning outcomes:** explain the principles of control-system response and stability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Control-system response and stability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Control-system response and stability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Control-system response and stability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying control-system response and stability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare transient and steady-state response and relate pole locations to stability for a simple linear system. Test how proportional gain changes speed and overshoot, and explain why integral action can remove steady-state error while increasing instability risk. **Evidence:** submit a simulated step response and a justified controller choice. **Further study:** [Scilab/Xcos](https://www.scilab.org/) and [GNU Octave](https://octave.org/).


## Engineering · Day 14: Manufacturing process selection: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of manufacturing process selection; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Manufacturing process selection**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Manufacturing process selection**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Manufacturing process selection**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying manufacturing process selection, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Select a process using a decision matrix that includes material, geometry, quantity, tolerance, surface finish, lead time and local capability. Identify one process that appears attractive but fails a stated constraint. **Evidence:** submit a process-selection memo and a simple quality-control plan. **Further study:** [MIT Mechanical Engineering Course 2](https://catalog.mit.edu/degree-charts/mechanical-engineering-course-2/).


## Engineering · Day 15: Reliability, maintainability and failure analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of reliability, maintainability and failure analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Reliability, maintainability and failure analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Reliability, maintainability and failure analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Reliability, maintainability and failure analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying reliability, maintainability and failure analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish reliability from availability and maintainability. Use a simple series-system model to calculate combined reliability, then identify how redundancy changes system behaviour and introduces common-cause failure concerns. **Evidence:** submit a reliability block diagram, calculation and maintenance recommendation. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).


## Engineering · Day 16: Engineering economics and lifecycle costing: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of engineering economics and lifecycle costing; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Engineering economics and lifecycle costing**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Engineering economics and lifecycle costing**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Engineering economics and lifecycle costing**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying engineering economics and lifecycle costing, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare alternatives using initial cost, operating energy, maintenance, replacement and disposal over a stated analysis period. Discount future costs only after declaring the rate, price basis and uncertainty. **Evidence:** submit a lifecycle-cost spreadsheet and a sensitivity analysis for energy price and service life. **Further study:** [World Bank Open Data](https://data.worldbank.org/) for contextual energy and development indicators.


## Engineering · Day 17: Power conversion and electrical safety: Advanced concept and worked method

**Learning outcomes:** explain the principles of power conversion and electrical safety; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Power conversion and electrical safety**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Power conversion and electrical safety**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Power conversion and electrical safety**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying power conversion and electrical safety, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Trace energy through a simple rectifier or DC conversion model and calculate efficiency from input/output power. Identify shock, short-circuit, thermal and stored-energy hazards; practical work must remain low-voltage and supervised where physical circuits are used. **Evidence:** submit a circuit simulation, efficiency calculation and hazard checklist. **Further study:** [KiCad](https://www.kicad.org/) and [LTspice](https://www.analog.com/en/resources/design-tools-and-calculators/ltspice-simulator.html).


## Engineering · Day 18: Instrumentation calibration and uncertainty: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of instrumentation calibration and uncertainty; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Instrumentation calibration and uncertainty**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Instrumentation calibration and uncertainty**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Instrumentation calibration and uncertainty**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying instrumentation calibration and uncertainty, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Distinguish calibration, adjustment, resolution, repeatability and traceability. Use reference points to fit a calibration line, inspect residuals and estimate uncertainty over the instrument range. **Evidence:** submit raw readings, calibration plot, residual check and a statement of valid operating range. **Further study:** [NIST](https://www.nist.gov/) and [GNU Octave](https://octave.org/).


## Engineering · Day 19: Systems integration and verification: Advanced concept and worked method

**Learning outcomes:** explain the principles of systems integration and verification; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Systems integration and verification**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Systems integration and verification**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Systems integration and verification**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying systems integration and verification, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Define interfaces between subsystems and test them at component, integration and system level. Distinguish verification (built to specification) from validation (meets stakeholder need), and plan for failure injection where safe. **Evidence:** submit an interface-control table, test cases and traceability from requirements to results. **Further study:** [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/).


## Engineering · Day 20: Sustainable design and risk assessment: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of sustainable design and risk assessment; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Translate requirements into calculations and tests; include safety factors, failure modes, cost and lifecycle constraints. Focus on **Sustainable design and risk assessment**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Sustainable design and risk assessment**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Sustainable design and risk assessment**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying sustainable design and risk assessment, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Combine lifecycle thinking with hazard analysis and engineering trade-offs. State which impacts are quantified, which are qualitative and which remain unknown; do not hide safety or environmental risk inside a single weighted score. **Evidence:** submit a design recommendation, residual-risk register and monitoring plan. **Further study:** [UNEP Life Cycle Initiative](https://www.lifecycleinitiative.org/).


## Chemistry · Day 13: Organic functional groups and mechanisms: Advanced concept and worked method

**Learning outcomes:** explain the principles of organic functional groups and mechanisms; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Organic functional groups and mechanisms**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Organic functional groups and mechanisms**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Organic functional groups and mechanisms**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying organic functional groups and mechanisms, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Predict plausible reaction pathways from functional groups and conditions, then compare regioselectivity and stereoselectivity. Explain why a proposed mechanism is a hypothesis requiring evidence, not merely a plausible arrow-pushing diagram. **Evidence:** submit two competing mechanisms and identify a diagnostic experiment or spectral feature. **Further study:** [Chemistry LibreTexts](https://chem.libretexts.org/Bookshelves/Organic_Chemistry).


## Chemistry · Day 14: Spectroscopic identification of compounds: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of spectroscopic identification of compounds; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Spectroscopic identification of compounds**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Spectroscopic identification of compounds**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Spectroscopic identification of compounds**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying spectroscopic identification of compounds, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Combine IR, UV-Vis and available NMR evidence rather than assigning a structure from one peak. Record diagnostic signals, alternative assignments and missing information. **Evidence:** submit a spectrum table and a justified candidate structure with confidence limits. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).


## Chemistry · Day 15: Electrochemical cells and applications: Advanced concept and worked method

**Learning outcomes:** explain the principles of electrochemical cells and applications; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Electrochemical cells and applications**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Electrochemical cells and applications**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Electrochemical cells and applications**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying electrochemical cells and applications, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use standard reduction potentials to calculate cell voltage and relate it to reaction spontaneity. Discuss how concentration, temperature, electrode materials and internal resistance change practical performance. **Evidence:** submit a cell diagram, Nernst-equation calculation and a battery-performance comparison. **Further study:** [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).


## Chemistry · Day 16: Chemical kinetics and rate laws: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of chemical kinetics and rate laws; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Chemical kinetics and rate laws**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Chemical kinetics and rate laws**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Chemical kinetics and rate laws**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying chemical kinetics and rate laws, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Use concentration–time or initial-rate data to distinguish zero-, first- and second-order behaviour. Explain how temperature and catalysts affect activation energy without changing the equilibrium constant for a given thermodynamic state. **Evidence:** submit a rate plot, fitted order and a mechanism limitation. **Further study:** [ChemCollective](https://chemcollective.org/) and [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).


## Chemistry · Day 17: Acid-base buffers and titration curves: Advanced concept and worked method

**Learning outcomes:** explain the principles of acid-base buffers and titration curves; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Acid-base buffers and titration curves**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Acid-base buffers and titration curves**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Acid-base buffers and titration curves**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying acid-base buffers and titration curves, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Identify equivalence and half-equivalence points and connect the curve shape to acid/base strength. State when an indicator is suitable and when instrumental pH measurement is needed. **Evidence:** annotate a titration curve, estimate pKa and explain uncertainty near the endpoint. **Further study:** [ChemCollective Virtual Labs](https://chemcollective.org/) and [OpenStax Chemistry 2e](https://openstax.org/details/books/chemistry-2e).


## Chemistry · Day 18: Analytical calibration and validation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of analytical calibration and validation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Analytical calibration and validation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Analytical calibration and validation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Analytical calibration and validation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying analytical calibration and validation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare external calibration, standard addition and internal-standard approaches. Check linearity, residuals, blank response and replicate precision before reporting a concentration. **Evidence:** submit a calibration model, residual plot, uncertainty estimate and a statement of method suitability. **Further study:** [NIST Chemistry WebBook](https://webbook.nist.gov/chemistry/).


## Chemistry · Day 19: Green chemistry metrics and solvent selection: Advanced concept and worked method

**Learning outcomes:** explain the principles of green chemistry metrics and solvent selection; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Green chemistry metrics and solvent selection**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Green chemistry metrics and solvent selection**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Green chemistry metrics and solvent selection**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying green chemistry metrics and solvent selection, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Compare reaction mass efficiency, atom economy, E-factor and solvent hazard using a stated process boundary. Explain why a lower waste mass does not automatically mean a lower overall environmental impact. **Evidence:** submit a transparent metric calculation and a solvent-selection justification. **Further study:** [Royal Society of Chemistry](https://edu.rsc.org/) and [UNEP](https://www.unep.org/).


## Chemistry · Day 20: Laboratory safety and reproducible reporting: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of laboratory safety and reproducible reporting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Balance atoms and charge, connect structure to reactivity, track units and uncertainty, and follow laboratory safety rules. Focus on **Laboratory safety and reproducible reporting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Laboratory safety and reproducible reporting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Laboratory safety and reproducible reporting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying laboratory safety and reproducible reporting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

**Extended instruction and practical:** Prepare a risk assessment that identifies chemical hazards, exposure routes, controls, waste handling and emergency response. Record reagent grade, quantities, instrument settings and deviations so another qualified learner could reproduce the method. **Evidence:** submit a lab notebook extract, safety checklist and reproducibility review. **Further study:** [PubChem](https://pubchem.ncbi.nlm.nih.gov/) and [NIST](https://www.nist.gov/).


## Biology · Day 13: Human and comparative physiology: Advanced concept and worked method

**Learning outcomes:** explain the principles of human and comparative physiology; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Human and comparative physiology**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Human and comparative physiology**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Human and comparative physiology**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying human and comparative physiology, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 14: Immune response and vaccination evidence: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of immune response and vaccination evidence; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Immune response and vaccination evidence**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Immune response and vaccination evidence**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Immune response and vaccination evidence**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying immune response and vaccination evidence, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 15: Plant transport and stress physiology: Advanced concept and worked method

**Learning outcomes:** explain the principles of plant transport and stress physiology; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Plant transport and stress physiology**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Plant transport and stress physiology**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Plant transport and stress physiology**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying plant transport and stress physiology, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 16: Population ecology and conservation: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of population ecology and conservation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Population ecology and conservation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Population ecology and conservation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Population ecology and conservation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying population ecology and conservation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 17: Microbial growth and antimicrobial resistance: Advanced concept and worked method

**Learning outcomes:** explain the principles of microbial growth and antimicrobial resistance; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Microbial growth and antimicrobial resistance**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Microbial growth and antimicrobial resistance**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Microbial growth and antimicrobial resistance**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying microbial growth and antimicrobial resistance, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 18: Biotechnology and genetic tools: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of biotechnology and genetic tools; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Biotechnology and genetic tools**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Biotechnology and genetic tools**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Biotechnology and genetic tools**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying biotechnology and genetic tools, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 19: Bioinformatics sequence interpretation: Advanced concept and worked method

**Learning outcomes:** explain the principles of bioinformatics sequence interpretation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Bioinformatics sequence interpretation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Bioinformatics sequence interpretation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Bioinformatics sequence interpretation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying bioinformatics sequence interpretation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Biology · Day 20: Experimental design and biological statistics: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of experimental design and biological statistics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect mechanism to organismal or population outcomes, evaluate controls and replication, and distinguish association from causation. Focus on **Experimental design and biological statistics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Experimental design and biological statistics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Experimental design and biological statistics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying experimental design and biological statistics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 13: Comparative rhetoric and persuasive argument: Advanced concept and worked method

**Learning outcomes:** explain the principles of comparative rhetoric and persuasive argument; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Comparative rhetoric and persuasive argument**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Comparative rhetoric and persuasive argument**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Comparative rhetoric and persuasive argument**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying comparative rhetoric and persuasive argument, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 14: Translation, adaptation and cultural context: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of translation, adaptation and cultural context; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Translation, adaptation and cultural context**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Translation, adaptation and cultural context**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Translation, adaptation and cultural context**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying translation, adaptation and cultural context, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 15: Philosophy of science and evidence: Advanced concept and worked method

**Learning outcomes:** explain the principles of philosophy of science and evidence; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Philosophy of science and evidence**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Philosophy of science and evidence**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Philosophy of science and evidence**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying philosophy of science and evidence, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 16: Media literacy and visual analysis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of media literacy and visual analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Media literacy and visual analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Media literacy and visual analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Media literacy and visual analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying media literacy and visual analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 17: Archives, provenance and oral history ethics: Advanced concept and worked method

**Learning outcomes:** explain the principles of archives, provenance and oral history ethics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Archives, provenance and oral history ethics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Archives, provenance and oral history ethics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Archives, provenance and oral history ethics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying archives, provenance and oral history ethics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 18: African intellectual histories and decolonial critique: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of african intellectual histories and decolonial critique; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **African intellectual histories and decolonial critique**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **African intellectual histories and decolonial critique**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **African intellectual histories and decolonial critique**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying african intellectual histories and decolonial critique, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 19: Digital humanities and textual interpretation: Advanced concept and worked method

**Learning outcomes:** explain the principles of digital humanities and textual interpretation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Digital humanities and textual interpretation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Digital humanities and textual interpretation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Digital humanities and textual interpretation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying digital humanities and textual interpretation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Arts & Humanities · Day 20: Public scholarship and critical communication: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of public scholarship and critical communication; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Situate evidence in context, evaluate provenance and perspective, compare interpretations and cite primary material accurately. Focus on **Public scholarship and critical communication**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Public scholarship and critical communication**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Public scholarship and critical communication**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying public scholarship and critical communication, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 13: Causal diagrams and confounding: Advanced concept and worked method

**Learning outcomes:** explain the principles of causal diagrams and confounding; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Causal diagrams and confounding**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Causal diagrams and confounding**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Causal diagrams and confounding**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying causal diagrams and confounding, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 14: Regression interpretation and diagnostics: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of regression interpretation and diagnostics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Regression interpretation and diagnostics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Regression interpretation and diagnostics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Regression interpretation and diagnostics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying regression interpretation and diagnostics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 15: Survey design, sampling and weighting: Advanced concept and worked method

**Learning outcomes:** explain the principles of survey design, sampling and weighting; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Survey design, sampling and weighting**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Survey design, sampling and weighting**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Survey design, sampling and weighting**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying survey design, sampling and weighting, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 16: Qualitative coding and thematic analysis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of qualitative coding and thematic analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Qualitative coding and thematic analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Qualitative coding and thematic analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Qualitative coding and thematic analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying qualitative coding and thematic analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 17: Policy implementation and evaluation: Advanced concept and worked method

**Learning outcomes:** explain the principles of policy implementation and evaluation; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Policy implementation and evaluation**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Policy implementation and evaluation**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Policy implementation and evaluation**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying policy implementation and evaluation, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 18: Development indicators and inequality: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of development indicators and inequality; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Development indicators and inequality**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Development indicators and inequality**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Development indicators and inequality**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying development indicators and inequality, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 19: Governance, institutions and accountability: Advanced concept and worked method

**Learning outcomes:** explain the principles of governance, institutions and accountability; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Governance, institutions and accountability**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Governance, institutions and accountability**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Governance, institutions and accountability**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying governance, institutions and accountability, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Social Sciences · Day 20: Research ethics and mixed-method synthesis: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of research ethics and mixed-method synthesis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Operationalise concepts, examine sampling and measurement, distinguish correlation from causation and address ethics. Focus on **Research ethics and mixed-method synthesis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Research ethics and mixed-method synthesis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Research ethics and mixed-method synthesis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying research ethics and mixed-method synthesis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 13: Financial ratio and cash-flow analysis: Advanced concept and worked method

**Learning outcomes:** explain the principles of financial ratio and cash-flow analysis; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Financial ratio and cash-flow analysis**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Financial ratio and cash-flow analysis**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Financial ratio and cash-flow analysis**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying financial ratio and cash-flow analysis, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 14: Capital budgeting and net present value: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of capital budgeting and net present value; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Capital budgeting and net present value**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Capital budgeting and net present value**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Capital budgeting and net present value**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying capital budgeting and net present value, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 15: Market segmentation and positioning: Advanced concept and worked method

**Learning outcomes:** explain the principles of market segmentation and positioning; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Market segmentation and positioning**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Market segmentation and positioning**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Market segmentation and positioning**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying market segmentation and positioning, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 16: Operations bottlenecks and quality control: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of operations bottlenecks and quality control; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Operations bottlenecks and quality control**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Operations bottlenecks and quality control**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Operations bottlenecks and quality control**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying operations bottlenecks and quality control, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 17: Supply-chain risk and inventory policy: Advanced concept and worked method

**Learning outcomes:** explain the principles of supply-chain risk and inventory policy; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Supply-chain risk and inventory policy**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Supply-chain risk and inventory policy**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Supply-chain risk and inventory policy**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying supply-chain risk and inventory policy, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 18: Human-resource performance and inclusion: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of human-resource performance and inclusion; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Human-resource performance and inclusion**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Human-resource performance and inclusion**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Human-resource performance and inclusion**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying human-resource performance and inclusion, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 19: Corporate governance and business ethics: Advanced concept and worked method

**Learning outcomes:** explain the principles of corporate governance and business ethics; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Corporate governance and business ethics**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Corporate governance and business ethics**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Corporate governance and business ethics**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying corporate governance and business ethics, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.


## Business & Management · Day 20: Strategy execution and performance measurement: Applied problem-solving and evidence review

**Learning outcomes:** explain the principles of strategy execution and performance measurement; choose and apply a suitable method; interpret the result; identify uncertainty, limitations and relevant ethical or safety considerations.

**Core study:** Connect customer value, financial performance and operations; disclose assumptions and evaluate governance and risk. Focus on **Strategy execution and performance measurement**. Define the key terms, state prerequisites, construct a model or evidence map, and compare the chosen method with at least one alternative. Note when a result is theoretical, simulated, estimated or directly observed.

**Worked application:** For **Strategy execution and performance measurement**, define a representative problem, identify inputs and assumptions, select an appropriate method, show each calculation or interpretive step, and verify the result using an independent check or credible source. Explain what would change if one key assumption were relaxed.

**Practice:** Complete a structured exercise on **Strategy execution and performance measurement**: one guided problem, one changed-parameter transfer problem and one short critique of a common error. Submit working, units or source provenance, a concise interpretation and limitations.

**Check:** Which assumption or diagnostic is most important when applying strategy execution and performance measurement, and how would you detect a failure of that assumption?

**Self-check answer:** A defensible response states the relevant assumptions, uses a method suited to the question, shows transparent reasoning, verifies the result and identifies uncertainty or conditions where the method may fail.

**Study references:** Use the relevant subject chapters in OpenStax, MIT OpenCourseWare, Chemistry LibreTexts, NCBI/EMBL-EBI, Stanford Encyclopedia of Philosophy, World Bank/Ghana Statistical Service, or the appropriate institutional source. See the [Nova open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md) and [Ghana-centred applied case bank](https://github.com/osman748/AI/blob/main/docs/curriculum/GHANA-APPLIED-CASE-BANK.md) where relevant.

