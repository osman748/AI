# Year 1 — Semester 2: Data Aggregations & Hardware Synthesis (Days 11–20)

This instructional sequence expands the supplied curriculum statement: “Comprehensive processing loops using dictionaries, lists, and abstract structures. Transitioning into structural logic layout definitions building processors from NAND arrays.”

| Day | Topic | Learning evidence |
|---|---|---|
| 11 | Python collections: lists, tuples and dictionaries | Select structures, mutate values, explain key/value mappings |
| 12 | Data aggregation: counting, filtering and grouping | Build frequency maps and grouped summaries |
| 13 | Abstract data types and interfaces | Specify stack/queue contracts and invariants |
| 14 | Data structures and complexity trade-offs | Compare common operations and workload fit |
| 15 | Digital logic: bits, Boolean algebra and gates | Truth tables and Boolean expressions |
| 16 | NAND as a universal logic gate | Derive NOT, AND and OR from NAND |
| 17 | Combinational circuits: multiplexers and adders | Explain mux, half-adder and full-adder behavior |
| 18 | Sequential logic: latches, flip-flops and state | Explain storage, registers and timing concepts |
| 19 | Processor datapath: ALU, registers and control | Trace a simplified register-to-register operation |
| 20 | Integrated lab: data structures to a NAND-built CPU | Integrate aggregation, ADT design, NAND derivation and datapath explanation |

## Technical notes and scope

- Python collection behavior follows the Python language model; implementation performance can vary.
- Complexity figures are typical asymptotic descriptions, not timing guarantees. Hash-map operations are average-case O(1) and can have O(n) worst-case behavior.
- NAND is functionally complete because NOT, AND and OR can be synthesized from NAND.
- The processor datapath is a conceptual introductory model. Real microarchitectures differ in buses, pipelines, control sequencing and timing.
- The lessons are authored instructional expansions, not a claim that every hardware implementation task in the source syllabus has already been performed.

## Published WordPress lessons

1. [Day 11 — Python collections](https://novase1.wordpress.com/year-1-day-11-python-collections/)
2. [Day 12 — Data aggregation](https://novase1.wordpress.com/year-1-day-12-data-aggregation/)
3. [Day 13 — Abstract data types](https://novase1.wordpress.com/year-1-day-13-abstract-data-types/)
4. [Day 14 — Data structures and complexity](https://novase1.wordpress.com/year-1-day-14-data-structures-complexity/)
5. [Day 15 — Digital logic](https://novase1.wordpress.com/year-1-day-15-digital-logic-gates/)
6. [Day 16 — NAND universal gate](https://novase1.wordpress.com/year-1-day-16-nand-universal-gate/)
7. [Day 17 — Multiplexers and adders](https://novase1.wordpress.com/year-1-day-17-multiplexers-adders/)
8. [Day 18 — Sequential logic](https://novase1.wordpress.com/year-1-day-18-sequential-logic-memory/)
9. [Day 19 — Processor datapath](https://novase1.wordpress.com/year-1-day-19-processor-datapath/)
10. [Day 20 — Integrated lab](https://novase1.wordpress.com/year-1-day-20-integrated-data-hardware-lab/)

Course index: https://novase1.wordpress.com/year-1-programming-logic/

## Next implementation requirement

The syllabus explicitly references Nand2Tetris-style processor construction. The next development stage should map these concepts to the official Nand2Tetris hardware simulator and project sequence, checking the exact HDL interfaces and test scripts before publishing a hands-on build guide. Do not describe the processor as implemented until the HDL project has been built and tested.
