# Physics — Year 3: Classical Mechanics, Waves, Thermal Physics and Electromagnetism
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 3  
**Status:** Nova-authored teaching draft aligned to the Year 3 Physics pathway. It is not an accredited syllabus or a substitute for faculty approval.  
**Expected workload:** 90–120 minutes per day, including derivations, problem solving and practical evidence.  
**Prerequisites:** Calculus I–II, vectors, introductory mechanics, introductory electricity and magnetism, algebraic manipulation and basic uncertainty analysis.

## Course method and safety

For each model, identify the system boundary, assumptions, governing law, units and validity range. Derive before substituting numbers. Report significant figures consistently and distinguish measurement uncertainty from model error. Use simulations and public datasets when physical apparatus is unavailable. Practical work involving electricity must use low-voltage, current-limited educational equipment; never work on mains wiring, exposed power supplies or high-energy capacitors. Any laboratory activity must follow the institution's safety rules and be supervised where required.

**Evidence:** four laboratory/problem portfolios (Days 1–5, 6–10, 11–15, 16–20), a cumulative examination and a short oral defence. A practical can be completed with a validated simulation if equipment is unavailable; the learner must state the simulation's limits.

---

# Unit 1 — Classical mechanics and analytical dynamics

## Day 01: Modelling, vectors and Newton's laws

**Learning outcomes:** define a system and inertial frame; resolve vectors into components; construct a free-body diagram; apply Newton's second law with consistent signs.

**Core study:** Newton's second law is a vector relation, \(\sum\vec F=m\vec a\), for a constant-mass system in an inertial frame. A free-body diagram includes only forces acting *on* the selected body. Resolve forces along axes chosen to simplify the constraints. Normal force, tension and friction are interaction forces, not automatic synonyms for weight or motion.

**Worked example:** A 2 kg block rests on a horizontal frictionless table and is pulled horizontally by 6 N. The net horizontal force is 6 N, so \(a=F/m=3\,\mathrm{m\,s^{-2}}\). Vertically, normal force and weight cancel: \(N=mg\), assuming no vertical acceleration.

**Guided practice:** Draw the free-body diagram for a block on a frictionless incline and resolve weight parallel and perpendicular to the plane.

**Independent work:** A 5 kg object experiences a 20 N horizontal force and a 5 N opposing force. Find acceleration and state the chosen positive direction.

**Check:** Does the normal force always equal mg?

**Self-check answer:** No; it equals mg only in particular situations, such as a horizontal surface with no other vertical forces and zero vertical acceleration.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III (advanced undergraduate; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.01SC Classical Mechanics (prerequisite revision): https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/.

**Evidence:** A labelled diagram, vector equations and unit-checked solution.


**Second worked example — block on an incline:**

A 5 kg block slides down a frictionless plane at 30° to the horizontal. Choose the axis parallel to the plane, positive downhill. The component of weight is mg sin30°=24.5 N, so Newton's second law gives a=mg sin30°/m=4.90 m s⁻². The normal reaction is N=mg cos30°≈42.4 N. The mass cancels in the ideal frictionless acceleration, but it would not cancel if a fixed friction coefficient were included.

**Model check:** Draw the free-body diagram before writing components. Do not include an equal-and-opposite reaction force on the same diagram; it acts on the other body. State the inertial frame, sign convention and whether air resistance or contact friction is neglected. A correct equation with an unstated system boundary can still describe the wrong physical problem.

**Further practice:** Add kinetic friction with μ_k=0.20. Determine the direction of friction, calculate the net acceleration and explain why the result depends on the chosen positive direction.

**Model check:** State the inertial frame, coordinate axes and sign convention. A correct equation applied to the wrong frame or force model produces a misleading result.

## Day 02: Work, energy and conservative forces

**Learning outcomes:** calculate work from a constant force; use the work-energy theorem; distinguish conservative and non-conservative forces; define potential energy relative to a reference.

**Core study:** Work is \(W=\int\vec F\cdot d\vec r\). The net work equals the change in kinetic energy. For a conservative force, work is path-independent and can be represented by a potential-energy function. Friction usually transfers mechanical energy into internal energy, so mechanical energy alone is not conserved.

**Worked example:** A 4 kg cart speeds up from 2 to 5 m/s. Its kinetic-energy change is \(\Delta K=\tfrac12(4)(25-4)=42\,\mathrm J\). The net work on the cart is 42 J, regardless of the detailed force history.

**Guided practice:** A constant 10 N force acts through 3 m at 60° to the displacement. Calculate the work and explain the sign.

**Independent work:** A 1 kg object falls 2 m from rest, neglecting air resistance. Compare the loss of gravitational potential energy with the gain in kinetic energy.

**Check:** Is friction's work always negative?

**Self-check answer:** Not in every possible system description; the sign depends on the displacement of the point of application and the system boundary.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III (advanced undergraduate; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.01SC Classical Mechanics (prerequisite revision): https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/.

**Evidence:** Energy accounting with a stated reference level and assumptions.


**Second worked example — work by a variable force:**

A particle moves along the x-axis from x=0 to x=2 m under the force F(x)=3x N. The work is the integral W=∫₀²3x dx=[(3/2)x²]₀²=6 J. A constant-force shortcut would be incorrect because the force changes with position. The work-energy theorem then states that the particle's kinetic energy increases by 6 J, provided this is the net work by all forces.

**Potential-energy test:** In one dimension, a conservative force can be written F(x)=−dU/dx. For a spring, F=−kx and U=(1/2)kx², up to an arbitrary additive constant. A force with nonzero curl in a simply connected region is not conservative; path dependence must be checked rather than assumed.

**Common misconception:** Work is a signed scalar, not simply force multiplied by distance. The dot product means a perpendicular force does zero work, and a force opposing displacement does negative work.

**Model check:** Distinguish conservative forces from dissipative work and identify the system boundary. Energy conservation applies to the chosen system, not automatically to every subsystem.

## Day 03: Momentum, impulse and collisions

**Learning outcomes:** use linear momentum and impulse; apply momentum conservation to an isolated system; distinguish elastic and inelastic collisions; explain centre-of-mass motion.

**Core study:** Momentum is \(\vec p=m\vec v\); impulse is the time integral of net force and equals momentum change. Total momentum is conserved when the net external impulse on the chosen system is negligible. Kinetic energy is conserved in an elastic collision, but not in a perfectly inelastic collision.

**Worked example:** A 1 kg cart moving at 4 m/s collides and sticks to a stationary 3 kg cart. With negligible external impulse, final velocity is \(v=(1\cdot4+3\cdot0)/(1+3)=1\,\mathrm{m\,s^{-1}}\). The carts share one final velocity; kinetic energy is not conserved.

**Guided practice:** Draw before-and-after momentum diagrams for two carts moving in opposite directions.

**Independent work:** A 0.15 kg ball changes velocity from +12 m/s to −8 m/s. Calculate impulse and average force if contact lasts 0.02 s.

**Check:** What must be small for momentum conservation to be a good approximation?

**Self-check answer:** The net external impulse during the collision interval.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III (advanced undergraduate; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.01SC Classical Mechanics (prerequisite revision): https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/.

**Evidence:** A collision analysis with a system boundary and momentum ledger.


**Second worked example — impulse from a collision:**

A 2 kg ball approaches a wall at 3 m s⁻¹ and rebounds at 1 m s⁻¹ in the opposite direction. Take the incoming direction as positive. The momentum change is Δp=m(v_f−v_i)=2(−1−3)=−8 N s. If contact lasts 0.020 s, the average net force is J/Δt=−400 N. The force is opposite the initial motion; the negative sign is physical information, not an error.

**System choice:** For a collision between two carts, choose both carts as the system. Their internal collision forces cancel in the total momentum balance; external impulses such as friction must be negligible or included. Kinetic energy may be converted into deformation, sound and thermal energy even when total momentum is conserved.

**Common misconception:** Momentum conservation applies to an isolated system, not automatically to each object separately. Draw a before-and-after momentum table and state the external-impulse approximation.

**Model check:** Define the collision interval and external impulse assumptions. Momentum conservation does not imply conservation of kinetic energy.

## Day 04: Rotation, torque and angular momentum

**Learning outcomes:** calculate torque about a stated origin; relate angular acceleration to net torque; use angular momentum conservation; compare translational and rotational variables.

**Core study:** For a rigid body about a fixed axis, \(\sum\tau=I\alpha\). Torque depends on the force, lever arm and angle. Angular momentum for a rigid body rotating about a principal fixed axis is \(L=I\omega\). Conservation applies when net external torque is zero or negligible.

**Worked example:** A 0.20 m wrench is pulled perpendicularly with 30 N. The torque magnitude about the bolt is \(\tau=rF=6\,\mathrm{N\,m}\). If the force is parallel to the wrench, the torque is zero.

**Guided practice:** Compare two equal forces applied at different perpendicular lever arms.

**Independent work:** A uniform solid disk of mass 2 kg and radius 0.5 m has \(I=\tfrac12MR^2\). Find its moment of inertia and angular acceleration under a 1 N m net torque.

**Check:** Does a larger force always produce a larger torque?

**Self-check answer:** Not if the perpendicular lever arm or force angle changes.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III (advanced undergraduate; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.01SC Classical Mechanics (prerequisite revision): https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/.

**Evidence:** Torque diagrams and a rotation calculation with units.


**Second worked example — torque on a solid disk:**

A uniform solid disk of mass 2 kg and radius 0.50 m is acted on by a 3 N m net torque about its central axis. Its moment of inertia is I=(1/2)MR²=0.25 kg m², so angular acceleration is α=τ/I=12 rad s⁻². If the torque remains constant, angular velocity changes linearly in time. A different mass distribution with the same M and R would generally have a different I.

**Angular momentum check:** For a system with zero net external torque, total angular momentum is conserved. A person pulling their arms inward while rotating changes moment of inertia and angular speed while preserving angular momentum, assuming external torque is negligible. Rotational kinetic energy can change because internal work is done.

**Common misconception:** Torque depends on the chosen origin. State the axis and use the perpendicular lever arm; a force through the axis produces no torque about that axis.

**Model check:** Keep angular and linear quantities distinct and state the axis. Torque and angular momentum depend on the chosen reference point and coordinate convention.

## Day 05: Lagrangian mechanics and constrained motion

**Learning outcomes:** define kinetic and potential energy for a simple system; construct a Lagrangian; derive an equation of motion using Euler–Lagrange; state the limits of the chosen coordinates.

**Core study:** The Lagrangian is \(\mathcal L=T-V\). For a generalised coordinate q, the Euler–Lagrange equation is \(\frac{d}{dt}(\partial\mathcal L/\partial\dot q)-\partial\mathcal L/\partial q=0\) for conservative systems without explicitly modelled non-conservative generalised forces. Generalised coordinates can encode constraints and reduce unnecessary reaction-force calculations.

**Worked example:** For a one-dimensional mass-spring system, \(T=\tfrac12m\dot x^2\) and \(V=\tfrac12kx^2\). The Euler–Lagrange equation gives \(m\ddot x+kx=0\), with angular frequency \(\omega=\sqrt{k/m}\).

**Guided practice:** Derive the equation for a simple pendulum using angle theta and \(V=mgl(1-\cos\theta)\).

**Independent work:** Explain why the small-angle approximation \(\sin\theta\approx\theta\) changes the pendulum equation into a linear oscillator and identify the approximation's range of validity.

**Check:** Does the Lagrangian method eliminate the need to state assumptions?

**Self-check answer:** No; coordinates, constraints, energy terms and force model still require justification.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III (advanced undergraduate; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.01SC Classical Mechanics (prerequisite revision): https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/.

**Evidence:** A derivation with coordinate definition and approximation statement.

---


**Second worked example — pendulum from the Lagrangian:**

For a point mass m on a massless rod of length ℓ, use θ as the generalised coordinate. The kinetic energy is T=(1/2)mℓ²θ̇² and the potential energy relative to the lowest point is V=mgℓ(1−cosθ). Thus L=T−V. Applying the Euler–Lagrange equation gives mℓ²θ̈+mgℓ sinθ=0, or θ̈+(g/ℓ)sinθ=0. For small angles in radians, sinθ≈θ and the equation becomes simple harmonic motion with ω=√(g/ℓ).

**Constraint reasoning:** The rod constraint is built into the coordinate choice, so the tension does not need to be solved as an independent coordinate force to obtain the angular equation. The small-angle approximation is an additional modelling assumption, not part of the exact nonlinear equation.

**Common misconception:** Lagrangian mechanics does not remove physical assumptions. It reorganises the equations; the coordinate system, constraints, energy terms and neglected dissipative forces must still be justified.

# Unit 2 — Oscillations and wave physics

**Model check:** State the generalized coordinates and constraints before deriving the Lagrangian. The chosen potential and kinetic energies must match the physical system.

## Day 06: Simple harmonic motion

**Learning outcomes:** solve the ideal mass-spring equation; relate amplitude, angular frequency, phase and period; interpret energy exchange in an oscillator.

**Core study:** Simple harmonic motion follows \(\ddot x+\omega^2x=0\), with solution \(x(t)=A\cos(\omega t+\phi)\). The period is \(T=2\pi/\omega\). For a mass-spring system, \(\omega=\sqrt{k/m}\). The model assumes linear restoring force and negligible damping.

**Worked example:** A 0.5 kg mass on a spring with k=8 N/m has \(\omega=4\,\mathrm{rad\,s^{-1}}\) and period \(T=\pi/2\,\mathrm s\). Increasing amplitude does not change the period in this ideal linear model.

**Guided practice:** From a displacement-time graph, estimate amplitude, period and phase.

**Independent work:** For amplitude 0.10 m and angular frequency 5 rad/s, calculate maximum speed and maximum acceleration.

**Check:** Does a larger amplitude change the ideal spring period?

**Self-check answer:** No, not in the linear Hooke-law model.

**Study references:** MIT OpenCourseWare 8.03SC Physics III: Vibrations and Waves (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/.

**Evidence:** A plotted oscillator with labelled phase and energy curves.


**Second worked example — energy and maximum speed:**

A 0.50 kg mass is attached to a spring of stiffness 8 N m⁻¹ and oscillates with amplitude 0.10 m. The angular frequency is ω=√(k/m)=4 rad s⁻¹. Total mechanical energy is E=(1/2)kA²=0.040 J. At equilibrium, potential energy is zero relative to the chosen reference and speed is maximum: v_max=ωA=0.40 m s⁻¹. At maximum displacement, speed is zero and all ideal mechanical energy is spring potential energy.

**Initial conditions:** The general solution x=A cos(ωt+φ) has two constants fixed by initial displacement and velocity. A measured displacement alone does not determine phase unless velocity or another independent condition is also known. Plot x, v and a to check that acceleration is opposite displacement.

**Common misconception:** Amplitude does not set the frequency of an ideal linear oscillator. It can affect frequency in nonlinear systems, where the restoring force is not proportional to displacement.


**Phase-space interpretation:** In the ideal oscillator, the state is the pair (x,v), and constant-energy trajectories are ellipses in phase space. At the turning points x=±A, velocity is zero; at equilibrium x=0, speed is maximal. Damping causes the trajectory to spiral inward because mechanical energy is dissipated. This phase-space view links the differential equation, the energy model and the measured time series.

**Model check:** Check the small-angle or linear restoring-force assumption and identify the equilibrium point. A sinusoidal solution may not describe large-amplitude motion.

## Day 07: Damped and driven oscillations; resonance

**Learning outcomes:** distinguish underdamped, critically damped and overdamped responses; interpret a driven oscillator; explain resonance and quality factor qualitatively.

**Core study:** A damped oscillator may be modelled by \(m\ddot x+b\dot x+kx=0\). A periodic drive adds a forcing term. In steady state, amplitude depends on driving frequency and damping. Resonance is a response peak near a system's natural frequency; damping limits the amplitude. Avoid treating resonance as an unlimited response.

**Worked example:** A lightly damped system driven near its natural frequency exhibits a larger steady-state amplitude than when driven far below resonance. Increasing damping broadens and lowers the resonance peak.

**Guided practice:** Compare three simulated response curves with different damping coefficients; identify transient and steady-state behaviour.

**Independent work:** Explain why a real bridge, building or machine cannot be assessed by matching a forcing frequency alone; discuss damping, mode shape, coupling and safety factors.

**Check:** Does resonance require zero damping?

**Self-check answer:** No; resonance occurs in damped systems too, with a finite response.

**Study references:** MIT OpenCourseWare 8.03SC Physics III: Vibrations and Waves (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/.

**Evidence:** Annotated frequency-response plot and a short interpretation of model limits.


**Second worked example — damping ratio:**

For m=0.50 kg and k=8 N m⁻¹, the critical damping coefficient is b_c=2√(mk)=4 N s m⁻¹. If b=0.40 N s m⁻¹, the damping ratio is ζ=b/b_c=0.10, so the free response is underdamped. The amplitude envelope decays exponentially in the ideal viscous-damping model. Increasing b toward b_c reduces oscillation; above critical damping the return is non-oscillatory.

**Driven response:** A sinusoidal forcing term produces a steady-state response after transients decay. The response amplitude depends on drive frequency and damping; resonance is a peak, not an infinite output. Energy supplied by the driver balances energy dissipated by damping in steady state. Quality factor is useful for describing the sharpness of a resonance, but its exact definition depends on the model and measurement convention.

**Common misconception:** The undamped natural frequency, damped natural frequency and frequency of maximum driven response are not always identical. State which frequency is being discussed.

**Model check:** Include damping and forcing frequency in the response. The undamped natural frequency is not automatically the observed resonance peak.

## Day 08: Travelling waves and the wave equation

**Learning outcomes:** interpret wavelength, frequency, phase speed and amplitude; use the wave relation; derive the one-dimensional wave equation for an ideal string at a conceptual level.

**Core study:** A travelling sinusoidal wave can be written \(y(x,t)=A\cos(kx-\omega t+\phi)\), where \(k=2\pi/\lambda\), \(\omega=2\pi f\) and phase speed \(v=\omega/k=f\lambda\). For a taut uniform string, the ideal speed is \(v=\sqrt{T/\mu}\), with tension T and linear mass density mu.

**Worked example:** A wave has frequency 50 Hz and wavelength 0.40 m. Its phase speed is 20 m/s. If the medium is unchanged, changing amplitude does not change this ideal phase speed.

**Guided practice:** Sketch two snapshots of a right-moving wave separated by one-quarter period.

**Independent work:** A string has tension 80 N and linear density 0.020 kg/m. Calculate ideal wave speed and state two assumptions.

**Check:** Does wave speed equal the speed of a marked piece of string?

**Self-check answer:** No; the wave pattern propagates while string elements oscillate locally.

**Study references:** MIT OpenCourseWare 8.03SC Physics III: Vibrations and Waves (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/.

**Evidence:** A labelled wave diagram and a parameter calculation.


**Second worked example — derive wave speed on a string:**

For a small transverse displacement y(x,t) of a taut uniform string, the vertical component of tension on a short element gives μ∂²y/∂t²=T∂²y/∂x², where μ is mass per unit length and T is tension. This is the one-dimensional wave equation with speed v=√(T/μ). If T=80 N and μ=0.005 kg m⁻¹, v=√16000≈126.5 m s⁻¹. Increasing tension raises wave speed; increasing linear density lowers it.

**Phase interpretation:** A right-moving wave has the form f(x−vt), while a left-moving wave has f(x+vt). The sign in the phase is not decorative: it determines propagation direction. Phase velocity should be distinguished from group velocity when a dispersive medium contains a packet of frequencies.

**Common misconception:** The wave speed is a property of the medium and its state in the ideal model, not the speed at which an individual string element travels. The element oscillates transversely while the disturbance propagates along the string.

**Model check:** State wave speed, medium and boundary conditions. The wave equation's solution depends on the physical domain and initial state.

## Day 09: Superposition, standing waves and normal modes

**Learning outcomes:** apply linear superposition; derive the condition for standing waves on a string fixed at both ends; identify harmonics and nodes.

**Core study:** In a linear medium, overlapping waves add. Two equal-frequency waves travelling in opposite directions can form a standing wave. For a string of length L fixed at both ends, allowed wavelengths satisfy \(\lambda_n=2L/n\), and frequencies are \(f_n=nv/(2L)\). These ideal modes assume uniform tension and linear small-amplitude behaviour.

**Worked example:** A 1.2 m string has wave speed 120 m/s. Its fundamental frequency is \(f_1=v/(2L)=50\,\mathrm{Hz}\); the third harmonic is 150 Hz.

**Guided practice:** Draw the first three standing-wave modes and count internal nodes and antinodes.

**Independent work:** Explain how changing string tension affects all harmonic frequencies if linear density and length stay fixed.

**Check:** Are antinodes points of zero displacement?

**Self-check answer:** No; they are points of maximum oscillation amplitude.

**Study references:** MIT OpenCourseWare 8.03SC Physics III: Vibrations and Waves (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/.

**Evidence:** Mode sketches, boundary-condition explanation and harmonic calculation.


**Second worked example — fixed-end modes:**

A string of length L=1.5 m is fixed at both ends and has wave speed v=90 m s⁻¹. The fundamental frequency is f₁=v/(2L)=30 Hz. The third harmonic has f₃=3f₁=90 Hz and contains three half-wavelengths along the string. Nodes occur at both endpoints and at the internal points required by the mode shape. The boundary conditions determine the allowed wavelengths.

**Superposition reasoning:** A standing wave is the sum of two waves of equal frequency and amplitude travelling in opposite directions. Nodes remain at zero displacement while antinodes oscillate with maximum amplitude. A mode is a spatial pattern with a corresponding allowed frequency; real strings may deviate because of bending stiffness, nonuniform tension and imperfect end constraints.

**Common misconception:** Harmonic number, number of loops and number of internal nodes are related but not interchangeable. Draw the mode and count endpoints separately from internal nodes.

**Model check:** Identify boundary conditions and mode shape before assigning a normal frequency. Superposition requires the relevant linearity assumptions.

## Day 10: Interference, beats, sound and Fourier ideas

**Learning outcomes:** distinguish constructive and destructive interference; calculate beat frequency; explain the role of Fourier decomposition in analysing periodic signals.

**Core study:** Phase difference determines interference. For two close frequencies, the beat frequency is the absolute difference of the frequencies. Fourier analysis represents a suitable signal as a sum of sinusoidal components; it is a mathematical representation, not a claim that every measured signal is perfectly periodic.

**Worked example:** Two tones at 440 Hz and 444 Hz produce a beat frequency of 4 Hz. The amplitude envelope varies four times per second.

**Guided practice:** Predict the result of combining equal-amplitude waves with phase differences 0, pi/2 and pi.

**Independent work:** Analyse a recorded or simulated waveform: estimate dominant frequency, identify noise and explain how window length affects frequency resolution.

**Check:** Does a beat frequency equal the average of the two tone frequencies?

**Self-check answer:** No; it is the magnitude of their difference.

**Study references:** MIT OpenCourseWare 8.03SC Physics III: Vibrations and Waves (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/.

**Evidence:** A spectrum or hand-drawn frequency decomposition with method and limitations.

---


**Second worked example — beats and spectral resolution:**

Two tones at 440 Hz and 444 Hz have beat frequency f_b=|444−440|=4 Hz. The amplitude envelope has a four-beat-per-second modulation. To distinguish two nearby spectral peaks reliably, the observation interval must be long enough: a rough Fourier frequency resolution is Δf≈1/T. A 0.25 s record gives about 4 Hz resolution, so a longer record is needed to separate these tones clearly. Window choice and noise also affect the spectrum.

**Fourier interpretation:** A periodic signal can be decomposed into harmonics whose frequencies are integer multiples of a fundamental. A transient or non-periodic signal requires a broader spectral description; it should not be forced into a periodic model without justification. Sampling must exceed twice the highest frequency of interest under the band-limited sampling theorem, and an anti-alias filter is needed in practical acquisition.

**Common misconception:** A plotted Fourier spectrum depends on sampling rate, record length, windowing and scaling. A peak is evidence of frequency content, not by itself proof of the physical source.

# Unit 3 — Thermal physics and statistical ideas

**Model check:** Distinguish frequency components from amplitude envelopes and identify the sampling interval. Fourier output depends on windowing and record length.

## Day 11: Temperature, heat and the first law

**Learning outcomes:** distinguish temperature, heat and internal energy; apply the first law with a declared sign convention; calculate heat transfer in a simple calorimetry problem.

**Core study:** Heat is energy transferred because of a temperature difference; it is not a substance stored in a body. With work W done *on* a system, one common convention is \(\Delta U=Q+W\). Always state the convention before substituting. Specific heat capacity links heat transfer to mass and temperature change when phase changes are absent.

**Worked example:** Heating 0.5 kg of water by 10 K requires approximately \(Q=mc\Delta T=0.5\times4180\times10=20.9\,\mathrm{kJ}\), neglecting container losses and temperature dependence of c.

**Guided practice:** Draw an energy-flow diagram for a gas compressed in an insulated piston.

**Independent work:** A system absorbs 300 J of heat and has 120 J of work done on it. Find the internal-energy change under the stated convention.

**Check:** Is heat a state function?

**Self-check answer:** No; heat is a path-dependent transfer, while internal energy is a state function.

**Study references:** MIT OpenCourseWare 8.044 Statistical Physics I (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 2 (free online textbook; check book-page licence): https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A first-law calculation with sign convention and system boundary.


**Second worked example — first-law sign convention:**

Use the convention ΔU=Q−W, where Q is heat added to the system and W is work done by the system. If 200 J of heat leaves a gas, Q=−200 J. If the surroundings do 500 J of compression work on the gas, W=−500 J. Therefore ΔU=−200−(−500)=+300 J. The internal energy rises even though heat leaves, because the compression work input is larger. Write the sign convention before substituting numbers.

**State-function check:** Internal energy is a state function; heat and work are path-dependent transfers. Two processes between the same equilibrium states have the same ΔU but can involve different Q and W. This is why the first law is a balance statement, not a claim that heat is stored inside an object.

**Common misconception:** “Work done on the gas” and “work done by the gas” have opposite signs under the stated convention. A correct numerical magnitude with the wrong sign describes a different energy transfer.

**Model check:** Define the thermodynamic system and sign convention for heat and work. Temperature change alone does not specify the energy transfer.

## Day 12: Thermodynamic processes and ideal gases

**Learning outcomes:** use the ideal-gas equation within its validity range; compare isothermal, isobaric, isochoric and adiabatic processes; interpret a p–V diagram.

**Core study:** The ideal-gas model is \(pV=nRT\). An isothermal ideal-gas process has constant temperature; an isochoric process has constant volume; an isobaric process has constant pressure; an adiabatic process has no heat transfer. For a reversible adiabatic ideal gas, \(pV^\gamma\) is constant. Real gases depart from ideal behaviour at high density or near condensation.

**Worked example:** One mole of ideal gas at 300 K occupies about \(V=nRT/p\). At 1.00×10^5 Pa, using R=8.314 J mol⁻¹ K⁻¹, V≈0.0249 m³. Check units: Pa·m³ equals joules.

**Guided practice:** Sketch the qualitative p–V curves for isothermal and adiabatic expansion from the same initial state.

**Independent work:** Explain why the reversible adiabatic curve is steeper than the isothermal curve for an ideal gas with gamma greater than one.

**Check:** Does adiabatic mean constant temperature?

**Self-check answer:** No; it means zero heat transfer.

**Study references:** MIT OpenCourseWare 8.044 Statistical Physics I (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 2 (free online textbook; check book-page licence): https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A p–V diagram with process labels and a worked ideal-gas calculation.


**Second worked example — isothermal expansion of an ideal gas:**

For n moles of ideal gas at constant temperature T, p=nRT/V. The work done by the gas during a reversible expansion from V₁ to V₂ is W=∫p dV=nRT ln(V₂/V₁). For V₂>V₁, the work is positive. Since ideal-gas internal energy depends only on temperature, ΔU=0 in an isothermal process, so Q=W under the convention ΔU=Q−W.

**Adiabatic comparison:** In a reversible adiabatic process for an ideal gas, Q=0 and pV^γ is constant, where γ=C_p/C_v. Temperature changes as the gas expands or compresses. The reversible assumption matters; irreversible adiabatic processes do not generally follow the same simple pV^γ relation.

**Common misconception:** Isothermal does not mean no heat transfer, and adiabatic does not mean constant temperature. Name the controlled variable and the heat-transfer condition separately.

**Model check:** State the equation-of-state assumptions and process path. Ideal-gas approximations become less reliable near condensation or at high pressure.

## Day 13: Entropy and the second law

**Learning outcomes:** define entropy change for a reversible heat transfer; state the second law; distinguish system entropy change from total entropy production.

**Core study:** For a reversible transfer, \(dS=\delta Q_{rev}/T\). The second law states that the total entropy of an isolated system does not decrease. A subsystem's entropy can decrease if the surroundings' entropy increases by more. Entropy is not simply a measure of disorder; it is a state function connected to multiplicity and energy dispersal.

**Worked example:** A reservoir at constant 300 K receives 600 J reversibly. Its entropy change is \(\Delta S=Q/T=2\,\mathrm{J\,K^{-1}}\). For an irreversible process, entropy production must also be considered.

**Guided practice:** Compare heat flowing spontaneously from hot to cold with the reverse process; explain the total entropy change.

**Independent work:** Analyse an ideal heat engine operating between 500 K and 300 K. Calculate the Carnot efficiency and explain why a real engine cannot exceed it.

**Check:** Can the entropy of one subsystem decrease?

**Self-check answer:** Yes, provided the total entropy of an isolated whole does not decrease.

**Study references:** MIT OpenCourseWare 8.044 Statistical Physics I (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 2 (free online textbook; check book-page licence): https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** An entropy ledger for a heat-transfer process and a Carnot-efficiency calculation.


**Second worked example — entropy transfer between reservoirs:**

Suppose 100 J of heat transfers from a hot reservoir at 400 K to a cold reservoir at 300 K. The hot reservoir entropy change is ΔS_h=−100/400=−0.250 J K⁻¹. The cold reservoir change is ΔS_c=+100/300≈+0.333 J K⁻¹. The total change is approximately +0.083 J K⁻¹, consistent with the second law for this irreversible transfer. The hot reservoir loses entropy, but the total entropy of the isolated pair increases.

**Reversible limit:** For a reversible transfer between reservoirs at infinitesimally different temperatures, total entropy generation approaches zero. Real heat transfer across a finite temperature difference generates entropy. Entropy is a state function, while entropy generation tracks irreversibility in the process.

**Common misconception:** The entropy of a subsystem can decrease. The second law constrains the total entropy change of an isolated system, not every component considered separately.

**Model check:** Distinguish entropy transfer from entropy generation. The second law constrains real processes but does not imply that every subsystem's entropy must increase.

## Day 14: Kinetic theory and statistical distributions

**Learning outcomes:** connect microscopic molecular motion with macroscopic pressure and temperature; interpret a Maxwell–Boltzmann speed distribution qualitatively; explain the role of statistical ensembles.

**Core study:** Kinetic theory links ideal-gas pressure to molecular momentum transfer. For a monatomic ideal gas, average translational kinetic energy per particle is \(\tfrac32k_BT\). A Maxwell–Boltzmann distribution describes a spread of speeds, not one speed shared by every molecule. An ensemble is a statistical collection of possible microscopic states under specified constraints.

**Worked example:** At fixed particle type, increasing temperature shifts the Maxwell speed distribution toward higher characteristic speeds and broadens it. The most probable, mean and root-mean-square speeds are different quantities.

**Guided practice:** Label the most probable speed and explain why the distribution has a long high-speed tail.

**Independent work:** Compare two gases at the same temperature but different molecular masses. Predict which has the higher typical molecular speed and justify using the mass dependence.

**Check:** Do all molecules in a gas have the same speed at equilibrium?

**Self-check answer:** No; their speeds follow a distribution.

**Study references:** MIT OpenCourseWare 8.044 Statistical Physics I (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 2 (free online textbook; check book-page licence): https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A labelled distribution plot and a short explanation of ensemble assumptions.


**Second worked example — molecular speed scale:**

For an ideal gas, the root-mean-square molecular speed is v_rms=√(3RT/M), where M is molar mass in kg mol⁻¹. For nitrogen at 300 K with M≈0.0280 kg mol⁻¹, v_rms≈√(3×8.314×300/0.0280)≈517 m s⁻¹. This is a statistical speed scale, not the speed of every molecule. The Maxwell–Boltzmann distribution contains a range of speeds and has distinct most-probable, mean and root-mean-square values.

**Pressure connection:** Molecular impacts transfer momentum to container walls. In kinetic theory, pressure is related to the average translational kinetic energy density. Temperature in the ideal-gas model is proportional to mean translational kinetic energy per molecule; it is not proportional to the square of the mean speed.

**Common misconception:** The average of speeds is not the same as the root mean square of speeds. State which statistical measure is being calculated and use consistent molar or molecular units.

**Model check:** Identify the distribution assumptions and degrees of freedom. A statistical model should be tied to the microscopic state count or measured evidence.

## Day 15: Phase changes, heat engines and thermodynamic cycles

**Learning outcomes:** interpret latent heat; read a simple thermodynamic cycle; calculate efficiency and coefficient of performance; identify irreversible losses.

**Core study:** During a phase change at fixed pressure, energy can change phase without changing temperature. Latent heat is energy per unit mass associated with the transition. A heat engine converts some heat input into work; a refrigerator uses work to move heat from a colder reservoir to a warmer one. Real devices have friction, finite temperature differences and other irreversibilities.

**Worked example:** Melting 0.20 kg of ice at 0°C requires \(Q=mL_f\). With \(L_f\approx334\,\mathrm{kJ\,kg^{-1}}\), Q≈66.8 kJ, neglecting warming the ice or meltwater.

**Guided practice:** Draw an energy-flow diagram for a refrigerator and label work input, heat removed from the cold space and heat rejected.

**Independent work:** A heat engine absorbs 800 J and delivers 200 J of work. Calculate efficiency and heat rejected; explain why the result is below a reversible limit for realistic finite-temperature reservoirs.

**Check:** Can a heat engine convert all absorbed heat into work in a cyclic process?

**Self-check answer:** No; the second law forbids 100% conversion for a cyclic engine.

**Study references:** MIT OpenCourseWare 8.044 Statistical Physics I (free-to-read; verify item-level licence): https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; OpenStax University Physics Volume 2 (free online textbook; check book-page licence): https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A phase-change calculation and a thermodynamic-cycle diagram.

---


**Second worked example — heat-engine efficiency bound:**

A reversible Carnot engine operating between 600 K and 300 K has maximum efficiency η_C=1−T_c/T_h=0.50. If a real engine absorbs 1,000 J and delivers 300 J of work, its efficiency is 0.30 and it rejects 700 J as heat, assuming no other energy output. Its efficiency is below the Carnot bound, as required. The rejected heat is not optional; it is part of the energy balance.

**Refrigerator comparison:** A refrigerator moves heat from a cold reservoir to a hot one using work input. Its coefficient of performance is COP_R=Q_c/W, not an efficiency bounded by one in the same way. The reversible Carnot refrigerator has COP_R=T_c/(T_h−T_c). Always distinguish heat-engine efficiency from refrigerator or heat-pump performance.

**Common misconception:** The second law places a limit on converting heat into work. Increasing the temperature difference can raise the theoretical bound, but it does not remove practical losses or make a real engine reversible.

# Unit 4 — Electricity, magnetism and circuits

**Model check:** Compare ideal and real cycle assumptions and identify irreversibilities. Efficiency calculations require consistent state properties and system boundaries.

## Day 16: Electric fields, potential and Gauss's law

**Learning outcomes:** distinguish electric field from electric potential; calculate the field of a point charge; use Gauss's law when symmetry permits.

**Core study:** The electric field is force per unit positive test charge. Electric potential is potential energy per unit charge. Gauss's law relates flux through a closed surface to enclosed charge. It is most useful for highly symmetric charge distributions; symmetry is a condition for simplifying the field, not a substitute for the law.

**Worked example:** A point charge Q produces field magnitude \(E=k|Q|/r^2\) in vacuum. Doubling r reduces the field magnitude to one quarter. Direction is radially outward for positive Q and inward for negative Q.

**Guided practice:** Compare the field and potential of a point charge as distance doubles.

**Independent work:** Use a spherical Gaussian surface to derive the field outside a uniformly charged spherical distribution, explaining why the external field matches that of a point charge at the centre.

**Check:** Is electric potential a vector?

**Self-check answer:** No. Electric potential is a scalar quantity, whereas electric field is a vector quantity.

**Study references:** MIT OpenCourseWare 8.02 Physics II: Electricity and Magnetism (foundational revision; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/; OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A field-line sketch, a potential comparison and a symmetry-based derivation.


**Second worked example — Gauss's law with spherical symmetry:**

For a point charge Q at the centre of a spherical Gaussian surface of radius r, symmetry makes the electric field radial and constant in magnitude over the surface. Gauss's law gives E(4πr²)=Q/ε₀, hence E=Q/(4πε₀r²). The result matches Coulomb's law. The symmetry is essential: Gauss's law is always true, but it is only directly useful for finding E when the field can be taken outside the surface integral.

**Potential and energy:** For a point charge, electric potential relative to infinity is V=Q/(4πε₀r). A test charge q has potential energy U=qV. Distinguish field strength, potential and potential energy: they have different units and describe different physical quantities.

**Common misconception:** A Gaussian surface is a mathematical surface, not necessarily a physical boundary. Enclosed charge determines net flux, but charges outside can still contribute to the local field.

**Model check:** State whether the field is electrostatic and identify the symmetry required for Gauss's law to simplify the integral.

## Day 17: Capacitance, dielectrics and energy storage

**Learning outcomes:** calculate capacitance for an ideal parallel-plate capacitor; relate charge, voltage and stored energy; explain the role of a dielectric.

**Core study:** Capacitance is \(C=Q/V\). For an ideal parallel-plate capacitor in vacuum, \(C=\varepsilon_0A/d\), neglecting fringing. A dielectric changes the effective permittivity and field response. Stored energy is \(U=\tfrac12CV^2=Q^2/(2C)\). Practical capacitors have voltage, polarity, leakage and energy limits.

**Worked example:** A 2 μF capacitor charged to 5 V stores \(U=\tfrac12(2\times10^{-6})(25)=25\,\mu\mathrm J\). The calculation does not imply the component is safe to handle at every voltage.

**Guided practice:** Predict how capacitance changes if plate area doubles or separation doubles.

**Independent work:** Compare series and parallel capacitor combinations and derive the equivalent capacitance expressions.

**Check:** Does a dielectric always increase capacitance for a fixed geometry when it fills the gap?

**Self-check answer:** For an ordinary linear dielectric with relative permittivity greater than one, yes, under the ideal parallel-plate model.

**Study references:** MIT OpenCourseWare 8.02 Physics II: Electricity and Magnetism (foundational revision; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/; OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A capacitor network solution and a low-voltage safety note.


**Second worked example — series capacitors:**

Two capacitors of 2 μF and 3 μF are connected in series. Their equivalent capacitance is C_eq=(1/2+1/3)⁻¹ μF=1.2 μF. At 12 V, the series charge magnitude is Q=C_eqV=14.4 μC on each capacitor. The voltage drops are V₁=Q/C₁=7.2 V and V₂=Q/C₂=4.8 V, which sum to the supply voltage. The smaller capacitance receives the larger voltage drop.

**Energy storage:** The stored energy is U=(1/2)CV²=(1/2)QV=86.4 μJ for the equivalent series combination. In practical circuits, equivalent-capacitance calculations assume ideal components and negligible leakage, parasitic inductance and dielectric loss.

**Common misconception:** Capacitors in series share charge magnitude, not voltage. Capacitors in parallel share voltage, not generally charge.

**Model check:** Include dielectric response and geometry in capacitance. Energy density and stored energy depend on the field and material assumptions.

## Day 18: Current, resistance and Kirchhoff's laws

**Learning outcomes:** distinguish current, potential difference and resistance; apply Ohm's law to an ohmic component; use Kirchhoff's current and voltage laws.

**Core study:** Current is charge flow rate. Ohm's law V=IR describes an ohmic element under conditions where resistance is approximately constant. Kirchhoff's current law follows charge conservation at a node; Kirchhoff's voltage law follows energy conservation around a lumped circuit loop. Components and measurement instruments must be used within their ratings.

**Worked example:** A 12 V source across a 6 Ω resistor gives I=2 A and dissipates P=VI=24 W. A real resistor must be rated to dissipate that power with suitable thermal margin.

**Guided practice:** Solve a two-resistor series circuit and verify that the voltage drops sum to the source voltage.

**Independent work:** Analyse a two-loop DC circuit using a consistent sign convention. Check node currents and loop voltages independently.

**Check:** Does current get used up by a resistor?

**Self-check answer:** No; energy is transferred, while charge is conserved in the steady-state circuit.

**Study references:** MIT OpenCourseWare 8.02 Physics II: Electricity and Magnetism (foundational revision; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/; OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A labelled circuit diagram, equations and component-power check. Use only a current-limited low-voltage teaching supply or a simulator.


**Second worked example — Kirchhoff's laws in a series circuit:**

A 12 V ideal source drives 4 Ω and 8 Ω resistors in series. The equivalent resistance is 12 Ω, so current is I=V/R=1 A. The voltage drops are 4 V and 8 V, and Kirchhoff's voltage law gives 12−4−8=0 around the loop. Power checks are P₁=I²R₁=4 W and P₂=8 W, totalling 12 W, equal to source power VI=12 W.

**Sign convention and nodes:** Choose a loop direction and a current reference before writing equations. A negative solved current means the actual current is opposite the chosen reference. At a node, algebraic current sum is zero; this is charge conservation. The loop law follows from energy conservation under the lumped-circuit approximation.

**Common misconception:** A negative current is not a failed solution. It indicates a direction opposite to the assumed arrow. Do not change signs mid-equation to force a positive result.

**Model check:** Use conventional current consistently and check Kirchhoff's laws at each node and loop. Ideal components are approximations to physical devices.

## Day 19: Magnetic forces, induction and Maxwell's synthesis

**Learning outcomes:** determine the direction of magnetic force on a moving charge; calculate force magnitude for simple geometry; apply Faraday's law qualitatively and quantitatively; explain Lenz's law.

**Core study:** A moving charge experiences magnetic force \(\vec F=q\vec v\times\vec B\). Magnetic force is perpendicular to velocity and does no work on a point charge in a static magnetic field. Faraday's law relates induced emf to the rate of change of magnetic flux; Lenz's law gives the direction opposing the change in flux. Maxwell's equations unify electric and magnetic fields and predict electromagnetic waves.

**Worked example:** A positive charge moving perpendicular to a uniform magnetic field experiences force magnitude \(F=qvB\). Doubling speed doubles the force magnitude; reversing velocity reverses the force direction.

**Guided practice:** Use the right-hand rule for a positive charge and then reverse the direction for a negative charge.

**Independent work:** A coil's magnetic flux changes uniformly from 0.02 Wb to 0.08 Wb in 0.03 s. Calculate the magnitude of average induced emf for 100 turns and state the sign/direction information still needed.

**Check:** Does a static magnetic force change a charged particle's kinetic energy?

**Self-check answer:** No; it is perpendicular to the instantaneous velocity.

**Study references:** MIT OpenCourseWare 8.02 Physics II: Electricity and Magnetism (foundational revision; free-to-read, verify item-level licence): https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/; OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2.

**Evidence:** A vector-direction sketch and an induction calculation with flux convention.


**Second worked example — Faraday induction:**

A 200-turn coil has area 0.010 m². A uniform magnetic field perpendicular to the coil changes by 0.50 T in 0.10 s. The magnitude of the induced emf is |ε|=N A |ΔB|/Δt=200×0.010×0.50/0.10=10 V. The direction is determined by Lenz's law: the induced current produces a magnetic field that opposes the change in flux, not necessarily the original field itself.

**Flux reasoning:** Magnetic flux is Φ_B=∫B·dA. Changing field strength, changing area or changing orientation can all change flux and induce emf. If the coil is part of a closed circuit, the induced current also depends on total circuit resistance and inductance.

**Common misconception:** Lenz's law opposes the change in magnetic flux. Saying it “opposes the magnetic field” is too vague and can give the wrong direction.

**Model check:** Distinguish magnetic force, flux and induced emf. Faraday's law depends on changing flux and the chosen loop orientation.

## Day 20: Integrated physics investigation and oral defence

**Learning outcomes:** select a physical model; combine mechanics, waves, thermal physics or electromagnetism; quantify uncertainty; defend assumptions and limits.

**Core study:** A defensible investigation connects a physical law to a measurement procedure. Independent and dependent variables, calibration, repeatability, uncertainty and model assumptions must be specified before data collection. Simulations are useful for controlled exploration but are not empirical measurements of a physical apparatus.

**Capstone brief**

Choose one safe, measurable or simulatable system: a mass-spring oscillator, a standing-wave string, a low-voltage RC circuit, a cooling process, or a simple pendulum. Form a testable question, derive a model, identify independent and dependent variables, collect or generate data, estimate uncertainty and compare results with theory.

**Required stages**
1. State the research question, system boundary and safety constraints.
2. Derive the governing relation before fitting data.
3. Identify assumptions and a parameter range in which the model should work.
4. Collect at least 10 observations or use a clearly identified open dataset/simulation.
5. Plot data with labelled axes and units; include uncertainty where possible.
6. Compare model and observation using residuals or a quantitative error measure.
7. Discuss at least two sources of discrepancy and one model limitation.
8. Present a five-minute oral defence and answer two questions about validity.

**Worked example:**

For a mass-spring oscillator, measure the period for several attached masses. The ideal relation is \(T=2\pi\sqrt{m/k}\). Plot \(T^2\) against m; the ideal slope is \(4\pi^2/k\). A straight-line fit estimates k, while residual curvature may indicate spring mass, nonlinearity, damping or timing error. Do not claim the fit proves the ideal model exactly.

**Guided practice:** For a mass-spring oscillator, identify the independent variable, dependent variable, controlled variables and at least two sources of timing uncertainty. Predict the form of a T²-versus-m graph.

**Independent work:** Design an alternative safe investigation using a cooling process or a simulated low-voltage RC circuit. State the governing equation, data plan, uncertainty method and one limitation.

**Check:** Why is agreement between a simulation and a theoretical curve not, by itself, proof that the physical system obeys the model?

**Self-check answer:** Both may share the same assumptions or parameter choices; validation requires independent evidence, uncertainty analysis, residual checks and consideration of alternative models.

**Study references:** MIT OpenCourseWare 8.09 Classical Mechanics III: https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/; 8.03SC Vibrations and Waves: https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/; 8.044 Statistical Physics I: https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/; 8.02 Physics II: https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/. Free-to-read institutional materials; verify item-level licence and assigned lecture.


**Evidence:** Submit the investigation question, model derivation, measurement or supplied dataset, uncertainty analysis, reproducible calculations and oral defence. Label simulated and measured evidence separately.
## Assessment rubric

| Criterion | Weight | Full-credit evidence |
|---|---:|---|
| Physical model and assumptions | 20% | Correct system boundary, laws and validity range |
| Derivation and quantitative work | 20% | Traceable steps, correct units and sign conventions |
| Experimental or computational method | 20% | Reproducible procedure, safe practice and appropriate data |
| Uncertainty and critical analysis | 20% | Error sources, residual interpretation and limitations |
| Communication and defence | 10% | Clear diagrams, plots and oral reasoning |
| Research integrity | 10% | Sources, data provenance and no overclaiming |

**Suggested mastery threshold:** 70%, with no zero in safety, model assumptions or quantitative reasoning. Provide targeted remediation and reassessment where needed.

## References and access notes

1. MIT OpenCourseWare, [8.09 Classical Mechanics III](https://ocw.mit.edu/courses/8-09-classical-mechanics-iii-fall-2014/). Advanced undergraduate lecture notes covering Lagrangian and Hamiltonian mechanics, constraints and rigid-body dynamics; free-to-read materials. The [8.01SC Classical Mechanics](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/) course is a useful prerequisite/revision source, not the principal advanced reference.
2. MIT OpenCourseWare, [8.03SC Physics III: Vibrations and Waves](https://ocw.mit.edu/courses/8-03sc-physics-iii-vibrations-and-waves-fall-2016/). Free-to-read course materials for oscillations, waves and normal modes.
3. MIT OpenCourseWare, [8.044 Statistical Physics I](https://ocw.mit.edu/courses/8-044-statistical-physics-i-spring-2013/). Free-to-read course materials for statistical physics and thermal foundations.
4. MIT OpenCourseWare, [8.02 Physics II: Electricity and Magnetism](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/). Free-to-read foundational course materials for fields, circuits and induction; use as a prerequisite/revision source and supplement with more advanced faculty-selected readings.
5. OpenStax, [University Physics Volume 1](https://openstax.org/details/books/university-physics-volume-1), [Volume 2](https://openstax.org/details/books/university-physics-volume-2), and [Volume 3](https://openstax.org/details/books/university-physics-volume-3). Free online textbooks with the reuse terms stated on each book page; check the licence and attribution conditions before adapting material.

**Resource integrity:** These are institutional or publisher landing pages. Confirm exact lecture coverage, version, access date and item-level licence before assigning or reusing material. Free-to-read access is not automatically the same as an open licence.

## Faculty release checklist

- [ ] A physics lecturer independently checks all derivations, numerical examples and exercise solutions.
- [ ] A second reviewer verifies signs, units, limiting cases and model assumptions.
- [ ] Laboratory activities are checked against local safety requirements and equipment ratings.
- [ ] Simulation activities disclose model assumptions and cannot be presented as direct experimental measurements.
- [ ] Accessibility review checks diagrams, equations, plots and screen-reader alternatives.
- [ ] Resource links, exact assigned sections, access conditions and licences are verified.
- [ ] Answer keys are withheld until learner attempts and feedback is provided after submission.
- [ ] No accreditation or professional-practice claim is made without formal authority.

**Model check:** Present measurement uncertainty, model assumptions and a reproducible analysis. Do not claim an experimental result from a simulated or supplied dataset.
