# Year 6 Engineering — Embedded Systems, Industrial Networks and Renewable Power

**Programme level:** Advanced Year 6 specialist study. The sequence assumes successful completion of Year 5 and introduces research-level methods while retaining explicit assumptions, uncertainty and reproducibility.

**Study pattern:** 20 guided days. Each session includes a seminar, derivation or analytical demonstration, supervised/simulated studio, independent research task and formative check. Typical workload is 2–3 hours per day, subject to lecturer moderation.

**Research boundary:** Computational and data exercises must use documented public or institutionally authorised materials. Wet-lab, high-voltage, high-pressure, biological or other hazardous work requires institutional facilities, training, risk assessment and approval.

## Day 01: Embedded architecture and hardware-software partitioning

**Learning outcomes:**
By the end of this session, learners should be able to explain embedded architecture and hardware-software partitioning, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Compare microcontroller, microprocessor, FPGA and SoC architectures; allocate functions across hardware and firmware. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Embedded architecture and hardware-software partitioning**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Partition a sensor-control task by latency, power, safety and maintainability requirements. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Create a block diagram with buses, memory, peripherals and trust boundaries. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on embedded architecture and hardware-software partitioning. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why is hardware-software partitioning a system-level decision?

**Self-check answer:**
It affects timing, power, cost, reliability, verification and the ability to update or maintain the product. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Embedded architecture and hardware-software partitioning**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 02: Real-time scheduling and deadline analysis

**Learning outcomes:**
By the end of this session, learners should be able to explain real-time scheduling and deadline analysis, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Distinguish hard/firm/soft real-time constraints and analyse priority, pre-emption and schedulability. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Real-time scheduling and deadline analysis**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate utilisation for periodic tasks and apply a stated rate-monotonic bound with its assumptions. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Simulate task release, execution and deadline misses under different priorities. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on real-time scheduling and deadline analysis. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Does average CPU utilisation alone prove a hard real-time system is schedulable?

**Self-check answer:**
No. Blocking, release jitter, deadlines, priority inversion and worst-case execution time also matter. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Real-time scheduling and deadline analysis**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 03: Interrupts, concurrency and memory safety

**Learning outcomes:**
By the end of this session, learners should be able to explain interrupts, concurrency and memory safety, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Explain interrupt latency, race conditions, atomicity and safe shared-state design. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Interrupts, concurrency and memory safety**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Trace a producer-consumer race and design a bounded queue with explicit ownership. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Use a static analyser or test harness to identify unsafe shared-state access. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on interrupts, concurrency and memory safety. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why should interrupt handlers remain bounded and predictable?

**Self-check answer:**
Long or blocking handlers increase latency and can prevent time-critical tasks from meeting deadlines. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Interrupts, concurrency and memory safety**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 04: Device drivers, buses and deterministic I/O

**Learning outcomes:**
By the end of this session, learners should be able to explain device drivers, buses and deterministic i/o, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Compare SPI, I2C, UART, CAN and industrial fieldbus at the level of framing, arbitration and fault handling. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Device drivers, buses and deterministic I/O**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate bus occupancy for a periodic sensor frame and identify worst-case delay under arbitration. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Build a simulated bus trace and diagnose framing, contention and timeout behaviour. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on device drivers, buses and deterministic i/o. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why is nominal bit rate not equal to application-level deterministic latency?

**Self-check answer:**
Protocol overhead, arbitration, retries, scheduling and queueing contribute additional delay. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Device drivers, buses and deterministic I/O**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 05: FPGA design and hardware description

**Learning outcomes:**
By the end of this session, learners should be able to explain fpga design and hardware description, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Use synchronous design, finite-state machines, timing constraints and resource utilisation to reason about FPGA implementation. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **FPGA design and hardware description**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Trace a simple pipeline and calculate throughput/latency across stages. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Simulate an FSM and inspect setup/hold constraints using a teaching tool. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on fpga design and hardware description. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why can a logically correct design fail timing closure?

**Self-check answer:**
Physical path delays, clock skew, fan-out and setup/hold constraints can violate timing even when logic is functionally correct. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **FPGA design and hardware description**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 06: Functional safety and embedded assurance

**Learning outcomes:**
By the end of this session, learners should be able to explain functional safety and embedded assurance, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Relate hazard analysis, safety requirements, verification and lifecycle evidence to embedded control. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Functional safety and embedded assurance**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Trace a sensor fault through detection, safe-state transition and recovery requirements. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Create a requirements-to-test matrix for a simulated safety function. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on functional safety and embedded assurance. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why is testing alone insufficient for safety assurance?

**Self-check answer:**
Safety assurance also requires hazard analysis, design evidence, traceability, independence and lifecycle controls. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Functional safety and embedded assurance**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 07: Industrial Ethernet and time-sensitive networking

**Learning outcomes:**
By the end of this session, learners should be able to explain industrial ethernet and time-sensitive networking, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Compare industrial Ethernet architectures, deterministic scheduling, redundancy and clock synchronisation. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Industrial Ethernet and time-sensitive networking**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Estimate traffic load and schedule critical frames against a bounded latency target. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Design a segmented lab network with time synchronisation and failure recovery. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on industrial ethernet and time-sensitive networking. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why is time synchronisation essential in distributed control?

**Self-check answer:**
Events and measurements must be ordered and coordinated; clock error can undermine control, protection and diagnosis. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Industrial Ethernet and time-sensitive networking**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 08: Operational technology threat modelling

**Learning outcomes:**
By the end of this session, learners should be able to explain operational technology threat modelling, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Apply asset inventory, trust boundaries, attack paths and defence-in-depth to industrial control environments. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Operational technology threat modelling**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Threat-model remote maintenance access to a PLC network and identify preventive/detective controls. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Produce a network-zone/conduit diagram and an incident-response sequence for a simulated lab. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on operational technology threat modelling. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why should OT security prioritise safety and availability alongside confidentiality?

**Self-check answer:**
Industrial systems control physical processes; security controls must preserve safe operation and reliable recovery. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Operational technology threat modelling**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 09: Industrial data acquisition and edge computing

**Learning outcomes:**
By the end of this session, learners should be able to explain industrial data acquisition and edge computing, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Design sampling, buffering, time-stamping and edge processing for industrial telemetry. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Industrial data acquisition and edge computing**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Estimate data rate and storage needs for multiple sensors with stated sampling and retention assumptions. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Build an edge pipeline with validation, buffering and store-and-forward behaviour. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on industrial data acquisition and edge computing. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
What is lost when edge telemetry lacks reliable timestamps and metadata?

**Self-check answer:**
Event ordering, correlation, calibration context and trustworthy operational diagnosis become unreliable. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Industrial data acquisition and edge computing**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 10: Digital twins and model-based engineering

**Learning outcomes:**
By the end of this session, learners should be able to explain digital twins and model-based engineering, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Distinguish digital model, shadow and twin; connect model fidelity to validation and operational synchronisation. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Digital twins and model-based engineering**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Map sensor data to model states and identify parameters requiring calibration. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Create a small process twin and compare predicted versus measured response under a disturbance. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on digital twins and model-based engineering. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Does a 3D visualisation alone qualify as a validated digital twin?

**Self-check answer:**
No. A useful twin requires a defined model, data linkage, validation and a purpose-specific fidelity claim. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Digital twins and model-based engineering**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 11: Renewable resource assessment and uncertainty

**Learning outcomes:**
By the end of this session, learners should be able to explain renewable resource assessment and uncertainty, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Analyse solar/wind resource distributions, capacity factors and measurement uncertainty. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Renewable resource assessment and uncertainty**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Estimate annual energy from a stated capacity factor and explain why nameplate capacity is not annual output. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Compare resource datasets and document spatial, temporal and measurement uncertainty. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on renewable resource assessment and uncertainty. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why should a single average resource value not determine project feasibility?

**Self-check answer:**
Variability, extremes, seasonal patterns, grid constraints and financing assumptions affect usable energy and economics. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Renewable resource assessment and uncertainty**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 12: Power converters and grid-interactive control

**Learning outcomes:**
By the end of this session, learners should be able to explain power converters and grid-interactive control, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Compare inverter topologies, modulation, DC-link dynamics and grid-following/grid-forming control. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Power converters and grid-interactive control**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Derive a simplified DC-link energy balance and relate power mismatch to voltage dynamics. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Simulate a converter response to irradiance/load changes and inspect current limits. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on power converters and grid-interactive control. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why must inverter control be assessed with network strength and protection context?

**Self-check answer:**
Control stability and fault response depend on grid impedance, system dynamics and protection coordination. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Power converters and grid-interactive control**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 13: Battery storage and degradation

**Learning outcomes:**
By the end of this session, learners should be able to explain battery storage and degradation, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Model state of charge, state of health, round-trip efficiency and degradation mechanisms. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Battery storage and degradation**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate usable energy from nominal capacity, depth-of-discharge and efficiency assumptions. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Compare dispatch schedules and estimate cycle-related degradation under a simplified model. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on battery storage and degradation. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why is nominal battery capacity not the same as deliverable lifetime energy?

**Self-check answer:**
Usable capacity, power limits, temperature, degradation, reserve margins and conversion losses reduce delivered energy. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Battery storage and degradation**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 14: Microgrids and islanded operation

**Learning outcomes:**
By the end of this session, learners should be able to explain microgrids and islanded operation, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Analyse microgrid power balance, droop control, grid-forming sources and islanding transitions. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Microgrids and islanded operation**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate a simplified active/reactive power sharing point and identify voltage/frequency trade-offs. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Simulate grid-connected and islanded modes with a load step and controlled reconnection. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on microgrids and islanded operation. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why does islanding require explicit protection and resynchronisation logic?

**Self-check answer:**
The system must isolate safely, maintain balance and match voltage, frequency and phase before reconnection. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Microgrids and islanded operation**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 15: Power-system stability with inverter-based resources

**Learning outcomes:**
By the end of this session, learners should be able to explain power-system stability with inverter-based resources, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Distinguish transient, small-signal and control-interaction stability in systems with power-electronic sources. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Power-system stability with inverter-based resources**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Interpret a simplified frequency response after a generation loss and identify synthetic inertia limitations. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Run a small simulation comparing synchronous and inverter-based response assumptions. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on power-system stability with inverter-based resources. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why can conventional synchronous-machine stability intuition be insufficient for inverter-rich grids?

**Self-check answer:**
Converter controls, current limits and fast control loops introduce different dynamics and constraints. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Power-system stability with inverter-based resources**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 16: Reliability engineering and maintenance optimisation

**Learning outcomes:**
By the end of this session, learners should be able to explain reliability engineering and maintenance optimisation, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Use failure modes, hazard rates, availability and condition monitoring to plan maintenance. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Reliability engineering and maintenance optimisation**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate steady-state availability for a simple repairable component and compare preventive strategies. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Build an FMEA and maintenance decision table for a renewable microgrid subsystem. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on reliability engineering and maintenance optimisation. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why can preventive maintenance increase cost without improving reliability?

**Self-check answer:**
Poorly targeted interventions can introduce maintenance-induced failures or consume resources without reducing dominant failure modes. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Reliability engineering and maintenance optimisation**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 17: Cyber-physical verification and hardware-in-the-loop

**Learning outcomes:**
By the end of this session, learners should be able to explain cyber-physical verification and hardware-in-the-loop, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Connect model-in-the-loop, software-in-the-loop, processor-in-the-loop and HIL testing. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Cyber-physical verification and hardware-in-the-loop**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Design a test case that injects sensor delay or packet loss and predicts safe system response. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Run a simulated HIL scenario and compare observed behaviour with requirements and tolerances. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on cyber-physical verification and hardware-in-the-loop. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
What does HIL add beyond a software-only simulation?

**Self-check answer:**
It exercises real controller hardware and interfaces against a simulated plant, exposing timing and integration effects. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Cyber-physical verification and hardware-in-the-loop**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 18: Sustainable design and lifecycle assessment

**Learning outcomes:**
By the end of this session, learners should be able to explain sustainable design and lifecycle assessment, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Compare lifecycle energy, embodied carbon, materials, repairability and end-of-life responsibilities. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Sustainable design and lifecycle assessment**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Calculate a simplified lifecycle inventory and identify the functional unit and system boundary. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Evaluate two design alternatives with transparent assumptions and sensitivity to electricity mix and lifetime. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on sustainable design and lifecycle assessment. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why must lifecycle comparisons use a consistent functional unit?

**Self-check answer:**
Without a common service/output basis, alternatives may be compared on unequal quantities or lifetimes. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.energy.gov/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nptel.ac.in/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Sustainable design and lifecycle assessment**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 19: Engineering procurement, standards and commissioning

**Learning outcomes:**
By the end of this session, learners should be able to explain engineering procurement, standards and commissioning, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Translate requirements into specifications, verification criteria, supplier evidence and commissioning plans. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Engineering procurement, standards and commissioning**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Create an acceptance matrix for an embedded renewable controller and distinguish factory from site tests. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Draft a commissioning sequence with hold points, safety roles and traceable records. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on engineering procurement, standards and commissioning. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
Why should a vendor datasheet not be treated as independent verification?

**Self-check answer:**
It is supplier evidence and may not demonstrate system-level performance under the actual installation conditions. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nptel.ac.in/ — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.nist.gov/cyberframework — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Engineering procurement, standards and commissioning**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.

## Day 20: Integrated embedded-renewable systems project

**Learning outcomes:**
By the end of this session, learners should be able to explain integrated embedded-renewable systems project, derive or select an appropriate method, apply it to a bounded case, and defend the result with evidence and stated limitations.

**Core study:**
Integrate embedded control, industrial communications, energy conversion, storage, cyber risk and assurance. Define the mathematical or physical object, the domain and the assumptions before applying a result. Separate exact statements from approximations, numerical evidence and interpretive choices. Identify the scale at which the model is intended to operate and which effects are deliberately omitted. Where the method depends on regularity, equilibrium, linearity, stationarity, constitutive behaviour or an asymptotic limit, state that dependency rather than treating it as implicit.

For **Integrated embedded-renewable systems project**, trace the stakeholder requirement to function, interface, design variable, constraint, failure mode and verification criterion. State load cases, boundary conditions, tolerances, safety factors, material properties and operating environment. Use sensitivity analysis and failure-mode reasoning; distinguish simulation evidence from verification and validation against an independent test.

**Worked example:**
Stress-test a microgrid controller against communication loss, sensor bias and power imbalance. Present the intermediate steps, not just the final result. Explain why the selected method is appropriate, identify the most important assumption and check the result using dimensions, a limiting case, conservation condition or independent calculation. If a numerical fit is used, report uncertainty and avoid false precision.

**Guided practice:**
Submit architecture, model, test evidence, safety/cyber risk register and lifecycle recommendation. Work in a supervised seminar or reproducible computational notebook. One learner presents the analysis, another challenges assumptions and proposes an alternative, and the group revises the conclusion. Keep a dated record of data, code, parameters, output and unresolved issues. Any practical activity involving specialist equipment must remain within approved institutional procedures.

**Independent work:**
Prepare a 700–1,000 word technical note or equivalent computational artefact on integrated embedded-renewable systems project. Include the research question, governing model, assumptions, method, evidence, result, sensitivity or error analysis, limitations and next experiment or calculation. Cite at least two sources and identify the exact sections, datasets or software versions used.

**Check:**
What makes an engineering integration project ready for independent review?

**Self-check answer:**
Traceable requirements, reproducible models/tests, explicit risks, validated interfaces and clearly documented unresolved issues. A complete response should state the scope of the claim, show the reasoning and identify at least one condition under which the conclusion could change.

**Study references:**
- https://www.nist.gov/cyberframework — authoritative reference portal or course collection. Select the exact chapter, course or record and document the item used.
- https://www.energy.gov/ — complementary source for checking terminology, method or context. Confirm access and reuse terms before assigning.
- Additional primary material: lecturer-selected peer-reviewed papers, standards, technical reports or curated datasets must be cited by author/organisation, title, date, DOI/accession or standard identifier.

**Evidence to retain:**
Retain the requirement-to-test traceability record for **Integrated embedded-renewable systems project**, design calculations, model and parameter versions, load and environment assumptions, risk/FMEA review, verification results, validation evidence and unresolved deviations. Identify the responsible reviewer for safety-critical decisions. Preserve lawful source access and version information; do not upload confidential, identifiable or copyrighted materials without permission.
**Purpose:** Complete a research-led investigation that integrates at least two of the programme's advanced methods. State a bounded question, explain why the selected methods are appropriate, and distinguish established results from model-dependent inference.

**Required submission:** (1) research question and literature/context review; (2) conceptual model and assumptions; (3) derivation or method specification; (4) data, code or practical evidence with provenance; (5) validation, sensitivity and uncertainty analysis; (6) ethics/safety and responsible-practice statement; (7) limitations and next-step proposal; and (8) oral defence.

**Assessment rubric (100 points):**
- Disciplinary depth and technical accuracy: 20
- Method selection, derivation and assumptions: 20
- Evidence quality, provenance and reproducibility: 15
- Analysis, validation and uncertainty: 20
- Ethics, safety, inclusion and responsible practice: 10
- Scholarly communication and citation: 10
- Defence and response to critique: 5

**Faculty release gate:** Qualified lecturers must verify all derivations, worked answers, current references, software versions, standards, workload, assessment fairness, accessibility and practical risk controls. These materials are instructional drafts, not accreditation or professional certification.
