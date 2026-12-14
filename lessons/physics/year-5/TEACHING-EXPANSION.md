# Physics — Year 5: Advanced Quantum Systems and Statistical Mechanics
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 5.  
**Status:** Nova-authored instructional draft; faculty verification of quantum formalism, statistical derivations and numerical examples is required.  
**Expected workload:** 90–120 minutes per day, including derivations, problem sets and computational exercises.  
**Prerequisites:** Year 4 quantum mechanics, special relativity, mathematical methods, linear algebra, probability and thermodynamics.

## Mathematical and computational standards

State Hilbert spaces, operator domains, basis conventions, Hamiltonians, ensembles, thermodynamic limits and approximation regimes. Distinguish pure and mixed states, isolated and open systems, finite-size behaviour and thermodynamic singularities. Computational results must include algorithm, truncation, random seed, software version, convergence checks and comparison with a known limit. Quantum interpretations should be distinguished from experimentally testable predictions.

## Daily teaching sequence

## Day 01: Density operators, mixed states and quantum measurement

**Learning outcomes:** Represent pure and mixed states; calculate expectation values and purity; explain partial trace and measurement basis.

**Core study:** A pure state is represented by a vector; a mixed state by a density operator ρ that is positive, Hermitian and has unit trace. Expectation values are Tr(ρA); purity Tr(ρ²) distinguishes pure from mixed states. The partial trace describes a subsystem when the full system is entangled. Interpretations of measurement differ, but operational predictions follow the formalism.

**Worked example:** For ρ=diag(0.7,0.3), Tr(ρ²)=0.58, so the state is mixed.

**Guided practice:** Calculate probabilities and expectation values from a supplied density matrix.

**Independent work:** Compare a statistical mixture with a coherent superposition that has the same diagonal probabilities but different off-diagonal terms.

**Check:** Why do off-diagonal density-matrix elements matter?

**Self-check answer:** They encode coherence between basis states and can affect measurements in other bases; diagonal populations alone do not capture all quantum predictions.

**Study references:** MIT OCW 8.05 Quantum Physics II: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Distinguish state vectors from density operators and derive expectation values, purity and reduced states. Explain how off-diagonal coherence affects measurements in bases other than the chosen representation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a two-level state, compare a coherent superposition with a diagonal statistical mixture; calculate measurement probabilities in the computational and rotated bases. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a matrix notebook to verify positivity, unit trace and Hermiticity, then calculate a partial trace for a simple bipartite state. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A density matrix encodes a state description, not a classical ignorance story in every context; distinguish preparation, decoherence and entanglement. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 02: Time-independent perturbation theory

**Learning outcomes:** Apply non-degenerate first- and second-order perturbation theory; state small-perturbation assumptions.

**Core study:** Write H=H₀+λV with a solvable H₀ and a sufficiently small perturbation. First-order energy correction is ⟨n⁰|V|n⁰⟩; second-order terms couple other unperturbed states and depend on energy gaps. Near degeneracy requires degenerate perturbation theory. A formal series may be asymptotic rather than convergent.

**Worked example:** For a particle in a symmetric well, an odd perturbation has zero first-order correction for an even-parity eigenstate, by parity.

**Guided practice:** Calculate first-order shifts for a two-level model and identify the symmetry used.

**Independent work:** Compare non-degenerate and degenerate cases using a small matrix Hamiltonian.

**Check:** Why does non-degenerate perturbation theory fail near a degeneracy?

**Self-check answer:** Small energy denominators make corrections large; the coupled subspace must be diagonalised before applying perturbation theory.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; Griffiths and Schroeter, Introduction to Quantum Mechanics (library access). Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://ocw.mit.edu/courses/8-06-quantum-physics-iii-spring-2018/ — MIT OpenCourseWare 8.06 — advanced quantum mechanics and approximation methods. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Apply non-degenerate and degenerate perturbation theory, identifying the small parameter and the conditions under which the expansion is controlled. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a two-level Hamiltonian with a weak off-diagonal perturbation, diagonalise the matrix exactly and compare with first- and second-order approximations. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot energy corrections against perturbation strength and identify where the truncated series ceases to be reliable. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Near degeneracy, ordinary non-degenerate formulas can diverge or mislead; diagonalise the perturbation within the degenerate subspace. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 03: Variational methods and semiclassical approximation

**Learning outcomes:** Use the variational principle to bound ground-state energy; explain WKB assumptions and turning points.

**Core study:** For a normalised trial state, the expectation ⟨H⟩ is not below the true ground-state energy for a bounded Hamiltonian. The quality of the bound depends on the trial family. WKB approximates slowly varying potentials where local wavelength changes gradually; connection formulas are needed near turning points. It is not uniformly valid at discontinuities or coalescing turning points.

**Worked example:** Choose a Gaussian trial function for a harmonic oscillator; minimising its energy recovers the exact ground-state value when the trial family contains the true state.

**Guided practice:** Compute an expectation value for a supplied trial wavefunction and minimise over a parameter.

**Independent work:** Compare exact and WKB energy estimates for a one-dimensional potential and identify the validity region.

**Check:** Does a variational upper bound prove that a trial wavefunction is close to the true state?

**Self-check answer:** No. A small energy error may coexist with a substantial state error, especially when the spectrum has small gaps; additional diagnostics are needed.

**Study references:** MIT OCW 8.05; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://openstax.org/details/books/university-physics-volume-3 — OpenStax University Physics Volume 3 — quantum foundations and approximation context. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Derive the variational upper-bound principle for ground-state energy and interpret trial-state parameters as a constrained optimisation problem. Distinguish a rigorous bound from a semiclassical approximation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Use a Gaussian trial wavefunction for a one-dimensional oscillator and minimise the expectation of H with respect to its width. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare a variational estimate with the exact result and then perturb the potential to observe how trial-family choice affects accuracy. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A variational result is only as informative as the trial family and normalisation; semiclassical methods have separate asymptotic assumptions. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 04: Scattering theory and cross-sections

**Learning outcomes:** Explain scattering states, amplitudes and cross-sections; use Born approximation conceptually and identify its limits.

**Core study:** Scattering relates an incident state to outgoing channels. The differential cross-section measures probability per solid angle and depends on the scattering amplitude. The Born approximation treats the interaction perturbatively and is most useful for sufficiently weak potentials or high energies under stated conditions. Partial-wave expansions expose angular momentum channels and unitarity constraints.

**Worked example:** A central potential produces an amplitude depending on scattering angle; integrate dσ/dΩ over solid angle for the total cross-section.

**Guided practice:** Interpret a supplied angular distribution and calculate a total cross-section under symmetry assumptions.

**Independent work:** Compare Born and partial-wave approaches and identify where a weak-potential approximation may fail.

**Check:** Why must a scattering approximation respect probability conservation?

**Self-check answer:** The scattering matrix must satisfy unitarity for a closed system; approximations violating it may be outside their valid regime.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Relate scattering amplitudes to differential cross-sections and connect partial waves to angular momentum channels. Distinguish Born approximation from exact solutions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a central potential, write the partial-wave expansion and explain how low-energy scattering is often dominated by a small number of angular momentum channels. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Analyse a published or synthetic angular distribution; check units, detector acceptance and the assumptions behind extracting a cross-section. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not compare cross-sections without specifying energy, target, normalisation and whether the quantity is total or differential. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 05: Angular momentum addition and spin coupling

**Learning outcomes:** Use ladder operators and Clebsch–Gordan coefficients; combine orbital and spin angular momentum.

**Core study:** Angular momentum operators obey commutation relations and have quantised eigenvalues. Composite systems combine representations using angular-momentum addition; allowed total j values range from |j₁−j₂| to j₁+j₂. Clebsch–Gordan coefficients transform between product and coupled bases. Spin is intrinsic and must not be interpreted as classical rotation.

**Worked example:** Two spin-½ particles combine into a singlet and triplet subspace; count dimensions and identify total-spin values.

**Guided practice:** Construct the coupled basis for two spin-½ particles.

**Independent work:** Calculate a measurement probability after transforming a product state into the coupled basis.

**Check:** Why are there four basis states for two spin-½ particles?

**Self-check answer:** The tensor-product Hilbert space has dimension 2×2=4, decomposing into one singlet and three triplet states.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/. Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/ — MIT OpenCourseWare 8.05 — angular momentum and quantum states. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Use angular momentum commutation relations and Clebsch–Gordan coefficients to construct coupled bases. Explain spin singlet/triplet states and measurement probabilities. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Couple two spin-1/2 particles and verify normalisation and orthogonality of singlet and triplet combinations. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a small matrix representation to diagonalise total angular momentum and compare coupled and uncoupled bases. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Track phase conventions and basis ordering; coefficients from different tables can differ by convention while physical predictions agree. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 06: Identical particles, symmetrisation and exchange

**Learning outcomes:** Apply bosonic and fermionic exchange symmetry; explain Pauli exclusion and occupation numbers.

**Core study:** For identical particles, states must be symmetric under exchange for bosons and antisymmetric for fermions. Antisymmetry yields the Pauli exclusion principle for identical fermions. Creation and annihilation operators encode occupation of modes; sign conventions matter for fermionic operators. Particle labels are not physically distinguishable observables for identical particles.

**Worked example:** A two-fermion state cannot place both particles in the same one-particle state; a two-boson state may occupy the same mode.

**Guided practice:** Construct symmetric and antisymmetric two-particle states from orthogonal one-particle states.

**Independent work:** Explain how exchange symmetry affects a simple two-particle energy spectrum.

**Check:** Why does the Pauli principle follow from antisymmetric fermionic states?

**Self-check answer:** If two fermions occupy the same one-particle state, exchange leaves the state unchanged while antisymmetry requires its negative, forcing the state to vanish.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Explain exchange symmetry for identical particles and connect symmetric/antisymmetric states to bosons/fermions and the Pauli exclusion principle. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Construct two-particle states from orthogonal one-particle orbitals and compare symmetric and antisymmetric combinations. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Calculate a simple two-particle density or occupancy example and identify which observables are exchange-sensitive. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Identical particles are not labelled distinguishable objects; avoid interpreting particle indices as measurable identities. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 07: Many-body systems and second quantisation

**Learning outcomes:** Use occupation-number representation; interpret Fock space; distinguish one-particle and many-body observables.

**Core study:** Fock space contains sectors with different particle numbers. Creation and annihilation operators change occupation and obey commutation or anticommutation relations. Second quantisation is a representation of many-particle systems, not a second physical quantisation step. Interactions couple occupations and often require approximation or numerical methods.

**Worked example:** For a single bosonic mode, a†|n⟩=√(n+1)|n+1⟩; compare with fermionic occupation limited to 0 or 1.

**Guided practice:** Apply ladder operators to simple occupation states.

**Independent work:** Write a simple number-operator Hamiltonian and calculate its eigenvalues.

**Check:** Why can a fermionic mode not have occupation n=2?

**Self-check answer:** The anticommutation algebra and Pauli exclusion restrict a single fermionic mode to occupation zero or one.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Translate between occupation-number notation and field operators; derive commutation/anticommutation relations and interpret number operators. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a two-mode system, apply creation and annihilation operators to occupation states and verify normalisation factors. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Build a truncated Fock-space matrix representation and check operator algebra numerically. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A truncated Hilbert space can distort high-occupation behaviour; document cutoff and convergence checks. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 08: Statistical ensembles and thermodynamic potentials

**Learning outcomes:** Compare microcanonical, canonical and grand-canonical ensembles; derive thermodynamic quantities from partition functions.

**Core study:** An ensemble represents a probability distribution over microstates under specified constraints. Microcanonical systems fix energy, volume and particle number; canonical systems fix temperature, volume and particle number; grand-canonical systems exchange energy and particles with reservoirs. Partition functions generate thermodynamic potentials and averages. Ensemble equivalence requires suitable large-system limits and conditions.

**Worked example:** For a canonical system, F=−kBT ln Z and mean energy U=−∂ln Z/∂β.

**Guided practice:** Calculate Z and mean energy for a two-level system.

**Independent work:** Explain when canonical and microcanonical predictions may differ for a finite or non-additive system.

**Check:** Why does the choice of ensemble reflect physical constraints?

**Self-check answer:** Each ensemble encodes which quantities are fixed and which can fluctuate through exchange with a reservoir.

**Study references:** MIT OCW 8.044 Statistical Physics I: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; Pathria and Beale, Statistical Mechanics (library access). Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/ — MIT OpenCourseWare 8.044 — statistical physics and ensemble foundations. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Derive canonical, microcanonical and grand-canonical ensembles from their constraints and connect partition functions to thermodynamic potentials. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a two-level system, calculate Z, mean energy, entropy and heat capacity as functions of temperature. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot ensemble predictions for a finite system and discuss when ensemble equivalence is expected or fails. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not treat ensemble equivalence as exact for every finite or long-range interacting system. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 09: Partition functions, fluctuations and thermodynamic response

**Learning outcomes:** Calculate averages and fluctuations from Z; relate heat capacity to energy variance.

**Core study:** The partition function Z sums Boltzmann weights. Derivatives of ln Z yield averages; second derivatives yield fluctuations. In the canonical ensemble, energy variance is related to heat capacity by Var(E)=kBT²C_V. Large fluctuations may signal phase transitions or finite-size effects; interpret thermodynamic limits carefully.

**Worked example:** For a two-level system with energies 0 and ε, Z=1+e^(−βε); derive mean energy and examine low- and high-temperature limits.

**Guided practice:** Calculate occupation probabilities and heat capacity for a two-level system.

**Independent work:** Plot a model heat capacity and explain why a finite system may show a rounded peak rather than a true singularity.

**Check:** Why are fluctuations related to response functions such as heat capacity?

**Self-check answer:** Both arise from derivatives of the partition function; response measures how averages change when conjugate parameters vary.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Differentiate log partition functions to obtain means and fluctuations; connect response coefficients to derivatives with respect to fields or intensive variables. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a simple paramagnet, derive magnetisation and susceptibility from the partition function and inspect low/high-temperature limits. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use numerical differentiation to verify analytic response and quantify finite-step error. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Check whether derivatives are taken at fixed volume, pressure, particle number or chemical potential; thermodynamic constraints matter. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 10: Quantum statistics: Bose–Einstein and Fermi–Dirac distributions

**Learning outcomes:** Derive occupation distributions conceptually; compare classical, Bose and Fermi limits.

**Core study:** Bose–Einstein and Fermi–Dirac distributions follow from quantum indistinguishability and occupation constraints. The chemical potential controls particle-number exchange. In the dilute high-temperature limit, both approach Maxwell–Boltzmann statistics. Degeneracy becomes important when thermal wavelength and interparticle spacing are comparable.

**Worked example:** Compare mean occupation of a mode at fixed energy and chemical potential for bosons and fermions.

**Guided practice:** Calculate occupation numbers for supplied β, μ and energy values.

**Independent work:** Identify when Maxwell–Boltzmann approximation is reasonable and what dimensionless parameter signals quantum degeneracy.

**Check:** Why do bosons and fermions have different occupation distributions?

**Self-check answer:** Their many-particle states obey different exchange symmetry and occupancy rules, producing different counting statistics.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Derive Bose–Einstein and Fermi–Dirac occupation factors from quantum counting and chemical-potential constraints. Explain the classical dilute limit. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare mean occupations at the same energy and temperature for bosons, fermions and Maxwell–Boltzmann statistics. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot occupation curves across energy and temperature; identify where the classical approximation is accurate. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Respect allowed ranges and chemical-potential constraints; do not use a classical approximation in a degenerate regime. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 11: Fermi gases, degeneracy pressure and electronic systems

**Learning outcomes:** Explain Fermi energy and density of states; interpret degeneracy pressure and low-temperature electronic heat capacity.

**Core study:** At low temperature, fermions fill states up to the Fermi energy. Only states near the Fermi surface are thermally excited, giving heat capacity proportional to T in a simple metal model. Degeneracy pressure arises from quantum state filling, not ordinary thermal motion. Real solids require band structure, interactions and scattering.

**Worked example:** For a three-dimensional free-electron gas, Fermi energy scales as n^(2/3) for fixed particle mass.

**Guided practice:** Estimate Fermi energy from a supplied electron density and compare with kBT.

**Independent work:** Explain why the electronic heat capacity of a metal is much smaller than a classical equipartition estimate at room temperature.

**Check:** Why do only electrons near the Fermi surface contribute strongly to low-temperature heat capacity?

**Self-check answer:** States deep below the Fermi level are occupied and blocked by Pauli exclusion; thermal excitation mainly affects states within order kBT of the Fermi energy.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; Ashcroft and Mermin, Solid State Physics (library access). Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://ocw.mit.edu/courses/8-333-statistical-mechanics-i-statistical-mechanics-of-particles-fall-2013/ — MIT OpenCourseWare 8.333 — statistical mechanics of particles. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Relate Fermi energy, density of states and degeneracy pressure to occupied states at low temperature. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a three-dimensional free-electron gas, derive the scaling of Fermi energy with number density and explain the density-of-states factor. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Calculate an order-of-magnitude Fermi energy for a stated density and compare with thermal energy kBT. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
State dimensionality, dispersion relation and spin degeneracy; the density-of-states formula changes with system geometry. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 12: Bose gases, condensation and coherent matter

**Learning outcomes:** Explain Bose enhancement and Bose–Einstein condensation; distinguish ideal-gas predictions from interacting systems.

**Core study:** Bosons can macroscopically occupy a low-energy state under suitable conditions. Bose–Einstein condensation in an ideal three-dimensional gas occurs below a critical temperature in the thermodynamic limit. Interactions, finite size, trapping geometry and dimensionality modify the transition. Condensation is not simply all particles becoming motionless.

**Worked example:** Use the ideal-gas critical-temperature scaling T_c∝n^(2/3)/m to compare two densities.

**Guided practice:** Interpret a supplied occupation distribution near the condensation threshold.

**Independent work:** Explain why a one- or two-dimensional uniform ideal gas requires different treatment from the three-dimensional case.

**Check:** Why does dimensionality affect the existence and character of Bose condensation?

**Self-check answer:** The density of states and infrared behaviour change with dimension, altering whether a macroscopic ground-state occupation occurs at finite temperature.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Explain the Bose occupation of low-energy modes and the thermodynamic signature of condensation in an idealised gas. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Estimate the critical temperature scaling for a uniform ideal Bose gas and identify which assumptions fail in interacting or finite systems. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare a theoretical occupation distribution with a qualitative experimental plot; identify finite-size and interaction effects. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
An ideal-gas transition is a model benchmark, not a complete description of every real condensate. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 13: Phase transitions, order parameters and critical behaviour

**Learning outcomes:** Distinguish first- and second-order transitions; explain order parameters, susceptibility and critical scaling.

**Core study:** A phase transition involves non-analytic behaviour in the thermodynamic limit. First-order transitions have discontinuities in first derivatives of free energy; continuous transitions involve diverging correlation length or response functions under ideal critical behaviour. Order parameters distinguish phases. Finite systems round singularities; universality classes group systems with shared critical exponents.

**Worked example:** Use magnetisation as an order parameter in a simple Ising-like model and distinguish above- and below-critical behaviour.

**Guided practice:** Interpret a heat-capacity or susceptibility curve and identify possible transition signatures.

**Independent work:** Explain why finite-size numerical simulations do not show a mathematically sharp thermodynamic singularity.

**Check:** Why are critical exponents shared across microscopically different systems in a universality class?

**Self-check answer:** Near criticality, large-scale fluctuations dominate and many microscopic details become irrelevant under renormalisation-group ideas.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Use order parameters, symmetry breaking, susceptibility and correlation length to describe phase transitions. Distinguish first- and second-order transitions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Analyse a Landau free-energy expansion and determine how coefficient signs change minima and transition character. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot free-energy curves as a control parameter varies and identify metastability and hysteresis where appropriate. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Mean-field exponents can differ from measured critical behaviour when fluctuations and dimensionality are important. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 14: Correlation functions, fluctuations and transport

**Learning outcomes:** Interpret correlation functions; relate microscopic dynamics to transport coefficients conceptually.

**Core study:** Correlation functions quantify dependence between observables at different times or positions. Their decay scales define correlation lengths and times. Linear-response theory relates equilibrium fluctuations to response; Green–Kubo relations express transport coefficients through time-correlation functions under assumptions. Finite sampling and long correlation times complicate numerical estimates.

**Worked example:** A velocity autocorrelation function decays with time; its integral can relate to diffusion under an appropriate equilibrium model.

**Guided practice:** Estimate a correlation time from a supplied exponential decay curve.

**Independent work:** Explain how correlated samples reduce effective sample size in a simulation.

**Check:** Why are correlated samples not equivalent to independent observations?

**Self-check answer:** Successive observations share information; uncertainty estimates must account for autocorrelation and effective sample size.

**Study references:** MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; NIST DLMF: https://dlmf.nist.gov/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Define correlation functions and connect their spatial/temporal decay to fluctuations and transport. Explain equilibrium and non-equilibrium distinctions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a simple stochastic process, calculate an autocorrelation function and interpret its decay time. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Estimate correlations from a finite simulated time series and compare uncertainty under different record lengths. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Correlations do not by themselves prove causation; finite sampling, stationarity and ensemble assumptions must be checked. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 15: Entanglement, quantum information and Bell inequalities

**Learning outcomes:** Explain entanglement and reduced states; calculate simple Bell correlations; distinguish correlations from classical shared randomness.

**Core study:** Entanglement means a composite state cannot be written as a product of subsystem states. Reduced density matrices describe local statistics. Bell inequalities constrain correlations under local hidden-variable assumptions; experiments test violations under carefully controlled conditions. Entanglement does not permit faster-than-light signalling. Interpretations of quantum theory remain debated, but the operational predictions are testable.

**Worked example:** For a Bell state, each subsystem is locally maximally mixed although the joint state is pure and correlated.

**Guided practice:** Calculate reduced density matrices for a two-qubit Bell state.

**Independent work:** Explain why entanglement correlations cannot be used as a controllable communication channel.

**Check:** Why can a subsystem be mixed when the full two-particle state is pure?

**Self-check answer:** Tracing out the other subsystem removes access to correlations, producing a mixed reduced state even when the joint state is pure.

**Study references:** MIT OCW 8.05; IBM Quantum learning: https://learning.quantum.ibm.com/. Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information — IBM Quantum Learning — quantum information and entanglement foundations. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Use reduced density matrices and entanglement measures to distinguish separable from entangled states. Interpret Bell inequalities operationally. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a Bell pair, calculate a reduced state and compare local measurement statistics with joint correlations. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate a CHSH correlation table for ideal settings and then add noise to see the violation shrink. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Bell inequality violations rule out classes of local hidden-variable models under stated assumptions; they do not enable faster-than-light signalling. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 16: Decoherence, open quantum systems and master equations

**Learning outcomes:** Explain system-environment coupling; interpret decoherence and simple Lindblad dynamics; distinguish decoherence from collapse.

**Core study:** Open quantum systems interact with environments. Entanglement with uncontrolled degrees of freedom suppresses observable interference in a reduced state. Markovian master equations, including Lindblad form, model certain memoryless completely positive evolutions. Decoherence explains loss of local coherence but does not alone settle every interpretive question about measurement outcomes.

**Worked example:** A dephasing channel reduces off-diagonal density-matrix terms while leaving basis populations unchanged.

**Guided practice:** Apply a simple dephasing map to a qubit density matrix.

**Independent work:** Compare decoherence and energy relaxation using population and coherence changes.

**Check:** Does decoherence necessarily explain why one unique measurement outcome is observed?

**Self-check answer:** It explains suppression of interference in reduced descriptions but does not by itself resolve all interpretive questions about definite outcomes.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; IBM Quantum learning: https://learning.quantum.ibm.com/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Derive a simple Lindblad master equation and distinguish unitary evolution from dissipative dynamics. Explain Markov and weak-coupling approximations. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Solve a two-level amplitude-damping model for excited-state population and coherence decay. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Numerically integrate a master equation and verify trace preservation and positivity within solver tolerance. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A Lindblad form is a modelling framework; the physical bath assumptions and timescale separation must be justified. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 17: Quantum optics, coherent states and light-matter interaction

**Learning outcomes:** Explain photon-number states and coherent states; interpret simple cavity and atom-field models.

**Core study:** Quantum optics treats the electromagnetic field as quantised modes. Number states have definite photon number; coherent states have Poissonian number statistics and resemble classical fields in certain limits. Light-matter coupling depends on mode structure, detuning and interaction strength. Jaynes–Cummings dynamics is an idealised single-mode, two-level model.

**Worked example:** A coherent state with mean photon number n̄ has Poisson variance equal to n̄.

**Guided practice:** Calculate photon-number probabilities for a coherent state with a supplied mean.

**Independent work:** Explain why a coherent state can display classical-like field behaviour despite being quantum.

**Check:** Why does a coherent state's photon-number distribution have variance equal to its mean?

**Self-check answer:** Its number statistics are Poissonian, a defining property of coherent states.

**Study references:** MIT OCW 8.05; RP Photonics Encyclopedia: https://www.rp-photonics.com/. Verify edition, lecture coverage and item-level reuse licence.

- Additional study reference: https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/ — MIT OpenCourseWare 8.03SC — wave and oscillation methods. Check the exact item and access terms before assigning it.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Relate coherent states to field quadratures and photon-number statistics; analyse dipole coupling and resonance conditions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Calculate mean photon number and quadrature variance for a coherent state and compare with a number state. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Plot a simple driven two-level response versus detuning and identify the role of linewidth and saturation. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Keep rotating-wave and two-level approximations explicit; strong coupling or broadband regimes may invalidate them. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 18: Computational quantum and statistical physics

**Learning outcomes:** Design a reproducible numerical experiment for a quantum or statistical model; assess finite-size and sampling effects.

**Core study:** Computational physics uses exact diagonalisation, Monte Carlo, variational methods and time evolution to explore systems beyond analytic solutions. Algorithms have assumptions: Monte Carlo samples may be correlated; finite-size scaling is needed near criticality; truncation and time-step errors affect quantum dynamics. Verify code against limiting cases and conservation laws.

**Worked example:** Diagonalise a small two-level Hamiltonian and compare numerical eigenvalues with its analytic solution.

**Guided practice:** Implement a two-state thermal model and compute partition function, energy and heat capacity over temperature.

**Independent work:** Prepare a reproducibility record with random seed, convergence diagnostics, finite-size limitations and software version.

**Check:** Why should a simulation be checked against a known limiting case?

**Self-check answer:** Agreement with a solvable limit can reveal implementation or convention errors before using the code on harder systems.

**Study references:** NumPy documentation: https://numpy.org/doc/; SciPy: https://scipy.org/; MIT OCW 8.044. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.
**Extended lecture and derivation:**
Choose numerical bases, truncations and solvers for quantum/statistical models. Explain convergence, conservation, symmetries and reproducibility. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare exact diagonalisation for increasing basis size and track low-energy eigenvalue convergence. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Build a small computational experiment with pinned software versions, convergence plots and independent checks against a limiting case. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Numerical agreement is not proof of physical validity; verify the model, discretisation and data provenance. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 19: Quantum information, noise channels and error correction

**Learning outcomes:** Represent qubits and quantum gates; explain noise channels; describe the purpose and limits of quantum error correction.

**Core study:** A qubit is a two-dimensional quantum state; gates are unitary operations on ideal closed systems. Real devices experience decoherence, control error, leakage and readout noise. Quantum error correction encodes logical information across entangled physical qubits so errors can be detected through syndromes without directly measuring the encoded logical state. Threshold theorems rely on assumptions about noise locality, independence and fault-tolerant operations; they do not mean arbitrary errors can be corrected without overhead.

**Worked example:** A bit-flip code encodes |0⟩ as |000⟩ and |1⟩ as |111⟩. Majority voting can correct a single bit flip in this simplified model, but it does not correct arbitrary phase errors.

**Guided practice:** Apply a Pauli X error to each codeword and calculate the syndrome for the three-qubit repetition code.

**Independent work:** Compare bit-flip and phase-flip errors and explain why a quantum code must protect against both, along with measurement and gate faults.

**Check:** Why can an error-correction code not simply measure the logical qubit to determine whether it is wrong?

**Self-check answer:** Direct measurement would generally destroy the encoded quantum information; syndrome measurements reveal error information while preserving the logical state under the code's assumptions.

**Study references:** IBM Quantum learning: https://learning.quantum.ibm.com/; MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/.

**Evidence:** Submit a codeword/syndrome table and a short note identifying the noise assumptions and resource overhead.
**Extended lecture and derivation:**
Represent noise channels with Kraus operators or process matrices and relate error syndromes to code spaces. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Apply a bit-flip channel to a simple encoded state and show how a syndrome identifies an error without revealing logical information. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate a repetition code under independent bit-flip noise and estimate logical failure as physical error varies. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A simple repetition code protects only against a restricted error type; it is not a complete quantum error-correcting code. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 20: Integrated quantum systems and statistical-mechanics investigation

**Learning outcomes:** Integrate quantum formalism, many-body statistics and open-system reasoning; defend analytical and computational claims.

**Core study:** An advanced investigation states its Hilbert space, Hamiltonian, ensemble, observables, approximation and numerical method. It distinguishes pure-state dynamics from statistical ensembles, finite systems from thermodynamic limits and isolated from open-system models. A defensible conclusion is supported by derivation, convergence checks, uncertainty and comparison with known results.

**Worked example:** Compare a two-level analytic partition function with a numerical diagonalisation and thermal average; explain where the model ceases to represent an interacting many-body system.

**Guided practice:** Prepare a model diagram, equations and a computational verification plan.

**Independent work:** Submit a 2,000-word report with derivation, code, convergence/sensitivity analysis, physical interpretation and a five-minute defence.

**Check:** What makes a quantum/statistical-physics result reproducible and physically interpretable?

**Self-check answer:** It specifies the model and assumptions, documents numerical methods and parameters, verifies limiting cases, reports uncertainty and avoids claims beyond the approximation.

**Study references:** MIT OCW 8.05: https://ocw.mit.edu/courses/8-05-quantum-physics-ii-fall-2013/; MIT OCW 8.044: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; NIST DLMF: https://dlmf.nist.gov/; NumPy: https://numpy.org/doc/; SciPy: https://scipy.org/. Verify edition, lecture coverage and item-level reuse licence.

**Evidence:** Submit a derivation or computational result with stated assumptions, units and limitations.


**Extended lecture and derivation:**
Integrate quantum-state modelling, statistical ensembles and numerical evidence into a bounded investigation with explicit assumptions. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare a theoretical prediction with a simulated or published dataset; quantify residuals and identify alternative models. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Submit derivations, reproducible code, uncertainty analysis and a short defence of the physical interpretation. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Do not overclaim beyond the model regime, measurement resolution or uncertainty of the source data. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Integrated capstone

Choose a bounded quantum or statistical-physics model. Define the Hilbert space, Hamiltonian, observables, ensemble or environment, and approximation regime. Derive an analytical result for a tractable case, implement a reproducible numerical study, test limiting cases and convergence, and discuss finite-size, sampling or model limitations. Submit a 2,000-word report and oral defence.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Quantum formalism | 20% | Operators, density matrices and measurement |
| Many-body and statistical methods | 25% | Ensembles, partition functions and quantum statistics |
| Advanced physical interpretation | 20% | Phase behaviour, correlations and open systems |
| Computational reproducibility | 20% | Algorithms, convergence and validation |
| Communication and limitations | 15% | Assumptions, evidence and defensible claims |

## Faculty release checklist

- Quantum faculty verify operator, perturbation, scattering and entanglement examples.
- Statistical-physics faculty verify ensembles, distributions, fluctuations and phase-transition claims.
- Computational-physics faculty verify algorithms, finite-size effects and convergence examples.
- Check that learners have free software and accessible alternatives.
- Review mathematical prerequisites, assessment difficulty and source licensing.

## References and access notes

MIT OpenCourseWare 8.05 and 8.044 provide advanced quantum and statistical-physics course materials. OpenStax provides a useful foundational reference. NIST DLMF supports mathematical functions; IBM Quantum learning and RP Photonics provide specialised tutorials. Advanced textbooks such as Griffiths, Pathria and Ashcroft–Mermin may require library access. Verify exact assigned coverage and item-level licences.
