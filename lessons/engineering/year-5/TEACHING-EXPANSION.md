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

**Study references:** MIT OCW 2.14 Analysis and Design of Feedback Control Systems: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Derive transfer functions from physical differential equations and state zero-initial-condition and LTI assumptions. Relate poles and zeros to modes, response and internal dynamics. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a mass-spring-damper system, derive Ms²+Cs+K as the denominator and interpret each coefficient dimensionally. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Model a motor or thermal plant from a first-principles balance, then compare the result with a measured step response. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Linear models omit saturation, friction, delay and parameter drift unless explicitly represented; document the operating region. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 02: Time response, damping and performance specifications

**Learning outcomes:** Analyse transient response; relate damping ratio and natural frequency to overshoot and settling time.

**Core study:** Second-order response depends on natural frequency and damping ratio. For an underdamped standard system, overshoot and settling time can be approximated from ζ and ω_n. These formulae assume a standard second-order model; higher-order poles, zeros and delays alter the response. Performance specifications should reflect safety and process requirements, not aesthetic curve shape.

**Worked example:** A standard underdamped system with ζ=0.5 has a damped frequency ω_d=ω_n√(1−ζ²).

**Guided practice:** Estimate overshoot and settling time for a supplied second-order model.

**Independent work:** Compare two controller tunings and explain the trade-off between speed, overshoot and robustness.

**Check:** Does increasing bandwidth always improve control performance?

**Self-check answer:** No. It may amplify noise, reduce robustness, excite unmodelled dynamics or exceed actuator limits.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Relate damping ratio and natural frequency to overshoot, settling time and rise time for standard second-order systems. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Use the underdamped step-response formula to estimate overshoot and settling time, then compare with a simulated response. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Sweep damping ratio in a control simulation and record the trade-off between speed, overshoot and actuator demand. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Performance formulas assume a standard model; higher-order poles, zeros and delays can materially change the response. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 03: Stability, Routh–Hurwitz and root locus

**Learning outcomes:** Assess continuous-time stability; apply Routh–Hurwitz; interpret root-locus movement as gain changes.

**Core study:** A continuous-time LTI system is asymptotically stable when all closed-loop poles lie in the open left half-plane. Routh–Hurwitz tests polynomial stability without explicitly solving roots, under its conditions. Root locus tracks closed-loop poles as a scalar gain varies. Stability margin and model uncertainty matter beyond binary stability.

**Worked example:** For a cubic characteristic polynomial, construct the Routh array and test first-column signs for right-half-plane roots.

**Guided practice:** Determine stability for a supplied characteristic polynomial.

**Independent work:** Use a root-locus sketch to identify a gain range and explain why the result is model-dependent.

**Check:** Why is a stable nominal model not necessarily robustly stable?

**Self-check answer:** Parameter uncertainty, delays and unmodelled dynamics can move poles or destabilise the real plant despite nominal stability.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Use characteristic equations and Routh arrays to test continuous-time stability, then interpret root-locus movement as gain varies. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Construct a Routh table for a cubic polynomial and identify coefficient conditions for stability and sign changes. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare Routh conclusions with computed roots across a gain sweep; include a marginal-stability case. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Check special zero rows and zero first-column elements carefully; numerical root estimates should not replace symbolic conditions. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 04: Frequency response, Bode plots and Nyquist stability

**Learning outcomes:** Interpret magnitude and phase; estimate gain/phase margins; explain Nyquist encirclement conditions.

**Core study:** Frequency response evaluates G(jω) across frequency. Bode plots show magnitude and phase; gain and phase margins measure distance to instability under specified loop assumptions. Nyquist criteria relate encirclements to open-loop right-half-plane poles. Frequency response can expose resonances and bandwidth limits but depends on linearisation and measurement quality.

**Worked example:** A pole at −a contributes a magnitude roll-off and phase lag that approach −20 dB/decade and −90° at high frequency.

**Guided practice:** Sketch an asymptotic Bode plot for a supplied transfer function.

**Independent work:** Interpret measured frequency-response data and identify sensor noise, saturation and nonlinearity limitations.

**Check:** Why can a controller with good low-frequency tracking still be unstable?

**Self-check answer:** High-frequency phase lag and loop gain can produce an unstable closed-loop condition; the full frequency response matters.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://ocw.mit.edu/search/?q=frequency%20response%20control — MIT OpenCourseWare — frequency-response and feedback-control materials. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Relate frequency-response magnitude/phase to closed-loop stability margins and Nyquist encirclement. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Sketch Bode asymptotes for a plant with an integrator and a real pole, then estimate crossover and phase margin. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use a control package to compare Bode and Nyquist plots for the same model and perturb uncertain parameters. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Margins depend on loop definition, delays and modelling uncertainty; a nominally stable design may be fragile. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 05: PID control, tuning and anti-windup

**Learning outcomes:** Explain proportional, integral and derivative action; tune PID cautiously; address saturation and windup.

**Core study:** PID combines proportional error, integral accumulation and derivative prediction. Integral action can remove steady-state error but wind up when actuators saturate. Derivative action is noise-sensitive and often filtered. Tuning methods are model- and objective-dependent; commissioning must include constraints, disturbances and fail-safe behaviour.

**Worked example:** A saturated valve cannot deliver the requested flow; an unbounded integrator continues accumulating error and may cause a long recovery when saturation clears.

**Guided practice:** Simulate a PID response with actuator limits and compare with/without anti-windup.

**Independent work:** Prepare a tuning plan that includes safety limits, disturbances, sensor noise and manual fallback.

**Check:** Why can integral action worsen recovery after actuator saturation?

**Self-check answer:** The integrator accumulates error while the actuator cannot respond, causing excessive stored control action after saturation ends.

**Study references:** NPTEL Control Systems; MATLAB/Simulink PID documentation: https://www.mathworks.com/help/control/. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://nptel.ac.in/courses?search=PID%20control — NPTEL — PID control and controller-tuning course materials. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Derive the parallel PID law and explain derivative filtering, integral windup and bumpless transfer. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a first-order plant, compare proportional-only and PI responses; identify steady-state error and overshoot trade-offs. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Tune a PID loop under actuator saturation and compare anti-windup strategies using a simulated load disturbance. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Tuning rules are starting points, not guarantees; test robustness, actuator limits, sensor noise and safe operating constraints. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 06: State-space models, controllability and observability

**Learning outcomes:** Construct state-space representations; test controllability and observability; relate state feedback to pole placement.

**Core study:** A state-space model x′=Ax+Bu, y=Cx+Du represents internal dynamics and inputs/outputs. Controllability asks whether inputs can move the state across the state space; observability asks whether internal state can be inferred from outputs. Rank tests apply to finite-dimensional LTI systems. Physical state selection affects model interpretation.

**Worked example:** For a two-state system, form the controllability matrix [B AB] and test rank two.

**Guided practice:** Convert a second-order differential equation into a state-space model.

**Independent work:** Explain why an unobservable state can complicate fault detection even if output tracking appears satisfactory.

**Check:** Why does full controllability not imply full observability?

**Self-check answer:** They are distinct properties: controllability concerns influence through inputs, observability concerns inference from outputs.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Convert a set of differential equations to state space and distinguish controllability from observability. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Construct A, B, C and D matrices for a two-state physical model and evaluate rank of controllability/observability matrices. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Use state-feedback and an observer in a simulation; compare estimated and actual state under sensor noise. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
State choice is not unique; numerical rank can be sensitive to scaling and conditioning. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 07: Digital control, sampling and discrete-time stability

**Learning outcomes:** Discretise a continuous system; explain zero-order hold and aliasing; assess discrete-time poles.

**Core study:** Digital controllers sample signals and compute control actions at discrete times. Sampling and hold introduce delay and quantisation. The z-transform represents discrete-time dynamics; stability requires poles inside the unit circle for a causal finite-dimensional LTI system. Sampling frequency must account for bandwidth, delay and noise, not just Nyquist in isolation.

**Worked example:** A continuous pole maps to z=e^(sT) under exact sampling; its magnitude depends on the sampling interval T.

**Guided practice:** Discretise a first-order system using a stated method and compare pole locations.

**Independent work:** Choose a sampling interval for a control loop and justify computational, sensor and actuator constraints.

**Check:** Why does a continuous-time stable pole map inside the unit circle under exact sampling?

**Self-check answer:** For Re(s)<0 and T>0, |e^(sT)|=e^(Re(s)T)<1.

**Study references:** MIT OCW 2.14; NPTEL digital control courses: https://nptel.ac.in/. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://nptel.ac.in/courses?search=digital%20control — NPTEL — digital control and sampled-data systems. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Derive a zero-order-hold discrete model and explain sampling, aliasing and z-plane stability. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Discretise a first-order plant for a stated sample interval and compare discrete poles with the continuous pole mapping. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Vary sample period and inspect tracking, quantisation and computational delay in a simulated controller. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Sampling faster is not always sufficient; anti-alias filtering, jitter, latency and actuator update timing matter. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 08: Nonlinear systems, linearisation and robustness

**Learning outcomes:** Explain operating-point linearisation; identify saturation, hysteresis and limit cycles; assess model validity.

**Core study:** Many engineering systems are nonlinear. Linearisation approximates dynamics near an operating point using a Jacobian; the approximation is local. Saturation, dead zones, backlash and friction can dominate outside that region. Robust control asks whether performance and stability persist under uncertainty and disturbances. A linear controller should be tested across the intended operating envelope.

**Worked example:** Linearise a nonlinear pendulum about small angle; sinθ≈θ is valid only near the upright/downward equilibrium as specified.

**Guided practice:** Derive a small-signal model and compare it with the nonlinear equation at increasing amplitudes.

**Independent work:** Prepare a robustness checklist for parameter variation, disturbances, delays and actuator constraints.

**Check:** Does a stable linearised model guarantee global stability of the nonlinear plant?

**Self-check answer:** No. Linearisation is local; global behaviour may include other equilibria, saturation, limit cycles or large-amplitude instability.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Linearise nonlinear dynamics around an equilibrium using a Jacobian and identify the local nature of the approximation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For a nonlinear pendulum, linearise sin(theta) near theta=0 and state the angular range where the approximation is useful. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare nonlinear and linear simulations for small and large initial conditions; identify where predictions diverge. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Local stability does not imply global stability; saturation, hysteresis and unmodelled modes can alter behaviour. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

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
**Extended lecture and derivation:**
Relate sensor range, accuracy, resolution, bandwidth and calibration to actuator sizing and control-loop performance. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Propagate a sensor measurement uncertainty through a simple feedback calculation and estimate its effect on output accuracy. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Design a sensor-actuator selection table for an industrial process, including environment, maintenance and fail-safe state. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A datasheet's nominal accuracy may exclude installation, temperature, ageing and calibration effects. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 10: Industrial networks, real-time systems and cybersecurity

**Learning outcomes:** Explain fieldbus and industrial Ethernet concepts; assess latency, determinism and OT security risks.

**Core study:** Operational technology networks support control and monitoring with timing, availability and safety constraints. Protocols and architectures vary; deterministic performance depends on network design, traffic and device behaviour. OT security prioritises safety and availability alongside confidentiality. Segmentation, asset inventory, controlled remote access, patch planning and incident response are essential.

**Worked example:** A delayed control packet may be more consequential in a fast motion-control loop than in a slow environmental monitoring system.

**Guided practice:** Compare two industrial network designs using latency, redundancy, security and maintenance criteria.

**Independent work:** Prepare an OT threat model for a small production facility without exposing real credentials or control interfaces.

**Check:** Why is patching an OT device not always an immediate or risk-free action?

**Self-check answer:** Compatibility, downtime, safety validation and operational dependencies require testing and change control; compensating controls may be needed.

**Study references:** NIST SP 800-82 OT Security: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf; CISA ICS: https://www.cisa.gov/topics/industrial-control-systems. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Compare fieldbus, industrial Ethernet and time-sensitive networking at the level of determinism, topology and threat surface. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Estimate worst-case communication delay for a periodic control message and identify the consequences of jitter. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Create a segmented OT network diagram with asset inventory, trust boundaries, remote-access controls and recovery plan. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Safety-critical control networks need defence in depth; do not connect teaching PLCs or lab devices to production systems. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 11: Electrical machines: magnetic circuits and transformers

**Learning outcomes:** Explain magnetic flux, reluctance and induction; calculate ideal transformer ratios and losses.

**Core study:** Electrical machines convert energy through electromagnetic fields. Magnetic circuits use flux and reluctance analogies but saturation and leakage make real systems nonlinear. Ideal transformer voltage ratio follows turns ratio; current ratio is inverse under ideal power conservation. Copper, core, leakage and stray losses reduce efficiency.

**Worked example:** A 500-turn primary and 100-turn secondary ideal transformer has voltage ratio 5:1; a 230 V primary gives 46 V secondary.

**Guided practice:** Calculate turns ratio, current and ideal apparent power for a supplied transformer.

**Independent work:** Prepare a transformer loss and temperature-risk note using manufacturer data rather than assumed ratings.

**Check:** Why does a real transformer draw magnetising current even with no load?

**Self-check answer:** The core requires magnetising flux; hysteresis and eddy-current losses also draw real power at no load.

**Study references:** OpenStax University Physics Volume 2: https://openstax.org/details/books/university-physics-volume-2; NPTEL Electrical Machines: https://nptel.ac.in/courses/108105017. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Use magnetic-circuit reluctance and flux continuity to understand transformer action and equivalent-circuit parameters. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Derive the ideal transformer voltage/current ratios and identify how winding resistance, leakage reactance and core loss change the model. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Perform a safe low-voltage transformer calculation and compare ideal and equivalent-circuit predictions. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Real cores saturate and heat; practical laboratory work requires isolation, current limits and qualified supervision. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 12: DC and induction machines: torque, speed and equivalent circuits

**Learning outcomes:** Interpret DC-machine and induction-motor models; relate torque, slip and operating point.

**Core study:** DC machines use commutation and armature interaction; induction motors develop rotor currents through slip between rotating field and rotor. Equivalent circuits support performance estimates but depend on parameter identification. Starting current, torque-speed curves, thermal limits and load duty affect selection. VFD operation changes frequency and voltage and must respect motor insulation and cooling limits.

**Worked example:** For a four-pole, 50 Hz induction motor, synchronous speed is 1500 rpm; at 4% slip, rotor speed is 1440 rpm.

**Guided practice:** Calculate synchronous speed and slip from supplied motor data.

**Independent work:** Compare direct-on-line and variable-frequency starting at a conceptual level, including supply and mechanical constraints.

**Check:** Why is rotor speed below synchronous speed in motoring operation of an induction motor?

**Self-check answer:** A non-zero slip is required to induce rotor currents and produce electromagnetic torque.

**Study references:** NPTEL Electrical Machines: https://nptel.ac.in/courses/108105017. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Introduction_to_Electric_Power_Systems_(Kirtley) — Engineering LibreTexts — electrical-machine teaching chapters; verify chapter authorship and edition. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Relate torque production, slip, back EMF and equivalent circuits to DC and induction-machine operating points. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
For an induction motor, calculate synchronous speed and slip from pole count and supply frequency; explain torque implications. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Compare torque-speed curves under load and identify starting-current and thermal constraints. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Use nameplate data and local supply frequency correctly; do not infer safe operating limits from ideal equations alone. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 13: Synchronous machines and grid-connected generation

**Learning outcomes:** Explain synchronous speed, excitation and power-angle relation; identify generator and motor operating modes.

**Core study:** Synchronous machines operate with rotor speed locked to electrical frequency under steady synchronism. Excitation affects reactive power and voltage behaviour. Stability depends on torque-angle characteristics, grid conditions and disturbances. Grid connection requires synchronisation checks for voltage magnitude, frequency, phase sequence and phase angle; practical operations require authorised procedures.

**Worked example:** A 6-pole synchronous generator on a 50 Hz grid has synchronous speed 1000 rpm.

**Guided practice:** Calculate synchronous speed for a pole count and grid frequency.

**Independent work:** Explain why closing a breaker with phase mismatch can cause severe electrical and mechanical stress.

**Check:** Why must voltage, frequency and phase be matched before synchronising a generator?

**Self-check answer:** Mismatch causes large transient currents and torque, risking equipment damage and grid disturbance.

**Study references:** NPTEL Electrical Machines; IEEE PES resources: https://www.ieee-pes.org/. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electro-Optics/Introduction_to_Electric_Power_Systems_(Kirtley) — Engineering LibreTexts — synchronous-machine concepts and worked examples. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Explain synchronous speed, excitation, power angle and reactive-power control in synchronous machines. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Use the power-angle relation for a simplified cylindrical-rotor model and identify the assumptions behind it. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Analyse a generator operating point and discuss excitation, stability margin and grid synchronisation conditions. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Grid connection requires synchronism, protection coordination and utility approval; a classroom model is not a commissioning procedure. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 14: Power electronics and motor-drive control

**Learning outcomes:** Analyse rectifiers, inverters and PWM; explain switching losses, harmonics and drive constraints.

**Core study:** Power converters control voltage, current and frequency using semiconductor switches. PWM shapes average output but introduces harmonics and switching losses. Motor drives coordinate converter, motor, sensor and controller. Thermal design, protection, electromagnetic compatibility and fault response are central. Ideal converter equations require assumptions about conduction mode and losses.

**Worked example:** An ideal three-phase inverter uses PWM to synthesise a variable-frequency output; switching frequency and modulation index affect ripple and harmonics.

**Guided practice:** Interpret a simplified PWM waveform and estimate average voltage.

**Independent work:** Compare two drive architectures for a pump, identifying efficiency, harmonic and maintenance trade-offs.

**Check:** Why does increasing switching frequency not provide a free improvement in drive performance?

**Self-check answer:** It can reduce current ripple but raises switching losses, thermal stress, EMI and control requirements.

**Study references:** NPTEL Power Electronics: https://nptel.ac.in/courses/108105066; IEEE PES. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://ocw.mit.edu/search/?q=power%20electronics — MIT OpenCourseWare — power-electronics and motor-drive resources. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Analyse rectifiers, DC-DC converters and inverters using switching states, average models and modulation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Derive the ideal buck-converter output relation and identify continuous-conduction assumptions. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate switching ripple and efficiency trade-offs; compare an averaged model with a switching model. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Semiconductor switching introduces losses, EMI and thermal stress; practical hardware work requires rated components and safe isolation. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 15: Power-system modelling, per-unit analysis and load flow

**Learning outcomes:** Use per-unit quantities; interpret bus and line models; explain load-flow balance and voltage constraints.

**Core study:** Power systems combine generators, transformers, lines and loads. Per-unit normalisation simplifies calculations across voltage levels when bases are consistent. Load-flow analysis solves nonlinear active/reactive power balance at buses. Slack, PV and PQ bus types encode different operating specifications. Results depend on network topology, line parameters and operating assumptions.

**Worked example:** Convert a three-phase voltage and impedance to per-unit on a stated MVA and kV base, checking base consistency.

**Guided practice:** Classify bus types and interpret a simple load-flow table.

**Independent work:** Explain why voltage magnitude and reactive-power constraints matter for secure operation.

**Check:** Why must per-unit bases be transformed consistently across a transformer?

**Self-check answer:** The same physical impedance has different per-unit values under different bases; consistent voltage and power bases preserve correct network relationships.

**Study references:** NPTEL Power System Analysis: https://nptel.ac.in/courses/117105140; IEEE PES. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://ocw.mit.edu/search/?q=power%20systems — MIT OpenCourseWare — power-system modelling and analysis materials. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Use per-unit normalisation to simplify multi-voltage network calculations and explain load-flow power balance. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Convert impedances to a common base and set up a simple bus-admittance matrix for a small network. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Solve a small load-flow case and test voltage magnitude, angle and power-balance residuals. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Keep base quantities consistent; incorrect base conversion can produce plausible but seriously wrong results. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 16: Protection, fault analysis and power-system reliability

**Learning outcomes:** Explain symmetrical components; estimate simple fault levels; distinguish protection coordination from equipment ratings.

**Core study:** Power-system protection detects abnormal conditions and isolates affected sections. Symmetrical components decompose unbalanced three-phase quantities into sequence components. Fault analysis estimates currents and voltages for equipment selection and relay settings. Coordination balances sensitivity, selectivity, speed and backup. Real settings require verified network models and utility standards.

**Worked example:** A three-phase bolted fault estimate uses Thevenin equivalent impedance at the fault point; identify the assumptions and base values.

**Guided practice:** Calculate a simple per-unit three-phase fault current from a supplied equivalent impedance.

**Independent work:** Prepare a protection-coordination concept map and identify what requires a licensed engineer and utility approval.

**Check:** Why is the highest possible fault current not the only protection-design concern?

**Self-check answer:** Protection must also detect low-level faults, coordinate selectivity, account for transient behaviour and ensure backup without unsafe nuisance trips.

**Study references:** NPTEL Power System Analysis; IEC standards overview: https://www.iec.ch/. Verify current editions, standards and item-level reuse licences.

- Additional study reference: https://nptel.ac.in/courses?search=power%20system%20protection — NPTEL — power-system protection and fault-analysis resources. Check the exact item and access terms before assigning it.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.
**Extended lecture and derivation:**
Relate short-circuit levels, relay coordination and protection zones to system reliability and selectivity. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Calculate a simplified three-phase fault current from Thevenin impedance and discuss how source contribution affects the result. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Draw a protection-zone diagram and test coordination logic using a simulated fault scenario, not live equipment. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Protection settings are site-specific and must be approved by qualified engineers; do not treat simplified fault studies as commissioning settings. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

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
**Extended lecture and derivation:**
Model inverter-based renewable generation, storage and grid-forming/grid-following control at a conceptual and system level. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare a grid-following current-controlled inverter with a grid-forming voltage-source approach under a disturbance. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Simulate a renewable-storage microgrid with variable generation and load; document state-of-charge and stability constraints. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Interconnection standards, protection and islanding rules vary by jurisdiction; verify current utility requirements. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 18: Functional safety, reliability and engineering assurance

**Learning outcomes:** Distinguish safety integrity from ordinary control performance; explain hazard analysis, fail-safe states and lifecycle assurance.

**Core study:** Functional safety reduces risk from hazardous failures through defined safety functions, lifecycle processes and independent verification. Hazard identification, risk estimation, safety requirements, architecture, proof testing and change management must be documented. Reliability is not identical to safety: a highly available system can still fail dangerously. Safety integrity claims require standards-based analysis and qualified assessment; a classroom exercise cannot certify a safety function.

**Worked example:** A conveyor emergency-stop function is analysed by identifying hazards, required safe state, stopping-time assumptions, sensing and actuation faults, reset behaviour and independent test evidence.

**Guided practice:** Create a hazard log and bow-tie diagram for a conceptual motor-drive system.

**Independent work:** Draft a safety-requirements traceability table with hazards, causes, protective functions, verification method and residual risk.

**Check:** Does a low component failure rate alone prove that a safety function is adequate?

**Self-check answer:** No. Architecture, diagnostic coverage, common-cause failures, proof testing, systematic faults and lifecycle controls also matter.

**Study references:** IEC functional safety overview: https://www.iec.ch/functional-safety; HSE functional safety guidance: https://www.hse.gov.uk/eci/functional.htm; NIST SP 800-82: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf. Record the exact standard edition/version and clause, or the exact chapter, dataset, DOI or accession and access date used; verify permitted reuse.

**Evidence:** Submit a hazard log, safety-function concept and a statement of what requires independent professional assessment.
**Extended lecture and derivation:**
Use hazard analysis, safety integrity concepts and lifecycle assurance to link risk reduction to evidence. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Trace a hazardous machine function from hazard identification through safety requirements, validation and proof testing. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Create a preliminary hazard log and verification matrix for a non-operational teaching scenario; identify where expert review is mandatory. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Never assign safety integrity levels or claim compliance without a formal risk assessment, competent personnel and applicable standards. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 19: Power quality, harmonics and electromagnetic compatibility

**Learning outcomes:** Interpret power-quality disturbances; explain harmonics, voltage sag and flicker; identify mitigation options and measurement requirements.

**Core study:** Power quality describes voltage and current characteristics that affect equipment operation. Nonlinear loads draw harmonic currents; voltage distortion depends on network impedance and interacting sources. Voltage sags, swells, transients, unbalance and flicker have different causes and remedies. Electromagnetic compatibility requires equipment to function in its environment without causing unacceptable interference. Measurement requires appropriate bandwidth, aggregation and standards-based definitions.

**Worked example:** A nonlinear rectifier draws a fundamental current plus harmonic components. Total harmonic distortion is the root-sum-square of harmonic magnitudes divided by the fundamental, expressed as a percentage; state whether current or voltage THD is reported.

**Guided practice:** Calculate THD from a supplied harmonic spectrum and identify which harmonics dominate.

**Independent work:** Prepare a power-quality survey plan for a small facility, specifying measurement points, instrument class, time window and likely mitigation options.

**Check:** Does reducing one harmonic always improve overall power quality?

**Self-check answer:** Not necessarily. Filters can interact with network impedance and create resonance; assess the full spectrum, system configuration and operating conditions.

**Study references:** IEEE Power & Energy Society: https://www.ieee-pes.org/; IEC electromagnetic compatibility: https://www.iec.ch/electromagnetic-compatibility; NREL grid resources: https://www.nrel.gov/grid/. Record the exact standard edition/version and clause, or the exact chapter, dataset, DOI or accession and access date used; verify permitted reuse.

**Evidence:** Submit a THD calculation, measurement plan and mitigation trade-off note.
**Extended lecture and derivation:**
Explain harmonic sources, THD, power factor and EMC coupling paths; distinguish emission and immunity. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Calculate a simple harmonic spectrum's THD and explain how nonlinear loads affect RMS current and equipment heating. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Analyse a simulated waveform and compare filtering options; record source impedance and measurement bandwidth. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
Power-quality limits and EMC standards are jurisdiction- and equipment-specific; check the current edition before design approval. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

## Day 20: Integrated control and power-systems engineering investigation

**Learning outcomes:** Integrate feedback control, automation, electrical machines and grid constraints; defend a safe, verifiable design.

**Core study:** An integrated engineering proposal connects process requirements to plant models, sensors, actuators, control logic, machine selection, electrical supply, protection and maintenance. Stability, power quality, safety and cybersecurity interact. A credible design states operating envelope, failure modes, acceptance tests and professional sign-off requirements. Simulation is not commissioning or certification.

**Worked example:** A variable-speed pump proposal must connect flow demand, pump curve, motor torque, converter ratings, control bandwidth, protection and energy use.

**Guided practice:** Build a system block diagram and requirements traceability table for a pump or microgrid subsystem.

**Independent work:** Submit a 2,000-word design dossier with models, controller, machine choice, protection concept, risk register, test plan and five-minute defence.

**Check:** What makes an integrated automation/power design verifiable and safe?

**Self-check answer:** Traceable requirements, valid models, independently checked protection, explicit failure modes, measurable acceptance criteria and qualified engineering review.

**Study references:** MIT OCW 2.14: https://ocw.mit.edu/courses/2-14-analysis-and-design-of-feedback-control-systems-spring-2014/; NPTEL Control Systems: https://nptel.ac.in/courses/108106098 and Electrical Machines: https://nptel.ac.in/courses/108105017; NIST SP 800-82: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf; IEEE PES: https://www.ieee-pes.org/. Verify current editions, standards and item-level reuse licences.

**Evidence:** Submit a model, calculation or design memo with assumptions, operating limits and safety boundaries.


**Extended lecture and derivation:**
Integrate control, machines, power-system behaviour and assurance into a documented engineering design investigation. In a formal solution, identify the mathematical or physical object being modelled, define the domain and units, and show the transition from assumptions to governing relation. Check limiting cases and dimensions before interpreting the result. Where the method is approximate, identify the small parameter, regularity condition or operating regime that makes the approximation defensible. Distinguish a theorem or conservation law from a modelling choice, and explain what evidence would falsify the chosen model.

**Extended worked analysis:**
Compare a model prediction with test or published reference data; quantify error and identify model parameters requiring calibration. Show intermediate steps and explain why the selected method is appropriate. A second method, limiting case or independent calculation should be used as a check where feasible. Report numerical precision consistently with the input data and avoid presenting rounded values as exact.

**Applied studio or computational laboratory:**
Submit a requirements trace, model, simulation, safety/risk register, verification evidence and engineering decision memo. Retain the model file, equations, parameter table, code or hand calculations, plots and a short interpretation. State software and version, boundary/initial conditions, units, solver settings and any simplifications. Where physical equipment would be required, use a supervised low-voltage or simulation-only alternative unless the institution has approved facilities and a documented risk assessment.

**Error analysis and professional judgement:**
A technically plausible design is not automatically safe, compliant or buildable; state unresolved design reviews and approval dependencies. Separate model error, measurement error, numerical error and interpretation error. Record the assumptions that matter most to the result and perform at least one sensitivity or limiting-case check. A result that passes a software test is not automatically physically meaningful; compare it with a known benchmark, conservation condition, analytic special case or authoritative reference.

**Further independent challenge:**
Develop a second example that changes one important assumption in the original problem. Predict the direction of the change before calculating it, then explain whether the observed result agrees with the prediction. Submit a concise technical note containing the question, method, derivation, result, uncertainty, limitations and one unresolved question for seminar discussion.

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
