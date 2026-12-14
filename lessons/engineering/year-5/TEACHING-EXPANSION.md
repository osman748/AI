# Engineering — Year 5: Control Systems, Automation, Electrical Machines and Power Systems
## Twenty-day faculty teaching expansion

**Programme level:** Advanced undergraduate, Year 5.  
**Status:** Nova-authored engineering teaching draft; not a professional engineering licence or approval to operate electrical or industrial equipment.  
**Expected workload:** 90–120 minutes per day, including modelling, simulation and design analysis.  
**Prerequisites:** Year 4 dynamics, thermofluids, circuits, instrumentation, numerical methods and engineering mathematics.

## Safety and professional boundaries

Use simulation, supplied data and paper design by default. Do not connect mains power, open switchgear, test transformers, operate rotating machinery, alter PLC/SCADA systems or access live operational technology without qualified supervision, approved facilities, lockout/tagout, risk assessment and authorisation. Functional-safety, protection, grid-connection and power-system designs require qualified professional and utility review. A model or simulation is not commissioning approval.

## Daily teaching sequence

## Day 01: Control-system modelling and transfer functions

**Learning outcomes:** Derive transfer functions for linear time-invariant systems; identify poles, zeros and assumptions.

**Core study:** A transfer function G(s)=Y(s)/U(s) describes a linear time-invariant system under zero initial conditions. Block diagrams represent signal flow and interconnection. Physical models begin with differential equations; simplification may omit nonlinearities, saturation, delay or parameter variation. Poles govern natural modes and zeros shape response.

**Worked example:** For a unity-gain first-order system τy′+y=Ku, G(s)=K/(τs+1); its pole is −1/τ.

**Guided practice:** Derive a transfer function for a mass-spring-damper system and check units.

**Independent work:** Compare a physical differential-equation model with a fitted transfer function and state where each is useful.

**Check:** Why does a transfer function assume zero initial conditions?

**Self-check answer:** It describes the input-output relation of the system's zero-state response; initial-condition response is handled separately.

**Study references:** MIT OCW 2.14 Analysis and Design of Feedback Control Systems: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 02: Time response, damping and performance specifications

**Learning outcomes:** Analyse transient response; relate damping ratio and natural frequency to overshoot and settling time.

**Core study:** Second-order response depends on natural frequency and damping ratio. For an underdamped standard system, overshoot and settling time can be approximated from ζ and ω_n. These formulae assume a standard second-order model; higher-order poles, zeros and delays alter the response. Performance specifications should reflect safety and process requirements, not aesthetic curve shape.

**Worked example:** A standard underdamped system with ζ=0.5 has a damped frequency ω_d=ω_n√(1−ζ²).

**Guided practice:** Estimate overshoot and settling time for a supplied second-order model.

**Independent work:** Compare two controller tunings and explain the trade-off between speed, overshoot and robustness.

**Check:** Does increasing bandwidth always improve control performance?

**Self-check answer:** No. It may amplify noise, reduce robustness, excite unmodelled dynamics or exceed actuator limits.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 03: Stability, Routh–Hurwitz and root locus

**Learning outcomes:** Assess continuous-time stability; apply Routh–Hurwitz; interpret root-locus movement as gain changes.

**Core study:** A continuous-time LTI system is asymptotically stable when all closed-loop poles lie in the open left half-plane. Routh–Hurwitz tests polynomial stability without explicitly solving roots, under its conditions. Root locus tracks closed-loop poles as a scalar gain varies. Stability margin and model uncertainty matter beyond binary stability.

**Worked example:** For a cubic characteristic polynomial, construct the Routh array and test first-column signs for right-half-plane roots.

**Guided practice:** Determine stability for a supplied characteristic polynomial.

**Independent work:** Use a root-locus sketch to identify a gain range and explain why the result is model-dependent.

**Check:** Why is a stable nominal model not necessarily robustly stable?

**Self-check answer:** Parameter uncertainty, delays and unmodelled dynamics can move poles or destabilise the real plant despite nominal stability.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 04: Frequency response, Bode plots and Nyquist stability

**Learning outcomes:** Interpret magnitude and phase; estimate gain/phase margins; explain Nyquist encirclement conditions.

**Core study:** Frequency response evaluates G(jω) across frequency. Bode plots show magnitude and phase; gain and phase margins measure distance to instability under specified loop assumptions. Nyquist criteria relate encirclements to open-loop right-half-plane poles. Frequency response can expose resonances and bandwidth limits but depends on linearisation and measurement quality.

**Worked example:** A pole at −a contributes a magnitude roll-off and phase lag that approach −20 dB/decade and −90° at high frequency.

**Guided practice:** Sketch an asymptotic Bode plot for a supplied transfer function.

**Independent work:** Interpret measured frequency-response data and identify sensor noise, saturation and nonlinearity limitations.

**Check:** Why can a controller with good low-frequency tracking still be unstable?

**Self-check answer:** High-frequency phase lag and loop gain can produce an unstable closed-loop condition; the full frequency response matters.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 05: PID control, tuning and anti-windup

**Learning outcomes:** Explain proportional, integral and derivative action; tune PID cautiously; address saturation and windup.

**Core study:** PID combines proportional error, integral accumulation and derivative prediction. Integral action can remove steady-state error but wind up when actuators saturate. Derivative action is noise-sensitive and often filtered. Tuning methods are model- and objective-dependent; commissioning must include constraints, disturbances and fail-safe behaviour.

**Worked example:** A saturated valve cannot deliver the requested flow; an unbounded integrator continues accumulating error and may cause a long recovery when saturation clears.

**Guided practice:** Simulate a PID response with actuator limits and compare with/without anti-windup.

**Independent work:** Prepare a tuning plan that includes safety limits, disturbances, sensor noise and manual fallback.

**Check:** Why can integral action worsen recovery after actuator saturation?

**Self-check answer:** The integrator accumulates error while the actuator cannot respond, causing excessive stored control action after saturation ends.

**Study references:** NPTEL Control Systems; MATLAB/Simulink PID documentation: https://www.mathworks.com/help/control/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 06: State-space models, controllability and observability

**Learning outcomes:** Construct state-space representations; test controllability and observability; relate state feedback to pole placement.

**Core study:** A state-space model x′=Ax+Bu, y=Cx+Du represents internal dynamics and inputs/outputs. Controllability asks whether inputs can move the state across the state space; observability asks whether internal state can be inferred from outputs. Rank tests apply to finite-dimensional LTI systems. Physical state selection affects model interpretation.

**Worked example:** For a two-state system, form the controllability matrix [B AB] and test rank two.

**Guided practice:** Convert a second-order differential equation into a state-space model.

**Independent work:** Explain why an unobservable state can complicate fault detection even if output tracking appears satisfactory.

**Check:** Why does full controllability not imply full observability?

**Self-check answer:** They are distinct properties: controllability concerns influence through inputs, observability concerns inference from outputs.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 07: Digital control, sampling and discrete-time stability

**Learning outcomes:** Discretise a continuous system; explain zero-order hold and aliasing; assess discrete-time poles.

**Core study:** Digital controllers sample signals and compute control actions at discrete times. Sampling and hold introduce delay and quantisation. The z-transform represents discrete-time dynamics; stability requires poles inside the unit circle for a causal finite-dimensional LTI system. Sampling frequency must account for bandwidth, delay and noise, not just Nyquist in isolation.

**Worked example:** A continuous pole maps to z=e^(sT) under exact sampling; its magnitude depends on the sampling interval T.

**Guided practice:** Discretise a first-order system using a stated method and compare pole locations.

**Independent work:** Choose a sampling interval for a control loop and justify computational, sensor and actuator constraints.

**Check:** Why does a continuous-time stable pole map inside the unit circle under exact sampling?

**Self-check answer:** For Re(s)<0 and T>0, |e^(sT)|=e^(Re(s)T)<1.

**Study references:** MIT OCW 2.14; NPTEL digital control courses: https://nptel.ac.in/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 08: Nonlinear systems, linearisation and robustness

**Learning outcomes:** Explain operating-point linearisation; identify saturation, hysteresis and limit cycles; assess model validity.

**Core study:** Many engineering systems are nonlinear. Linearisation approximates dynamics near an operating point using a Jacobian; the approximation is local. Saturation, dead zones, backlash and friction can dominate outside that region. Robust control asks whether performance and stability persist under uncertainty and disturbances. A linear controller should be tested across the intended operating envelope.

**Worked example:** Linearise a nonlinear pendulum about small angle; sinθ≈θ is valid only near the upright/downward equilibrium as specified.

**Guided practice:** Derive a small-signal model and compare it with the nonlinear equation at increasing amplitudes.

**Independent work:** Prepare a robustness checklist for parameter variation, disturbances, delays and actuator constraints.

**Check:** Does a stable linearised model guarantee global stability of the nonlinear plant?

**Self-check answer:** No. Linearisation is local; global behaviour may include other equilibria, saturation, limit cycles or large-amplitude instability.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 09: Sensors, actuators and industrial automation architecture

**Learning outcomes:** Design a control instrumentation chain; compare sensors and actuators; explain PLC and SCADA roles.

**Core study:** Industrial automation links sensors, controllers, actuators, networks, safety systems and operator interfaces. PLCs execute deterministic logic; SCADA supervises distributed processes; DCS architectures coordinate plant-wide control. Functional safety is distinct from ordinary process control. Device selection must consider range, accuracy, response, environment, maintainability and cybersecurity.

**Worked example:** A tank-level loop includes level transmitter, controller, control valve, pump interlocks and independent high-high protection.

**Guided practice:** Draw an I/O list and signal flow for a tank or conveyor system.

**Independent work:** Analyse a control architecture for failure modes, network segmentation and manual fallback.

**Check:** Why should a safety instrumented function not rely solely on the ordinary control loop?

**Self-check answer:** Independent safety layers reduce common-cause failure and provide protection if the basic control system fails.

**Study references:** ISA automation resources: https://www.isa.org/; IEC functional safety overview: https://www.iec.ch/functional-safety. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 10: Industrial networks, real-time systems and cybersecurity

**Learning outcomes:** Explain fieldbus and industrial Ethernet concepts; assess latency, determinism and OT security risks.

**Core study:** Operational technology networks support control and monitoring with timing, availability and safety constraints. Protocols and architectures vary; deterministic performance depends on network design, traffic and device behaviour. OT security prioritises safety and availability alongside confidentiality. Segmentation, asset inventory, controlled remote access, patch planning and incident response are essential.

**Worked example:** A delayed control packet may be more consequential in a fast motion-control loop than in a slow environmental monitoring system.

**Guided practice:** Compare two industrial network designs using latency, redundancy, security and maintenance criteria.

**Independent work:** Prepare an OT threat model for a small production facility without exposing real credentials or control interfaces.

**Check:** Why is patching an OT device not always an immediate or risk-free action?

**Self-check answer:** Compatibility, downtime, safety validation and operational dependencies require testing and change control; compensating controls may be needed.

**Study references:** NIST SP 800-82 OT Security: https://csrc.nist.gov/pubs/sp/800/82/r3/final; CISA ICS: https://www.cisa.gov/topics/industrial-control-systems. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 11: Electrical machines: magnetic circuits and transformers

**Learning outcomes:** Explain magnetic flux, reluctance and induction; calculate ideal transformer ratios and losses.

**Core study:** Electrical machines convert energy through electromagnetic fields. Magnetic circuits use flux and reluctance analogies but saturation and leakage make real systems nonlinear. Ideal transformer voltage ratio follows turns ratio; current ratio is inverse under ideal power conservation. Copper, core, leakage and stray losses reduce efficiency.

**Worked example:** A 500-turn primary and 100-turn secondary ideal transformer has voltage ratio 5:1; a 230 V primary gives 46 V secondary.

**Guided practice:** Calculate turns ratio, current and ideal apparent power for a supplied transformer.

**Independent work:** Prepare a transformer loss and temperature-risk note using manufacturer data rather than assumed ratings.

**Check:** Why does a real transformer draw magnetising current even with no load?

**Self-check answer:** The core requires magnetising flux; hysteresis and eddy-current losses also draw real power at no load.

**Study references:** OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2; NPTEL Electrical Machines: https://nptel.ac.in/courses/108/105/108105017. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 12: DC and induction machines: torque, speed and equivalent circuits

**Learning outcomes:** Interpret DC-machine and induction-motor models; relate torque, slip and operating point.

**Core study:** DC machines use commutation and armature interaction; induction motors develop rotor currents through slip between rotating field and rotor. Equivalent circuits support performance estimates but depend on parameter identification. Starting current, torque-speed curves, thermal limits and load duty affect selection. VFD operation changes frequency and voltage and must respect motor insulation and cooling limits.

**Worked example:** For a four-pole, 50 Hz induction motor, synchronous speed is 1500 rpm; at 4% slip, rotor speed is 1440 rpm.

**Guided practice:** Calculate synchronous speed and slip from supplied motor data.

**Independent work:** Compare direct-on-line and variable-frequency starting at a conceptual level, including supply and mechanical constraints.

**Check:** Why is rotor speed below synchronous speed in motoring operation of an induction motor?

**Self-check answer:** A non-zero slip is required to induce rotor currents and produce electromagnetic torque.

**Study references:** NPTEL Electrical Machines: https://nptel.ac.in/courses/108/105/108105017. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 13: Synchronous machines and grid-connected generation

**Learning outcomes:** Explain synchronous speed, excitation and power-angle relation; identify generator and motor operating modes.

**Core study:** Synchronous machines operate with rotor speed locked to electrical frequency under steady synchronism. Excitation affects reactive power and voltage behaviour. Stability depends on torque-angle characteristics, grid conditions and disturbances. Grid connection requires synchronisation checks for voltage magnitude, frequency, phase sequence and phase angle; practical operations require authorised procedures.

**Worked example:** A 6-pole synchronous generator on a 50 Hz grid has synchronous speed 1000 rpm.

**Guided practice:** Calculate synchronous speed for a pole count and grid frequency.

**Independent work:** Explain why closing a breaker with phase mismatch can cause severe electrical and mechanical stress.

**Check:** Why must voltage, frequency and phase be matched before synchronising a generator?

**Self-check answer:** Mismatch causes large transient currents and torque, risking equipment damage and grid disturbance.

**Study references:** NPTEL Electrical Machines; IEEE PES resources: https://www.ieee-pes.org/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 14: Power electronics and motor-drive control

**Learning outcomes:** Analyse rectifiers, inverters and PWM; explain switching losses, harmonics and drive constraints.

**Core study:** Power converters control voltage, current and frequency using semiconductor switches. PWM shapes average output but introduces harmonics and switching losses. Motor drives coordinate converter, motor, sensor and controller. Thermal design, protection, electromagnetic compatibility and fault response are central. Ideal converter equations require assumptions about conduction mode and losses.

**Worked example:** An ideal three-phase inverter uses PWM to synthesise a variable-frequency output; switching frequency and modulation index affect ripple and harmonics.

**Guided practice:** Interpret a simplified PWM waveform and estimate average voltage.

**Independent work:** Compare two drive architectures for a pump, identifying efficiency, harmonic and maintenance trade-offs.

**Check:** Why does increasing switching frequency not provide a free improvement in drive performance?

**Self-check answer:** It can reduce current ripple but raises switching losses, thermal stress, EMI and control requirements.

**Study references:** NPTEL Power Electronics: https://nptel.ac.in/courses/108/105/108105066; IEEE PES. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 15: Power-system modelling, per-unit analysis and load flow

**Learning outcomes:** Use per-unit quantities; interpret bus and line models; explain load-flow balance and voltage constraints.

**Core study:** Power systems combine generators, transformers, lines and loads. Per-unit normalisation simplifies calculations across voltage levels when bases are consistent. Load-flow analysis solves nonlinear active/reactive power balance at buses. Slack, PV and PQ bus types encode different operating specifications. Results depend on network topology, line parameters and operating assumptions.

**Worked example:** Convert a three-phase voltage and impedance to per-unit on a stated MVA and kV base, checking base consistency.

**Guided practice:** Classify bus types and interpret a simple load-flow table.

**Independent work:** Explain why voltage magnitude and reactive-power constraints matter for secure operation.

**Check:** Why must per-unit bases be transformed consistently across a transformer?

**Self-check answer:** The same physical impedance has different per-unit values under different bases; consistent voltage and power bases preserve correct network relationships.

**Study references:** NPTEL Power System Analysis: https://nptel.ac.in/courses/108/105/108105104; IEEE PES. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 16: Protection, fault analysis and power-system reliability

**Learning outcomes:** Explain symmetrical components; estimate simple fault levels; distinguish protection coordination from equipment ratings.

**Core study:** Power-system protection detects abnormal conditions and isolates affected sections. Symmetrical components decompose unbalanced three-phase quantities into sequence components. Fault analysis estimates currents and voltages for equipment selection and relay settings. Coordination balances sensitivity, selectivity, speed and backup. Real settings require verified network models and utility standards.

**Worked example:** A three-phase bolted fault estimate uses Thevenin equivalent impedance at the fault point; identify the assumptions and base values.

**Guided practice:** Calculate a simple per-unit three-phase fault current from a supplied equivalent impedance.

**Independent work:** Prepare a protection-coordination concept map and identify what requires a licensed engineer and utility approval.

**Check:** Why is the highest possible fault current not the only protection-design concern?

**Self-check answer:** Protection must also detect low-level faults, coordinate selectivity, account for transient behaviour and ensure backup without unsafe nuisance trips.

**Study references:** NPTEL Power System Analysis; IEC standards overview: https://www.iec.ch/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 17: Renewable integration, storage and grid-forming control

**Learning outcomes:** Compare inverter-based and synchronous generation; explain variability, storage and grid-support functions.

**Core study:** Renewable integration changes system inertia, fault response, voltage control and dispatch. Inverter-based resources can provide grid support through control but behaviour depends on grid-following or grid-forming design and grid strength. Storage shifts energy across time but introduces efficiency, degradation, safety and lifecycle trade-offs. Planning must consider network constraints and demand patterns.

**Worked example:** A battery with 1 MWh usable energy discharging at 250 kW has an ideal four-hour duration before losses and reserve constraints.

**Guided practice:** Calculate round-trip efficiency and usable storage from supplied data.

**Independent work:** Compare solar-plus-storage options for a community microgrid, including reliability, tariff, maintenance and end-of-life.

**Check:** Does installing more renewable capacity automatically guarantee reliable electricity supply?

**Self-check answer:** Reliability depends on variability, storage, networks, dispatchable resources, demand response, forecasting and system controls.

**Study references:** IEA grid integration: https://www.iea.org/topics/electricity-grids; NREL storage resources: https://www.nrel.gov/grid/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.

## Day 18: Functional safety, reliability and engineering assurance

**Learning outcomes:** Distinguish safety integrity from ordinary control performance; explain hazard analysis, fail-safe states and lifecycle assurance.

**Core study:** Functional safety reduces risk from hazardous failures through defined safety functions, lifecycle processes and independent verification. Hazard identification, risk estimation, safety requirements, architecture, proof testing and change management must be documented. Reliability is not identical to safety: a highly available system can still fail dangerously. Safety integrity claims require standards-based analysis and qualified assessment; a classroom exercise cannot certify a safety function.

**Worked example:** A conveyor emergency-stop function is analysed by identifying hazards, required safe state, stopping-time assumptions, sensing and actuation faults, reset behaviour and independent test evidence.

**Guided practice:** Create a hazard log and bow-tie diagram for a conceptual motor-drive system.

**Independent work:** Draft a safety-requirements traceability table with hazards, causes, protective functions, verification method and residual risk.

**Check:** Does a low component failure rate alone prove that a safety function is adequate?

**Self-check answer:** No. Architecture, diagnostic coverage, common-cause failures, proof testing, systematic faults and lifecycle controls also matter.

**Study references:** IEC functional safety overview: https://www.iec.ch/functional-safety; HSE functional safety guidance: https://www.hse.gov.uk/eci/functional.htm; NIST SP 800-82: https://csrc.nist.gov/pubs/sp/800/82/r3/final.

**Evidence:** Submit a hazard log, safety-function concept and a statement of what requires independent professional assessment.

## Day 19: Power quality, harmonics and electromagnetic compatibility

**Learning outcomes:** Interpret power-quality disturbances; explain harmonics, voltage sag and flicker; identify mitigation options and measurement requirements.

**Core study:** Power quality describes voltage and current characteristics that affect equipment operation. Nonlinear loads draw harmonic currents; voltage distortion depends on network impedance and interacting sources. Voltage sags, swells, transients, unbalance and flicker have different causes and remedies. Electromagnetic compatibility requires equipment to function in its environment without causing unacceptable interference. Measurement requires appropriate bandwidth, aggregation and standards-based definitions.

**Worked example:** A nonlinear rectifier draws a fundamental current plus harmonic components. Total harmonic distortion is the root-sum-square of harmonic magnitudes divided by the fundamental, expressed as a percentage; state whether current or voltage THD is reported.

**Guided practice:** Calculate THD from a supplied harmonic spectrum and identify which harmonics dominate.

**Independent work:** Prepare a power-quality survey plan for a small facility, specifying measurement points, instrument class, time window and likely mitigation options.

**Check:** Does reducing one harmonic always improve overall power quality?

**Self-check answer:** Not necessarily. Filters can interact with network impedance and create resonance; assess the full spectrum, system configuration and operating conditions.

**Study references:** IEEE Power & Energy Society: https://www.ieee-pes.org/; IEC electromagnetic compatibility: https://www.iec.ch/electromagnetic-compatibility; NREL grid resources: https://www.nrel.gov/grid/.

**Evidence:** Submit a THD calculation, measurement plan and mitigation trade-off note.

## Day 20: Integrated control and power-systems engineering investigation

**Learning outcomes:** Integrate feedback control, automation, electrical machines and grid constraints; defend a safe, verifiable design.

**Core study:** An integrated engineering proposal connects process requirements to plant models, sensors, actuators, control logic, machine selection, electrical supply, protection and maintenance. Stability, power quality, safety and cybersecurity interact. A credible design states operating envelope, failure modes, acceptance tests and professional sign-off requirements. Simulation is not commissioning or certification.

**Worked example:** A variable-speed pump proposal must connect flow demand, pump curve, motor torque, converter ratings, control bandwidth, protection and energy use.

**Guided practice:** Build a system block diagram and requirements traceability table for a pump or microgrid subsystem.

**Independent work:** Submit a 2,000-word design dossier with models, controller, machine choice, protection concept, risk register, test plan and five-minute defence.

**Check:** What makes an integrated automation/power design verifiable and safe?

**Self-check answer:** Traceable requirements, valid models, independently checked protection, explicit failure modes, measurable acceptance criteria and qualified engineering review.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108/106/108106098 and Electrical Machines: https://nptel.ac.in/courses/108/105/108105017; NIST SP 800-82: https://csrc.nist.gov/pubs/sp/800/82/r3/final; IEEE PES: https://www.ieee-pes.org/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.


## Integrated capstone

Design a conceptual automated energy or process subsystem, such as a variable-speed pump, conveyor, microgrid controller or generator interface. Include system model, control architecture, sensors and actuators, machine/converter selection, protection concept, OT security, risk register, verification tests and lifecycle note. State which elements require licensed professional design, utility approval and supervised commissioning.

## Assessment rubric

| Criterion | Weight | Evidence |
|---|---:|---|
| Control theory and modelling | 20% | Transfer functions, stability and state-space |
| Automation and instrumentation | 20% | Sensors, PLC/SCADA architecture and OT security |
| Electrical machines and drives | 20% | Transformer, motor and converter reasoning |
| Power systems and protection | 20% | Load flow, fault and grid-integration analysis |
| Safety, verification and communication | 20% | Risk, acceptance tests and defensible design |

## Faculty release checklist

- Control faculty verify stability, tuning, state-space and discrete-time examples.
- Electrical-machine faculty verify transformer, induction and synchronous-machine calculations.
- Power-system faculty verify per-unit, load-flow, fault and protection material.
- OT cybersecurity and functional-safety specialists review automation and network content.
- Confirm local grid codes, standards, utility procedures and licensed-practice boundaries.
- Ensure free simulation tools and accessible alternatives.

## References and access notes

MIT OpenCourseWare 2.14 supports feedback control. NPTEL provides control, electrical machines, power electronics and power-system courses. NIST SP 800-82 and CISA ICS resources support OT security. IEEE PES, IEC and ISA provide professional references; standards access and reuse terms vary. Verify current local grid codes and item-level licences before use.
