# Physics — Year 4: Electromagnetic Fields, Optics, Quantum Foundations and Relativity
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 4.  
**Status:** Nova-authored instructional draft; not an accredited physics degree or laboratory qualification.  
**Expected workload:** 90–120 minutes per day, including derivations, numerical work and independent study.  
**Prerequisites:** Year 3 mechanics, waves, calculus, vector algebra, differential equations, introductory electromagnetism and mathematical methods.

## Mathematical and experimental standards

Every derivation must state the coordinate system, units, material model, boundary conditions and approximation regime. Check dimensions and limiting cases. Distinguish idealised fields from measured fields, exact analytical results from numerical estimates, and model uncertainty from instrument uncertainty. Physical experiments involving high voltage, lasers, vacuum systems or radiation require qualified supervision, approved facilities and documented risk controls; use simulations or supplied data otherwise.

## Daily teaching sequence

## Day 01: Vector calculus and electrostatic fields

**Learning outcomes:** Use gradient, divergence and curl to describe scalar and vector fields; apply Gauss's law in symmetric cases.

**Core study:** A field assigns a vector or scalar to each point. Electrostatic field is E = −∇V; divergence describes local source density and curl tests circulation. In SI, ∇·E = ρ/ε₀ and ∇×E = 0 for electrostatics. Gauss's law relates electric flux through a closed surface to enclosed charge; symmetry is what makes the integral useful, not the law alone.

**Worked example:** For a point charge Q, spherical symmetry gives E(4πr²)=Q/ε₀, so E=Q/(4πε₀r²) radially outward for Q>0.

**Guided practice:** Compute E for a point charge at a stated distance and explain the chosen Gaussian surface.

**Independent work:** Compare field and potential around a point charge and a uniformly charged spherical shell; state where the shell result applies.

**Check:** Why does a Gaussian surface help only when symmetry simplifies the field integral?

**Self-check answer:** Gauss's law is always valid, but the integral is easy to evaluate only when symmetry makes the field magnitude and direction sufficiently uniform on the surface.

**Study references:** OpenStax University Physics Volume 2, electric charge and field: https://openstax.org/details/books/university-physics-volume-2; MIT OCW 8.02: https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — point-charge field and divergence:**

For a point charge Q, spherical symmetry gives E(r)=Q r̂/(4πε₀r²) away from the origin. The divergence is zero for r>0, but the field has a singular source at the origin; in distribution form ∇·E=(Q/ε₀)δ³(r). Integrating over any sphere enclosing the charge recovers total flux Q/ε₀. This connects the local differential form of Gauss's law to its global integral form.

**Vector-calculus distinction:** The gradient of a scalar potential gives the direction and rate of steepest increase; the electric field is its negative. Divergence measures local flux density, while curl measures circulation. A zero curl in a simply connected electrostatic region permits a scalar potential, but boundary conditions and reference potential are still required to solve a specific problem.

**Common misconception:** A zero divergence at ordinary points does not prove that no point source exists at a singularity. Always inspect excluded points and integrate over a surface enclosing them.

## Day 02: Conductors, dielectrics and boundary conditions

**Learning outcomes:** Explain electrostatic equilibrium in conductors; derive qualitative boundary conditions; distinguish polarization from free charge.

**Core study:** In electrostatic equilibrium, the electric field inside an ideal conductor is zero and excess charge resides on its surface. The tangential component of E is continuous across an interface in electrostatics; the normal component of electric displacement D changes with free surface charge. A dielectric polarizes in an applied field, reducing or redistributing the internal field according to its constitutive response. Real materials may be anisotropic, nonlinear or frequency-dependent.

**Worked example:** A parallel-plate capacitor with a linear dielectric fully filling the gap has C=κε₀A/d in the ideal uniform-field model. Identify fringing and dielectric-breakdown limits.

**Guided practice:** Sketch E and D across a conductor–dielectric boundary and label free and bound charge.

**Independent work:** Estimate capacitance for two dielectric configurations and explain the assumptions behind the parallel-plate approximation.

**Check:** Why is the field inside an ideal conductor zero in electrostatic equilibrium?

**Self-check answer:** Mobile charges redistribute until the internal electrostatic field is cancelled; the statement assumes equilibrium and an ideal conductor model.

**Study references:** OpenStax University Physics Volume 2, conductors and dielectrics: https://openstax.org/details/books/university-physics-volume-2; MIT OCW 8.02. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — dielectric-filled parallel-plate capacitor:**

For ideal plates of area A separated by distance d and fully filled by a linear homogeneous dielectric of relative permittivity κ, C=κε₀A/d. At fixed free charge Q, the field and voltage are reduced relative to vacuum; at fixed voltage, the source supplies additional charge. These are different experimental constraints and lead to different energy comparisons. Edge fringing is neglected when plate dimensions are much larger than separation.

**Boundary-condition reasoning:** The tangential component of E is continuous across an electrostatic interface. The normal component of D changes by the free surface-charge density. Polarisation charge is not the same as free charge; the constitutive relation D=ε₀E+P connects them. In anisotropic media, a scalar κ may be inadequate and a tensor response may be required.

**Common misconception:** “The dielectric reduces the field” is incomplete unless the fixed quantity—free charge or applied voltage—is stated.

## Day 03: Magnetostatics, Ampère's law and magnetic materials

**Learning outcomes:** Apply Biot–Savart and Ampère's law to symmetric currents; explain magnetic dipoles and material response.

**Core study:** Steady currents produce magnetic fields. Biot–Savart sums contributions from current elements; Ampère's law relates circulation of B to enclosed current. In magnetostatics ∇·B=0, so magnetic field lines have no isolated sources in classical electromagnetism. Magnetic materials respond through microscopic moments; diamagnetic, paramagnetic and ferromagnetic behaviours differ in susceptibility and domain structure.

**Worked example:** An ideal long straight wire carrying current I has B=μ₀I/(2πr) in vacuum, with direction from the right-hand rule.

**Guided practice:** Find the field around a long wire and inside an ideal solenoid using Ampère's law.

**Independent work:** Compare a simple solenoid model with a finite coil; explain why end effects matter.

**Check:** What physical statement is encoded by ∇·B=0?

**Self-check answer:** The magnetic field has zero net flux through every closed surface in classical electromagnetism; no isolated magnetic monopole is included in this model.

**Study references:** OpenStax University Physics Volume 2, magnetic forces and fields: https://openstax.org/details/books/university-physics-volume-2; MIT OCW 8.02. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — ideal long solenoid:**

For a long solenoid with n turns per unit length carrying current I, Ampère's law gives B≈μ₀nI inside and approximately zero outside in the ideal long-solenoid limit. If a linear magnetic material is present, distinguish H from B and use B=μ₀(H+M); for a simple isotropic linear material M=χ_mH. Finite geometry, hysteresis and saturation can invalidate the ideal relation.

**Ampère versus Biot–Savart:** Biot–Savart is useful for summing contributions from specified current elements. Ampère's law is especially efficient when symmetry makes B tangential and constant along a chosen loop. A convenient loop cannot be assumed to make the field uniform; that uniformity must follow from symmetry or a justified approximation.

**Common misconception:** Magnetic field lines form closed loops in classical electromagnetism; ∇·B=0 does not mean B itself is zero. It means there are no isolated magnetic sources in the model.

## Day 04: Faraday induction, inductance and electromagnetic energy

**Learning outcomes:** Use Faraday's law and Lenz's law; calculate induced emf; explain inductance and stored magnetic energy.

**Core study:** A changing magnetic flux induces an emf: ε=−dΦB/dt. The negative sign is Lenz's law: induced effects oppose the change in flux that produces them. Inductance links current to magnetic flux linkage; ideal inductor energy is U=½LI². The direction and magnitude of induced emf depend on circuit orientation, field geometry and time variation.

**Worked example:** A coil with N turns experiences ε=−N dΦB/dt. If flux per turn changes linearly from 4 mWb to 1 mWb in 0.05 s, the mean emf magnitude is N×0.06 V.

**Guided practice:** Determine induced-emf direction for a magnet approaching and leaving a conducting loop.

**Independent work:** Model a transformer or induction sensor and identify energy transfer and non-ideal losses.

**Check:** Why does the induced current oppose a change in magnetic flux rather than simply oppose the magnetic field?

**Self-check answer:** Lenz's law follows energy conservation: the induced response resists the flux change, requiring external work for continued change.

**Study references:** OpenStax University Physics Volume 2, electromagnetic induction: https://openstax.org/details/books/university-physics-volume-2; MIT OCW 8.02. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — RL current growth:**

A series circuit with resistance R and inductance L connected to a constant ideal voltage V obeys L di/dt+Ri=V. With zero initial current, i(t)=(V/R)(1−e^(−t/τ)), where τ=L/R. After one time constant the current reaches about 63.2% of its final value. The inductor opposes change in current through its induced emf; it does not permanently block direct current in a resistive steady state.

**Energy and sign:** The magnetic energy stored in an ideal inductor is U=(1/2)LI². During current growth, source energy is divided between magnetic storage and resistive heating. Faraday's minus sign is tied to the chosen loop orientation and Lenz's law; changing orientation changes the signed emf consistently, not the physical prediction.

**Common misconception:** Induced emf opposes the change in flux, not necessarily the applied magnetic field itself.

## Day 05: Maxwell equations and electromagnetic waves

**Learning outcomes:** State the four Maxwell equations in integral or differential form; explain displacement current and wave propagation.

**Core study:** Maxwell's equations unify electric and magnetic fields. Gauss's laws describe sources and the absence of magnetic monopoles; Faraday's law links changing magnetic flux to electric circulation; Ampère–Maxwell law includes displacement current. In vacuum these equations imply transverse electromagnetic waves travelling at c=1/√(μ₀ε₀). Their solutions depend on source-free, homogeneous-medium assumptions.

**Worked example:** A plane wave in vacuum has E, B and propagation direction mutually perpendicular, with E/B=c. A sinusoidal field has wavelength λ=c/f.

**Guided practice:** Translate between integral and differential forms and identify the physical meaning of each equation.

**Independent work:** Derive the vacuum wave equation from Maxwell's equations with stated assumptions; check dimensions and wave speed.

**Check:** Why was displacement current needed in Ampère's law?

**Self-check answer:** It restores charge continuity and makes the field equations consistent for time-varying electric fields, including the region between capacitor plates.

**Study references:** MIT OCW 8.02; OpenStax University Physics Volume 2, electromagnetic waves: https://openstax.org/details/books/university-physics-volume-2. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — energy transport in a plane wave:**

For a sinusoidal plane wave in vacuum, E and B are perpendicular to one another and to the propagation direction, with E₀=cB₀. The Poynting vector is S=(1/μ₀)E×B and gives electromagnetic energy flux in W m⁻². For sinusoidal fields, the time-averaged intensity is I=(1/2)cε₀E₀². This links field amplitude to measurable power per unit area.

**Wave-equation assumptions:** The vacuum wave equation follows in a source-free region with constant ε₀ and μ₀. In matter, the wave speed and dispersion depend on constitutive response; absorption and frequency dependence can make a single constant refractive index inadequate. Boundary conditions determine reflection and transmission at interfaces.

**Common misconception:** The speed c is the vacuum propagation speed. In a material, phase and group velocities can differ and may depend on frequency.

## Day 06: Geometrical optics, imaging and optical instruments

**Learning outcomes:** Apply reflection and refraction laws; use thin-lens equations and sign conventions; assess image formation limits.

**Core study:** Geometrical optics approximates light as rays when apertures and structures are large relative to wavelength. Snell's law n₁sinθ₁=n₂sinθ₂ describes refraction at a planar interface. The thin-lens relation 1/f=1/do+1/di depends on a chosen sign convention and paraxial approximation. Aberrations, finite aperture and dispersion limit ideal imaging.

**Worked example:** For a converging lens with f=10 cm and object distance do=30 cm, di=15 cm under the standard real-is-positive convention; magnification is −0.5.

**Guided practice:** Trace rays through a converging lens and determine image location and orientation.

**Independent work:** Compare a camera, microscope and telescope using focal length, aperture and magnification.

**Check:** Why does the thin-lens equation fail for strongly off-axis rays or thick optical systems?

**Self-check answer:** It assumes paraxial rays and a thin lens; aberrations, lens thickness and complex surfaces require more complete optical models.

**Study references:** OpenStax University Physics Volume 3, geometric optics: https://openstax.org/details/books/university-physics-volume-3; RP Photonics Encyclopedia: https://www.rp-photonics.com/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — refraction and total internal reflection:**

For a converging thin lens with focal length 10 cm and an object 30 cm from the lens, 1/f=1/d_o+1/d_i gives d_i=15 cm under the real-is-positive convention. Magnification m=−d_i/d_o=−0.5, so the image is real, inverted and half the object's height. For a glass-air interface with n₁=1.50 and n₂=1.00, the critical angle satisfies sinθ_c=n₂/n₁, giving θ_c≈41.8°. Total internal reflection occurs only when light travels from higher to lower refractive index and the incidence angle exceeds θ_c.

**Model limits:** The thin-lens formula assumes paraxial rays and negligible lens thickness. Aberrations, aperture and dispersion change real image quality. State the sign convention before solving; different conventions can give different signs for the same physical image.

**Common misconception:** Total internal reflection cannot occur when light travels from air into glass, because the required high-to-low refractive-index condition is absent.

## Day 07: Interference, coherence and interferometry

**Learning outcomes:** Explain coherence and superposition; calculate fringe spacing; relate interferometry to precision measurement.

**Core study:** Interference is the spatial redistribution of intensity from coherent superposition. Stable fringes require a sufficiently stable phase relation. For a double slit at small angle, fringe spacing Δy≈λL/d. Interferometers convert path differences into phase changes and can measure tiny displacements or refractive-index changes; vibration, finite coherence and alignment affect results.

**Worked example:** With λ=600 nm, screen distance L=2 m and slit separation d=0.30 mm, Δy≈4.0 mm.

**Guided practice:** Calculate fringe positions and predict how they change when wavelength or slit spacing changes.

**Independent work:** Design a paper-based interferometer uncertainty budget and identify dominant alignment and vibration errors.

**Check:** Why do two independent lamps generally fail to produce stable high-contrast fringes?

**Self-check answer:** Their relative phase fluctuates rapidly, so time-averaged interference washes out unless coherence is established.

**Study references:** OpenStax University Physics Volume 3, interference: https://openstax.org/details/books/university-physics-volume-3; MIT OCW optics resources: https://ocw.mit.edu/search/?q=optics. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — Michelson interferometer displacement:**

In a Michelson interferometer, moving one mirror by ΔL changes the round-trip optical path by 2ΔL. If N fringes pass a reference point, 2ΔL=Nλ. At λ=632.8 nm, a single fringe corresponds to mirror displacement ΔL=316.4 nm. The factor of two is essential because the beam travels to the mirror and back. A calibrated fringe count can therefore resolve sub-micrometre displacement.

**Uncertainty and coherence:** Fringe visibility depends on coherence length, alignment, vibration, detector noise and optical-path stability. A measured fringe shift should include uncertainty in wavelength, fringe count and mechanical motion. Interferometry measures phase difference; interpreting that phase as distance requires a model of the optical path and refractive index.

**Common misconception:** A fringe shift is not automatically a mirror displacement; changes in refractive index or path length elsewhere in the apparatus can also change phase.

## Day 08: Diffraction, Fourier optics and resolution

**Learning outcomes:** Distinguish near-field and far-field diffraction; use single-slit minima; explain aperture-limited resolution.

**Core study:** Diffraction is wave spreading and redistribution around apertures or obstacles. Fraunhofer patterns apply in the far field or an equivalent lens focal plane. Single-slit minima satisfy a sinθ=mλ for nonzero integer m. Fourier optics links aperture shape to spatial-frequency content. Resolution is limited by wavelength, numerical aperture, aberrations and detector sampling.

**Worked example:** For slit width a=0.20 mm and λ=500 nm, first minimum has sinθ≈λ/a=0.0025, so θ≈2.5 mrad.

**Guided practice:** Sketch and calculate the first diffraction minima for a single slit.

**Independent work:** Compare microscope resolution at two wavelengths and numerical apertures; explain why magnification cannot recover missing spatial information.

**Check:** Why can increasing magnification fail to improve a microscope's resolving power?

**Self-check answer:** Magnification enlarges the image, but resolution is limited by wavelength, numerical aperture, aberrations and sampling.

**Study references:** OpenStax University Physics Volume 3, diffraction: https://openstax.org/details/books/university-physics-volume-3; RP Photonics Encyclopedia. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — Rayleigh resolution:**

For a circular aperture of diameter D, the Rayleigh angular criterion is θ≈1.22λ/D. With λ=550 nm and D=0.10 m, θ≈6.7×10⁻⁶ rad. For small angles, two point sources separated by angle θ produce a linear separation of approximately fθ in the focal plane of a lens of focal length f. This is a diffraction limit for an ideal aperture, not a guarantee of practical instrument performance.

**Fourier-optics link:** An aperture has a spatial-frequency response; its far-field diffraction pattern is related to the Fourier transform of the pupil function. Changing aperture shape changes the point-spread function and sidelobes. Detector pixel size, aberrations, atmospheric turbulence and signal-to-noise can make real resolution worse than the diffraction limit.

**Common misconception:** Increasing magnification does not recover spatial detail that the optical system has not resolved.

## Day 09: Polarisation, birefringence and optical materials

**Learning outcomes:** Use Malus's law; explain linear, circular and elliptical polarisation; analyse birefringent materials.

**Core study:** Polarisation describes the orientation and evolution of the electric-field vector transverse to propagation. For ideal linear polarisers, transmitted intensity follows Malus's law I=I₀cos²θ. Birefringent media have direction-dependent refractive indices and split or phase-delay orthogonal components. Real optical materials can exhibit absorption, dispersion and stress-induced birefringence.

**Worked example:** Two ideal polarisers at 60° transmit one quarter of the incident linearly polarised intensity because cos²60°=0.25.

**Guided practice:** Calculate transmitted intensity for a sequence of ideal polarisers.

**Independent work:** Explain how polarisation can reveal stress patterns in a transparent model; identify why quantitative stress analysis needs calibration.

**Check:** What does a quarter-wave plate do when its axes are aligned at 45° to linear input polarisation?

**Self-check answer:** It introduces a quarter-wave phase delay between orthogonal components, producing circular polarisation for ideal equal-amplitude components.

**Study references:** OpenStax University Physics Volume 3, polarisation: https://openstax.org/details/books/university-physics-volume-3; RP Photonics, polarisation: https://www.rp-photonics.com/polarization.html. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — three polarisers:**

Unpolarised light of intensity I₀ passes through an ideal polariser at 0°, then a second at 45°, then a third at 90°. The first transmits I₀/2. The second transmits a further factor cos²45°=1/2, leaving I₀/4. The third, also 45° relative to the second, transmits another factor 1/2, leaving I₀/8. The intermediate polariser allows nonzero transmission between two crossed polarisers; without it, ideal crossed polarisers transmit zero.

**Birefringent phase delay:** A birefringent plate resolves the field into orthogonal components with different refractive indices. The relative phase delay depends on thickness, wavelength and birefringence. This can convert linear polarisation into elliptical or circular polarisation. Material dispersion means the retardance generally varies with wavelength.

**Common misconception:** Malus's law applies to the angle between the incident linear polarisation and the transmission axis, not directly to unpolarised light before its first polariser.

## Day 10: Lasers, optical fibres and photonic devices

**Learning outcomes:** Explain stimulated emission, gain and resonator feedback; calculate fibre numerical aperture; identify losses and dispersion.

**Core study:** A laser requires population inversion, optical gain and feedback. Stimulated emission produces coherent photons with the stimulating mode. Optical fibres guide light by total internal reflection or waveguide mode confinement; attenuation and modal/chromatic dispersion limit bandwidth and distance. Photonic devices include modulators, detectors and integrated waveguides.

**Worked example:** For a step-index fibre in air, numerical aperture NA≈√(n₁²−n₂²) when weak-guidance assumptions apply.

**Guided practice:** Draw a laser energy-level diagram and label pumping, spontaneous and stimulated emission.

**Independent work:** Compare fibre links for campus networking and sensing; estimate attenuation over a stated length and identify connector/splice losses.

**Check:** Why is population inversion required for net optical gain in a simple laser medium?

**Self-check answer:** Stimulated emission must exceed absorption; a higher population in the upper laser level supports net amplification.

**Study references:** RP Photonics Encyclopedia, lasers and fibres: https://www.rp-photonics.com/; RP Photonics, optical fibres: https://www.rp-photonics.com/optical_fibers.html. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — step-index fibre acceptance:**

For a step-index fibre in air with core index n₁=1.48 and cladding index n₂=1.46, the weak-guidance numerical aperture is NA≈√(n₁²−n₂²)≈0.243. The acceptance half-angle in air is θ_a=sin⁻¹(NA)≈14.1°. This ideal result assumes a straight fibre and specified indices; bending, connector loss, wavelength dependence and modal dispersion affect real transmission.

**Laser threshold and coherence:** Stimulated emission adds photons to an occupied optical mode. Lasing requires gain to overcome cavity and output losses, so population inversion alone is not sufficient. Fibre devices use guided modes, detectors and modulators; distinguish source linewidth, fibre dispersion and detector bandwidth when analysing a link.

**Common misconception:** Total internal reflection is a ray picture. Single-mode fibres are more accurately described by electromagnetic waveguide modes, especially when the core dimensions approach the wavelength.

## Day 11: Quantum states, amplitudes and measurement

**Learning outcomes:** Represent simple states with vectors; distinguish amplitudes from probabilities; explain measurement postulates and normalization.

**Core study:** A quantum state encodes probability amplitudes, not a classical trajectory. For a normalized state |ψ⟩, measurement probabilities are squared magnitudes of amplitudes in the measurement basis. State evolution is unitary for an isolated system. Measurement outcomes depend on the observable and state; distinguish the mathematical postulate from interpretations of measurement.

**Worked example:** For |ψ⟩=√(3/4)|0⟩+√(1/4)|1⟩, measurement in the computational basis gives probabilities 3/4 and 1/4.

**Guided practice:** Normalize a two-component state and calculate measurement probabilities.

**Independent work:** Compare classical uncertainty with quantum probability using a coin model and a spin-½ state; identify where the analogy fails.

**Check:** Why are probabilities calculated from squared amplitude magnitudes rather than amplitudes directly?

**Self-check answer:** Amplitudes are complex probability amplitudes; the Born rule maps them to non-negative, normalized probabilities.

**Study references:** OpenStax University Physics Volume 3, quantum mechanics: https://openstax.org/details/books/university-physics-volume-3; MIT OCW 8.04 Quantum Physics I: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — basis-dependent measurement:**

For |ψ⟩=(|0⟩+|1⟩)/√2, measurement in the computational (z) basis gives outcomes 0 and 1 with probability 1/2 each. The same state is the +1 eigenstate of the Pauli X operator, so measurement of X is certain to give +1. The state has not changed; the measurement basis has. This illustrates why amplitudes must be expressed in the eigenbasis of the observable before probabilities are calculated.

**Normalization and expectation:** A state is normalized when the sum or integral of squared amplitude magnitudes is one. For observable A, the expectation is ⟨A⟩=⟨ψ|A|ψ⟩. An expectation value is an ensemble average, not necessarily an outcome that can occur in a single measurement.

**Common misconception:** Probability amplitudes can interfere and are not themselves probabilities. Squared magnitudes give probabilities only after the relevant basis components are identified.

## Day 12: Wavefunctions, operators and the Schrödinger equation

**Learning outcomes:** Interpret wavefunctions and probability density; apply simple operators; solve or interpret standard one-dimensional stationary states.

**Core study:** The wavefunction ψ(x,t) is a probability amplitude; |ψ|² is probability density. Observables correspond to Hermitian operators. The time-dependent Schrödinger equation iℏ∂ψ/∂t=Ĥψ governs non-relativistic evolution. Boundary conditions and normalization determine allowed states. The infinite square well is an ideal model, not a literal physical box.

**Worked example:** For an infinite well of width L, energy levels are Eₙ=n²π²ℏ²/(2mL²); energy spacing scales as 1/(mL²).

**Guided practice:** Calculate the ratio E₂/E₁ and explain the role of boundary conditions.

**Independent work:** Sketch ground and first excited states and identify nodes, normalization and probability density.

**Check:** Why are energy levels discrete in an ideal infinite square well?

**Self-check answer:** Only wavefunctions satisfying the boundary conditions are allowed; these conditions restrict the permitted wavelengths and energies.

**Study references:** MIT OCW 8.04 Quantum Physics I: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — infinite-well normalization and spacing:**

For a one-dimensional infinite square well from 0 to L, normalized stationary states are ψ_n(x)=√(2/L)sin(nπx/L). Their energies are E_n=n²π²ℏ²/(2mL²), so E₂/E₁=4 and E₃/E₁=9. The normalization integral ∫₀ᴸ|ψ_n|²dx=1 ensures total probability is one. The energy spacing grows with n, and all levels scale inversely with particle mass and L².

**Operator reasoning:** The momentum operator in position representation is −iℏ∂/∂x, while the Hamiltonian for a non-relativistic particle is −(ℏ²/2m)∂²/∂x²+V(x). Boundary conditions restrict allowed eigenfunctions. A formal solution that fails the boundary conditions is not a physical stationary state of the model.

**Common misconception:** The wavefunction may be negative or complex; probability density |ψ|² is non-negative. Do not interpret ψ itself as a probability density.

## Day 13: Quantum tunnelling, barriers and bound states

**Learning outcomes:** Explain tunnelling qualitatively; calculate de Broglie wavelength; distinguish classical forbidden regions from quantum probability.

**Core study:** Quantum particles are described by wavefunctions that can extend into classically forbidden regions. For a finite barrier, a non-zero transmission probability can occur even when classical kinetic energy is below barrier height. The de Broglie relation λ=h/p connects momentum and wavelength. Tunnelling depends strongly on barrier width and height and underlies scanning tunnelling microscopy and some nuclear processes.

**Worked example:** A particle's de Broglie wavelength decreases as momentum increases; compare wavelengths for the same particle at two momenta without assuming a classical point trajectory.

**Guided practice:** Calculate de Broglie wavelength for an electron with a supplied non-relativistic momentum and state when that approximation fails.

**Independent work:** Compare tunnelling in a finite barrier with classical over-barrier motion and discuss one device application.

**Check:** Does tunnelling mean a particle borrows energy in violation of conservation?

**Self-check answer:** No. Tunnelling is a solution of the quantum dynamics with conserved total energy for a time-independent potential; the wavefunction has non-zero transmission probability.

**Study references:** MIT OCW 8.04 Quantum Physics I: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — barrier-width sensitivity:**

For a rectangular barrier with particle energy E below barrier height V₀, define κ=√(2m(V₀−E))/ℏ. In the thick-barrier approximation, transmission probability scales approximately as T∝e^(−2κa), where a is barrier width. Increasing width or barrier height can suppress transmission exponentially. The approximation is not a universal exact formula; boundary matching gives the full result and prefactors depend on energy and barrier parameters.

**Physical interpretation:** The wavefunction decays inside a classically forbidden region but need not vanish. The transmitted probability depends on continuity of the wavefunction and its derivative at finite potential steps. Tunnelling is relevant to scanning tunnelling microscopy, semiconductor junctions and nuclear processes; the same mathematical model can describe different physical systems with different parameter regimes.

**Common misconception:** Tunnelling does not mean a particle follows a classical path through a barrier with negative kinetic energy. It is a quantum transmission probability obtained from the wave equation.

## Day 14: Spin, angular momentum and atomic structure

**Learning outcomes:** Use spin-½ notation; explain quantised angular momentum; connect atomic energy levels to spectra.

**Core study:** Angular momentum in quantum mechanics is quantised and represented by operators. Spin is intrinsic, not a tiny classical sphere rotating. For spin-½, measurement along a chosen axis yields two eigenvalues ±ℏ/2. Atomic spectra arise from transitions between allowed energy states; selection rules constrain transition probabilities. Fine structure and external fields add corrections.

**Worked example:** For a spin-½ system in an eigenstate of S_z, measurement of S_z is certain, while measurement along a perpendicular axis yields equal probabilities in the ideal model.

**Guided practice:** Use a two-state vector to calculate probabilities for spin measurement along a different axis.

**Independent work:** Explain how discrete atomic spectra support quantised energy levels and identify instrumental resolution limits.

**Check:** Why is spin not adequately described as a miniature charged sphere physically rotating?

**Self-check answer:** Spin is intrinsic quantum angular momentum with operator properties; a classical rotating-sphere picture cannot reproduce its measured behaviour.

**Study references:** MIT OCW 8.04 Quantum Physics I; NIST Atomic Spectra Database: https://physics.nist.gov/asd. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — spin-½ along different axes:**

The spin operators are S_i=(ℏ/2)σ_i, where σ_i are Pauli matrices. A spin-up eigenstate of S_z is |0⟩. Since |0⟩=(|+x⟩+|−x⟩)/√2, measurement of S_x yields +ℏ/2 or −ℏ/2 with equal probability. The expectation of S_x is zero, even though each individual result is nonzero. This distinguishes an ensemble expectation from a single measurement outcome.

**Angular-momentum addition:** Combining two spin-½ systems gives a triplet with total spin 1 and a singlet with total spin 0. The allowed total angular momentum follows quantum addition rules, not classical vector addition. Atomic spectra reflect angular momentum, spin-orbit coupling and selection rules; a simplified model should state which interactions are neglected.

**Common misconception:** Spin is intrinsic quantum angular momentum, not a literal rotating charged sphere. Avoid classical pictures that imply a surface speed or radius for the electron.

## Day 15: Quantum applications, approximation and model limits

**Learning outcomes:** Compare perturbation and variational ideas conceptually; relate quantum models to semiconductors, spectroscopy and devices.

**Core study:** Many realistic quantum systems cannot be solved exactly. Perturbation theory estimates changes when a small interaction modifies a solvable Hamiltonian; variational methods bound ground-state energy using trial states. Semiconductor bands, quantum wells and spectroscopy apply quantum principles, but models require assumptions about potentials, interactions, temperature and material structure.

**Worked example:** A trial wavefunction produces an energy expectation value; the variational principle states that for a suitable normalized trial state, this expectation is not below the true ground-state energy.

**Guided practice:** Identify the unperturbed Hamiltonian and perturbation in a simple model.

**Independent work:** Prepare a short model-comparison note for a quantum-well device, stating which effects are omitted and what measurement could test the model.

**Check:** Does a good numerical fit prove that a quantum model is physically unique?

**Self-check answer:** No. Different models can fit limited data; independent predictions, uncertainty analysis and physical justification are required.

**Study references:** MIT OCW 8.04 Quantum Physics I: https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/; NIST Atomic Spectra Database: https://physics.nist.gov/asd; OpenStax University Physics Volume 3: https://openstax.org/details/books/university-physics-volume-3. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — variational upper bound:**

For a Hamiltonian H with ground-state energy E₀, any normalized admissible trial state |ψ⟩ has expectation ⟨ψ|H|ψ⟩≥E₀. A trial wavefunction with a tunable parameter can be used to minimise this expectation and obtain an upper bound to the true ground-state energy. The bound is only as useful as the trial family and the Hamiltonian model; a close numerical value does not prove the trial state is exact.

For non-degenerate perturbation theory with H=H₀+λV and small λ, the first-order energy correction is E_n^(1)=⟨n⁽⁰⁾|V|n⁽⁰⁾⟩. Degenerate levels require diagonalising the perturbation within the degenerate subspace before applying the simple formula. Check the small-parameter assumption and convergence of the approximation.

**Common misconception:** Perturbation theory is not justified merely because the perturbing term looks small in a formula; its size must be assessed relative to relevant energy gaps and matrix elements.

## Day 16: Special relativity: postulates, simultaneity and Lorentz transformations

**Learning outcomes:** State the relativity postulates; use Lorentz factor; explain time dilation, length contraction and relativity of simultaneity.

**Core study:** Special relativity assumes equivalent inertial frames and invariant vacuum light speed. Lorentz transformations replace Galilean transformations at high relative speed. γ=1/√(1−v²/c²). Proper time is measured in the clock's rest frame; length contraction applies along motion relative to an observer. These are coordinate relations, not mechanical distortions caused by a medium.

**Worked example:** At v=0.8c, γ=5/3. A moving clock's elapsed coordinate time is γ times its proper time for the same pair of events in the clock frame.

**Guided practice:** Calculate γ at 0.6c and 0.8c and compare time intervals.

**Independent work:** Explain why two spatially separated events simultaneous in one inertial frame need not be simultaneous in another.

**Check:** Why is simultaneity frame-dependent in special relativity?

**Self-check answer:** Lorentz transformations mix space and time coordinates; simultaneity depends on the observer's inertial frame and synchronisation convention.

**Study references:** OpenStax University Physics Volume 3, relativity: https://openstax.org/details/books/university-physics-volume-3; Einstein 1905 paper translation: https://einsteinpapers.press.princeton.edu/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.


**Second worked example — time dilation at 0.8c:**

For relative speed v=0.8c, γ=1/√(1−0.8²)=5/3. If a clock measures proper time Δτ=1.00 μs between two events on its worldline, an inertial observer for whom that clock moves measures coordinate time Δt=γΔτ≈1.67 μs. Identify the pair of events and the clock's rest frame before applying the relation. The formula is not a statement that the clock mechanism is physically damaged or running irregularly.

**Spacetime interval:** For two events, c²Δτ²=c²Δt²−Δx² for a timelike separation in one-dimensional inertial coordinates. The proper time is invariant even though coordinate time and spatial separation depend on frame. Relativity of simultaneity follows from the Lorentz transformation and matters when comparing spatially separated events.

**Common misconception:** Time dilation compares the same two events in different frames. Comparing different event pairs produces a meaningless numerical contrast.

## Day 17: Relativistic energy, momentum and spacetime

### Four-momentum and invariant checks
Special relativity uses γ=1/√(1−v²/c²), relativistic momentum p=γmv and total energy E=γmc². The invariant relation E²=(pc)²+(mc²)² remains true in every inertial frame; kinetic energy is K=(γ−1)mc². **Worked example:** at v=0.80c, γ=1.667, so K≈0.667mc² and p≈1.333mc. The Newtonian approximation K≈½mv² is not adequate at this speed. **Exercise:** calculate E, p and K at two speeds, verify the invariant numerically and compare with the low-speed limit. Distinguish rest energy from kinetic energy and explain why a massless particle has E=pc. **Evidence task:** interpret a particle-detector or accelerator dataset by separating measured curvature/time-of-flight from inferred momentum, energy and particle identity; identify calibration and uncertainty sources.

**Learning outcomes:** Use four-momentum relations; distinguish rest energy and kinetic energy; interpret spacetime intervals.

**Core study:** Relativistic momentum p=γmv and total energy E=γmc² satisfy E²=(pc)²+(mc²)². Rest energy is mc²; kinetic energy is (γ−1)mc². The spacetime interval is invariant between inertial frames. For massless particles E=pc. Use consistent units and do not combine classical and relativistic formulae outside their regimes.

**Worked example:** At low speed, expanding γ gives K≈½mv²; this recovers the classical limit as v/c→0.

**Guided practice:** Compute total and kinetic energy for a particle at a stated fraction of c using symbolic ratios before numerical values.

**Independent work:** Explain how pair production or annihilation must satisfy energy and momentum conservation.

**Check:** Why is E=mc² not the complete energy formula for a moving massive particle?

**Self-check answer:** It is the rest energy; a moving particle has total energy γmc² and non-zero momentum.

**Study references:** OpenStax University Physics Volume 3, relativity; CERN educational resources: https://home.cern/science/physics. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.




**Second worked example — energy and momentum at 0.8c:**

At v=0.8c, γ=5/3. A particle of rest mass m has total energy E=γmc²=(5/3)mc², kinetic energy K=(γ−1)mc²=(2/3)mc², and momentum p=γmv=(4/3)mc. Substitution verifies E²=(pc)²+(mc²)². At low speed, γ≈1+v²/(2c²), recovering K≈½mv². The limiting expansion is useful for checking the classical regime.

**Four-vectors and massless limit:** Energy and momentum form a four-vector whose Minkowski norm is invariant. For a photon m=0, the relation reduces to E=pc; a photon has no rest frame. Use consistent units, especially when expressing energies in electronvolts and momenta in eV/c. The invariant mass of a system can be nonzero even when its constituents are massless, because total energy and momentum combine.

**Common misconception:** Rest energy is not the same as kinetic energy, and total energy is not γ times kinetic energy. Keep the three quantities distinct.

## Day 18: Relativistic electrodynamics and modern-physics evidence

### Covariance, fields and experimental interpretation
Electric and magnetic fields are frame-dependent components of the electromagnetic field tensor; a field that is purely electric in one inertial frame can include a magnetic component in another. The invariant combinations E²−c²B² and E·B (with convention-dependent tensor signs) provide frame-independent checks. Avoid treating the Lorentz transformation of E and B as independent scalar corrections: field components parallel and perpendicular to the relative velocity transform differently. **Worked reasoning:** analyse a simple uniform field under a boost parallel to one field direction, identify unchanged parallel components and transformed perpendicular components, and verify the invariants. **Evidence workshop:** compare a modern-physics claim with the actual observable, calibration chain, uncertainty budget and alternative explanations. For particle or nuclear measurements, distinguish detector counts from inferred physical quantities and account for background, efficiency and selection effects. **Exercise:** write a short evidence note separating direct observation, model-dependent reconstruction and theoretical interpretation.

**Learning outcomes:** Relate electric and magnetic fields across frames; explain the photoelectric effect and Compton scattering at an introductory level.

**Core study:** Electric and magnetic fields are components of one electromagnetic field and transform between inertial frames. Modern physics evidence includes the photoelectric effect, where photon energy hf must exceed a material-dependent work function, and Compton scattering, where photon momentum changes wavelength after collision. Interpret experiments with uncertainty and distinguish a model's predictions from its philosophical interpretation.

**Worked example:** For the photoelectric effect, maximum electron kinetic energy is Kmax=hf−φ when hf≥φ. Increasing intensity above threshold changes electron count, not the maximum energy in the ideal single-photon model.

**Guided practice:** Use a supplied work function and frequency to calculate threshold and maximum kinetic energy.

**Independent work:** Compare wave and photon descriptions across interference and photoelectric experiments; explain which observables each model addresses.

**Check:** Why does increasing light intensity below the photoelectric threshold not eject electrons in the simple one-photon model?

**Self-check answer:** Each photon has energy hf below the work function; more low-energy photons do not individually satisfy the emission condition in the basic model.

**Study references:** OpenStax University Physics Volume 3, photons and matter waves; NIST constants: https://physics.nist.gov/cuu/Constants/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.



**Second worked example — photoelectric threshold and Compton shift:**

For a material with work function φ=2.0 eV, the threshold frequency is f₀=φ/h≈4.84×10¹⁴ Hz. Above threshold, K_max=hf−φ; increasing intensity at fixed frequency changes the number of emitted electrons in the ideal model, not their maximum kinetic energy. For Compton scattering, Δλ=(h/m_ec)(1−cosθ). At θ=90°, the wavelength shift equals the electron Compton wavelength, about 2.43 pm. These equations test photon energy and momentum conservation in different experiments.

**Evidence and uncertainty:** A stopping-potential measurement estimates maximum photoelectron kinetic energy through eV_s≈K_max. Contact potentials, detector calibration and surface contamination affect measurements. In Compton experiments, angular uncertainty and detector energy resolution affect the inferred wavelength shift. Report the uncertainty chain rather than only the fitted parameter.

**Common misconception:** Photoelectric emission has a frequency threshold; simply increasing intensity below threshold does not supply a single photon with enough energy in the standard one-photon model.

## Day 19: Nuclear structure, radioactivity and particle interactions

**Learning outcomes:** Explain nuclear stability, radioactive decay and half-life; distinguish alpha, beta and gamma processes; interpret conservation laws in simple particle reactions.

**Core study:** Nuclear physics studies bound states of protons and neutrons and their transformations. The strong interaction binds nucleons at short range; electrostatic repulsion acts between protons. Radioactive decay is probabilistic and characterised by a decay constant λ; activity follows A(t)=A₀e^(−λt), with half-life T₁/₂=ln2/λ. Nuclear equations conserve nucleon number, charge and energy-momentum. Radiation types differ in interaction with matter and penetration; shielding and exposure controls are context-specific and must be set by qualified radiation-safety professionals.

**Worked example:** A sample has a half-life of 8 days. After 24 days, three half-lives have elapsed, so the remaining undecayed fraction is (1/2)³=1/8. This describes a population-level exponential model, not a prediction of the exact decay time of one nucleus.

**Guided practice:** Balance a supplied alpha-decay equation and calculate remaining activity after a stated number of half-lives.

**Independent work:** Compare alpha, beta and gamma radiation using charge, mass, interaction and shielding concepts. Use a public dataset or textbook values; do not handle sources or build radiation apparatus.

**Check:** Does half-life mean that every nucleus in a sample decays at the same time?

**Self-check answer:** No. Decay of individual nuclei is probabilistic; half-life describes the statistical time over which the expected number of undecayed nuclei halves.

**Study references:** OpenStax University Physics Volume 3, nuclear physics: https://openstax.org/details/books/university-physics-volume-3; CERN education resources: https://home.cern/science/physics; NIST radiation resources: https://www.nist.gov/pml/radiation-physics.

**Evidence:** Submit a balanced nuclear equation, a decay calculation and a short radiation-safety boundary note.


**Second worked example — half-life and activity:**

A radionuclide has half-life 5 days. After 15 days, three half-lives have elapsed, so the remaining number of undecayed nuclei is N=N₀/2³=N₀/8. Activity is A=λN, where λ=ln2/T₁/₂; it therefore falls by the same factor. The exponential law describes a large ensemble statistically. It does not predict the exact decay time of an individual nucleus.

**Binding energy:** Nuclear binding energy is related to mass defect by E_b=Δmc². Binding energy per nucleon helps explain why fusion of light nuclei and fission of some heavy nuclei can release energy, subject to conservation laws and reaction pathways. Nuclear equations conserve charge, nucleon number and energy-momentum; neutrinos and other products must be included where relevant.

**Safety boundary:** Radioactive materials and ionising-radiation sources require licensed facilities, trained supervision and approved controls. Classroom work should use simulations, published datasets or safe non-ionising analogues; do not improvise sources or shielding.

**Common misconception:** Half-life is a statistical property of a population, not the lifetime of every nucleus.

## Day 20: Integrated electromagnetic, optical and modern-physics investigation

**Learning outcomes:** Integrate field theory, optics, quantum models and relativity; produce a reproducible analysis with limitations and defence.

**Core study:** An advanced physics investigation defines a bounded physical question, selects a model, states its regime and derives observable predictions. It distinguishes exact laws, approximations and measured values. Uncertainty includes instrument, model and numerical contributions. A credible report preserves units, diagrams, data provenance, code or calculations and alternative explanations.

**Worked example:** Investigate a fibre-optic or photoelectric system: calculate a classical propagation or energy quantity, then identify where a quantum or relativistic correction is necessary or negligible.

**Guided practice:** Prepare a model diagram and a dimensional check for the selected system.

**Independent work:** Submit a 2,000-word investigation with calculations, uncertainty budget, reproducible analysis and a five-minute oral defence.

**Check:** What makes a multi-model physics report defensible?

**Self-check answer:** It states the physical regime, assumptions and observables for each model, checks units and uncertainty, compares predictions with evidence and discloses limitations.

**Study references:** MIT OCW 8.02 and 8.04; OpenStax University Physics Volumes 2–3; NIST reference data: https://physics.nist.gov/. Record the exact chapter or lecture, edition/version and access date; free-to-read access does not automatically grant redistribution rights.

**Evidence:** Submit a derivation or calculation with units, one diagram or model, and a short statement of assumptions and limitations.



**Second worked example — combine fibre optics and photon energy:**

For a step-index fibre with n₁=1.48 and n₂=1.46 in air, NA≈0.243 and the acceptance half-angle is about 14.1°. A 400 nm photon has energy E=hc/λ≈3.10 eV. If an ideal photoemissive surface has work function 2.50 eV, the maximum photoelectron kinetic energy is about 0.60 eV. The two calculations connect classical wave guidance to quantum energy transfer while retaining the assumptions of each model.

**Capstone synthesis:** A complete investigation should identify which observation is explained by Maxwell's equations, which requires wave optics, and which requires photon or relativistic reasoning. It should derive the observable, calibrate instruments, preserve raw data and code, propagate uncertainty, compare alternative models and state where approximations fail. The oral defence should distinguish mathematical consistency, empirical agreement and the limits of the chosen physical model.

## Integrated capstone

Choose a bounded investigation in electromagnetic sensing, optical communication, imaging, quantum measurement or relativistic/modern-physics evidence. State the question, physical regime, assumptions, mathematical model and measurable predictions. Include at least one worked derivation, a numerical or data-based comparison, an uncertainty budget, a discussion of alternative explanations and a reproducible appendix. Defend the model choice and limitations orally.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Mathematical and physical reasoning | 25% | Correct derivations, units, boundary conditions and limits |
| Model selection and application | 20% | Appropriate physical regime and justified approximations |
| Evidence and uncertainty | 20% | Traceable data, uncertainty budget and validation |
| Reproducibility and technical communication | 20% | Diagrams, calculations, sources and reproducible workflow |
| Safety, ethics and limitations | 15% | Responsible practice, risk boundaries and honest conclusions |

## Faculty release checklist

- Electromagnetism faculty must verify Maxwell-equation conventions, boundary conditions and derivations.
- Optics faculty must verify imaging, interference, diffraction, polarisation and fibre calculations.
- Quantum and relativity faculty must verify postulates, operators, model assumptions and worked answers.
- Test numerical exercises and accessible simulations on free tools.
- Confirm safety boundaries for lasers, high voltage, vacuum and radiation demonstrations.
- Verify exact resource coverage and item-level licences before reuse.

## References and access notes

OpenStax University Physics Volumes 2 and 3 provide free-to-read introductory/intermediate coverage of electromagnetism, optics, quantum physics and relativity. MIT OpenCourseWare 8.02 and 8.04 provide advanced lecture materials. NIST reference data supports constants and spectra. RP Photonics Encyclopedia is useful for lasers, fibres and optical concepts, but should be supplemented with textbooks or peer-reviewed literature. Verify exact topic coverage and licences before assigning or redistributing materials.
