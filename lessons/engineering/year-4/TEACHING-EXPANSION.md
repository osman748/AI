# Engineering — Year 4: Dynamics, Thermofluids, Electrical Systems and Manufacturing
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 4.  
**Status:** Nova-authored instructional draft; not an accredited engineering qualification or permission to perform regulated work.  
**Expected workload:** 90–120 minutes per day, including derivations, calculations, simulations and design records.  
**Prerequisites:** Year 3 engineering mathematics, statics, mechanics of materials, materials science, technical drawing/CAD and introductory circuits.

## Engineering practice and safety

Every calculation must state units, coordinate system, assumptions, load or operating envelope and source of material/property data. Use simulations, supplied datasets and paper design for hazardous systems. Do not test load-bearing structures, operate rotating machinery, connect mains electricity, pressurise vessels, machine parts or handle hot/chemical systems without qualified supervision, approved facilities, guarding, risk assessment and authorisation. A design exercise is not a certified design.

## Daily teaching sequence

## Day 01: Rigid-body kinematics and planar motion

**Learning outcomes:** Represent translation and rotation; use angular velocity and acceleration; relate point motion to rigid-body motion.

**Core study:** A rigid body preserves distances between points. Planar motion combines translation of a reference point with rotation about that point. For a point at position r from the centre, v= v_G + ω×r and a= a_G + α×r + ω×(ω×r). Choose an inertial frame and consistent sign convention before applying equations.

**Worked example:** A wheel of radius 0.25 m rolling without slip at 4 m/s has angular speed ω=v/R=16 rad/s. The no-slip relation is valid at the instantaneous contact point for ideal rolling.

**Guided practice:** Draw a velocity diagram for a wheel rolling to the right and identify the instantaneous centre.

**Independent work:** Analyse a crank-slider or belt drive using a labelled kinematic diagram; state where rigid-link assumptions fail.

**Check:** Why is the velocity of the contact point zero for ideal pure rolling on a stationary surface?

**Self-check answer:** The translational velocity of the wheel centre cancels the rotational velocity at the contact point under the no-slip condition.

**Study references:** OpenStax University Physics Volume 1, rotational motion: https://openstax.org/details/books/university-physics-volume-1; MIT OCW 2.003SC Engineering Dynamics: https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — kinematic closure and sensitivity:** Model a crank–slider with crank radius r and connecting-rod length l. At a specified crank angle, write the geometric closure equation before differentiating it to obtain slider velocity and acceleration. Compare the result with a finite-difference estimate from a short time-stepped simulation. Repeat with l/r changed and explain why the long-rod approximation becomes less reliable as the ratio falls. Record the coordinate convention, angular units, numerical time step and the location where acceleration peaks. **Validation:** Check zero velocity at a genuine dead-centre position only when the mechanism geometry supports it; do not confuse zero slider velocity with zero angular velocity of every link.

**Further practice and evidence:** Submit a velocity and acceleration table at three crank angles, a labelled mechanism diagram and a short comparison of the analytic and numerical methods. Explain the source of any discrepancy and identify the geometric assumption that dominates it.

**Common error to avoid:** Treating the instantaneous centre as a fixed pivot for the whole motion. Recalculate its location as configuration changes and distinguish angular motion of the link from translation of its reference point.

## Day 02: Newton–Euler equations, momentum and impact

**Learning outcomes:** Apply force and moment balances to rigid bodies; calculate impulse and angular momentum; analyse idealised impacts.

**Core study:** For planar rigid-body motion, ΣF=ma_G and ΣM_G=I_Gα. Linear impulse changes momentum; angular impulse changes angular momentum. During a short impact, external impulses may be negligible relative to contact impulses, but energy is not generally conserved in an inelastic collision. Coefficients of restitution are model parameters, not universal material constants.

**Worked example:** A 2 kg slider moving at 3 m/s stopped over 0.05 s has average net force magnitude 120 N by impulse-momentum, assuming constant average force.

**Guided practice:** Solve a two-force impact problem using momentum and a stated restitution coefficient.

**Independent work:** Compare elastic and inelastic collision models and identify which quantities are conserved in each idealisation.

**Check:** Why can momentum be conserved while kinetic energy decreases during an inelastic impact?

**Self-check answer:** Internal deformation, heat, sound and other forms receive energy; total energy is conserved but kinetic energy of the bodies need not be.

**Study references:** MIT OCW 2.003SC Engineering Dynamics: https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/; OpenStax University Physics Volume 1: https://openstax.org/details/books/university-physics-volume-1. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — impulse and angular momentum:** Draw separate free-body diagrams immediately before, during and after impact. For a short-duration collision, compare the estimated external impulse with the contact impulse before neglecting it. Use momentum conservation and a stated coefficient of restitution to solve the post-impact velocities, then calculate the change in kinetic energy. A negative change in system kinetic energy is not a violation of energy conservation; it identifies energy transferred into deformation, heat, sound and internal vibration. **Validation:** Check both linear and angular momentum about a clearly named point, retain signs, and report whether the assumed impact geometry permits the bodies to separate after contact.

**Further practice and evidence:** Submit the pre-impact and post-impact free-body diagrams, a momentum table and an energy account. State why the chosen conservation equations apply over the impact interval and identify one measurement that would most reduce uncertainty in the restitution estimate.

**Common error to avoid:** Applying conservation of kinetic energy to every collision. State the restitution model and external-impulse assumptions, then check whether contact forces can introduce rotation or constraint reactions.

## Day 03: Vibration, resonance and dynamic response

### Single-degree-of-freedom vibration analysis
For an undamped mass–spring system, the natural angular frequency is ωn=√(k/m), and fn=ωn/(2π). With viscous damping c, define damping ratio ζ=c/(2√(km)); for an underdamped system the damped frequency is ωd=ωn√(1−ζ²). **Worked example:** a 2.0 kg mass on a 200 N m⁻¹ spring has ωn=10 rad s⁻¹ and fn≈1.59 Hz. If ζ=0.10, ωd≈9.95 rad s⁻¹. Under harmonic forcing, response amplitude depends on forcing-frequency ratio and damping; resonance is a dynamic amplification condition, not simply “the frequency matches” in every damped system. **Exercise:** sketch amplitude and phase trends as frequency ratio increases, compare damping levels and identify a safe operating margin. **Lab/simulation:** estimate damping from a free-decay envelope and state measurement uncertainty, sensor sampling rate and boundary conditions.

**Learning outcomes:** Model single-degree-of-freedom vibration; calculate natural frequency and damping ratio; interpret resonance and transmissibility.

**Core study:** A mass-spring-damper system obeys m x¨+c x˙+kx=F(t). Its undamped natural frequency is ω_n=√(k/m); damping ratio ζ=c/(2√km). Resonance response depends on damping and forcing frequency. Real structures have multiple modes, uncertain boundary conditions and frequency-dependent damping.

**Worked example:** For m=2 kg and k=200 N/m, ω_n=10 rad/s and f_n≈1.59 Hz before damping is considered.

**Guided practice:** Calculate natural frequency and classify under-, critical- and over-damped response from ζ.

**Independent work:** Use a free vibration simulation to estimate damping from successive peaks; document the model and sampling interval.

**Check:** Does operating below the natural frequency guarantee that vibration is harmless?

**Self-check answer:** No. Other modes, forcing harmonics, fatigue, looseness and transient excitation may still cause unacceptable response.

**Study references:** MIT OCW 2.003SC Engineering Dynamics; NPTEL Mechanical Vibrations: https://nptel.ac.in/courses/112/107/112107212. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.



**Extended worked application — resonance and measurement:** Build a frequency-response table for a single-degree-of-freedom oscillator at frequency ratios 0.5, 0.8, 1.0, 1.2 and 2.0 for two damping ratios. Calculate amplitude magnification and phase, then explain how damping changes the peak and bandwidth. In a simulated free-decay record, estimate the logarithmic decrement from peaks several cycles apart rather than adjacent noisy peaks. **Validation:** State the sensor sample rate and record length; a visually smooth trace is not proof that the system's highest relevant mode has been resolved. Distinguish a model's natural frequency from the measured resonance peak.

**Further practice and evidence:** Submit the frequency-response plot, the damping estimate and a short operating-envelope recommendation. Identify the frequency range that should be avoided, the evidence needed to justify the margin and one limitation of the single-degree-of-freedom model.

**Common error to avoid:** Equating the undamped natural frequency with the measured peak for every damped, forced system. Include damping, excitation type and boundary-condition uncertainty in the interpretation.

## Day 04: Machine elements, gears and power transmission

### Design calculation: gear ratio, torque and efficiency
For an ideal external gear pair, speed ratio is inversely proportional to tooth count: ωout/ωin = −Nin/Nout, where the negative sign denotes reversed rotation. Ideal power conservation gives Tout/Tin = Nout/Nin; real output torque is reduced by losses, so Tout ≈ ηTin(Nout/Nin) for efficiency η. **Worked example:** a 20-tooth pinion drives a 60-tooth gear at 1,200 rpm. The output speed is 400 rpm in the opposite direction. At 90% efficiency and 10 N·m input torque, output torque is approximately 27 N·m. Check power: input is about 1.26 kW and output about 1.13 kW. **Design exercise:** select a ratio for a required speed/torque envelope, then assess tooth bending/contact stress, lubrication, alignment, bearing loads, backlash, noise and guarding. Identify which calculations require a recognised gear rating standard and material data; a ratio calculation alone is not a safe gear design.

**Learning outcomes:** Analyse gear ratios, torque and power; select bearings and shafts using load paths and stated design factors.

**Core study:** Machine elements transmit or constrain motion and load. For ideal gears, angular speed ratio is inverse to tooth-count ratio; torque scales inversely when power is conserved. Shafts experience combined torsion and bending; bearings carry radial and/or axial loads. Design requires load spectra, material data, fatigue criteria, lubrication and standards, not just static stress.

**Worked example:** A 20-tooth driving gear turns a 60-tooth gear at one-third the speed and ideally three times the torque, neglecting losses.

**Guided practice:** Calculate output speed and ideal torque for a two-stage gear train.

**Independent work:** Prepare a load-path diagram for a shaft-bearing-gear assembly and identify likely failure locations.

**Check:** Why does a gear reduction increase torque in an ideal transmission?

**Self-check answer:** Power is approximately conserved; reducing angular speed raises torque, with real losses reducing output power.

**Study references:** Shigley's Mechanical Engineering Design (library access); MIT OCW machine design materials: https://ocw.mit.edu/search/?q=machine%20design; SKF bearing knowledge: https://www.skf.com/. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.


**Extended worked application — transmission efficiency:** For a two-stage gear train, multiply the signed speed ratios and multiply stage efficiencies to obtain the overall efficiency. Calculate output speed, torque and power, then close the power balance by identifying the difference between input and useful output power as losses. Evaluate how backlash, shaft misalignment, bearing friction and lubrication affect performance. **Design check:** A tooth-count ratio is not a gear-strength calculation. Identify the contact and bending fatigue checks, material and heat-treatment data, service factor, lubrication regime and recognised rating standard required before any real machine is specified.

**Further practice and evidence:** Submit the gear-train sketch, signed ratio calculation, power balance and a component-level risk list. Explain how a change in ratio affects output speed, torque, tooth loading and guarding requirements rather than treating ratio as an isolated design choice.

**Common error to avoid:** Reporting a gear ratio as proof of adequate torque capacity. Check tooth geometry, fatigue, shaft and bearing loads, lubrication, alignment and guarding as separate design obligations.

## Day 05: Fatigue, tribology and machine reliability

**Learning outcomes:** Distinguish static failure from fatigue; explain wear and lubrication regimes; use a basic reliability model.

**Core study:** Repeated cyclic stress can initiate and grow cracks below static yield strength. Fatigue life depends on stress amplitude, mean stress, surface condition, size, environment and manufacturing defects. Tribology studies friction, wear and lubrication. Reliability R(t) is the probability a component performs its function for time t under stated conditions; a constant hazard model gives R(t)=e^(−λt).

**Worked example:** For a component with constant failure rate λ=0.001 h⁻¹, R(100 h)=e^(−0.1)≈0.905 under the exponential model.

**Guided practice:** Compare a static yield check with a fatigue assessment and list missing inputs.

**Independent work:** Build a failure-mode table for a rotating assembly, linking symptoms, mechanisms, inspection and controls.

**Check:** Why is a single static factor of safety insufficient for a component under repeated loading?

**Self-check answer:** It does not capture fatigue damage, stress cycles, defects, environment or variable loading history.

**Study references:** NASA reliability engineering resources: https://www.nasa.gov/; SKF lubrication and bearing resources. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — fatigue and reliability:** Construct a hypothetical load spectrum with high-cycle low-amplitude events and a smaller number of severe events. Explain how a fatigue assessment differs from a static yield check, and show how a cumulative-damage estimate depends on the selected S–N data and cycle-counting method. Compare a lubricated rolling contact with a boundary-lubrication regime and identify the likely wear mechanisms. **Validation:** Treat an S–N curve as material-, surface-, environment- and reliability-dependent evidence, not a universal constant. State inspection intervals and failure consequences; do not infer a safe service life from one idealised stress value.

**Further practice and evidence:** Submit an assumptions register covering load history, material condition, lubrication, environment and inspection. Explain which evidence would be needed to replace the illustrative fatigue estimate with a defensible engineering assessment.

**Common error to avoid:** Using yield strength as a fatigue-life prediction. Cyclic history, mean stress, surface finish, residual stress, corrosion and inspection strategy all affect fatigue performance.

## Day 06: First law of thermodynamics and energy accounting

**Learning outcomes:** Apply closed-system and control-volume energy balances; distinguish heat, work and stored energy.

**Core study:** The first law is energy conservation. For a closed system, ΔU+ΔKE+ΔPE=Q−W under a convention where work is done by the system. For steady-flow control volumes, enthalpy, shaft work and flow energy matter. Heat and work are path-dependent transfers, not properties stored in a body. State sign conventions and system boundaries.

**Worked example:** A closed system receives 500 kJ heat and performs 120 kJ work, with negligible kinetic and potential changes; ΔU=380 kJ.

**Guided practice:** Write an energy balance for a piston-cylinder process and identify each term.

**Independent work:** Compare a closed system and a turbine control volume; explain why enthalpy is convenient for flowing fluids.

**Check:** Why are heat and work not state properties?

**Self-check answer:** Their values depend on the process path between states; internal energy and enthalpy are state properties.

**Study references:** OpenStax University Physics Volume 2, thermodynamics: https://openstax.org/details/books/university-physics-volume-2; NPTEL Thermodynamics: https://nptel.ac.in/courses/112/105/112105266. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — open-system energy balance:** Choose a steady-flow control volume such as a turbine, compressor or heat exchanger. Write the first-law balance with heat transfer, shaft work, enthalpy, kinetic energy and potential energy terms before deciding which terms are negligible. Use a consistent sign convention and compare the simplified result with the complete balance. **Validation:** Check dimensions of every term and distinguish a closed-system internal-energy change from a steady-flow enthalpy change. A temperature change alone does not determine energy transfer unless the process path, property model and mass basis are specified.

**Further practice and evidence:** Submit the chosen control-volume boundary, a term-by-term energy table and a reasoned simplification. Include a unit check and explain how the result would change if the process were transient rather than steady.

**Common error to avoid:** Mixing heat-transfer sign conventions or using internal energy where a steady-flow enthalpy balance is required. Draw the boundary and define positive directions first.

## Day 07: Second law, entropy and exergy

**Learning outcomes:** Explain entropy generation; compare reversible and irreversible processes; estimate ideal limits on efficiency.

**Core study:** The second law constrains energy conversion. Entropy generation is non-negative for real processes; reversible processes are ideal limiting cases. A heat engine operating between reservoirs cannot exceed Carnot efficiency η=1−T_C/T_H with absolute temperatures. Exergy measures maximum useful work relative to an environment and is destroyed by irreversibility.

**Worked example:** A heat engine between 600 K and 300 K has Carnot efficiency 50%; a real engine must be lower.

**Guided practice:** Calculate entropy change for heat transfer between reservoirs and identify irreversibility.

**Independent work:** Prepare an exergy-loss diagram for a simple power plant or refrigeration cycle.

**Check:** Can an engine achieve 100% thermal efficiency by reducing friction alone?

**Self-check answer:** No. The second law imposes a limit based on heat-source and sink temperatures; friction reduction cannot remove all thermodynamic irreversibility.

**Study references:** OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2; NPTEL Thermodynamics: https://nptel.ac.in/courses/112/105/112105266. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — exergy accounting:** For a simple heat-transfer process, compare energy quantity with its ability to produce useful work relative to a stated environment. Identify the reference temperature and pressure, then explain why friction, finite-temperature heat transfer and throttling generate entropy and destroy exergy. Use an entropy balance to locate irreversibility rather than treating entropy as a synonym for disorder. **Validation:** Exergy is reference-environment dependent; disclose the dead-state assumptions and do not claim that energy has been destroyed when useful-work potential has been degraded.

**Further practice and evidence:** Submit an entropy-generation map and identify the component with the greatest exergy loss in your chosen example. State the reference environment and explain why reducing one irreversibility may create a cost, mass or maintenance trade-off elsewhere.

**Common error to avoid:** Calling entropy a measure of energy quantity. Entropy generation indicates irreversibility; exergy measures useful-work potential relative to a stated environment.

## Day 08: Thermodynamic cycles and power systems

**Learning outcomes:** Compare Rankine, Brayton and refrigeration cycles; interpret state diagrams and component efficiencies.

**Core study:** Thermodynamic cycles combine compression, heating, expansion and heat rejection. Rankine cycles model steam power systems; Brayton cycles model gas turbines; vapour-compression cycles support refrigeration. Ideal cycles are benchmarks; actual performance depends on pressure losses, component efficiency, heat transfer and working-fluid properties. Use property tables or validated software rather than guessed values.

**Worked example:** For a refrigerator, COP_R=Q_L/W_in; it can exceed one because it moves heat rather than converting work entirely into heat.

**Guided practice:** Sketch a T-s diagram and identify heat addition, heat rejection and work-producing components.

**Independent work:** Compare cycle improvements and explain trade-offs among efficiency, cost, materials and operating conditions.

**Check:** Why can a refrigerator coefficient of performance exceed one without violating energy conservation?

**Self-check answer:** COP compares heat moved with work input; the refrigerator transfers heat from a cold region and does not convert work directly into an equal heat output alone.

**Study references:** NPTEL Thermodynamics; NIST Chemistry WebBook: https://webbook.nist.gov/chemistry/. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — cycle comparison:** Draw the state-point sequence for a simple Rankine or Brayton cycle and tabulate pressure, temperature and enthalpy at each idealised state. Calculate heat supplied, work produced and thermal efficiency, then compare the ideal result with a case that includes pump/compressor and turbine inefficiencies. **Design check:** Explain how pressure ratio, maximum temperature, condenser conditions and component losses change performance. Clearly distinguish a reversible reference cycle from an achievable plant; material limits, cooling, emissions and operating constraints govern real designs.

**Further practice and evidence:** Submit a state-point table, cycle diagram and efficiency comparison. Explain the effect of one changed operating parameter and identify the materials, cooling and emissions constraints that prevent the ideal cycle from being treated as a plant specification.

**Common error to avoid:** Comparing cycle efficiencies without matching boundary conditions and component assumptions. State whether pressure drops, non-ideal turbomachinery and auxiliary loads are included.

## Day 09: Fluid statics, pressure and hydrostatic systems

**Learning outcomes:** Calculate pressure variation with depth; analyse buoyancy and manometry; identify assumptions in static-fluid models.

**Core study:** For a fluid at rest, pressure changes with depth as p=p₀+ρgh for constant density. Pascal's principle transmits pressure in a confined fluid. Buoyancy equals displaced-fluid weight for a body in static equilibrium. Real systems may include density variation, capillarity, surface tension and non-hydrostatic acceleration.

**Worked example:** A 2 m column of water adds about 19.6 kPa gauge pressure using ρ=1000 kg/m³ and g=9.81 m/s².

**Guided practice:** Calculate pressure at a specified depth and compare absolute and gauge pressure.

**Independent work:** Analyse a reservoir or hydraulic lift with a free-body diagram and state the fluid assumptions.

**Check:** Why does hydrostatic pressure depend on depth rather than container shape?

**Self-check answer:** For a static fluid of uniform density, vertical force balance determines pressure change with depth; container geometry does not alter that relation.

**Study references:** OpenStax University Physics Volume 1, fluid mechanics: https://openstax.org/details/books/university-physics-volume-1; NPTEL Fluid Mechanics: https://nptel.ac.in/courses/112/105/112105171. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — hydrostatic resultant:** For a vertical rectangular gate with its top edge below a liquid free surface, derive the pressure distribution p=ρgh and integrate it over the area to obtain the resultant force. Locate the centre of pressure and compare it with the geometric centroid. Repeat for a different fluid density and explain how the force scales. **Validation:** State whether pressure is gauge or absolute, include the correct depth datum, and check the limiting case as the gate approaches the free surface. A real gate design also requires structural, seal, corrosion and actuation checks.

**Further practice and evidence:** Submit the pressure profile, resultant-force calculation and centre-of-pressure location. Add a short note on how density, gate orientation and the free-surface datum affect the result and which structural checks remain outside this hydrostatics exercise.

**Common error to avoid:** Measuring depth from the gate centre when the pressure law requires depth from the free surface. Use a labelled datum and distinguish resultant force from its line of action.

## Day 10: Fluid flow, Bernoulli and pipe networks

**Learning outcomes:** Apply continuity and Bernoulli under stated conditions; estimate pressure loss and distinguish laminar from turbulent flow.

**Core study:** Mass conservation gives ρAV=constant for steady one-dimensional flow. Bernoulli's equation relates pressure, velocity and elevation for ideal steady incompressible flow along a streamline without losses or shaft work. Real pipe systems require friction and minor-loss terms. Reynolds number Re=ρVD/μ helps classify flow regimes but transition depends on disturbances and geometry.

**Worked example:** For incompressible flow, halving pipe area doubles mean velocity if volume flow rate is constant; pressure does not follow from continuity alone.

**Guided practice:** Use continuity and Bernoulli to analyse a horizontal ideal nozzle, then identify omitted losses.

**Independent work:** Estimate head loss in a pipe using a supplied friction factor and compare with a measured or tabulated value.

**Check:** Why is Bernoulli's equation not a complete model of a long real pipe?

**Self-check answer:** It omits viscous friction and local losses unless they are added; real flows dissipate mechanical energy.

**Study references:** NPTEL Fluid Mechanics: https://nptel.ac.in/courses/112/105/112105171; OpenStax University Physics Volume 1: https://openstax.org/details/books/university-physics-volume-1. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — Bernoulli with losses:** Apply the extended energy equation between two pipe sections, including pump head, turbine head and friction/minor losses. Calculate the flow rate only after stating the pipe diameter, roughness, fluid properties and fitting assumptions. Estimate Reynolds number and justify the friction-factor correlation used. **Validation:** Bernoulli's ideal form is not a licence to ignore losses. Check that pressure, velocity and elevation heads use consistent units, and compare the operating point with a pump curve rather than assuming a pump delivers its nominal flow under every system condition.

**Further practice and evidence:** Submit the extended energy equation, Reynolds-number calculation, friction-factor choice and pump operating point. Explain how uncertainty in roughness or fluid viscosity changes the predicted flow and why a field measurement may be required before commissioning.

**Common error to avoid:** Applying ideal Bernoulli between real pipe sections while omitting friction, fittings or pump characteristics. Use an extended energy balance and justify every neglected term.

## Day 11: AC circuits, phasors and power

**Learning outcomes:** Analyse sinusoidal RLC circuits using impedance and phasors; distinguish real, reactive and apparent power.

**Core study:** In sinusoidal steady state, impedance Z combines resistance and reactance. For a series RLC circuit Z=R+j(ωL−1/(ωC)); phase determines power factor. Real power P=V_rms I_rms cosφ, reactive power Q=V_rms I_rms sinφ and apparent power S=V_rms I_rms. Harmonics and non-sinusoidal loads require richer analysis.

**Worked example:** At resonance in an ideal series RLC circuit, inductive and capacitive reactances cancel and impedance is R; current is limited by resistance and source conditions.

**Guided practice:** Calculate impedance magnitude and phase for a supplied RLC circuit.

**Independent work:** Interpret a power-factor correction example and discuss capacitor-bank switching risks at a conceptual level.

**Check:** Why can a circuit draw substantial current while delivering relatively little real power?

**Self-check answer:** A low power factor means current and voltage are out of phase; reactive current contributes to apparent power but not equal average real power.

**Study references:** MIT OCW 6.002 Circuits and Electronics: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/; OpenStax University Physics Volume 2. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — complex power:** Convert a sinusoidal voltage and current to RMS phasors, calculate impedance, phase angle, real power, reactive power and apparent power, then verify the power triangle. Compare a lagging inductive load with a corrected power-factor case and quantify the current reduction for the same real power. **Validation:** Use RMS values in standard power equations, preserve phase signs and distinguish kW from kVA. A lower current can reduce conductor losses, but capacitor selection must account for harmonics, resonance, switching and the actual load profile.

**Further practice and evidence:** Submit the phasor diagram, power triangle and power-factor comparison. Explain the consequences for conductor sizing and utility demand, and identify the harmonic or resonance checks required before adding compensation equipment.

**Common error to avoid:** Confusing apparent power with real power or using peak values in RMS equations. Keep units and phase conventions visible throughout the calculation.

## Day 12: Power electronics, converters and motor drives

**Learning outcomes:** Explain rectification, DC-DC conversion and inverter operation; interpret switching waveforms and efficiency.

**Core study:** Power electronics control electrical energy using semiconductor switches. Rectifiers convert AC to DC; DC-DC converters regulate voltage; inverters create AC from DC. Switching frequency, duty cycle, device losses, filtering and electromagnetic compatibility affect performance. Practical design must address isolation, thermal management, fault protection and safety; do not build mains-connected circuits unsupervised.

**Worked example:** For an ideal buck converter in continuous conduction, V_out≈D V_in where D is duty ratio; real converters include losses and ripple.

**Guided practice:** Calculate ideal output voltage and inductor-current ripple from supplied converter parameters.

**Independent work:** Compare a motor drive block diagram with a linear controller; identify switching, thermal and EMI constraints.

**Check:** Why does a real converter's output differ from the ideal duty-cycle equation?

**Self-check answer:** Switch resistance, diode or transistor drops, switching losses, ripple, parasitics and control limits reduce ideal performance.

**Study references:** MIT OCW 6.002; NPTEL Power Electronics: https://nptel.ac.in/courses/108/105/108105066. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — converter duty and losses:** For an ideal buck converter in continuous-conduction mode, relate output voltage to duty ratio and calculate average inductor current from the load. Then identify how switch resistance, diode drop, inductor resistance and switching transitions reduce efficiency. Compare a nominal operating point with light load, where discontinuous conduction may invalidate the simple ratio. **Safety boundary:** Keep the exercise at low-voltage simulation or an isolated training platform; mains-connected power electronics require qualified supervision, isolation, protective equipment and approved test procedures.

**Further practice and evidence:** Submit the converter schematic, operating-point calculation and loss budget. Explain which ideal assumptions are least realistic at light load and identify the protective limits that would be required even on a low-voltage educational rig.

**Common error to avoid:** Assuming an ideal duty-ratio equation captures every converter operating mode. Verify conduction mode, ripple, device limits and switching losses at the actual operating point.

## Day 13: Sensors, transducers and signal conditioning

**Learning outcomes:** Choose sensors for range, sensitivity, accuracy and bandwidth; design a measurement chain and calibration plan.

**Core study:** A sensor converts a physical quantity into a measurable signal. A complete chain includes sensing element, excitation, conditioning, conversion, timing and software. Sensitivity is output change per input change; resolution, accuracy, repeatability, hysteresis, drift and bandwidth are distinct. Calibration relates indicated values to traceable standards and uncertainty.

**Worked example:** A linear sensor produces 0.5 V at 0 units and 4.5 V at 100 units; sensitivity is 0.04 V/unit if linearity is justified.

**Guided practice:** Calculate sensitivity and convert a measured voltage into an engineering quantity with uncertainty.

**Independent work:** Specify a sensor for temperature, pressure or vibration measurement and justify range, bandwidth, interface and calibration.

**Check:** Does a sensor with high resolution necessarily have high accuracy?

**Self-check answer:** No. Resolution is the smallest detectable increment; systematic bias, drift and calibration error can still make readings inaccurate.

**Study references:** NIST measurement services: https://www.nist.gov/calibrations; NI measurement fundamentals: https://www.ni.com/. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — sensor calibration:** Create a calibration table using known reference inputs across the intended operating range. Fit a linear model only after plotting residuals; calculate sensitivity, offset, repeatability and hysteresis, then identify where a nonlinear calibration is justified. Compare the uncertainty of an interpolated reading with that of an extrapolated reading. **Validation:** A sensor's resolution is not its accuracy. Record reference-standard traceability, environmental conditions, warm-up time and calibration date, and do not use a calibration outside its validated range.

**Further practice and evidence:** Submit the raw calibration table, fitted model, residual plot and uncertainty statement. Explain whether the chosen calibration is suitable for interpolation, what would invalidate it and how often the reference check should be repeated.

**Common error to avoid:** Treating the best-fit line as a complete calibration. Inspect residuals, hysteresis and drift, and preserve the traceability and uncertainty of the reference standard.

## Day 14: Instrumentation, data acquisition and uncertainty

**Learning outcomes:** Select sampling rate and anti-alias filtering; analyse ADC quantisation; build an uncertainty budget.

**Core study:** Data acquisition samples analogue signals and converts them to digital values. The Nyquist criterion requires sampling above twice the highest frequency component for ideal band-limited signals, but practical systems need anti-alias filters and margin. ADC resolution, reference stability, noise, grounding and timing influence measurement quality. Uncertainty should combine relevant sources and be reported with units and coverage assumptions.

**Worked example:** A 12-bit ADC over a 0–5 V range has ideal step size 5/4096≈1.22 mV; this is not the same as total measurement accuracy.

**Guided practice:** Choose a sample rate for a known signal bandwidth and explain anti-alias filtering.

**Independent work:** Create an uncertainty budget for a sensor–amplifier–ADC chain using supplied specifications.

**Check:** Why does sampling exactly at twice a signal frequency not guarantee reliable reconstruction in a real system?

**Self-check answer:** The ideal Nyquist condition assumes band-limited signals and perfect sampling; practical filters, noise, phase and frequency components require margin.

**Study references:** NIST Technical Note 1297: https://www.nist.gov/pml/nist-technical-note-1297; NI data acquisition resources. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — sampling and uncertainty:** For a slowly varying temperature signal and a vibration signal, choose different sampling rates based on the highest frequency of interest and an anti-aliasing filter. Propagate independent input uncertainties through a simple derived quantity using sensitivity coefficients, then compare the result with a Monte Carlo estimate. **Validation:** State the measurement model, calibration uncertainty, sampling interval, quantisation and data-cleaning rules. More decimal places do not improve measurement quality, and filtering must not remove a real transient without justification.

**Further practice and evidence:** Submit the sampling plan, filter rationale and uncertainty budget. Include a reproducible data-processing record and explain how you would detect clipping, missing samples, drift or an aliased component before interpreting the signal.

**Common error to avoid:** Selecting a sampling rate from the displayed signal alone. Consider the physical bandwidth, anti-alias filter, transient duration and uncertainty introduced by digital processing.

## Day 15: Control instrumentation and system response

**Learning outcomes:** Model first- and second-order instrument dynamics; interpret calibration, response time and closed-loop measurement.

**Core study:** Instrumentation often has dynamic behaviour. A first-order sensor has transfer function G(s)=K/(τs+1), with time constant τ; its step response reaches about 63.2% of final value after one τ. Feedback can improve accuracy or bandwidth but introduces stability and noise trade-offs. Calibration at one condition does not guarantee performance across range, temperature or frequency.

**Worked example:** For τ=2 s, a first-order sensor reaches 63.2% of a step change after 2 s and about 95% after 6 s.

**Guided practice:** Sketch a first-order step response and estimate the time constant from data.

**Independent work:** Evaluate whether a slow sensor is suitable for a rapidly varying process and justify the required bandwidth.

**Check:** Why can increasing feedback gain amplify measurement noise?

**Self-check answer:** Higher loop gain can pass or amplify sensor noise over parts of the frequency range and reduce robustness if phase margin is inadequate.

**Study references:** NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098; NI instrumentation resources. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — closed-loop response:** Represent a first-order plant with a transfer function and predict its time constant and steady-state gain. Compare open-loop and closed-loop step responses, then explain how proportional, integral and derivative actions change steady-state error, overshoot and noise sensitivity. Use a simulation to test actuator saturation and a simple disturbance. **Validation:** Report the performance criteria used and check stability before tuning for speed. A mathematically stable controller can still be unsafe if sensor failure, actuator limits or unmodelled delay are ignored.

**Further practice and evidence:** Submit a block diagram, step-response plot and tuning rationale. Identify the performance measure that matters most to the application and explain how you would detect actuator saturation, sensor bias or an unexpected delay.

**Common error to avoid:** Increasing controller gain without checking stability, actuator saturation and noise amplification. A fast response is not automatically a safe or robust response.

## Day 16: Metrology, tolerances and measurement systems analysis

**Learning outcomes:** Interpret uncertainty, repeatability and reproducibility; apply tolerance stack-up; distinguish calibration from verification.

**Core study:** Metrology establishes traceable measurement. Measurement uncertainty expresses dispersion associated with a result; repeatability concerns same conditions, while reproducibility changes conditions such as operator or equipment. Tolerances define acceptable product variation; stack-up analysis estimates how component variation affects assembly. Gauge repeatability and reproducibility studies assess measurement-system variation, not product quality by themselves.

**Worked example:** If three independent dimensions have tolerances ±0.1 mm, worst-case stack-up is ±0.3 mm; root-sum-square is about ±0.173 mm only under independence and statistical assumptions.

**Guided practice:** Calculate worst-case and root-sum-square tolerance stack-ups and state when each is defensible.

**Independent work:** Prepare a calibration and measurement-system plan for a critical dimension, including traceability and decision limits.

**Check:** Why must a reported measurement include uncertainty and method, not only a number?

**Self-check answer:** A number without method and uncertainty cannot be interpreted for fitness-for-purpose or compared defensibly with a tolerance or reference.

**Study references:** NIST TN 1297; ISO 10012 overview: https://www.iso.org/standard/26033.html. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — tolerance stack and gauge study:** Combine a small set of dimensional tolerances using both worst-case and root-sum-square methods, stating when independence assumptions are defensible. Use repeated measurements of a reference artefact to separate repeatability from reproducibility and identify operator or fixture effects. **Validation:** A drawing tolerance, a process capability estimate and a measurement-system uncertainty are different quantities. State the datum scheme, instrument resolution, calibration status and decision rule before accepting or rejecting a part.

**Further practice and evidence:** Submit the datum reference frame, tolerance stack, measurement plan and gauge-study interpretation. Explain the consequences of a false accept and false reject and justify the decision rule used for the sample part.

**Common error to avoid:** Treating a tolerance as meaningful when the measurement system cannot resolve it. Include calibration, repeatability, reproducibility and datum alignment in the acceptance decision.

## Day 17: Manufacturing process selection and design for manufacture

**Learning outcomes:** Compare casting, forming, machining, joining and additive manufacturing; select processes using geometry, material, volume and quality.

**Core study:** Manufacturing selection balances geometry, material, batch size, tolerances, surface finish, tooling, energy, lead time, repairability and environmental impact. Design for manufacture reduces unnecessary complexity while preserving function. Process capability is not guaranteed by a drawing tolerance alone; supplier capability and inspection strategy matter.

**Worked example:** A complex low-volume polymer housing may favour additive manufacturing, while high-volume identical parts may favour injection moulding after tooling cost is justified.

**Guided practice:** Select a manufacturing route for a part using a decision matrix and explicit constraints.

**Independent work:** Revise a simple component design to reduce setups, material waste and assembly operations without weakening function.

**Check:** Why is the cheapest unit process not necessarily the lowest total-cost choice?

**Self-check answer:** Tooling, setup, inspection, scrap, lead time, inventory, maintenance and end-of-life costs affect total lifecycle cost.

**Study references:** MIT OCW manufacturing processes: https://ocw.mit.edu/search/?q=manufacturing; NIST manufacturing resources: https://www.nist.gov/manufacturing. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — process selection matrix:** Compare two candidate manufacturing routes against material compatibility, geometry, volume, surface finish, tolerance, energy, waste, lead time and total cost. Weight criteria transparently and test whether the preferred process changes when one weight is varied. Explain how a high-volume process may be uneconomic at low demand and why a low unit cost does not automatically imply a sustainable choice. **Validation:** Use supplier or textbook data with a date and scope; identify tooling, setup, inspection and rework costs rather than comparing only raw machine rates.

**Further practice and evidence:** Submit the weighted process matrix and a sensitivity check on the two highest-weight criteria. Include a lifecycle or waste consideration and explain what additional supplier evidence would be needed before a purchasing decision.

**Common error to avoid:** Selecting a process using unit cost alone. Tooling, setup, yield, inspection, transport, energy, waste and end-of-life costs can reverse the ranking.

## Day 18: CNC, additive manufacturing and process planning

**Learning outcomes:** Explain CNC coordinate systems and tool paths; compare additive processes; prepare a process plan with inspection points.

**Core study:** CNC manufacturing uses programmed tool motion in machine coordinates and requires work offsets, tool offsets, feeds, speeds and safe verification. Additive manufacturing builds geometry layer by layer but introduces anisotropy, support structures, residual stress and post-processing. Process planning sequences operations, resources, fixtures, inspection and quality gates. Simulate tool paths before machining; do not run unverified code on equipment.

**Worked example:** A simple milling operation requires a datum, work coordinate system, tool selection, safe approach and a documented feed/speed basis for the material and cutter.

**Guided practice:** Annotate a toolpath simulation and identify collision and datum risks.

**Independent work:** Create a process route sheet for a bracket with operations, setup, inspection and traceability.

**Check:** Why must a CNC toolpath be simulated and checked before physical machining?

**Self-check answer:** A syntactically valid program can still cause collisions, tool breakage, unsafe motion or incorrect geometry due to offsets and setup errors.

**Study references:** NIST manufacturing resources: https://www.nist.gov/manufacturing; MIT OCW manufacturing processes: https://ocw.mit.edu/search/?q=manufacturing. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — digital process planning:** Convert a simple prismatic component into a sequence of setup, datum, tool, operation and inspection decisions. For CNC, explain the coordinate origin, tool offsets, feed, speed and dry-run verification; for additive manufacturing, compare build orientation, support volume, anisotropy and post-processing. **Safety boundary:** G-code and slicer previews are not proof of collision-free or safe operation. Actual machinery requires approved guarding, machine-specific procedures, trained operators and material-specific hazard controls.

**Further practice and evidence:** Submit the process plan, annotated setup sequence and inspection checkpoints. Explain how build orientation or toolpath choice affects quality, and list the machine-specific risk assessment and operator approvals required before any physical production.

**Common error to avoid:** Treating a simulated toolpath as a safe machine program. Machine configuration, workholding, offsets, tool condition, collision checks and operator approval remain essential.

## Day 19: Quality engineering, reliability and lifecycle design

**Learning outcomes:** Use process capability and control-chart concepts; distinguish common and special causes; evaluate lifecycle impacts.

**Core study:** Quality engineering prevents defects through process understanding, measurement and feedback. Control charts monitor process behaviour; capability indices such as Cp and Cpk compare process spread and centring with specification limits under distributional assumptions. Lifecycle design considers extraction, manufacture, use, maintenance and end-of-life. Optimising one stage may shift burdens elsewhere.

**Worked example:** If specification width is 12 mm and process spread 6σ is 8 mm, Cp=1.5; Cpk also depends on process centring.

**Guided practice:** Interpret a control chart with a special-cause signal and recommend investigation rather than automatic adjustment.

**Independent work:** Compare two designs on reliability, maintainability, energy use, repairability and end-of-life; state data gaps.

**Check:** Does a high Cp guarantee a capable process?

**Self-check answer:** No. Cp ignores centring; Cpk accounts for distance to the nearest specification limit, and both rely on process stability and distribution assumptions.

**Study references:** NIST Engineering Statistics Handbook: https://www.itl.nist.gov/div898/handbook/; ASQ quality resources: https://asq.org/. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.

**Extended worked application — process capability and failure analysis:** Given a stable process with measured mean and standard deviation, calculate Cp and Cpk against stated specification limits and explain why capability indices are misleading if the process is unstable or the data are non-normal. Use a small FMEA to rank severity, occurrence and detectability, then propose a control that reduces a credible failure mode. **Validation:** Capability is a statement about a defined process and measurement system, not a guarantee for every future part. Link corrective action to evidence and re-measure after changes.

**Further practice and evidence:** Submit the capability calculation, FMEA table and proposed corrective action. State the stability evidence, sample size and measurement-system assumptions; do not use Cp or Cpk as a substitute for process control or root-cause analysis.

**Common error to avoid:** Interpreting capability indices before verifying statistical stability and measurement adequacy. Investigate special causes and distribution shape before making a release decision.

## Day 20: Integrated machine, thermal-fluid and instrumentation design

**Learning outcomes:** Integrate mechanics, thermodynamics, fluids, electrical systems, instrumentation, manufacturing and safety in a defensible design.

**Core study:** An engineering design must connect requirements to models, components, interfaces, verification and lifecycle constraints. A calculation is useful only when assumptions match operating conditions. Cross-domain trade-offs include efficiency versus mass, response versus stability, cost versus reliability and performance versus maintainability. Separate conceptual design from certified detailed design; regulated or safety-critical systems need qualified sign-off.

**Worked example:** A pump-and-motor selection must connect required flow and head to hydraulic power, motor efficiency, electrical supply, instrumentation, operating range and protection.

**Guided practice:** Build an interface diagram and verify dimensions, units, energy flow and control signals.

**Independent work:** Submit a 2,000-word engineering design dossier with requirements traceability, calculations, process plan, uncertainty, FMEA, lifecycle note and a five-minute design defence.

**Check:** What makes an integrated engineering proposal safe and verifiable rather than merely plausible?

**Self-check answer:** Traceable requirements, valid models, explicit assumptions, verified interfaces, risk controls, measurable acceptance tests and qualified review make it defensible.

**Study references:** NIST Engineering Statistics Handbook: https://www.itl.nist.gov/div898/handbook/; MIT OCW engineering dynamics: https://ocw.mit.edu/courses/2-003sc-engineering-dynamics-fall-2011/ and circuits: https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/; NPTEL thermodynamics: https://nptel.ac.in/courses/112/105/112105266 and fluid mechanics: https://nptel.ac.in/courses/112/105/112105171. Verify the assigned chapter or module, edition, local standards and reuse licence.

**Evidence:** Submit a calculation, labelled diagram or model, and a short statement of assumptions, safety boundary and limitations.


## Integrated capstone

Develop a conceptual machine or process-system proposal that integrates a mechanical subsystem, thermal or fluid process, electrical drive or instrumentation chain, and manufacturing route. Include requirements, system architecture, calculations, sensor plan, energy balance, tolerance/process plan, risk register, lifecycle considerations and verification tests. State what requires professional design review before real-world construction or operation.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Mechanics and machine design | 20% | Kinematics, dynamics, load paths and failure reasoning |
| Thermodynamics and fluids | 20% | Correct energy/flow models and operating assumptions |
| Electrical and instrumentation | 20% | Circuit, sensor, acquisition and uncertainty reasoning |
| Manufacturing and quality | 20% | Process selection, tolerances and verification |
| Safety, lifecycle and communication | 20% | Risk controls, sustainability and traceable design defence |

## Faculty release checklist

- Mechanical engineering faculty verify dynamics, vibration, machine elements and fatigue calculations.
- Thermofluids faculty verify energy balances, cycle assumptions and fluid models.
- Electrical/instrumentation faculty verify AC, power-electronic and measurement calculations.
- Manufacturing/quality faculty verify process selection, tolerance and capability methods.
- Safety officers review physical practicals; all hazardous work remains supervised and authorised.
- Check accessibility, free simulation/tool alternatives, current standards and item-level source licences.

## References and access notes

OpenStax University Physics supports mechanics, fluids and thermodynamics fundamentals. MIT OpenCourseWare and NPTEL provide engineering dynamics, thermodynamics, fluid mechanics, circuits and controls courses. NIST and ASQ resources support metrology and quality methods. SKF and NI resources are useful manufacturer/industry references, not neutral substitutes for peer-reviewed textbooks. Verify local standards and item-level licences before reuse.

**Extended worked application — integrated design verification:** Translate a brief into measurable requirements for a small machine subsystem, including load, speed, thermal limit, measurement accuracy, maintainability, cost and safety. Build a traceability matrix linking each requirement to a calculation, simulation, inspection or test evidence. Compare two design options using a transparent trade-off matrix and identify the assumptions most likely to change the decision. **Release gate:** A classroom model is not a certified design. State unresolved hazards, standards, specialist sign-offs and the limits of the available evidence before recommending any physical build.

**Further practice and evidence:** Submit the requirement-to-evidence matrix, option comparison and unresolved-risk register. Include a concise design review explaining which claims are supported by calculation, simulation or inspection and which still require specialist review or controlled testing.

**Common error to avoid:** Calling a design verified because one simulation converged. Verification requires requirement traceability, independent checks, sensitivity analysis and evidence appropriate to each failure consequence.
