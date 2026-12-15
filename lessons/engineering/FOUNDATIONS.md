# Engineering Foundations — 20-Day Applied Engineering Curriculum

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


**Programme position:** Introductory interdisciplinary pathway. This is a foundations course, not a substitute for an accredited engineering degree, laboratory supervision, professional registration or code-compliant design review.

**Delivery model:** 20 instructional days. Each day includes prerequisite knowledge, conceptual instruction, a worked example, guided practice, independent practice, a knowledge check and assessable evidence. Learners may use paper, spreadsheets, browser simulators and locally available low-voltage equipment. No paid cloud service is required.

**Study rhythm:** 60–90 minutes per day: 10 minutes retrieval practice, 20 minutes instruction, 15 minutes worked example, 20 minutes practice and 5–10 minutes reflection. Longer projects may span several sessions.

**Safety boundary:** All physical examples are educational. Do not test load-bearing structures, mains electricity, pressurised systems, rotating machinery, chemicals or safety-critical devices without suitable facilities, supervision and explicit authorisation. Use simulations or hypothetical data when appropriate.

## Day 1: Engineering problem framing and systems thinking

**Estimated study time:** 75–100 minutes  
**Prerequisites:** No formal engineering prerequisite; algebra and careful observation are helpful.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Engineering begins with a need, not with a favourite component. A defensible problem statement identifies who experiences the problem, the context in which it occurs, the function that is missing, and the evidence that would show improvement. Convert stakeholder language into measurable requirements. Separate functional requirements (what the system must do) from constraints (limits on cost, mass, energy, materials, environment, schedule or regulation). Distinguish a requirement from a proposed solution: “deliver 5 L/min at the outlet” is testable; “use this pump” is a design choice. Systems thinking examines boundaries, interfaces, feedback, unintended consequences and the way a local optimisation can damage overall performance.

### Worked example
A community hand-washing station is reported to be unreliable. Instead of specifying a pump immediately, interview users and observe demand. Define a measurable service requirement such as delivering a specified flow for a defined daily usage period, while limiting water loss, maintenance burden and unsafe electrical exposure. Record assumptions and identify what must be measured before selecting a design.

### Guided practice
Create a stakeholder map for a water, transport, energy or assistive-technology problem. Write five functional requirements and five constraints. For every requirement, define a measurable verification method and identify the stakeholder who accepts the result.

### Independent practice
Choose a real but non-sensitive problem in your community. Write a one-page problem brief, system boundary, stakeholder list, assumptions register and three competing solution concepts. Do not collect personal data without consent.

### Knowledge check
Which statement is a requirement rather than a design decision? Why should acceptance criteria be defined before prototyping? Name one unintended consequence that a narrow subsystem optimisation could create.

### Mastery evidence
Submit the problem brief, stakeholder map, requirements traceability table and a short rationale comparing at least three concepts. A reviewer should be able to test each requirement without guessing what success means.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- 

## Day 2: Engineering measurement, SI units and uncertainty

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Basic arithmetic, ratios, scientific notation and unit conversion.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Engineering decisions depend on measurements whose units, resolution, calibration status and uncertainty are understood. The SI system provides coherent base and derived units. Dimensional analysis checks whether an equation is physically consistent, but it cannot prove that the equation models the system correctly. Distinguish accuracy from precision, random variation from systematic bias, and instrument resolution from measurement uncertainty. Report significant figures in a way that reflects the quality of the input data. Repeated measurements help estimate variation; they do not automatically remove systematic error. Record instrument identity, range, calibration information, environmental conditions and method.

### Worked example
A measured plate length is 0.250 m with an estimated standard uncertainty of 0.002 m. The relative uncertainty is 0.002/0.250 = 0.008, or 0.8%. If the plate area is calculated from two measured lengths, uncertainty in both dimensions contributes to the area uncertainty; carrying extra decimal places does not make the result more certain.

### Guided practice
Convert a small set of dimensions between millimetres, metres and inches. Check a force, pressure and power equation by reducing both sides to SI base dimensions. Take repeated readings of a safe household object with two instruments and compare spread and resolution.

### Independent practice
Prepare a measurement plan for a simple engineering quantity. Include measurand, unit, instrument range, calibration evidence, number of repeats, environmental influences, uncertainty estimate and data table. Explain which errors may remain systematic.

### Knowledge check
Can dimensional consistency prove an equation is correct? What is the difference between resolution and uncertainty? Why might ten repeated readings still share the same bias?

### Mastery evidence
Submit raw readings, units, conversion calculations, uncertainty budget and a brief statement of limitations. Include enough metadata for another learner to reproduce the measurement.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.nist.gov/pml/owm/metric-si/si-units) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.nist.gov/pml/nist-technical-note-1297) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 3: Statics: forces, moments and equilibrium

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Vectors, trigonometry, algebra and SI units.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Statics studies bodies in equilibrium. A free-body diagram isolates the selected body and shows external forces and moments acting on it. Newton's laws require the vector sum of forces and the sum of moments to be zero for static equilibrium in the applicable model. A force has magnitude, direction and line of action. The moment of a force about a point depends on the perpendicular lever arm, not merely the distance to the application point. Reactions at supports depend on the support constraints. A correct diagram is often more important than fast arithmetic: omitted loads, duplicated internal forces or incorrect directions produce plausible but wrong answers.

### Worked example
A simply supported beam carries a central downward point load P. By symmetry, vertical reactions at the two supports are P/2 each, and horizontal reactions are zero when no horizontal load exists. Check the result using both vertical force equilibrium and moment equilibrium about either support. The idealisation ignores beam self-weight unless it is included as a distributed load.

### Guided practice
Draw free-body diagrams for a hanging sign, a ladder model and a simply supported beam. Mark axes, known loads, unknown reactions, dimensions and moment arms. Solve one two-dimensional equilibrium case and substitute the result back into every equilibrium equation.

### Independent practice
Model a safe, low-load everyday structure such as a shelf bracket using a diagram and stated assumptions. Do not physically load-test an unsafe structure. Identify where the ideal pin, roller or fixed-support assumptions may fail in the real object.

### Knowledge check
Why must internal forces be excluded from the free-body diagram of the isolated whole body? What makes a moment arm perpendicular? How can an equilibrium solution be checked independently?

### Mastery evidence
Submit labelled diagrams, sign convention, equations, calculations, units and a check of force and moment residuals. Explain any assumption that materially changes the answer.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-1) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 4: Kinematics and Newtonian dynamics

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Algebra, graphs, vectors and basic calculus readiness.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Kinematics describes motion using position, displacement, velocity and acceleration without first asking what caused it. Dynamics relates motion to forces and mass. Velocity is the derivative of position with respect to time; acceleration is the derivative of velocity. Constant-acceleration equations apply only when acceleration is constant in the chosen frame. Newton's second law uses the net external force and the inertial mass of the selected system. Choose a coordinate frame, define positive directions and distinguish vector components from scalar magnitudes. Real systems may include drag, friction, rotating frames and changing mass, so state the idealisations used.

### Worked example
A trolley starts from rest and accelerates uniformly at 1.5 m/s² for 4 s. Its final speed is 6 m/s and its displacement is 12 m. These values follow from v = u + at and s = ut + ½at². The calculation is valid only under the constant-acceleration model; it does not account for a motor limit or changing friction.

### Guided practice
Sketch position-time and velocity-time graphs for a constant-speed and constant-acceleration case. Calculate slope and area interpretations. Solve a one-dimensional net-force problem and check signs against the chosen axis.

### Independent practice
Analyse a short, safely recorded motion of a rolling object or use a synthetic dataset. Estimate velocity and acceleration from data, compare a fitted model with observations and discuss sampling and measurement error.

### Knowledge check
What does the slope of a velocity-time graph represent? When is a constant-acceleration formula invalid? Why must all forces be included before applying Newton's second law?

### Mastery evidence
Submit the coordinate definition, motion graphs, equations, data or stated synthetic inputs, calculations and a comparison between model prediction and observation.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-1) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 5: Work, energy, power and efficiency

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Force, displacement, algebra and unit conversion.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Work is energy transferred by a force through displacement. For a constant force, work is the dot product of force and displacement; a perpendicular force does no translational work. Kinetic and potential energy provide useful state descriptions, while power is the rate of energy transfer. Conservation of energy applies to a defined system when all relevant transfers and transformations are accounted for. Mechanical energy alone may decrease when friction converts organised mechanical energy into thermal energy. Efficiency compares useful output with input using a clearly defined boundary and cannot exceed 100% for a passive real process when all energy flows are counted.

### Worked example
A 20 kg load is raised vertically by 1.5 m. The increase in gravitational potential energy is approximately mgh = 20 × 9.81 × 1.5 = 294 J. If a lifting device performs this task in 3 s, the average useful output power is about 98 W. Input power must be higher if the device is not perfectly efficient.

### Guided practice
Draw an energy-flow diagram for a pump, bicycle or lifting system. Calculate energy and average power for one simple case. Identify where losses occur and distinguish energy from power in the explanation.

### Independent practice
Estimate the energy required for a practical task using measured or clearly stated inputs. Compare two design options on energy use and explain why a lower-energy option may still be unsuitable under other constraints.

### Knowledge check
Why is power not the same as energy? Where does mechanical energy go when friction acts? What system boundary is needed to calculate efficiency?

### Mastery evidence
Submit a system boundary, energy-flow diagram, unit-consistent calculation, efficiency estimate and sensitivity note identifying the assumptions with the greatest effect.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-1) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.energy.gov/cmei/ammto/advanced-materials-and-manufacturing-technologies-office) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 6: Materials science: structure, properties and selection

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Basic chemistry, graphs and stress/force concepts.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Material selection links composition and microstructure to properties and service performance. Metals, ceramics, polymers and composites differ in bonding, stiffness, strength, ductility, toughness, density, corrosion behaviour, thermal response and manufacturability. A material property is not a complete design decision: temperature, loading rate, environment, defects, joining method, supply chain, repairability and end-of-life matter. Distinguish stiffness (resistance to elastic deformation) from strength (resistance to failure or yielding) and toughness (energy absorbed before fracture). Datasheet values are conditional on grade, processing, specimen geometry and test standard.

### Worked example
A lightweight bracket could be made from aluminium alloy or steel. Aluminium may reduce mass, but its elastic modulus is lower than steel's and the geometry may need to change to meet deflection limits. Corrosion protection, joining, fatigue, cost and recycling also influence the decision. The material name alone does not establish a safe design.

### Guided practice
Build a comparison matrix for three materials for a low-risk non-structural product. Use documented properties, note units and source conditions, and apply a weighted decision method. Explain why a single highest-strength ranking is inadequate.

### Independent practice
Choose a material for a casing, handle or support concept. Identify at least five requirements, compare three candidate material families and document uncertainty in the available property data. Do not recommend a load-bearing component for real use without qualified review.

### Knowledge check
How do stiffness and strength differ? Why can a material's handbook value be misleading without its grade and test conditions? Name one end-of-life criterion.

### Mastery evidence
Submit the selection matrix, source provenance, assumptions, trade-off explanation and a clear statement of whether the result is conceptual or suitable for further professional design.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Materials_Science) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 7: Stress, strain and mechanical failure

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Statics, algebra, units and introductory material properties.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Stress describes internal force intensity over area in a continuum model; normal stress and shear stress act on different planes and directions. Engineering strain measures relative deformation. In the linear elastic range, Hooke's law relates stress and strain through Young's modulus for a suitable uniaxial model. Yield strength, ultimate tensile strength, fracture toughness and fatigue strength describe different failure mechanisms. A factor of safety is not a magic multiplier: it must be tied to uncertainty, consequence, loading, material variability, code requirements and failure mode. Real components may have stress concentrations, residual stress, corrosion, temperature effects and cyclic loading.

### Worked example
A 10 kN axial tensile load on a uniform bar with cross-sectional area 200 mm² gives nominal engineering stress 50 MPa. This average value does not capture local stress concentration at a hole or shoulder. If the material yield strength is 250 MPa, a simple yield-based ratio is 5, but this alone does not establish design adequacy or fatigue life.

### Guided practice
Calculate nominal stress and strain for a hypothetical specimen. Sketch a qualitative stress-strain curve and label elastic region, yield, ultimate strength and fracture. Discuss what changes when the loading is cyclic.

### Independent practice
Assess a simplified tie-rod example using provided hypothetical data. Identify missing information before any real-world safety claim, including geometry, material certificate, connections, fatigue spectrum and applicable design code.

### Knowledge check
Why is nominal stress not necessarily peak local stress? What does Young's modulus measure? Why is a factor of safety not proof of safety?

### Mastery evidence
Submit calculations with consistent units, stress-strain interpretation, failure-mode checklist and a limitations statement. Mark the work as educational analysis, not a certified design.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://ocw.mit.edu/courses/2-001-mechanics-materials-i-fall-2006/) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 8: Thermal systems and heat transfer

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Energy conservation, algebra, temperature scales and basic material properties.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Thermal engineering studies energy transfer associated with temperature differences and the response of systems to heating and cooling. Conduction occurs through material interactions, convection involves fluid motion and surface exchange, and thermal radiation transfers energy electromagnetically. These mechanisms can occur simultaneously. Heat is energy in transit due to temperature difference; temperature is a state variable. A lumped thermal-capacitance model is useful only when internal temperature gradients are sufficiently small for the assumptions. Thermal expansion, insulation, heat capacity, phase change and boundary conditions all influence design.

### Worked example
A simple insulated container loses heat to its surroundings. A first-order lumped model may approximate the temperature difference as decaying exponentially when the heat-transfer coefficient and thermal capacitance remain approximately constant. The model becomes inaccurate if the contents stratify, evaporation dominates or ambient conditions vary significantly.

### Guided practice
Draw a thermal-resistance network for a wall with two layers and convection on each side. Identify conduction and convection paths. Compare the effect of doubling insulation thickness under the one-dimensional steady-state approximation.

### Independent practice
Design a safe conceptual thermal-management plan for a small electronics enclosure or food container. State operating temperatures, heat sources, environment, material assumptions and how performance would be measured.

### Knowledge check
Why are heat and temperature different? Give an example where conduction and convection both matter. What assumption makes a lumped-capacitance model useful?

### Mastery evidence
Submit a labelled heat-flow diagram, a calculation with units, assumptions, a safe test plan and a discussion of model limitations and measurement uncertainty.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-2) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Mechanical_Engineering) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 9: Fluid statics, flow and pressure systems

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Algebra, density, force balance and SI units.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Fluid statics describes fluids at rest, where pressure varies with depth under hydrostatic assumptions. Pressure is force per unit area and is a scalar state quantity; pressure forces act normal to surfaces. Fluid flow introduces velocity fields, continuity and energy balances. The incompressible continuity equation links flow rate and cross-sectional area for steady flow with constant density. Bernoulli's equation is an idealised energy relation along a streamline under restrictive assumptions; pumps, turbines, viscosity, turbulence and elevation changes require a fuller accounting. Pipe friction and local losses can dominate real systems.

### Worked example
For water at rest, the gauge pressure increase at depth h is ρgh. At 2 m depth, using ρ ≈ 1000 kg/m³ and g ≈ 9.81 m/s², the increase is about 19.6 kPa. This excludes atmospheric pressure because it is gauge pressure and assumes constant density and negligible acceleration.

### Guided practice
Calculate hydrostatic pressure at several depths and sketch the pressure distribution on a vertical wall. Use continuity to compare flow speed in two pipe sections of different area, stating the steady incompressible assumptions.

### Independent practice
Model a gravity-fed water system using synthetic elevation and pipe data. Identify the data needed to estimate friction losses and explain why a Bernoulli-only calculation could overpredict available flow.

### Knowledge check
What is the difference between absolute and gauge pressure? When is the incompressible continuity model appropriate? Why is ideal Bernoulli insufficient for many pipe networks?

### Mastery evidence
Submit pressure calculations, a labelled system sketch, flow assumptions and a list of losses or boundary conditions omitted by the simplified model.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-1) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Civil_Engineering/Book%3A_Fluid_Mechanics_(Bar-Meir)) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 10: Electrical circuits and safe measurement

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Algebra, ratios, units and basic charge/current concepts.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Circuit engineering models voltage, current, resistance, power and energy in interconnected components. Ohm's law applies to ohmic elements under appropriate operating conditions; not every component has a linear current-voltage relationship. Kirchhoff's current law follows charge conservation at a node, while Kirchhoff's voltage law follows energy conservation around a lumped circuit loop under the model assumptions. Measurement instruments alter circuits if connected incorrectly. Current measurement typically requires a series path; voltage measurement is made across a component. Mains electricity and high-energy batteries are hazardous and are outside this introductory lab.

### Worked example
A 12 V ideal source connected to a 4 Ω resistor produces 3 A and dissipates 36 W. The resistor must be rated to handle the power with suitable margin and thermal conditions. A small low-power resistor may overheat; correct arithmetic does not make an unsafe component choice safe.

### Guided practice
Use a browser circuit simulator or low-voltage battery simulator to assemble series and parallel resistor networks. Predict node voltages and branch currents, then compare with simulated meter readings. Never use household mains for this exercise.

### Independent practice
Design a low-voltage LED indicator on paper or in a simulator. Calculate a current-limiting resistor, state source tolerance and LED forward-voltage assumptions, and identify polarity and power-rating checks.

### Knowledge check
Why is an ammeter placed in series? What does Kirchhoff's current law express? Why must resistor power rating be checked even if current is calculated correctly?

### Mastery evidence
Submit a schematic, calculations, predicted and simulated readings, component ratings and a safety statement. Clearly identify simulator results rather than claiming physical testing.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://openstax.org/details/books/university-physics-volume-2) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.allaboutcircuits.com/textbook/) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 11: Sensors, instrumentation and data acquisition

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Measurement uncertainty, circuits and basic data handling.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
A sensor converts a physical quantity into a signal that an instrument can observe. The measurement chain may include a sensing element, excitation, signal conditioning, analogue-to-digital conversion, calibration, filtering, storage and display. Important characteristics include range, sensitivity, resolution, linearity, hysteresis, drift, response time, repeatability and environmental susceptibility. Sampling rate must be chosen with signal bandwidth and anti-alias filtering in mind. Calibration relates instrument indications to reference standards; it does not guarantee that the sensor is installed or used correctly.

### Worked example
A temperature sensor has a sensitivity of 10 mV/°C over a stated range. If the signal-conditioning circuit adds an offset, a single-point zero adjustment may not correct scale error. Use a multi-point calibration against a traceable reference and inspect residuals before using the sensor in a control loop.

### Guided practice
Construct a block diagram for a temperature or light measurement system. Identify signal range, expected noise, ADC resolution, sampling rate, calibration reference and the effect of cable length or environmental conditions.

### Independent practice
Create a synthetic calibration dataset and fit a linear model. Plot residuals and identify whether a linear model is defensible. Write a measurement procedure another learner could reproduce.

### Knowledge check
How does sensitivity differ from resolution? What causes aliasing? Why does calibration not remove every measurement error?

### Mastery evidence
Submit the measurement-chain diagram, calibration dataset, fit and residual plot, uncertainty statement and a concise data dictionary.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.nist.gov/pml) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.nist.gov/pml/nist-technical-note-1297) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 12: Feedback control and dynamic systems

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Algebra, functions, graphs, differential-equation awareness and sensors.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
A control system measures or estimates a process variable and acts to move it toward a desired reference. Open-loop control does not use output feedback; closed-loop control compares measured output with a setpoint and uses the error to determine control action. Feedback can improve disturbance rejection, but poorly chosen gain or delay can create oscillation or instability. A block diagram clarifies plant, sensor, controller, actuator, disturbance and reference. Proportional-integral-derivative control combines present error, accumulated error and error rate, but practical implementation needs saturation handling, noise consideration and tuning against the real plant.

### Worked example
A room-temperature controller compares measured temperature with a setpoint. A proportional controller increases heater command when the room is colder. Excessive gain may cause overshoot; sensor delay and thermal inertia can cause repeated oscillations. A controller should be evaluated using response time, overshoot, steady-state error and actuator limits.

### Guided practice
Use a free control-system simulator or spreadsheet to compare open-loop and closed-loop responses to a step disturbance. Change proportional gain and observe overshoot and settling time. Explain why simulation parameters are assumptions.

### Independent practice
Specify a feedback controller for a low-risk simulated process such as room temperature. Define sensor range, actuator saturation, safety interlock, setpoint limits and acceptance criteria before tuning.

### Knowledge check
What is the role of feedback? Why can increasing gain make a system less stable? What does integral action address, and what risk can it introduce?

### Mastery evidence
Submit a block diagram, response plots, tuning rationale, disturbance test and safety limits. Do not connect an unvalidated controller to a real heater, motor or safety-critical process.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://ocw.mit.edu/courses/2-004-dynamics-and-control-ii-spring-2008/) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_(Iqbal)_(Iqbal)) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 13: Manufacturing processes, tolerances and quality

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Materials properties, measurement, geometry and basic statistics.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Manufacturing transforms material and components into a product through processes such as casting, forming, machining, joining, additive manufacturing and finishing. Each process has capability limits, defect modes, material effects, energy demand and inspection needs. Engineering drawings specify geometry, tolerances, datums, surface requirements and interfaces so that parts can be made and inspected consistently. A tolerance is a permitted variation, not a target to ignore. Tolerance stack-up can cause assembly interference or excess clearance. Statistical process control distinguishes common-cause variation from signals that may indicate a special cause.

### Worked example
Two mating parts each have a nominal dimension of 20 mm with a ±0.1 mm tolerance. Worst-case clearance depends on the maximum shaft and minimum hole, not simply the nominal values. A tolerance analysis should include the full assembly chain and the functional requirement.

### Guided practice
Read a simple engineering drawing, identify datums and toleranced dimensions, and calculate a worst-case fit. Compare machining and additive manufacturing for a low-volume bracket using material, accuracy, finish, lead time and cost criteria.

### Independent practice
Prepare a process-selection note for a non-safety-critical component. Include a simple control plan: critical dimensions, measuring instrument, sample frequency, acceptance limit and reaction when a measurement fails.

### Knowledge check
Why is nominal dimension insufficient to determine fit? What is a datum? How does process capability differ from an individual measurement?

### Mastery evidence
Submit annotated drawing, tolerance stack calculation, process comparison and inspection plan. Identify any dimension that needs clarification before manufacturing.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.asme.org/codes-standards) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 14: Technical drawings, CAD and design communication

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Geometry, spatial reasoning, units and basic drawing conventions.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Technical drawings communicate geometry, interfaces, material, manufacturing intent and inspection requirements. Orthographic views, sections, dimensions, tolerances and symbols must be consistent. Computer-aided design models support visualisation and iteration, but a rendered model is not a manufacturing definition unless its dimensions, datums, material and tolerances are specified. Parametric constraints encode design intent and help preserve relationships during change. Revision control is essential: a shop floor or collaborator must know which version is approved. Drawings should avoid ambiguity and unnecessary dimensions.

### Worked example
A simple mounting plate model includes hole positions measured from a datum edge, plate thickness, material, corner radii and hole tolerance. If hole spacing is dimensioned from chained edges, accumulated tolerance may cause assembly mismatch; baseline dimensions from a common datum may be more suitable.

### Guided practice
Create a two-dimensional drawing of a simple non-load-bearing plate using a free CAD tool or paper. Add front, top and side views, dimensions, units, a title block and revision. Check that the part can be manufactured and inspected from the drawing.

### Independent practice
Model a small enclosure or bracket and produce a drawing pack. Include a bill of materials, interfaces, critical dimensions and an explicit list of assumptions. Avoid presenting a visual mock-up as a certified design.

### Knowledge check
Why is a CAD rendering not a complete manufacturing drawing? What problem do datums solve? Why should revisions be traceable?

### Mastery evidence
Submit the model or sketches, dimensioned drawing, revision history, bill of materials and a peer-review checklist showing that another person can interpret the design.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.autodesk.com/education/edu-software/overview) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.asme.org/codes-standards) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 15: Engineering systems architecture and interface management

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Requirements, basic mechanics/electrical concepts and structured diagrams.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
A complex product or service is composed of interacting subsystems. Architecture allocates functions to components and defines interfaces for energy, material, information, control, environment and human interaction. Interface failures often occur where teams assume another subsystem owns a requirement. A context diagram sets the system boundary; a functional decomposition identifies what the system must do; an interface-control document defines exchanged quantities, formats, tolerances and responsibilities. Traceability links stakeholder needs to requirements, design elements, verification and validation evidence. Architecture should evolve with risk and evidence rather than being treated as a decorative diagram.

### Worked example
A solar-powered water pump includes a photovoltaic source, charge controller, battery, motor drive, pump, pipework, sensors and user controls. The electrical power interface, flow/pressure interface and operator interface all need explicit limits. A pump sized without considering the available solar energy and hydraulic head may meet one subsystem target but fail as a complete system.

### Guided practice
Create a context diagram and functional block diagram for an integrated product. Identify at least six interfaces and write an interface table specifying input, output, units, range, owner and verification method.

### Independent practice
Perform a preliminary architecture trade study for a small off-grid service. Compare two architectures against reliability, maintainability, cost, energy, safety and local repair capability.

### Knowledge check
What is an interface requirement? How does traceability help control change? Why can individually successful components still form a failing system?

### Mastery evidence
Submit context and functional diagrams, interface-control table, requirements traceability matrix and a short architecture decision record.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- 

## Day 16: Reliability engineering, FMEA and risk prioritisation

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Systems architecture, probability basics and failure-mode concepts.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Reliability engineering asks whether a system performs its required function for a specified time and environment. A failure mode describes how a component or function may fail; an effect describes what happens downstream; a cause identifies a mechanism or condition. Failure Mode and Effects Analysis structures this reasoning and records existing controls, detection methods and actions. Risk combines likelihood and consequence, but simple ordinal scores can hide important differences and should not be treated as precise probabilities. Reliability block diagrams, fault trees, maintainability analysis and operational data provide complementary views. Prioritise actions by severity, exposure, detectability and evidence.

### Worked example
A sensor cable may fail open-circuit. The local effect is loss of measurement; the system effect may be uncontrolled operation if the controller interprets the signal as zero. A safer design detects out-of-range readings and enters a defined safe state. The FMEA should identify the detection control and test evidence, not merely assign a score.

### Guided practice
Build a small FMEA for a low-risk device. List function, failure mode, cause, local effect, system effect, existing control, severity rationale and proposed action. Review whether the scoring method is defined and consistently applied.

### Independent practice
Choose a subsystem from the architecture exercise and create a fault tree for one top-level undesired event. Identify common-cause failures and missing evidence. Do not claim quantitative reliability from subjective scores.

### Knowledge check
How do failure mode, cause and effect differ? Why can an ordinal risk priority number mislead? What makes a fail-safe state meaningful?

### Mastery evidence
Submit FMEA, fault-tree sketch, action register, assumptions and a verification plan demonstrating that the highest-priority risks have been addressed.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- 

## Day 17: Engineering safety, hazards and human factors

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Risk analysis, system boundaries and basic physics.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Safety engineering identifies hazards, evaluates risk and selects controls throughout the lifecycle. A hazard is a condition with potential to cause harm; risk depends on exposure and consequences under defined circumstances. The hierarchy of controls prioritises elimination, substitution and engineering controls before administrative measures and personal protective equipment. Human factors examine how people interact with controls, displays, maintenance tasks, workload and foreseeable misuse. A warning label cannot compensate for a fundamentally unsafe design. Safety requirements should be traceable, verified and revisited when assumptions, users or operating environments change.

### Worked example
A rotating mechanism has an entanglement hazard. A warning alone leaves the hazardous motion accessible. A fixed guard or interlocked enclosure may provide a stronger engineering control, provided it does not create new hazards or prevent safe maintenance. The chosen control requires inspection and validation with representative users.

### Guided practice
Conduct a hazard review of a low-risk everyday device using a structured table: hazard, initiating event, exposure, consequence, existing controls, additional controls and verification. Apply the hierarchy of controls.

### Independent practice
Write a short safety case outline for a conceptual device. State the claim, supporting arguments, evidence needed and unresolved assumptions. Include accessibility and foreseeable misuse.

### Knowledge check
How does a hazard differ from risk? Why are engineering controls generally preferred to warnings? What evidence is needed to show a guard works as intended?

### Mastery evidence
Submit a hazard log, control-selection rationale, residual-risk statement and verification plan. Flag any issue requiring qualified safety or regulatory review.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.osha.gov/safety-management) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 18: Sustainable engineering and lifecycle thinking

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Materials, energy balances, requirements and basic data interpretation.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Sustainable engineering considers environmental, social and economic effects across the product or infrastructure lifecycle: extraction, processing, manufacture, transport, operation, maintenance and end-of-life. A lightweight or energy-efficient design may shift impacts to material extraction, battery production or disposal. Lifecycle assessment defines a functional unit, system boundary, inventory, impact categories and interpretation. Avoid comparing products using different functional units or incomplete boundaries. Circularity strategies include durability, repair, reuse, remanufacture and recycling, but each depends on local infrastructure and material separation. Distributional effects and community needs matter alongside aggregate environmental metrics.

### Worked example
Two lighting options are compared for a room over ten years. The functional unit might be a defined level of illumination over specified operating hours. Compare energy use, lifetime, replacement frequency, material inputs and disposal. A lower purchase price alone does not establish lower lifecycle cost or impact.

### Guided practice
Create a lifecycle map for a small product. Identify material inputs, energy use, transport, maintenance and end-of-life. Select a functional unit and state which impacts are outside the study boundary.

### Independent practice
Compare two design concepts using a transparent multi-criteria matrix. Include at least one environmental, one social, one economic and one maintainability criterion. Explain data gaps and avoid unsupported carbon claims.

### Knowledge check
Why is a functional unit necessary in lifecycle comparison? How can an apparent efficiency improvement shift impacts elsewhere? What local infrastructure assumptions affect recyclability?

### Mastery evidence
Submit lifecycle boundary, inventory table, trade-off matrix, data provenance and a limitations section. Separate measured data from estimates and assumptions.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.epa.gov/sustainability) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 19: Engineering experimentation, verification and validation

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Measurement, requirements, uncertainty and scientific reasoning.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Verification asks whether a design or implementation meets its specified requirements; validation asks whether the resulting system satisfies the real stakeholder need in its intended context. Inspection, analysis, demonstration and test are distinct verification methods. Experiments require a hypothesis or question, variables, controls, repeatable procedure, data-quality plan and predefined acceptance criteria. A successful demonstration in one condition does not establish performance across the operating envelope. Test reports should preserve configuration, instrument calibration, raw data, deviations, uncertainty and anomalies. Failed tests are evidence and should lead to diagnosis, not silent removal from the record.

### Worked example
A prototype is required to deliver a target flow at a stated head. A bench test measures flow, pressure, power and temperature across multiple operating points. Verification compares results with specified limits; validation separately asks whether the delivered water service meets users' needs, reliability expectations and operating constraints.

### Guided practice
Write a verification matrix for five requirements. Select analysis, inspection, demonstration or test for each and define pass/fail criteria. Design a repeatable experiment with control variables and a data sheet.

### Independent practice
Use a simulator or safe low-energy prototype to collect a small dataset. Plot results, report uncertainty, compare against acceptance criteria and record at least one limitation or unexpected observation.

### Knowledge check
How do verification and validation differ? Why should acceptance criteria be set before testing? What information makes a test result reproducible?

### Mastery evidence
Submit verification matrix, test procedure, raw data, analysis, deviations and a validation plan with stakeholder feedback requirements.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.nist.gov/pml) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 20: Engineering economics, lifecycle cost and trade studies

**Estimated study time:** 120–150 minutes  
**Prerequisites:** Percentages, units, spreadsheets and basic algebra.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Engineering economics compares alternatives over time rather than looking only at initial purchase price. Cash flows may include acquisition, installation, energy, operation, maintenance, downtime, replacement, training and disposal. Time value of money discounts future cash flows to a common reference date. Net present value depends on the discount rate, timing and scope of included costs. Sensitivity analysis explores how uncertain inputs affect rankings. A weighted decision matrix makes preferences explicit but does not turn subjective weights into objective truth. Include affordability, repair access, foreign-exchange exposure and local supply constraints where relevant.

### Worked example
Option A costs less initially but consumes more electricity and needs more frequent replacement. Option B costs more but has lower operating cost. Calculate present value using stated annual energy price, usage, service life and discount rate. Then vary the uncertain usage and energy-price assumptions to see whether the preferred option changes.

### Guided practice
Build a spreadsheet with initial cost, annual operating cost, maintenance, replacement and end-of-life rows. Calculate undiscounted total cost and a simple present-value comparison using a clearly stated discount rate.

### Independent practice
Compare two alternatives for a small community service. Use transparent assumptions, sensitivity analysis and a non-financial criteria section. Do not claim a universal best option when stakeholder weights differ.

### Knowledge check
Why does discount rate affect lifecycle comparisons? What is sensitivity analysis testing? Why should a weighted matrix expose its weights?

### Mastery evidence
Submit the cash-flow model, assumptions, sensitivity chart or table and a decision memo explaining cost and non-cost trade-offs.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.energy.gov/cmei/ammto/advanced-materials-and-manufacturing-technologies-office) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 21: Engineering project planning and configuration control

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Requirements, architecture and basic spreadsheet skills.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Engineering projects coordinate scope, people, technical dependencies, resources, risks and evidence. A work breakdown structure decomposes deliverables into manageable work packages. A schedule should expose dependencies and critical-path risk rather than only listing dates. Configuration management controls the identity and status of requirements, drawings, software, test procedures and released hardware. Change requests need impact analysis across safety, interfaces, cost, schedule and verification. Version labels without controlled baselines can create ambiguity about which design was tested or built. Project status should distinguish completed evidence from optimistic estimates.

### Worked example
A prototype cannot enter integration testing until the power subsystem, enclosure and sensor interface have passed their component checks. If a sensor specification changes, update affected requirements, interface documents, test procedures and the bill of materials. The schedule should show these dependencies and reserve time for retesting.

### Guided practice
Create a work breakdown structure and dependency network for the capstone. Identify milestones, owners, evidence artefacts, risk responses and a configuration baseline. Add a change request template.

### Independent practice
Plan a four-week conceptual project with a realistic scope and weekly deliverables. Include one likely delay, a contingency and a method to report progress honestly.

### Knowledge check
What does a configuration baseline identify? Why can a seemingly small component change require system retesting? What makes a schedule dependency explicit?

### Mastery evidence
Submit WBS, schedule, risk register, baseline index and change-control procedure. Include a concise status report distinguishing completed, in-progress and blocked work.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.pmi.org/learning/library) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 22: Engineering ethics, standards and professional responsibility

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Requirements, safety, evidence handling and basic technical writing.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
Engineering decisions affect public safety, privacy, access, livelihoods and the environment. Professional responsibility requires competence, honest reporting, conflict disclosure, respect for affected communities and escalation of risks beyond one's authority. Standards provide agreed terminology, test methods and design requirements, but the applicable edition, jurisdiction and scope must be checked. A student project is not automatically compliant because it cites a standard. Never fabricate test results, conceal adverse data, copy proprietary drawings or claim accreditation that has not been granted. Document uncertainty and seek qualified review when the work exceeds competence.

### Worked example
A prototype test reveals intermittent overheating, but the project deadline is near. Ethical reporting preserves the raw data, describes the conditions, stops unsafe operation and informs the responsible reviewer. Removing the failed runs to improve the average would misrepresent system performance and could expose users to harm.

### Guided practice
Review a fictional engineering decision with competing pressures: cost, schedule, safety, privacy and accessibility. Identify affected stakeholders, relevant professional duties, conflicts and a defensible escalation route.

### Independent practice
Write an ethics and standards plan for the capstone. Identify which standards may apply, how their current versions and legal applicability will be verified, and where professional sign-off is required.

### Knowledge check
Why is citing a standard not proof of compliance? What is the ethical problem with deleting an unfavourable test? When should an engineer stop work and escalate?

### Mastery evidence
Submit an ethics decision record, standards applicability matrix, conflict statement and a clear boundary between student analysis and regulated professional design.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- [Technical reference](https://www.nspe.org/resources/ethics/code-ethics) — consult the relevant chapter or standard and check its scope, edition and licence.
- [Technical reference](https://www.asme.org/codes-standards) — consult the relevant chapter or standard and check its scope, edition and licence.

## Day 23: Integrated engineering design studio and capstone proposal

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Completion of the preceding foundations lessons or equivalent demonstrated knowledge.  
**Tools:** Paper, spreadsheet or a browser-based simulator; use physical equipment only where the exercise is explicitly low-risk and appropriately supervised.

### Learning outcomes
By the end of this lesson, you should be able to explain the central engineering model, identify its assumptions, perform a basic analysis with correct units, and state what evidence would be needed before using the result in a real design.

### Conceptual instruction
The capstone integrates requirements, mechanics or circuits, materials, measurement, safety, sustainability, architecture, economics and verification. The goal is not to build the most complicated device; it is to make a bounded engineering decision supported by traceable evidence. Select a problem whose risks, tools and scope fit the available resources. Use simulation or low-voltage prototypes where physical testing is unsafe or inaccessible. Define what is outside scope. A credible proposal identifies stakeholders, baseline, alternatives, technical calculations, test plan, risk controls, cost and lifecycle assumptions, deliverables and limitations.

### Worked example
A low-cost solar-powered study light could be evaluated through illumination target, energy budget, battery safety, enclosure material, repairability and lifecycle cost. A useful prototype test measures illumination and runtime under defined conditions. The proposal must not claim compliance with electrical or battery safety standards without the appropriate testing and certification.

### Guided practice
Run a design review using the requirement traceability matrix, architecture diagram, interface table, risk register, material selection, verification matrix and cost model from earlier lessons. Record unresolved issues and assign evidence owners.

### Independent practice
Prepare a capstone proposal for an appropriate community, campus or laboratory problem. Include an abstract, need statement, measurable requirements, alternatives, calculations, system architecture, safety and ethics review, sustainability, budget assumptions, schedule and evaluation plan.

### Knowledge check
What evidence demonstrates that the chosen concept meets the need rather than merely working in a demonstration? Which unresolved risks should block a prototype test? How will limitations be communicated?

### Mastery evidence
Submit a proposal and design-review pack. Assessment rubric: problem and requirements 15%; technical reasoning 20%; architecture and interfaces 15%; safety and ethics 15%; sustainability and economics 10%; verification and evaluation 15%; reproducibility and communication 10%.

### References
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) — free NASA guidance; verify the current revision and applicability before using it as a project requirement.
- [NIST Engineering Laboratory](https://www.nist.gov/el) — public engineering measurement and standards research; follow the linked publication's access and reuse terms.
- 

## Course assessment

**Formative assessment:** Each learner completes the daily knowledge checks and keeps a calculation/evidence notebook. A correct numerical answer without units, assumptions or a check is incomplete evidence.

**Applied assignment:** Submit an engineering design brief for a bounded, low-risk problem. Include stakeholder needs, measurable requirements, system boundary, two or more alternatives, a technical calculation, material/process rationale, safety and ethics review, sustainability and lifecycle-cost considerations, a verification matrix, test data or clearly labelled simulation results, limitations and a short oral or written defence.

**Rubric (100 points):** Problem definition and requirements 15; technical reasoning and calculations 20; architecture and interface clarity 15; safety, ethics and risk 15; measurement and verification 15; sustainability and lifecycle trade-offs 10; reproducibility and communication 10.

**Academic integrity:** Cite every external diagram, dataset, standard and passage. Do not represent a simulation as a physical test, a student prototype as certified equipment, or an automated audit as academic accreditation. Verify the current edition, access conditions and licensing of every external resource before redistribution.
