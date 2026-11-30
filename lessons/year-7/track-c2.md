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

## Day 7: Robotics data pipelines

**Concepts:** Coordinate frames, timestamps, sensor messages and lifecycle.

**Practical / evidence:** Model sensor fusion message flow.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 8: IoT security

**Concepts:** Secure boot, update signing, identity, secrets and network segmentation.

**Practical / evidence:** Threat-model an IoT device and update flow.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 9: Testing and hardware abstraction

**Concepts:** Host simulation, unit tests, hardware-in-loop concepts and fault injection.

**Practical / evidence:** Test driver behavior in native simulation.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 10: Embedded systems capstone

**Concepts:** Integrate RTOS, sensor abstraction, communication and safety documentation.

**Practical / evidence:** Demo in simulation or approved hardware; submit timing/security report.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.


## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.