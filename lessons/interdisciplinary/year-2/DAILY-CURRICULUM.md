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

## Mathematics · Day 02: Linear algebra and vector spaces
**Learning outcomes:** interpret vectors, linear combinations, span and linear independence.
**Core study:** Vectors represent quantities with components. A linear combination scales and adds vectors; a set spans a space when every vector in that space can be expressed by such a combination.
**Worked application:** In R², (3,5)=3(1,0)+5(0,1), so the standard basis spans the plane.
**Practice:** Test whether (1,2) and (2,4) are linearly independent; justify the result using a scalar equation.
**Check:** Distinguish span from linear independence.
**Study references:** 3Blue1Brown *Essence of Linear Algebra*; MIT OCW 18.06.

## Mathematics · Day 03: Matrices and linear systems
**Learning outcomes:** perform matrix operations and interpret a system geometrically.
**Core study:** A matrix encodes a linear transformation or a system of equations. Row operations preserve the solution set when applied correctly.
**Worked application:** Solve x+y=5 and x−y=1 by elimination to obtain x=3, y=2.
**Practice:** Solve a three-variable system and identify whether it has one, no or infinitely many solutions.
**Check:** Explain what a pivot column indicates.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.06.

## Mathematics · Day 04: Eigenvalues and applications
**Learning outcomes:** explain eigenvectors and eigenvalues and compute a simple example.
**Core study:** For a square matrix A, a nonzero vector v is an eigenvector when Av=λv. The direction is preserved while its magnitude is scaled or reversed.
**Worked application:** For A=diag(2,3), the coordinate vectors are eigenvectors with eigenvalues 2 and 3.
**Practice:** Find eigenvalues of a 2×2 diagonal matrix and interpret repeated eigenvalues carefully.
**Check:** Why must an eigenvector be nonzero?
**Study references:** MIT OCW 18.06; 3Blue1Brown linear algebra series.

## Mathematics · Day 05: Multivariable functions and partial derivatives
**Learning outcomes:** read a function of several variables and compute partial derivatives.
**Core study:** A multivariable function maps an input tuple to an output. A partial derivative measures local change in one variable while holding the others fixed.
**Worked application:** For f(x,y)=x²y+3y, ∂f/∂x=2xy and ∂f/∂y=x²+3.
**Practice:** Compute both partial derivatives for g(x,y)=x²+xy+y² and interpret them at (1,2).
**Check:** State what is held constant in a partial derivative.
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW 18.02.

## Mathematics · Day 06: Optimisation and constrained reasoning
**Learning outcomes:** identify stationary points and explain the role of constraints.
**Core study:** Optimisation seeks extrema of an objective over a feasible set. First-order conditions locate candidates; second-order analysis and boundary checks help classify them.
**Worked application:** For f(x)=x²−4x+7, f'(x)=2x−4 gives x=2, and f''(x)=2 confirms a minimum.
**Practice:** Optimise a simple rectangular-area model with a fixed perimeter; state the domain.
**Check:** Why can an unconstrained stationary point fail to solve a constrained problem?
**Study references:** OpenStax *Calculus Volume 3*; MIT OCW optimisation notes.

## Mathematics · Day 07: Probability distributions
**Learning outcomes:** distinguish discrete and continuous random variables and calculate expectations.
**Core study:** A probability model assigns probabilities to outcomes. Expected value is a long-run average, not a prediction that one trial must equal the mean.
**Worked application:** For a fair six-sided die, E[X]=(1+2+3+4+5+6)/6=3.5.
**Practice:** Compute variance for a two-outcome variable and explain what it measures.
**Check:** Why can an expected value be non-integer?
**Study references:** OpenStax *Introductory Statistics*; Harvard Stat 110.

## Mathematics · Day 08: Statistical inference
**Learning outcomes:** interpret sampling distributions, confidence intervals and hypothesis tests.
**Core study:** Inference quantifies uncertainty under a sampling model. A p-value is the probability, assuming the null and model, of data at least as extreme as observed; it is not the probability the null is true.
**Worked application:** Interpret a 95% confidence procedure through repeated-sampling coverage rather than assigning a 95% probability to a fixed parameter.
**Practice:** Critique a report that calls p=0.04 a 96% chance that its hypothesis is correct.
**Check:** Name two assumptions that can undermine an interval.
**Study references:** OpenIntro *Statistics*; OpenStax *Introductory Statistics*.

## Mathematics · Day 09: Numerical methods and error
**Learning outcomes:** explain approximation error and apply a basic iterative method.
**Core study:** Numerical methods approximate solutions when exact solutions are unavailable or inefficient. Distinguish truncation error, rounding error, stability and convergence.
**Worked application:** Use bisection on a continuous function with opposite signs at interval endpoints; each iteration halves the bracket.
**Practice:** Approximate a root to three decimal places and report the final interval and stopping criterion.
**Check:** Why does a small residual not always guarantee a small solution error?
**Study references:** *Fundamentals of Numerical Computation* (Driscoll & Braun); MIT OCW numerical methods.

## Mathematics · Day 10: Discrete structures and graph theory
**Learning outcomes:** model networks with graphs and distinguish paths, cycles and connectivity.
**Core study:** A graph consists of vertices and edges. Directed/undirected and weighted/unweighted choices encode different relationships.
**Worked application:** Represent a transport network as a weighted graph and explain why shortest distance and shortest travel time can differ.
**Practice:** Apply breadth-first search to a small unweighted graph and record the discovery order.
**Check:** What property makes a tree different from a general connected graph?
**Study references:** MIT OCW 6.042J; *Discrete Mathematics and Its Applications* (Rosen).

## Mathematics · Day 11: Mathematical modelling and sensitivity
**Learning outcomes:** formulate a model, state assumptions and test parameter sensitivity.
**Core study:** A model is a purposeful simplification, not reality itself. Sensitivity analysis asks how outputs change when inputs or assumptions change.
**Worked application:** Build a linear cost model C(q)=F+vq and compare how a 10% change in v affects total cost at two production levels.
**Practice:** Write a model for household energy use; list omitted variables and explain likely bias.
**Check:** Why should model assumptions be reported alongside results?
**Study references:** SIAM educational modelling resources; OpenStax quantitative texts.

## Mathematics · Day 12: Year 2 synthesis and reproducible investigation
**Learning outcomes:** integrate proof, linear algebra, calculus, probability and computation in a defensible analysis.
**Core study:** A rigorous mathematical report defines notation, states assumptions, shows derivations, checks units/domains and separates exact results from numerical approximations.
**Worked application:** Analyse a small synthetic dataset with a linear model, report residuals and explain why association alone is not causal evidence.
**Practice:** Submit a short reproducible notebook or handwritten derivation with an independent verification.
**Check:** Identify one mathematical claim, its assumptions and a possible counterexample.
**Assessment:** Portfolio: proof, matrix problem, optimisation model, uncertainty analysis and reflective limitations statement.
**Study references:** OpenIntro Statistics; MIT OCW 18.06/18.02; *Fundamentals of Numerical Computation*.

## Physics · Day 01: Mathematical tools and physical modelling
**Learning outcomes:** use vectors, dimensions and approximations to represent physical systems.
**Core study:** Physical models connect measurable quantities through assumptions. Dimensional consistency is necessary but not sufficient for correctness.
**Worked application:** Check that v²=u²+2as is dimensionally consistent: every term has units m²s⁻².
**Practice:** Resolve a force into perpendicular components and state the chosen coordinate system.
**Check:** What can dimensional analysis detect, and what can it not prove?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

## Physics · Day 02: Rotational dynamics
**Learning outcomes:** calculate torque and relate angular acceleration to moment of inertia.
**Core study:** Torque depends on force, lever arm and angle. Rotational dynamics parallels translation but uses angular variables and moment of inertia.
**Worked application:** A perpendicular 10 N force applied 0.20 m from a pivot produces 2 N·m torque.
**Practice:** Compare two mass distributions with equal total mass but different rotational inertia.
**Check:** Why does moving mass farther from an axis increase rotational inertia?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.01.

## Physics · Day 03: Oscillations and resonance
**Learning outcomes:** model simple harmonic motion and identify resonance conditions.
**Core study:** Restoring forces proportional to displacement produce simple harmonic motion. Damping removes energy; driving can amplify response near resonance.
**Worked application:** For a mass-spring system, angular frequency is ω=√(k/m).
**Practice:** Predict how doubling mass changes the oscillation period when the spring constant is fixed.
**Check:** Distinguish natural frequency from driving frequency.
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

## Physics · Day 04: Waves and Fourier ideas
**Learning outcomes:** relate wave speed, frequency and wavelength and interpret superposition.
**Core study:** A travelling wave transports energy. Superposition explains interference; Fourier analysis represents complex periodic signals as component frequencies.
**Worked application:** A 500 Hz sound wave travelling at 340 m/s has wavelength 0.68 m.
**Practice:** Sketch constructive and destructive interference for two coherent waves.
**Check:** Does a wave transport matter over a full cycle in a uniform medium?
**Study references:** OpenStax *University Physics Volume 1*; MIT OCW 8.03.

## Physics · Day 05: Thermodynamic laws
**Learning outcomes:** apply energy conservation and distinguish state variables from path-dependent quantities.
**Core study:** The first law relates internal-energy change to heat and work under a stated sign convention. The second law constrains spontaneous processes and entropy.
**Worked application:** For a closed system receiving 500 J heat and doing 120 J work, ΔU=380 J under ΔU=Q−W.
**Practice:** Analyse an idealised cycle and identify where waste heat must be rejected.
**Check:** Why can heat not be treated as a state property?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 2.005.

## Physics · Day 06: Electric fields and potential
**Learning outcomes:** distinguish field and potential and apply superposition.
**Core study:** Electric field describes force per unit charge; electric potential describes potential energy per unit charge. Field is vector-valued, potential scalar-valued.
**Worked application:** For a point charge, E=kQ/r² radially and V=kQ/r.
**Practice:** Sketch field direction and potential sign around positive and negative point charges.
**Check:** Can electric potential be zero where electric field is nonzero?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

## Physics · Day 07: Circuits and transient response
**Learning outcomes:** analyse RC circuits and explain time constants.
**Core study:** Kirchhoff's laws express charge conservation and energy conservation in lumped circuits. Capacitor voltage changes exponentially in a first-order RC response.
**Worked application:** For R=10 kΩ and C=100 μF, τ=RC=1 s.
**Practice:** Sketch charging voltage at t=τ and t=3τ; state approximate fractions of final voltage.
**Check:** What physical change occurs when capacitance increases?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

## Physics · Day 08: Magnetism and induction
**Learning outcomes:** explain magnetic forces and Faraday's law.
**Core study:** Magnetic force acts on moving charges and currents. Changing magnetic flux induces electromotive force; Lenz's law sets the direction opposing the flux change.
**Worked application:** Predict induced-current direction when a magnet approaches a conducting loop, stating the viewing direction.
**Practice:** Compare transformer operation with a direct-current steady state.
**Check:** Why is a changing flux central to induction?
**Study references:** OpenStax *University Physics Volume 2*; MIT OCW 8.02.

## Physics · Day 09: Geometrical and physical optics
**Learning outcomes:** apply ray diagrams and explain interference/diffraction limits.
**Core study:** Ray optics approximates propagation when features are large relative to wavelength. Wave optics explains interference and diffraction.
**Worked application:** Use the thin-lens equation with a stated sign convention to locate an image.
**Practice:** Draw a converging-lens ray diagram for an object beyond twice the focal length.
**Check:** When does a ray approximation become unreliable?
**Study references:** OpenStax *University Physics Volume 3*.

## Physics · Day 10: Modern physics foundations
**Learning outcomes:** interpret photon energy, matter waves and quantisation.
**Core study:** Quantum theory predicts discrete outcomes and wave-like behaviour. Classical intuition is limited at atomic scales.
**Worked application:** Use E=hf to compare photon energies at two frequencies.
**Practice:** Explain why increasing light intensity differs from increasing photon frequency in the photoelectric effect.
**Check:** What observation challenges a purely classical wave explanation of photoemission?
**Study references:** OpenStax *University Physics Volume 3*; MIT OCW 8.04.

## Physics · Day 11: Experimental design and uncertainty
**Learning outcomes:** plan a controlled measurement and report uncertainty transparently.
**Core study:** Random and systematic effects require different treatment. Calibration, repeated measurements, uncertainty propagation and clear plots support reproducibility.
**Worked application:** For independent uncertainties in x and y, propagate uncertainty for z=xy using relative uncertainties for small errors.
**Practice:** Design an experiment to estimate g using video timing; identify confounders and calibration steps.
**Check:** Why do repeated measurements not remove a fixed calibration bias?
**Study references:** NIST measurement uncertainty guidance; OpenStax laboratory materials.

## Physics · Day 12: Physics investigation and synthesis
**Learning outcomes:** connect a model, measurement, uncertainty and physical interpretation.
**Core study:** A defensible report states the model, assumptions, apparatus, raw observations, analysis method, uncertainty, deviations and limits.
**Worked application:** Compare a measured oscillator period with a theoretical prediction and discuss damping and timing resolution.
**Practice:** Submit a data table, plot with units, uncertainty estimate and a short evidence-based conclusion.
**Check:** Distinguish agreement within uncertainty from proof of a model.
**Assessment:** Reproducible experimental report using safe, low-voltage or simulation-based apparatus.
**Study references:** OpenStax University Physics; NIST uncertainty guidance.

## Engineering · Day 01: Requirements and systems architecture
**Learning outcomes:** translate stakeholder needs into verifiable engineering requirements.
**Core study:** A requirement should be necessary, unambiguous, feasible and testable. Architecture decomposes a system into functions, interfaces and constraints.
**Worked application:** Convert “low-cost water monitor” into measurable accuracy, power, service-life and safety requirements.
**Practice:** Create a traceability matrix linking five stakeholder needs to design requirements and tests.
**Check:** Explain the difference between a need and a specification.
**Study references:** NASA Systems Engineering Handbook; INCOSE systems engineering overview.

## Engineering · Day 02: Engineering materials and selection
**Learning outcomes:** compare materials using properties, environment and lifecycle constraints.
**Core study:** Material selection balances stiffness, strength, toughness, corrosion resistance, manufacturability, cost and environmental impacts.
**Worked application:** Compare aluminium and carbon steel for a lightweight bracket using density, corrosion exposure and joining constraints.
**Practice:** Build a weighted decision matrix and test how changing weights changes the result.
**Check:** Why is the material with the highest strength not always the best choice?
**Study references:** *Materials Science and Engineering* (Callister & Rethwisch); MIT OCW materials courses.

## Engineering · Day 03: Solid mechanics and failure
**Learning outcomes:** calculate stress/strain and identify failure modes.
**Core study:** Normal stress approximates force per area; strain measures relative deformation. Design requires safety factors and attention to fatigue, buckling and fracture.
**Worked application:** A 2 kN axial load on a 100 mm² section gives nominal stress 20 MPa.
**Practice:** Compare tensile failure and Euler buckling conceptually; state assumptions for each model.
**Check:** Why can a slender column fail below material yield stress?
**Study references:** OpenStax *University Physics*; MIT OCW mechanics of materials.

## Engineering · Day 04: Thermofluids and energy systems
**Learning outcomes:** apply conservation of mass and energy to simple flow/thermal systems.
**Core study:** Control-volume analysis tracks mass and energy crossing system boundaries. Real devices include losses and non-ideal behaviour.
**Worked application:** Estimate heat required to warm a known water mass using Q=mcΔT and state the neglected losses.
**Practice:** Draw a boundary around a pump or heat exchanger and list energy interactions.
**Check:** Why must system boundaries be explicit?
**Study references:** NPTEL thermodynamics and fluid mechanics courses; OpenStax physics.

## Engineering · Day 05: Circuits, sensors and signal conditioning
**Learning outcomes:** design a safe measurement chain from sensor to recorded value.
**Core study:** Sensors convert physical quantities into signals. Calibration, range, resolution, noise and loading affect measurement quality.
**Worked application:** Map temperature → sensor resistance → divider voltage → ADC reading → calibrated temperature.
**Practice:** Specify a low-voltage sensor system and identify its error sources.
**Check:** Distinguish resolution from accuracy.
**Study references:** All About Circuits; NPTEL instrumentation courses.

## Engineering · Day 06: Control systems
**Learning outcomes:** explain feedback, stability and controller trade-offs.
**Core study:** A feedback controller compares measured output with a setpoint. Proportional, integral and derivative actions have different effects on error and response.
**Worked application:** Trace how a thermostat responds to a temperature below its setpoint.
**Practice:** Sketch a block diagram and identify sensor, controller, actuator, plant and disturbance.
**Check:** Why can excessive controller gain cause oscillation?
**Study references:** MIT OCW control systems; NPTEL control engineering.

## Engineering · Day 07: CAD, drawings and tolerances
**Learning outcomes:** communicate design intent through dimensioned drawings and tolerance schemes.
**Core study:** Drawings define geometry, datums, fits, surface finish and inspection requirements. Tolerances must reflect function and process capability.
**Worked application:** Specify a shaft-hole fit for a rotating assembly using a recognised tolerance system, then identify the inspection method.
**Practice:** Produce a dimensioned sketch with datums and a tolerance rationale.
**Check:** Why does tighter tolerance usually increase cost?
**Study references:** NPTEL engineering drawing; ASME Y14 overview (consult licensed standards where required).

## Engineering · Day 08: Manufacturing and process planning
**Learning outcomes:** select a manufacturing process based on geometry, material, volume and quality.
**Core study:** Casting, machining, forming, joining and additive processes have different design limits, costs and quality controls.
**Worked application:** Compare machining and additive manufacture for a one-off complex bracket versus a high-volume simple component.
**Practice:** Create a process plan with inspection gates and likely defects.
**Check:** Why should design for manufacture be considered early?
**Study references:** NPTEL manufacturing processes; MIT manufacturing resources.

## Engineering · Day 09: Reliability, safety and risk
**Learning outcomes:** identify hazards and prioritise risk reduction.
**Core study:** Risk analysis considers severity and likelihood but should not rely only on a numerical score. The hierarchy of controls prioritises elimination and engineering controls over warnings and PPE.
**Worked application:** Use a simple FMEA to identify failure mode, effect, cause, detection and mitigation for a pump.
**Practice:** Develop a hazard register and verify that each control has an owner and test.
**Check:** Why is PPE lower in the hierarchy than elimination?
**Study references:** OSHA hierarchy of controls; NASA risk management handbook.

## Engineering · Day 10: Software, data and digital engineering
**Learning outcomes:** explain how simulation, version control and data provenance support engineering.
**Core study:** Models and simulations are only as reliable as assumptions, input data, validation and implementation. Versioned design records improve traceability.
**Worked application:** Compare a simulated beam deflection with a hand calculation and explain why agreement alone is not validation.
**Practice:** Write a verification plan for a small simulation.
**Check:** Distinguish verification from validation.
**Study references:** NASA Systems Engineering Handbook; NPTEL computational engineering.

## Engineering · Day 11: Sustainability and lifecycle thinking
**Learning outcomes:** compare design alternatives across lifecycle stages.
**Core study:** Lifecycle assessment considers extraction, production, transport, use and end-of-life. Functional units and system boundaries determine what comparisons mean.
**Worked application:** Compare two lighting options per lumen-hour, stating lifetime and electricity assumptions.
**Practice:** Identify burden shifting in a product redesign.
**Check:** Why can a product with lower use-phase energy still have higher total impact?
**Study references:** UNEP lifecycle initiative; openLCA learning resources.

## Engineering · Day 12: Integrated design review
**Learning outcomes:** present a traceable concept with evidence, risks and test strategy.
**Core study:** Design reviews evaluate requirements coverage, interfaces, calculations, manufacturability, safety, maintainability and lifecycle consequences.
**Worked application:** Build a verification matrix that links each critical requirement to a test, analysis or inspection.
**Practice:** Submit concept drawings, calculations, risk register, bill of materials and validation plan for a low-risk community need.
**Check:** What evidence would cause you to reject your preferred design?
**Assessment:** Team or individual design dossier with explicit assumptions and review response.
**Study references:** NASA Systems Engineering Handbook; INCOSE overview.

## Chemistry · Day 01: Chemical thermodynamics
**Learning outcomes:** distinguish enthalpy, entropy and Gibbs energy.
**Core study:** Thermodynamics describes energy and spontaneity. A negative Gibbs energy change indicates thermodynamic favourability under stated conditions, not necessarily a fast reaction.
**Worked application:** Explain why a reaction can be spontaneous but kinetically slow.
**Practice:** Interpret signs of ΔH and ΔS at different temperatures using ΔG=ΔH−TΔS.
**Check:** Why does thermodynamic favourability not specify reaction rate?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

## Chemistry · Day 02: Molecular structure and spectroscopy
**Learning outcomes:** connect molecular energy levels to absorption spectra.
**Core study:** Spectroscopy measures interaction of matter with electromagnetic radiation. Different regions reveal electronic, vibrational or rotational transitions.
**Worked application:** Interpret a simplified IR spectrum by matching broad functional-group regions, while noting overlapping bands.
**Practice:** Compare what UV-Vis and IR can reveal about an unknown sample.
**Check:** Why should a spectrum be interpreted with reference standards and sample context?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

## Chemistry · Day 03: Reaction mechanisms and kinetics
**Learning outcomes:** infer rate laws from data and distinguish mechanisms from net equations.
**Core study:** Mechanisms are sequences of elementary steps. The experimentally determined rate law is not generally obtained by reading coefficients from the overall balanced equation.
**Worked application:** Use initial-rate data to infer reaction orders for a hypothetical reaction.
**Practice:** Propose a mechanism consistent with a supplied rate law and identify what experiment could distinguish alternatives.
**Check:** What is the rate-determining step in a simplified mechanism?
**Study references:** OpenStax *Chemistry 2e*; MIT OCW 5.60.

## Chemistry · Day 04: Advanced equilibrium and acid-base systems
**Learning outcomes:** analyse coupled equilibria and buffer capacity qualitatively.
**Core study:** Equilibrium constants depend on temperature; activities provide a more rigorous treatment than concentrations in non-ideal systems.
**Worked application:** Use Henderson-Hasselbalch only within its appropriate buffer assumptions and explain its limitations near extreme dilution.
**Practice:** Compare buffer response when acid/base is added at two different buffer concentrations.
**Check:** Why is pH not a direct measure of total acid concentration?
**Study references:** OpenStax *Chemistry 2e*; LibreTexts analytical chemistry.

## Chemistry · Day 05: Electrochemistry and energy storage
**Learning outcomes:** connect cell potential, free energy and electrochemical operation.
**Core study:** Cell voltage reflects redox driving force under defined conditions. Concentration, temperature and electrode state affect real-cell performance.
**Worked application:** Use E°cell to determine the sign of ΔG° via ΔG°=−nFE°cell.
**Practice:** Compare battery capacity, voltage, energy density, power and cycle life as distinct metrics.
**Check:** Why is voltage alone insufficient to compare batteries?
**Study references:** OpenStax *Chemistry 2e*; NPTEL electrochemistry.

## Chemistry · Day 06: Organic reaction pathways
**Learning outcomes:** recognise functional-group transformations and reason about selectivity.
**Core study:** Organic mechanisms track electron movement, intermediates and reaction conditions. Regioselectivity and stereoselectivity influence products.
**Worked application:** Draw curved-arrow electron flow for a simple nucleophilic substitution and state assumptions about substrate and solvent.
**Practice:** Compare SN1 and SN2 pathways using substrate structure and solvent effects.
**Check:** Why should reaction conditions accompany a proposed mechanism?
**Study references:** OpenStax *Organic Chemistry*; LibreTexts organic chemistry.

## Chemistry · Day 07: Stereochemistry and biomolecular chemistry
**Learning outcomes:** interpret stereoisomers and explain why three-dimensional structure matters.
**Core study:** Enantiomers and diastereomers differ in their spatial relationships; biological systems can respond differently to stereoisomers.
**Worked application:** Assign R/S configuration for a simple molecule using priority rules.
**Practice:** Identify chiral centres in supplied structures and discuss a biological consequence of stereospecific binding.
**Check:** Are all molecules with a chiral centre optically active mixtures? Explain.
**Study references:** OpenStax Organic Chemistry; OpenStax Biochemistry.

## Chemistry · Day 08: Analytical method validation
**Learning outcomes:** evaluate calibration, selectivity, precision, accuracy and detection limits.
**Core study:** Analytical methods require validation appropriate to intended use. Calibration range, blanks, controls, matrix effects and uncertainty matter.
**Worked application:** Fit a calibration line to synthetic standards and inspect residuals rather than relying only on R².
**Practice:** Draft a validation plan for measuring a water-quality analyte using safe standards or simulated data.
**Check:** Why does high R² not establish absence of bias?
**Study references:** Eurachem method validation guide; IUPAC analytical terminology.

## Chemistry · Day 09: Environmental and green chemistry
**Learning outcomes:** assess chemical processes through hazard, waste and lifecycle lenses.
**Core study:** Green chemistry prioritises prevention, safer solvents, energy efficiency and renewable feedstocks where feasible. Hazard and exposure are related but distinct.
**Worked application:** Compare two hypothetical synthesis routes by atom economy, solvent hazard and waste treatment.
**Practice:** Redesign a process to reduce hazardous inputs without hiding trade-offs.
**Check:** Why is “natural” not equivalent to “safe”?
**Study references:** US EPA green chemistry; ACS Green Chemistry Institute.

## Chemistry · Day 10: Materials and polymer chemistry
**Learning outcomes:** connect structure, processing and properties in materials.
**Core study:** Polymer properties depend on chain architecture, molecular weight, crystallinity, crosslinking and additives.
**Worked application:** Explain how crosslink density affects elasticity and solvent response in a conceptual comparison.
**Practice:** Compare thermoplastics, thermosets and elastomers for a defined application.
**Check:** Why can recycling a polymer be technically difficult even when it is thermoplastic?
**Study references:** OpenStax Chemistry; MIT OCW materials science.

## Chemistry · Day 11: Computational chemistry and data literacy
**Learning outcomes:** interpret model outputs and understand limits of computational prediction.
**Core study:** Molecular models depend on approximations, parameterisation and validation. Visualisation is not experimental proof.
**Worked application:** Compare a predicted molecular geometry with known qualitative bonding expectations and flag unsupported precision.
**Practice:** Document inputs, method, software version and uncertainty for a small open-source modelling exercise.
**Check:** Why must a computational result be benchmarked?
**Study references:** NIST Chemistry WebBook; Avogadro documentation; computational chemistry open course notes.

## Chemistry · Day 12: Integrated analytical investigation
**Learning outcomes:** design a safe, reproducible chemical investigation and communicate uncertainty.
**Core study:** Chemical investigations require risk assessment, appropriate controls, traceable calculations, waste planning and transparent reporting.
**Worked application:** Analyse a synthetic calibration dataset and report concentration with uncertainty and limitations.
**Practice:** Submit a method, risk assessment, synthetic or approved low-risk data, calculations, plots and conclusion.
**Check:** Identify the strongest limitation in your method and how to reduce it.
**Assessment:** Evidence-based analytical report; no hazardous synthesis or unsupervised wet-lab activity.
**Study references:** Eurachem; NIST Chemistry WebBook; OpenStax Chemistry 2e.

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
