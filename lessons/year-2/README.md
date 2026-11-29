# Year 2 — Object-Oriented Architecture & Low-Level Memory Models

**Teaching sequence:** 20 instructional days, aligned to the supplied October 2026 curriculum. The source PDF defines the scope; lesson explanations, labs and assessments below are teaching expansions. Verify local tool availability and never submit private or unauthorized network captures.

## Learning outcomes
Explain JVM execution and object behavior; analyze tree complexity; implement balanced-tree concepts; manage C memory safely; diagnose memory errors; design PostgreSQL schemas and transactions.

## Day 1: JVM execution model

**Study time:** 90–120 minutes  
**Prerequisites:** Basic Java syntax, variables, methods and the command line.  
**Tools:** JDK 17 or later, terminal, text editor, and `javap` (included with the JDK). No paid service is required.

### Learning outcomes
By the end of this lesson, you should be able to:
1. Distinguish the JDK, JVM and Java class-file format.
2. Trace source code through compilation, class loading, verification, linking and execution.
3. Explain what bytecode instructions represent and why bytecode is not native machine code.
4. Use `javac` and `javap -c -v` to inspect a compiled class.
5. Explain, at a high level, how interpretation and just-in-time compilation can both contribute to execution.

### 1. The problem the JVM solves
A compiled native program is commonly built for a particular instruction-set architecture and operating-system ABI. A Java compiler instead translates Java source into a platform-neutral class-file format. A compatible Java Virtual Machine implementation on the target platform loads and executes that bytecode. This is a major portability mechanism, but it does not mean every Java program behaves identically on every machine: native libraries, file paths, encodings, available resources and JVM versions can still matter.

Keep three terms separate:
- **JDK (Java Development Kit):** development tools and a runtime environment, including tools such as `javac` and `javap`.
- **JVM (Java Virtual Machine):** the abstract machine and runtime implementation that loads and executes class files.
- **JRE (Java Runtime Environment):** the runtime components needed to run Java applications. Modern distributions package and name runtime components differently; do not assume every vendor provides a separately downloadable JRE.

### 2. The execution pipeline
A useful mental model is:

1. **Source:** a developer writes `.java` files.
2. **Compilation:** `javac` checks Java language rules and emits `.class` files.
3. **Loading:** a class loader locates class definitions and creates runtime representations.
4. **Verification and linking:** the JVM checks class-file structure and bytecode safety constraints, resolves symbolic references as required, and prepares class state.
5. **Initialization:** static initialization runs when the class is actively initialized.
6. **Execution:** the JVM executes bytecode. Implementations may interpret instructions, compile hot code to native machine code, or use other optimizations.

These are conceptual stages, not a promise that every implementation performs every internal operation in one simple linear pass. Class loading and resolution can be lazy, and JIT compilation is an implementation strategy rather than a Java language guarantee.

### 3. Worked example: compile, run, inspect
Create `ExecutionTrace.java`:

```java
public class ExecutionTrace {
    static int twice(int value) {
        return value * 2;
    }

    public static void main(String[] args) {
        int input = 21;
        int result = twice(input);
        System.out.println("Result: " + result);
    }
}
```

Compile and run:

```sh
javac ExecutionTrace.java
java ExecutionTrace
```

Expected output:

```text
Result: 42
```

Inspect the bytecode:

```sh
javap -c -v ExecutionTrace
```

Find the `main` method and the call to `twice`. You should see instructions that load constants or local variables, invoke a method, store a result and call `println`. The exact offsets, constant-pool indexes and instruction sequence can differ between compiler versions. Explain the operation each instruction performs rather than memorising numeric offsets.

### 4. Understand the method call
When `main` calls `twice(21)`, the JVM's abstract execution model creates a frame for the invoked method. Its local-variable area receives the argument value; the method computes the product and returns an integer. The caller then continues with the returned value. The frame model helps reason about method calls, but do not equate it too literally with a guaranteed physical memory layout in a particular JVM.

### 5. Guided investigation
Work through these prompts in order:
1. Run `java -version` and `javac -version`. Record vendor and version.
2. Compile the example. List the files created and explain why the `.class` file is not a native executable for one CPU.
3. Run `javap -c ExecutionTrace`. Locate the invocation of `twice`.
4. Change the input to 30. Predict the output before running the program.
5. Add a second method that returns the square of its input. Inspect the new method's bytecode.
6. Compile with `javac -g` and compare debug information with a build made without `-g`. Explain what debug metadata is for.

**Hint:** Start by identifying the method boundaries in the disassembly. Then trace values from the caller's local variables into the callee and back through the return instruction.

### 6. Independent practice
Create a class with:
- a method that converts Celsius to Fahrenheit;
- a method that computes a rectangle's area;
- a `main` method that calls both methods with at least two test inputs.

Submit the source, exact compile/run commands, expected and actual output, and a short annotated `javap -c` excerpt. Include one test that would fail if you accidentally used addition instead of multiplication for area.

### 7. Knowledge check
1. Which tool normally translates Java source into class files?  
   **Answer:** `javac`. The JVM executes the resulting class-file bytecode.
2. Is bytecode the same as native CPU machine code?  
   **Answer:** No. Bytecode is defined by the JVM class-file instruction set; a JVM implementation interprets it or compiles it for the host as appropriate.
3. Does the Java language specification require a particular JIT compiler?  
   **Answer:** No. JIT compilation is a common JVM implementation technique, not a required Java-language feature.
4. Why can a Java program still have platform-dependent behaviour?  
   **Answer:** It may depend on native libraries, OS interfaces, file systems, encodings, hardware resources or implementation details beyond the portable language and class-file contract.

**Common misconception:** “Write once, run anywhere” means no environment differences exist. The accurate claim is narrower: compatible JVMs provide a common execution contract for class files, while external dependencies and platform assumptions still need testing.

### 8. Mastery evidence
A satisfactory submission contains a reproducible build, correct output for at least three inputs, a bytecode trace that identifies the method invocation and return, and a paragraph distinguishing the JDK, JVM and class-file format. A successful run alone is not enough; the explanation and trace are part of the evidence.

### 9. References
- Oracle, *The Java Virtual Machine Specification*, Java SE 17, Chapter 2 (The Structure of the JVM) and Chapter 5 (Loading, Linking, and Initializing): https://docs.oracle.com/javase/specs/jvms/se17/html/ — free to read; specification text, not a step-by-step tutorial.
- Oracle, *The Java Language Specification*, Java SE 17, Chapter 12 (Execution): https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html — free to read.
- OpenJDK, `javap` tool documentation: https://docs.oracle.com/en/java/javase/17/docs/specs/man/javap.html — free to read; command reference.
- Dev.java learning material: https://dev.java/learn/ — free learning material; use the relevant language and runtime sections.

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
