# Track C2 — Embedded IoT Systems & Embedded Runtimes

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Embedded architecture, constraints and hardware interfaces

**Study time:** 110–140 minutes  
**Prerequisites:** C programming, binary/hexadecimal notation, basic digital logic and operating-system concepts.  
**Tools:** A microcontroller simulator or low-cost development board, compiler/toolchain, serial console and datasheets. Never connect experimental circuits to mains voltage or safety-critical equipment.

### Learning outcomes
1. Explain the major components of a microcontroller-based embedded system.
2. Distinguish CPU, memory, GPIO, timers, ADC, communication peripherals and interrupt controllers.
3. Translate timing, power, memory and reliability constraints into design requirements.
4. Read a pinout and a peripheral register description safely.
5. Build a testable hardware/software boundary and document assumptions.

### 1. What makes an embedded system different?
An embedded system is a computing system designed as part of a larger device or product. It may have limited RAM, flash, processing capacity, power budget, physical interfaces and timing requirements. Unlike a general-purpose desktop application, an embedded program may interact directly with sensors, actuators and hardware registers.

Constraints should be quantified where possible: maximum response time, sampling frequency, RAM budget, flash budget, power target, temperature range and expected operating life. “Real-time” means correctness depends partly on meeting timing constraints; it does not simply mean “fast”.

### 2. Architecture and interfaces
A typical microcontroller system includes:
- CPU core and interrupt controller;
- flash for program storage;
- SRAM for runtime state;
- GPIO for digital input/output;
- timers/counters for scheduling and measurement;
- ADC/DAC where analog conversion is needed;
- serial peripherals such as UART, SPI and I²C;
- clock and reset circuitry.

Peripheral registers are hardware-defined interfaces. Incorrect register access can hang the device or damage external hardware if pins are configured improperly. Begin with a simulator or board vendor's documented examples.

### 3. Worked requirement example
A temperature monitor must sample a sensor every 100 ms, update a display within 250 ms, and operate from a small battery. Convert this into measurable requirements:
- sampling period: 100 ms;
- maximum sensor-to-display latency: 250 ms;
- memory and flash limits from the selected MCU datasheet;
- acceptable power consumption measured under a stated duty cycle;
- defined behaviour when the sensor is disconnected or returns out-of-range values.

A design that samples every 500 ms may appear functional but violates the requirement even if the display is correct.

### 4. Guided lab
1. Select a documented development board or simulator.
2. Record MCU part number, clock, RAM, flash, GPIO voltage levels and available peripherals.
3. Identify one input pin and one output pin from the pinout.
4. Create a simple digital input/output example in the simulator.
5. Record the build size and memory report.
6. Draw the data path from sensor input through firmware processing to output.
7. State all electrical assumptions and safety limits.

### 5. Independent practice
Write a one-page system specification for a battery-powered room sensor. Include sampling rate, response time, power assumptions, memory budget, sensor fault handling, communication method and a verification test for each requirement. Do not claim a power estimate without measurement or a datasheet calculation.

### 6. Knowledge check
1. What is an embedded system?  
   **Answer:** A computing system integrated into a larger device or product for a defined function.
2. What does GPIO provide?  
   **Answer:** Configurable digital input and output pins.
3. What is a hard real-time constraint?  
   **Answer:** A deadline whose violation is considered system failure under the specification.
4. Why read the MCU datasheet?  
   **Answer:** It defines electrical, memory, peripheral and timing constraints.
5. Why start with a simulator?  
   **Answer:** It permits safe experimentation without risking hardware or connected equipment.

### 7. Mastery evidence
Submit the MCU selection note, requirement table, architecture diagram, pin/peripheral mapping and a simple simulator or board demonstration. Include build and memory reports.

### 8. References
- Arm Cortex-M documentation: https://developer.arm.com/documentation — free technical documentation; architecture-specific.
- Microchip device documentation: https://www.microchip.com/en-us/tools-resources/documentation — free datasheets and application notes.
- STMicroelectronics STM32 documentation: https://www.st.com/content/st_com/en/support/learning/stm32-education.html — free learning resources; device-specific.
- Zephyr Project documentation: https://docs.zephyrproject.org/latest/ — free RTOS documentation.
- NIST IoT cybersecurity guidance: https://www.nist.gov/itl/applied-cybersecurity/nist-cybersecurity-iot-program — free guidance.

## Day 2: C and Rust embedded foundations — memory-mapped I/O and safe interfaces

**Study time:** 110–140 minutes  
**Prerequisites:** C pointers, integer types, Rust ownership basics and Day 1 MCU architecture.  
**Tools:** Host compiler for initial exercises, embedded target toolchain or simulator, and vendor HAL documentation.

### Learning outcomes
1. Explain memory-mapped peripheral registers at a conceptual level.
2. Distinguish volatile access from synchronization and atomicity.
3. Use fixed-width integer types and bit masks to reason about registers.
4. Explain how Rust ownership and type abstractions can constrain hardware access.
5. Separate portable application logic from hardware-specific drivers.

### 1. Memory-mapped I/O
Some microcontrollers expose peripherals through addresses in the processor's address space. Reading or writing a register communicates with hardware rather than ordinary RAM. A register may have read-only, write-only, write-one-to-clear or reserved bits. Never assume that a normal memory assignment is safe without the device reference manual.

In C, `volatile` informs the compiler that accesses are observable and should not be optimized away in the same way as ordinary memory accesses. It does not make operations atomic, does not provide thread synchronization and does not replace memory barriers where the hardware/architecture requires them.

### 2. Worked bit-mask example
Suppose a documented 8-bit control register uses bit 2 as an enable bit. A conceptual mask is:
`ENABLE = 1u << 2`.

To set the bit while preserving other documented writable bits:
`control = control | ENABLE`.

To clear it:
`control = control & ~ENABLE`.

This is only a bit-manipulation illustration. Real registers may have special write semantics; read-modify-write may be unsafe if bits change asynchronously or have write-one-to-clear behaviour. Follow the peripheral manual.

### 3. Safe interface design
Keep hardware register access inside a small driver module. Expose higher-level operations such as `sensor_read()` or `led_set(on)` rather than letting every application function manipulate addresses. This makes host-based unit testing possible and reduces the number of places where hardware-specific assumptions appear.

Rust can encapsulate unsafe register access inside a small audited module and expose safe types that enforce valid states. The `unsafe` keyword marks where the programmer must uphold invariants; it does not make the operation automatically correct.

### 4. Guided lab
1. Implement pure C functions that set, clear and test a bit in a normal integer variable.
2. Unit-test all 8-bit values for the selected bit.
3. Move register-like operations behind a driver interface.
4. Create a mock driver for host tests.
5. If using Rust, implement a safe wrapper around a mock peripheral and document any unsafe block.
6. Compare the host-test build with the embedded target build; record the target triple and compiler version.

### 5. Independent practice
Design a driver API for a digital sensor. Define initialization, read, timeout and error behaviour. Include a mock implementation for host tests and a target-specific adapter. Explain why volatile, atomic and synchronization are three different concepts.

### 6. Knowledge check
1. What does volatile guarantee in C?  
   **Answer:** It constrains compiler treatment of accesses to volatile objects; it does not guarantee atomicity or thread synchronization.
2. What does a bit mask do?  
   **Answer:** It selects or modifies specific bit positions using bitwise operations.
3. Why isolate register access?  
   **Answer:** It localizes hardware-specific assumptions and allows higher-level code to be tested with mocks.
4. Does Rust unsafe code automatically become safe?  
   **Answer:** No. The programmer must uphold the documented safety invariants.
5. Can every register use read-modify-write safely?  
   **Answer:** No. Register semantics and asynchronous hardware changes may make it unsafe.

### 7. Mastery evidence
Submit tested bit operations, driver interface, mock tests, target configuration and a safety note for every hardware-specific operation. Do not use undocumented register addresses.

### 8. References
- ISO C draft N1570, volatile-qualified types: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — free committee draft.
- Rust Embedded Book: https://docs.rust-embedded.org/book/ — free community documentation.
- Embedded Rust Discovery: https://docs.rust-embedded.org/discovery/ — free learning material.
- Arm CMSIS documentation: https://arm-software.github.io/CMSIS_6/latest/General/index.html — free official documentation.
- Zephyr device driver model: https://docs.zephyrproject.org/latest/kernel/drivers/index.html — free documentation.

## Day 3: Zephyr RTOS architecture, threads and scheduling

**Study time:** 110–140 minutes  
**Prerequisites:** Day 1 embedded constraints, Day 2 driver interfaces, C or Rust concurrency basics.  
**Tools:** Zephyr SDK, west, QEMU-supported board or a compatible development board. A simulator is preferred for first exercises.

### Learning outcomes
1. Explain the role of a real-time operating system in an embedded application.
2. Distinguish threads, priorities, cooperative/preemptive scheduling and interrupt context.
3. Use Zephyr's thread and kernel-object concepts in a small sample.
4. Explain why blocking work should not be performed in interrupt context.
5. Analyze stack, priority inversion and scheduling risks at a basic level.

### 1. RTOS concepts
A real-time operating system provides mechanisms for scheduling work and coordinating access to shared resources. Zephyr includes threads, priorities, timers, queues, semaphores, mutexes, device drivers and configuration options. It is designed for constrained devices, but its features and memory footprint depend on the build configuration.

An interrupt service routine should be short and bounded. It may acknowledge hardware and signal a thread to perform longer processing. Blocking operations generally belong in thread context, not an ISR.

### 2. Worked scheduling example
A device has:
- sensor acquisition every 100 ms;
- display update every 250 ms;
- background logging when storage is available.

The sensor task has a tighter deadline than display rendering, but priorities alone do not prove deadline satisfaction. Analyze worst-case execution time, blocking, interrupt load and resource contention. If the logging thread holds a mutex needed by the sensor thread, priority inversion may delay the high-priority task.

### 3. Guided lab
1. Install the Zephyr SDK and west following official instructions.
2. Build the `hello_world` sample for a QEMU board.
3. Create two threads with different priorities that print bounded status messages.
4. Add a message queue to pass sensor-like sample values from a producer to a consumer.
5. Use a timer to schedule periodic work.
6. Record stack sizes and build memory report.
7. Test thread termination and queue-full behaviour.

### 4. Priority inversion exercise
Create a conceptual scenario with low-, medium- and high-priority tasks sharing a resource. Trace how a low-priority task holding a mutex can block a high-priority task while a medium-priority task runs. Explain how priority inheritance can reduce this effect, and why lock duration still matters.

### 5. Independent practice
Implement a periodic sensor pipeline in the simulator: timer/event producer, bounded queue, processing thread and display/logging thread. Define overflow behaviour, missed-sample policy and deadline metrics. Do not connect it to safety-critical hardware.

### 6. Knowledge check
1. What is a thread priority?  
   **Answer:** A scheduling attribute used by the RTOS when selecting runnable threads.
2. Why keep an ISR short?  
   **Answer:** Long ISR work increases interrupt latency and can block time-critical system activity.
3. What is priority inversion?  
   **Answer:** A higher-priority task is delayed by a lower-priority task holding a required resource, potentially worsened by medium-priority work.
4. Does a higher priority guarantee a deadline?  
   **Answer:** No. Worst-case execution time, blocking, interrupts and scheduling policy must be analyzed.
5. Why use a bounded message queue?  
   **Answer:** It makes memory use finite and forces an explicit overflow/backpressure policy.

### 7. Mastery evidence
Submit build configuration, thread/queue source, timing trace, stack/memory report and a scheduling analysis. Include exact Zephyr version and board/simulator target.

### 8. References
- Zephyr Project documentation: https://docs.zephyrproject.org/latest/ — free official documentation.
- Zephyr getting started guide: https://docs.zephyrproject.org/latest/develop/getting_started/index.html — free instructions.
- Zephyr kernel services: https://docs.zephyrproject.org/latest/kernel/services/index.html — free documentation.
- Arm Cortex-M interrupt documentation: https://developer.arm.com/documentation — free architecture resources.
- FreeRTOS kernel book: https://freertos.org/Documentation/RTOS_book.html — free online book; use for conceptual comparison, not as Zephyr API reference.

## Day 4: Synchronization, timing and real-time behavior

**Study time:** 110–140 minutes  
**Prerequisites:** Zephyr threads, queues, timers, mutexes and basic concurrency.  
**Tools:** Zephyr simulator or board, tracing/logging and a timing measurement method.

### Learning outcomes
1. Distinguish latency, jitter, throughput and deadline.
2. Explain mutexes, semaphores, message queues and atomic operations.
3. Identify race conditions and priority inversion in a small RTOS application.
4. Estimate response time from execution and blocking components.
5. Design a bounded synchronization strategy for periodic tasks.

### 1. Timing terminology
- **Latency:** time from an event to the associated response.
- **Jitter:** variation in timing between repeated events.
- **Throughput:** amount of work completed per unit time.
- **Deadline:** latest acceptable completion time for a task.
- **Worst-case execution time (WCET):** an upper bound under stated assumptions, not the average observed runtime.

A system can have high throughput and still miss a deadline. A fast average response does not prove a safe worst-case response.

### 2. Synchronization primitives
A mutex provides exclusive ownership of a shared resource and is typically owned by the thread that locks it. A semaphore is a signaling/counting primitive and may be used to represent available resources or events. A message queue transfers data between contexts and can reduce shared mutable state. Atomics support specific indivisible operations but do not automatically make a multi-step algorithm race-free.

Choose a primitive that matches the invariant. Keep critical sections short and never wait for slow I/O while holding a mutex.

### 3. Worked timing budget
A periodic sensor task has a 100 ms period. Suppose its measured execution time is 8 ms, worst-case blocking is estimated at 4 ms, and interrupt interference is bounded at 3 ms for the analysis window. A simple response-time estimate is 15 ms under these assumptions. It is below the 100 ms period, but this is not a complete schedulability proof: higher-priority interference, release jitter and all shared-resource blocking must also be considered.

### 4. Guided lab
1. Create a producer and consumer that share sensor samples through a queue.
2. Add a deliberately unsafe shared counter and run any available race-analysis support.
3. Replace it with an appropriate mutex or atomic counter.
4. Add a periodic timer and record release-to-completion latency.
5. Introduce controlled workload variation and measure jitter.
6. Set a queue capacity and test overflow handling.
7. Record the assumptions behind any timing claim.

### 5. Independent practice
Design a three-task system with sensor acquisition, control calculation and telemetry. Define priorities, periods, deadlines, shared resources and queue capacities. Draw a task interaction graph and calculate a conservative timing budget. Explain what measurements or formal analysis would be needed before deploying it in a real control system.

### 6. Knowledge check
1. What is jitter?  
   **Answer:** Variation in timing across repeated events or responses.
2. Does a mutex make an entire application thread-safe?  
   **Answer:** No. It protects only the state and critical sections guarded by the mutex.
3. Why avoid I/O inside a critical section?  
   **Answer:** Slow or blocking I/O extends lock hold time and increases contention and deadline risk.
4. What does WCET mean?  
   **Answer:** A defensible upper bound on execution time under stated hardware and workload assumptions.
5. Is an average latency below the deadline sufficient?  
   **Answer:** No. Worst-case response and interference must be considered.

### 7. Mastery evidence
Submit timing traces, synchronization design, queue overflow tests, race analysis and a response-time estimate with explicit assumptions. Label measured values separately from theoretical bounds.

### 8. References
- Zephyr synchronization primitives: https://docs.zephyrproject.org/latest/kernel/services/synchronization/index.html — free documentation.
- Zephyr timing: https://docs.zephyrproject.org/latest/kernel/services/timing/index.html — free documentation.
- Buttazzo, *Hard Real-Time Computing Systems* — textbook; paid access may apply.
- NIST, real-time and embedded systems resources: https://www.nist.gov/ — free publications vary by topic.
- FreeRTOS kernel book: https://freertos.org/Documentation/RTOS_book.html — free conceptual reference.

## Day 5: Device drivers, device tree and hardware abstraction

**Study time:** 110–140 minutes  
**Prerequisites:** MCU peripherals, C/Rust interfaces, Zephyr device model and basic hardware datasheets.  
**Tools:** Zephyr SDK, QEMU or supported board, device-tree compiler and documented sensor/GPIO examples.

### Learning outcomes
1. Explain the role of a device driver and hardware abstraction layer.
2. Read a device-tree node, compatible string, register range and GPIO specification.
3. Use a supported Zephyr driver API rather than hard-coding peripheral addresses.
4. Separate board configuration from application logic.
5. Test driver behaviour with a simulator or mock and document hardware assumptions.

### 1. Why device tree?
Embedded software may run on several boards with similar peripherals but different pin mappings and hardware connections. A device tree describes hardware configuration separately from application logic. Zephyr uses device-tree source files and bindings to generate configuration consumed by drivers and applications.

A device tree does not prove that the physical board is wired as described. The board revision, schematic and datasheet remain authoritative.

### 2. Driver responsibilities
A driver translates a stable software API into device-specific operations. It should validate configuration, manage resources, report errors and follow the hardware's timing and concurrency requirements. A driver must not silently claim success when a peripheral is unavailable.

### 3. Worked example: GPIO abstraction
A typical Zephyr application obtains a GPIO specification from the device tree and uses the GPIO API to configure and set a pin. The exact node label, pin number and active level depend on the board. Use the official sample for the chosen board rather than copying a pin number from another device.

The application should express intent—such as setting an LED on—while the board configuration determines the physical pin.

### 4. Guided lab
1. Build the Zephyr `blinky` sample for a supported QEMU target or board.
2. Locate the board's LED alias in the generated device tree.
3. Trace the alias to its GPIO controller, pin and active-level configuration.
4. Change only the documented board overlay and rebuild.
5. Test the LED behaviour in the simulator or on a low-voltage development board.
6. Inspect build output for device-tree errors and warnings.
7. Record board revision and toolchain version.

### 5. Independent practice
Create a simple sensor-driver interface with init, read and error reporting. Implement a mock driver for host tests and a target adapter using an existing supported Zephyr sensor driver. Test missing-device, timeout and out-of-range readings. Do not write raw register values without a datasheet-backed explanation.

### 6. Knowledge check
1. What does a device tree describe?  
   **Answer:** Hardware configuration and relationships used to configure software for a particular board/system.
2. Why use a driver API?  
   **Answer:** It isolates hardware-specific details and gives application code a consistent interface.
3. Does a valid device tree prove correct physical wiring?  
   **Answer:** No. Board schematics, revision and physical verification are still needed.
4. What should a driver do when hardware is absent?  
   **Answer:** Return a clear error and avoid pretending the operation succeeded.
5. Why test with a mock?  
   **Answer:** It allows application logic to be tested without the physical peripheral.

### 7. Mastery evidence
Submit the device-tree trace, build commands, driver interface, mock tests and hardware configuration note. Include the board and revision used.

### 8. References
- Zephyr device tree guide: https://docs.zephyrproject.org/latest/build/dts/index.html — free official documentation.
- Zephyr device driver model: https://docs.zephyrproject.org/latest/kernel/drivers/index.html — free official documentation.
- Zephyr GPIO API: https://docs.zephyrproject.org/latest/hardware/peripherals/gpio.html — free API documentation.
- Zephyr sensor API: https://docs.zephyrproject.org/latest/hardware/peripherals/sensor/index.html — free documentation.
- Device Tree Specification: https://devicetree-specification.readthedocs.io/ — free specification.

## Day 6: ROS 2 concepts, nodes, topics and message flow

**Study time:** 110–140 minutes  
**Prerequisites:** Linux, basic Python or C++, process communication, message queues and embedded networking concepts.  
**Tools:** ROS 2 supported distribution, turtlesim or another simulator, command-line tools and a local development environment.

### Learning outcomes
1. Explain ROS 2 nodes, topics, messages, services, actions and parameters.
2. Distinguish publish/subscribe communication from request/response and long-running actions.
3. Inspect a ROS 2 graph and topic message types.
4. Explain Quality of Service (QoS) settings at a high level.
5. Build a simple simulated sensor-to-controller data path and test its failure behaviour.

### 1. ROS 2 architecture
ROS 2 is a middleware and tooling ecosystem for robot software. A node is a process or logical component that performs a task. Nodes communicate through topics (publish/subscribe), services (request/response) and actions (goal-oriented work with feedback and cancellation). Messages have defined types.

ROS 2 uses a middleware abstraction and DDS implementations for communication. Discovery, reliability, history depth and durability depend on QoS and the selected middleware configuration.

### 2. Worked message flow
A simulated sensor node publishes a `sensor_msgs/msg/Temperature` message on a topic. A controller node subscribes, validates the reading and publishes a bounded command. A monitoring node observes the command and records timestamp and sequence information.

The controller should not assume that every sample arrives, that timestamps are synchronized or that the publisher is trustworthy. It must handle stale, missing and out-of-range data.

### 3. Guided lab
1. Install a supported ROS 2 distribution following official instructions.
2. Run turtlesim or another local simulator.
3. Inspect nodes and topics using `ros2 node list` and `ros2 topic list`.
4. Echo a topic and inspect its message type.
5. Create a publisher and subscriber using the official tutorial.
6. Add a range check and stale-message timeout.
7. Test what happens when the publisher stops.
8. Record ROS 2 distribution, RMW implementation and QoS profile.

### 4. QoS and reliability
QoS profiles can control history, depth, reliability, durability, deadline and liveliness. A reliable setting may retry delivery, while best-effort may drop samples to reduce latency. The correct choice depends on the data: a high-rate sensor stream may prefer recent values, while a configuration update may need reliable delivery.

QoS compatibility must be considered across publisher and subscriber; mismatched settings can prevent communication.

### 5. Independent practice
Build a simulated temperature pipeline with sensor, controller and monitor nodes. Add a stale-data condition, range validation and an explicit QoS profile. Produce a diagram and tests for normal, missing and delayed messages. Do not connect the controller to real actuators.

### 6. Knowledge check
1. What is a ROS 2 node?  
   **Answer:** A component that performs computation and communicates through ROS interfaces.
2. When use a topic?  
   **Answer:** For publish/subscribe streams where consumers receive messages asynchronously.
3. What is a ROS 2 service?  
   **Answer:** A request/response interaction for a bounded operation.
4. Why does QoS matter?  
   **Answer:** It controls delivery, history and timing behaviour and must be compatible across endpoints.
5. Should a robot controller trust every sensor value?  
   **Answer:** No. It must validate range, freshness, source and failure conditions.

### 7. Mastery evidence
Submit node graph, topic/message inspection, source, QoS explanation, simulation tests and a failure-handling report. Clearly state that the experiment used simulation.

### 8. References
- ROS 2 documentation: https://docs.ros.org/en/rolling/ — free documentation; choose a supported stable distribution for implementation.
- ROS 2 beginner tutorials: https://docs.ros.org/en/rolling/Tutorials/Beginner-CLI-Tools.html — free tutorials.
- ROS 2 QoS settings: https://docs.ros.org/en/rolling/Concepts/Intermediate/About-Quality-of-Service-Settings.html — free documentation.
- ROS 2 design: https://design.ros2.org/ — free architecture documents.
- Open Robotics: https://www.openrobotics.org/ — project and community resources.

## Day 7: Robotics data pipelines, sensor fusion and observability

**Study time:** 110–140 minutes  
**Prerequisites:** ROS 2 nodes/topics, timestamps, queues, basic linear algebra and sensor data types.  
**Tools:** ROS 2 simulator, bag recording/playback, Python or C++ and plotting tools.

### Learning outcomes
1. Design a sensor-data pipeline with explicit message types and timestamps.
2. Explain why timestamps, frame IDs and units matter in robotics.
3. Record and replay a ROS 2 data stream for reproducible debugging.
4. Identify stale data, dropped messages and mismatched coordinate frames.
5. Describe sensor fusion at a conceptual level and state the assumptions of a simple estimator.

### 1. From sensor to decision
Robotics pipelines combine measurements from cameras, inertial sensors, encoders, range sensors and other devices. A message should carry not only a value but also its timestamp, coordinate frame and quality/context metadata. Combining measurements without checking time alignment or coordinate frames can produce plausible but incorrect estimates.

### 2. Worked example: moving average
For sensor samples x1, x2 and x3, a three-sample moving average is:
`y = (x1 + x2 + x3) / 3`.

If samples are 20, 22 and 21, the average is 21. This smooths some high-frequency noise but introduces delay and can hide rapid changes. It is not a substitute for a validated estimator or safety limit.

### 3. Guided lab: record and replay
1. Use a simulated sensor publisher.
2. Record the relevant topics with ROS 2 bag.
3. Inspect message timestamps and frequency.
4. Stop the publisher and replay the bag.
5. Compare live and replayed output.
6. Introduce delayed messages in the simulator and identify stale data.
7. Plot values against timestamps and note dropped or duplicated samples.

### 4. Sensor fusion concepts
Sensor fusion combines complementary measurements. A simple complementary filter may combine a fast but drifting gyroscope estimate with a slower but stable accelerometer estimate. A Kalman filter formalizes estimation using a state model, observation model and uncertainty covariance. Do not use a filter without understanding assumptions about noise, timing and model validity.

### 5. Independent practice
Build a simulated pipeline with two sensors that publish values at different rates. Synchronize or approximate synchronization using timestamps, report stale measurements and plot the resulting estimate. State how missing or out-of-order messages are handled.

### 6. Knowledge check
1. Why include timestamps?  
   **Answer:** To reason about measurement time, delay, ordering and synchronization.
2. What does a coordinate frame identify?  
   **Answer:** The reference frame in which a position, vector or orientation is expressed.
3. Does a moving average eliminate all noise?  
   **Answer:** No. It smooths some variation but introduces lag and has limitations.
4. What is a ROS 2 bag useful for?  
   **Answer:** Recording and replaying message streams for debugging and reproducibility.
5. Why can mismatched coordinate frames be dangerous?  
   **Answer:** Values may be interpreted in the wrong reference frame and lead to incorrect motion or state estimates.

### 7. Mastery evidence
Submit a recorded bag, message schema, frequency/timestamp analysis, plots and a report of stale/out-of-order handling. Identify the simulated nature of the experiment.

### 8. References
- ROS 2 bag tutorials: https://docs.ros.org/en/rolling/Tutorials/Beginner-CLI-Tools/Recording-And-Playing-Back-Data.html — free documentation.
- ROS 2 message filters: https://docs.ros.org/en/rolling/p/message_filters/ — free API documentation.
- ROS 2 tf2: https://docs.ros.org/en/rolling/Concepts/Intermediate/About-Tf2.html — free coordinate-frame documentation.
- Kalman, *A New Approach to Linear Filtering and Prediction Problems*: https://doi.org/10.1115/1.3662552 — foundational paper; access may vary.
- Open Robotics tutorials: https://docs.ros.org/ — free documentation.

## Day 8: IoT security, device identity and secure updates

**Study time:** 110–140 minutes  
**Prerequisites:** Embedded architecture, networking, TLS concepts, device-tree/driver boundaries and basic threat modelling.  
**Tools:** Local simulator, test certificates, MQTT broker in an isolated network and a sample firmware image. Do not test public IoT devices.

### Learning outcomes
1. Identify assets, trust boundaries and attack surfaces in an IoT system.
2. Explain device identity, mutual authentication and secure communication.
3. Describe secure boot, signed firmware updates and rollback protection.
4. Apply least privilege and secret-storage principles to an embedded design.
5. Create a threat model and security test plan for a simulated device.

### 1. IoT threat model
An IoT device may be physically accessible, deployed for years and connected through networks with limited monitoring. Assets include firmware integrity, device credentials, sensor data, user privacy and control commands. Threats include credential extraction, unauthorized updates, insecure provisioning, exposed debug interfaces, replayed commands and insecure cloud APIs.

A secure design starts with assets and trust boundaries rather than a checklist of products.

### 2. Worked architecture
A device has a unique identity credential, establishes a mutually authenticated TLS connection to a broker, publishes sensor readings and accepts only authorized commands. Firmware updates are signed by a trusted release key; the bootloader verifies the signature before installation. A version counter or protected rollback policy prevents downgrade to a known-vulnerable image.

TLS protects transport, but it does not by itself prove that firmware is trustworthy or that the device's private key is safely stored.

### 3. Guided lab
1. Draw the device, provisioning station, broker and update server trust boundaries.
2. Create test-only certificates for a local broker.
3. Configure a simulated device client to authenticate.
4. Reject an unauthenticated client.
5. Create a dummy firmware manifest with version and checksum.
6. Verify a test signature using a public key and reject a modified image.
7. Document where a production device would store its private key and why ordinary flash storage may be insufficient.

### 4. Independent practice
Write a threat model using STRIDE or another documented method. For each threat, identify affected asset, precondition, impact, mitigation and verification test. Include secure provisioning, key rotation, debug-port policy, update rollback, physical access and data minimization.

### 5. Knowledge check
1. Does TLS alone guarantee firmware integrity?  
   **Answer:** No. Firmware authenticity requires a verified signing and boot/update chain.
2. Why use unique device credentials?  
   **Answer:** A compromise of one device should not automatically compromise an entire fleet.
3. What is rollback protection?  
   **Answer:** A control that prevents installing an older vulnerable firmware version when policy forbids it.
4. What is least privilege?  
   **Answer:** Giving each component only the permissions necessary for its function.
5. Why include physical access in an IoT threat model?  
   **Answer:** Devices may be accessible to attackers who can inspect, reset or tamper with hardware.

### 6. Mastery evidence
Submit architecture and trust-boundary diagrams, threat table, local authentication test, signature verification test and a secure-update design. Use only test keys and a simulated device.

### 7. References
- NISTIR 8259A, IoT Device Cybersecurity Capability Core Baseline: https://csrc.nist.gov/pubs/ir/8259/a/final — free official guidance.
- NIST SP 800-213, IoT Device Cybersecurity Guidance: https://csrc.nist.gov/pubs/sp/800/213/final — free official guidance.
- OWASP Internet of Things project: https://owasp.org/www-project-internet-of-things/ — free security guidance.
- Zephyr security documentation: https://docs.zephyrproject.org/latest/security/index.html — free documentation.
- RFC 8446, TLS 1.3: https://www.rfc-editor.org/rfc/rfc8446 — free protocol specification.

## Day 9: Embedded testing, hardware abstraction and fault injection

**Study time:** 110–140 minutes  
**Prerequisites:** Drivers, RTOS scheduling, ROS 2/simulation and IoT security fundamentals.  
**Tools:** Host unit-test framework, simulator, hardware-in-the-loop setup if available, logic analyzer only on low-voltage safe signals.

### Learning outcomes
1. Distinguish host unit tests, simulator tests, hardware-in-the-loop and system acceptance tests.
2. Use a hardware abstraction layer to test logic independently from peripherals.
3. Design tests for timeouts, sensor faults, queue overflow and reset behaviour.
4. Apply bounded fault injection in a simulator.
5. Record test coverage and limitations without overstating physical validation.

### 1. Test layers
- **Unit tests:** verify pure functions and state transitions on the host.
- **Driver tests:** validate API behaviour using mocks or fakes.
- **Simulation:** exercise RTOS tasks and device behaviour in a virtual target.
- **Hardware-in-the-loop:** run software against real hardware interfaces in a controlled rig.
- **System acceptance:** verify requirements under representative operating conditions.

Passing host tests does not prove electrical compatibility or timing on the real board. Each layer answers a different question.

### 2. Worked example: sensor abstraction
Define an interface that returns either a valid reading or a structured error (disconnected, timeout, out-of-range). The application logic consumes this interface. A mock implementation can return a sequence of normal and failing readings so tests verify recovery without a physical sensor.

### 3. Guided lab
1. Extract a pure sensor conversion function from the driver.
2. Test valid, boundary and invalid raw values on the host.
3. Add a mock sensor that times out after a configurable number of reads.
4. Test application behaviour when a sample is missing.
5. Run the same state machine in the simulator.
6. If hardware is available, repeat with a low-voltage sensor board and record board revision, power and wiring.
7. Compare host, simulation and hardware results.

### 4. Fault injection
Inject one fault at a time: sensor disconnect, stale timestamp, queue full, delayed message, communication CRC error or reset during a non-critical update. Define the expected safe state before running the test. Do not inject faults into safety-critical or live control systems.

### 5. Independent practice
Create a verification matrix mapping each system requirement to test level, method, expected result, observed result and evidence. Include at least one negative test for each driver and a recovery test after a simulated fault.

### 6. Knowledge check
1. What does a host unit test validate?  
   **Answer:** Logic that can be exercised independently of the physical target.
2. Does simulation prove electrical correctness?  
   **Answer:** No. Physical hardware and electrical verification are still required.
3. Why inject one fault at a time?  
   **Answer:** It makes cause and effect easier to isolate.
4. What is a hardware abstraction layer?  
   **Answer:** A software boundary that separates application logic from device-specific details.
5. Why record board revision?  
   **Answer:** Hardware revisions can change pin mappings, peripherals and electrical behaviour.

### 7. Mastery evidence
Submit test matrix, host tests, simulator logs, fault-injection cases and hardware evidence if available. Explicitly label tests not performed.

### 8. References
- Zephyr testing documentation: https://docs.zephyrproject.org/latest/develop/test/index.html — free documentation.
- Zephyr Twister: https://docs.zephyrproject.org/latest/develop/test/twister.html — free test-runner documentation.
- Unity C test framework: https://github.com/ThrowTheSwitch/Unity — open-source project; inspect licence.
- Ceedling: https://github.com/ThrowTheSwitch/Ceedling — open-source C build/test tool; inspect licence.
- NASA Systems Engineering Handbook: https://www.nasa.gov/reference/systems-engineering-handbook/ — free engineering reference.

## Day 10: Embedded systems capstone and technical defense

**Study time:** 2–3 project days plus a 20–30 minute defense  
**Prerequisites:** Days 1–9 of this track.  
**Tools:** Zephyr or another documented RTOS, simulator or low-voltage development board, Git and test tools.

### Capstone brief
Build a simulated embedded monitoring system that samples a sensor, processes data under timing constraints, communicates status and handles faults safely. Physical hardware is optional. The project must not control mains voltage, vehicles, medical devices or safety-critical equipment.

### Learning outcomes
You will demonstrate that you can:
1. define measurable hardware and timing requirements;
2. select an MCU or simulator target based on documented constraints;
3. implement a driver abstraction and RTOS task structure;
4. manage synchronization, queues and deadlines;
5. model device identity and secure update behaviour;
6. test fault conditions and document evidence;
7. defend limitations and next verification steps.

### 1. Required deliverables
- system requirements and architecture diagram;
- MCU/board selection and pin/peripheral map;
- RTOS task and timing model;
- driver abstraction and application source;
- host and simulation tests;
- fault-injection results;
- security threat model;
- build configuration and memory report;
- reproducible repository and setup instructions;
- limitations and oral defense.

### 2. Suggested project
A room-monitoring device can:
- read simulated temperature/humidity;
- reject stale or out-of-range samples;
- update a display/status topic;
- record summary telemetry;
- handle sensor disconnection;
- authenticate to a local test broker;
- accept only signed test firmware metadata.

Keep all actuators simulated. If a physical board is used, restrict the experiment to documented low-voltage peripherals.

### Worked example: detect a missed sampling deadline

Assume a sensor task is scheduled every 100 ms and a processing task normally consumes 12 ms per sample. If the processing task is blocked for 140 ms by an unbounded operation, at least one sampling deadline may be missed. A correct design should define whether samples are queued, dropped or coalesced, and how the missed deadline is recorded. The right policy depends on whether the application needs every sample or only the latest state. A queue that grows without bound is not a valid solution to sustained overload.

### Guided practice
1. Write the timing budget for sensor read, validation, queue transfer and publication.
2. Implement a bounded queue and choose an explicit full-queue policy.
3. Simulate sensor disconnect and out-of-range data.
4. Add a watchdog or health signal appropriate to the simulator/board.
5. Inject processing delay and record deadline misses.
6. Verify recovery after the sensor returns.
7. Compare measured timing with the stated budget and explain measurement uncertainty.

### Independent practice
Change the project to a battery-powered device that samples every second and transmits a summary every minute. Estimate active and sleep time, define a power-aware sampling policy, and test how missed network connectivity affects the data buffer. State which behaviours are simulated and which were measured on hardware.

### Knowledge check
1. What is a deadline miss? **Answer:** A required task or response does not complete by its specified time.
2. Why bound a queue? **Answer:** To prevent unbounded memory growth when production exceeds consumption.
3. Should every sensor application drop old samples? **Answer:** No; the correct policy depends on the semantics and freshness requirements.
4. What does a watchdog detect? **Answer:** A failure to make expected progress within a configured interval; it does not prove the whole system is correct.
5. Why distinguish simulated from measured timing? **Answer:** A simulator may not model real hardware scheduling, interrupt latency, cache behaviour or peripheral timing.

### 3. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Requirements and hardware reasoning | 15% | Measurable specification and board analysis |
| RTOS and concurrency design | 20% | Task model, queues and timing |
| Driver and abstraction quality | 15% | Hardware boundary and tests |
| Security and fault handling | 20% | Threat model and fault response |
| Verification and reproducibility | 20% | Test matrix, logs and clean build |
| Technical defense | 10% | Clear reasoning and limitations |

### 4. Defense questions
- Which requirements drive the hardware selection?
- What is the worst-case timing assumption?
- How does the system behave when a sensor stops publishing?
- Which task owns each shared resource?
- What prevents a stale or unauthorized command from being applied?
- Which tests were simulated and which used real hardware?
- What remains unverified before any real deployment?

### 5. Mastery evidence
Submit source, build logs, task diagram, memory report, tests, fault matrix, threat model and defense. A simulation-only project must be labelled as such. Do not claim certification or safety validation.

### 6. References
- Zephyr Project documentation: https://docs.zephyrproject.org/latest/ — free official documentation.
- ROS 2 documentation: https://docs.ros.org/ — free documentation.
- NIST IoT cybersecurity program: https://www.nist.gov/itl/applied-cybersecurity/nist-cybersecurity-iot-program — free guidance.
- Arm documentation: https://developer.arm.com/documentation — free technical documentation.
- Git documentation: https://git-scm.com/doc — free official documentation.

