# Year 2 — Object-Oriented Architecture & Low-Level Memory Models

**Teaching sequence:** 20 instructional days, aligned to the supplied October 2026 curriculum. The source PDF defines the scope; lesson explanations, labs and assessments below are teaching expansions. Verify local tool availability and never submit private or unauthorized network captures.

## Learning outcomes
Explain JVM execution and object behavior; analyze tree complexity; implement balanced-tree concepts; manage C memory safely; diagnose memory errors; design PostgreSQL schemas and transactions.

## Day 1: JVM execution model

**Lesson focus**  
Trace source code through compilation, class loading, bytecode verification and execution. Distinguish JDK, JRE and JVM; inspect bytecode with javap.

**Practical session**  
Compile a small Java program and inspect its bytecode. Explain why bytecode is not the same as machine code.

**Exercise / evidence**  
Deliverable: annotated execution trace.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 2: Stack frames and method calls

**Lesson focus**  
Model local variables, operand stack, frame creation/return and recursion. Explain stack overflow without claiming every JVM uses identical physical layouts.

**Practical session**  
Trace nested calls and recursion; estimate frame growth conceptually.

**Exercise / evidence**  
Exercise: draw frame snapshots for a recursive factorial.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 3: Heap objects and references

**Lesson focus**  
Distinguish object identity, references, fields, arrays and allocation. Explain reachability and why reference variables do not contain whole objects.

**Practical session**  
Create object graphs and mutate shared references in Java.

**Exercise / evidence**  
Lab: predict output for aliasing and null references.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 4: Object layout and instance overhead

**Lesson focus**  
Explore headers, alignment, padding and compressed references as JVM implementation details, not Java language guarantees. Introduce JOL for measurement.

**Practical session**  
Inspect object layouts with Java Object Layout (JOL) where available; compare fields and padding.

**Exercise / evidence**  
Deliverable: layout report with JVM/version recorded.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 5: Virtual dispatch and V-tables

**Lesson focus**  
Explain overriding, dynamic dispatch, interfaces and conceptual method tables; clarify V-tables are implementation models, not mandated JVM structures.

**Practical session**  
Implement inheritance and interface dispatch; compare overload resolution with override dispatch.

**Exercise / evidence**  
Assessment: trace a polymorphic call and justify selected method.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 6: Asymptotic analysis foundations

**Lesson focus**  
Define input size, O, Ω and Θ; distinguish upper/lower/tight bounds and worst/average/best cases.

**Practical session**  
Count operations in loops and nested loops; plot growth with a small table.

**Exercise / evidence**  
Exercise: classify six code fragments and state assumptions.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 7: Balanced search-tree invariants

**Lesson focus**  
Review BST ordering, height, balance factor and why skewed trees degrade to linear height.

**Practical session**  
Implement BST insertion/search and measure height for sorted versus shuffled input.

**Exercise / evidence**  
Deliverable: tests demonstrating skewed-tree degeneration.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 8: AVL rotations

**Lesson focus**  
Explain balance factors and LL, RR, LR and RL rotations; preserve BST ordering during rotations.

**Practical session**  
Implement AVL insertion and rebalance after each insertion.

**Exercise / evidence**  
Lab: rotation traces and unit tests for invariants.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 9: Red-black trees

**Lesson focus**  
State root/red-parent/black-height invariants and how recoloring/rotations maintain logarithmic height.

**Practical session**  
Insert sequences into a red-black tree using a visual trace or implementation; validate invariants.

**Exercise / evidence**  
Assessment: explain one recoloring case and one rotation case.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 10: Algorithmic bounds in production

**Lesson focus**  
Compare tree, hash-map and sorted-array operations; discuss amortized cost, cache locality and workload effects.

**Practical session**  
Benchmark search/insert workloads across structures; control input size and repeat runs.

**Exercise / evidence**  
Deliverable: benchmark note with caveats, not unsupported universal claims.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 11: C toolchain and memory model

**Lesson focus**  
Introduce preprocessing, compilation, assembly, linking, stack/heap/static storage and object lifetime. Distinguish C abstract machine from OS implementation.

**Practical session**  
Compile a multi-file C program with warnings and inspect symbols using nm/objdump if installed.

**Exercise / evidence**  
Exercise: identify storage duration and lifetime for declarations.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 12: Pointers and address semantics

**Lesson focus**  
Understand pointer types, address-of/dereference, arrays versus pointers, pointer arithmetic and const correctness.

**Practical session**  
Write safe pointer traversal over arrays; use compiler warnings and boundary tests.

**Exercise / evidence**  
Lab: annotate pointer values and valid object bounds.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 13: Dynamic allocation: malloc/calloc/realloc/free

**Lesson focus**  
Explain allocation success/failure, ownership, lifetime, leaks, double-free and use-after-free. Establish a single-owner discipline.

**Practical session**  
Implement a dynamic vector with init/push/free and explicit error paths.

**Exercise / evidence**  
Assessment: test empty, growth, allocation failure path and cleanup.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 14: Structs, layout and ownership

**Lesson focus**  
Study struct fields, padding, nested structs, pointers in structs and ownership contracts.

**Practical session**  
Create a linked list with documented ownership and destructor/free routine.

**Exercise / evidence**  
Deliverable: memory ownership diagram and tests.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 15: Valgrind and memory debugging

**Lesson focus**  
Use Memcheck concepts: definitely lost, indirectly lost, invalid read/write, uninitialized values. Tool availability varies by OS.

**Practical session**  
Run a deliberately faulty program, interpret Valgrind output, fix each defect and rerun.

**Exercise / evidence**  
Lab report: before/after diagnostics and command used.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 16: PostgreSQL relational foundations

**Lesson focus**  
Model tables, primary/foreign keys, constraints, data types and normalization basics. Connect schema design to integrity.

**Practical session**  
Create a small course-registration schema with keys and constraints.

**Exercise / evidence**  
Deliverable: schema SQL plus sample rows.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 17: Transactions and ACID

**Lesson focus**  
Explain atomicity, consistency, isolation and durability; commit/rollback; show why application-level error handling matters.

**Practical session**  
Use BEGIN, UPDATE, ROLLBACK and COMMIT in two terminal sessions.

**Exercise / evidence**  
Exercise: demonstrate an aborted transaction leaves no partial update.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 18: Isolation and concurrent updates

**Lesson focus**  
Introduce dirty reads, non-repeatable reads, phantom reads and PostgreSQL isolation levels; avoid implying all anomalies occur at every level.

**Practical session**  
Run two-session experiments at READ COMMITTED and REPEATABLE READ.

**Exercise / evidence**  
Deliverable: observation table with exact commands and outcomes.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 19: Integrated memory-to-database service

**Lesson focus**  
Connect a small C or Java program to a PostgreSQL-backed workflow conceptually; prioritize input validation, resource cleanup and transaction boundaries.

**Practical session**  
Build a small CLI registration service or equivalent SQL workflow with tests.

**Exercise / evidence**  
Assessment: code review for memory/resource cleanup and database integrity.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.

## Day 20: Capstone and oral defense

**Lesson focus**  
Integrate JVM object model, tree performance, C allocation/debugging and PostgreSQL transaction design. Explain trade-offs and limitations.

**Practical session**  
Submit a compact repository: source, tests, benchmark, SQL schema, README and diagrams.

**Exercise / evidence**  
Rubric: correctness 35%, tests 20%, analysis 20%, documentation 15%, oral defense 10%.

**Check for understanding**
1. Define the central mechanism in your own words.
2. Identify one failure mode or limitation.
3. Explain what evidence would demonstrate that your implementation works.


## Final assessment and submission checklist
- [ ] Source code and reproducible setup instructions.
- [ ] Tests or worked calculations for the central algorithms.
- [ ] A short technical report with diagrams and observed results.
- [ ] Explicit limitations, security/privacy considerations and resource costs.
- [ ] Oral explanation of design decisions without relying on generated answers.

**Academic integrity:** cite all borrowed code, datasets and documentation. AI assistance may support explanation and boilerplate, but you must understand, test and defend the core logic. Do not fabricate benchmarks or claim a tool was run when it was not.
