# Year 2 Classroom Workbook — Object-Oriented Architecture & Low-Level Memory Models

**Source alignment:** Java SE, JVM memory management (G1GC/ZGC are advanced extensions), asymptotic analysis, AVL/red-black trees, C pointers and allocation, Valgrind, PostgreSQL and ACID transactions. The original source groups Days 1–5, 6–10 and 11–20; this workbook expands them into a full day-by-day classroom sequence.

**Daily lesson flow (60–90 minutes):** retrieval quiz; concept lecture; worked example; guided lab; independent exercise; exit ticket. Advanced runtime internals are implementation-dependent and must be measured on a named JVM rather than treated as Java language guarantees.

## Day 1: JVM architecture and execution

### Lesson explanation
Java source is compiled to class-file bytecode. The class loader locates classes; the verifier checks bytecode constraints; the runtime executes bytecode using an interpreter and, in many JVMs, JIT compilation. The JVM specification defines behavior, while exact memory layouts and optimizations vary by implementation.

### Worked example
Example: `javac Main.java` produces `Main.class`; `java Main` starts the launcher and runtime. Use `javap -c Main` to inspect instructions.

### Guided classroom practical
Compile a class with a loop, inspect bytecode, and annotate where a method call and conditional branch appear.

### Independent assignment
Explain the roles of javac, class loader, verifier, interpreter and JIT.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 2: Call stack, frames and recursion

### Lesson explanation
A method invocation has an execution frame containing local-variable slots, an operand stack and a link to runtime metadata. Frames are created and removed as calls enter and return. The exact physical layout is JVM-implementation-specific.

### Worked example
For `int add(int a,int b){return a+b;}`, trace parameters and the returned value. A recursive call creates another logical frame; excessive recursion may exhaust stack capacity.

### Guided classroom practical
Trace factorial(3) call-by-call; show entry, return value and frame removal.

### Independent assignment
What changes between a caller frame and callee frame? Why can recursion overflow?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 3: Heap objects and references

### Lesson explanation
Objects and arrays are typically allocated in a managed heap. A reference identifies an object; assigning a reference copies the reference value, not the whole object. Garbage collection reclaims objects that are no longer reachable from GC roots.

### Worked example
`Student a = new Student(); Student b = a; b.name="Ada";` makes `a.name` observe the same object's updated field.

### Guided classroom practical
Draw an object graph for two variables pointing to one object, then change one field and predict output.

### Independent assignment
Distinguish object identity, reference equality and value equality.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 4: Object layout, headers and alignment

### Lesson explanation
A runtime may store object metadata such as class information and GC state, and may align objects for access/performance. Field padding and compressed references depend on VM, architecture and flags; Java source does not promise a fixed byte size.

### Worked example
Use JOL (`ClassLayout.parseInstance(obj).toPrintable()`) to inspect a specific JVM build. Record JVM version, architecture and flags.

### Guided classroom practical
Measure two classes with different field ordering; explain observed padding without claiming universal layout.

### Independent assignment
Why must a report name the runtime version and machine?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 5: Dynamic dispatch and method tables

### Lesson explanation
Overload selection is largely compile-time based on declared types and argument signatures; overriding dispatch selects the implementation appropriate to the runtime object. V-tables are a useful conceptual model, not a mandated Java implementation structure.

### Worked example
`Animal a = new Dog(); a.speak();` calls the overridden Dog implementation. A call to overloaded `print(int)` versus `print(String)` is resolved from argument types.

### Guided classroom practical
Create Shape/Circle classes and an interface; trace which implementation executes through base references.

### Independent assignment
Explain the difference between overloading and overriding.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 6: Asymptotic analysis

### Lesson explanation
Big-O describes an asymptotic upper bound, Ω a lower bound, and Θ a tight bound. Complexity analysis abstracts away machine-specific constants and focuses on growth with input size. State whether a claim is worst-case, average-case or amortized.

### Worked example
A loop over n items is Θ(n); two nested loops over n items are Θ(n²), assuming both run n times.

### Guided classroom practical
Analyze code fragments with one loop, nested loops and a loop that doubles its index.

### Independent assignment
Give a tight bound and justify it from operation counts.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 7: Binary search trees and invariants

### Lesson explanation
A BST maintains left-subtree keys less than a node and right-subtree keys greater, under a consistent ordering rule. Search/insert cost depends on height h, O(h); a skewed tree can have h=n.

### Worked example
Insert 8, 4, 12, 2, 6; trace the resulting tree and search path for 6.

### Guided classroom practical
Implement insert/search and test empty, singleton, duplicate-key policy and sorted-input cases.

### Independent assignment
Why does a BST not automatically guarantee logarithmic operations?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 8: AVL balance and rotations

### Lesson explanation
AVL trees require each node's left/right subtree heights to differ by at most one. Rebalancing uses LL, RR, LR and RL rotations while preserving in-order key ordering.

### Worked example
Insert 30, 20, 10: this creates an LL imbalance; a right rotation restores balance with 20 at the root.

### Guided classroom practical
Implement height and balance-factor helpers; test all four rotation cases.

### Independent assignment
Show why a rotation preserves the BST ordering invariant.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 9: Red-black tree invariants

### Lesson explanation
Red-black trees maintain color constraints: root black; red nodes have black children; every path from a node to descendant NIL leaves has equal black height. Rotations and recoloring preserve these rules and logarithmic height.

### Worked example
Trace insertion of 10, 20, 30: a red-parent/red-child violation can be repaired by recoloring/rotation depending on uncle color.

### Guided classroom practical
Implement or use a visualizer to validate root color, red-parent rule and black height after insertions.

### Independent assignment
Which invariants guarantee height remains logarithmic?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 10: Comparing balanced trees, arrays and hash maps

### Lesson explanation
Balanced trees offer ordered traversal and logarithmic search/update; hash maps offer expected constant-time lookup under suitable hashing/load assumptions; sorted arrays offer fast binary search but expensive middle insertion.

### Worked example
Compare `TreeMap`, `HashMap` and sorted array operations. Measure using repeated runs and representative workloads.

### Guided classroom practical
Benchmark search, insert and ordered traversal at several sizes; report environment and distributions.

### Independent assignment
Why is a benchmark not a universal ranking of data structures?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 11: C compilation pipeline and storage duration

### Lesson explanation
C source passes through preprocessing, compilation, assembly and linking. Objects can have automatic, static, allocated or thread storage duration. Lifetime and scope are different concepts.

### Worked example
`static int count;` has static storage duration; a local `int x;` normally has automatic storage duration. A pointer's lifetime does not extend the pointed object's lifetime.

### Guided classroom practical
Compile two source files; inspect symbols with nm if available. Label each variable's scope and storage duration.

### Independent assignment
Distinguish scope, linkage, storage duration and lifetime.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 12: Pointers, arrays and bounds

### Lesson explanation
A pointer stores an address to an object or one-past its end; dereferencing invalid or out-of-lifetime pointers is undefined behavior. Array expressions often convert to pointers, but arrays and pointers are not identical types.

### Worked example
`int a[3]={1,2,3}; int *p=a;` makes `p[1]` refer to `a[1]`; `p+3` may be formed but not dereferenced.

### Guided classroom practical
Write a function that sums an array using pointer traversal and an explicit length; test zero length and boundary cases.

### Independent assignment
Why is a pointer not enough to know an array's length?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 13: Dynamic allocation and ownership

### Lesson explanation
malloc allocates uninitialized storage, calloc allocates zero-initialized storage, realloc may move a block, and free releases it. Every allocation needs an ownership/lifetime plan and failure handling.

### Worked example
`int *p = malloc(n * sizeof *p); if (!p) return ERROR; ... free(p);` Avoid overwriting the only pointer with realloc's result before checking success.

### Guided classroom practical
Implement a dynamic integer vector with init, push, resize and destroy; test allocation failure paths where feasible.

### Independent assignment
Identify leak, double-free, use-after-free and lost-pointer risks.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 14: Struct layout and linked data

### Lesson explanation
Struct members appear in declaration order with possible padding; nested pointers create ownership questions. A linked list needs clear rules for who owns nodes and who frees them.

### Worked example
A node `struct Node { int value; struct Node *next; };` owns or references its successor depending on the documented API contract.

### Guided classroom practical
Implement list push-front, traversal and full destruction. Test empty and multi-node lists.

### Independent assignment
Draw the heap graph before and after list destruction.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 15: Valgrind and diagnostic workflow

### Lesson explanation
Memcheck can report invalid reads/writes, uninitialized values, definitely/indirectly lost memory and mismatched frees. Diagnostics point to symptoms; trace them to ownership/lifetime causes.

### Worked example
Compile with debug symbols (`-g`) and run `valgrind --leak-check=full ./program` on supported Linux environments.

### Guided classroom practical
Run a deliberately faulty training program, classify each report, fix it and rerun.

### Independent assignment
What evidence shows the defect is fixed rather than merely hidden?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 16: Relational modelling and PostgreSQL

### Lesson explanation
A relational schema models entities as tables, rows as tuples and columns as attributes. Primary keys identify rows; foreign keys enforce references; constraints protect valid states.

### Worked example
`CREATE TABLE student(id bigint PRIMARY KEY, email text UNIQUE NOT NULL);` and `enrolment(student_id REFERENCES student(id), course_id ...)` express integrity.

### Guided classroom practical
Design student, course and enrolment tables; add keys, not-null, unique and check constraints.

### Independent assignment
Explain why referential integrity belongs in the database as well as application code.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 17: Transactions and ACID

### Lesson explanation
A transaction groups operations into an atomic unit. Atomicity prevents partial commit; consistency preserves constraints; isolation controls concurrent visibility; durability preserves committed changes under supported failure assumptions.

### Worked example
`BEGIN; UPDATE accounts SET balance=balance-10 WHERE id=1; ... ROLLBACK;` cancels the transaction; COMMIT makes it durable according to DB guarantees.

### Guided classroom practical
Transfer funds between two test accounts; deliberately trigger an error and verify rollback.

### Independent assignment
Explain why two related updates should be in one transaction.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 18: Isolation anomalies and concurrent sessions

### Lesson explanation
Concurrent transactions can interact through dirty reads, non-repeatable reads, phantom rows and lost updates. PostgreSQL's MVCC and isolation modes determine which observations are possible.

### Worked example
Use two psql sessions: T1 reads a row; T2 updates and commits; T1 reads again at READ COMMITTED and compare with REPEATABLE READ.

### Guided classroom practical
Reproduce a non-repeatable-read scenario with two sessions and record exact outputs.

### Independent assignment
What does a transaction snapshot guarantee at each isolation level?

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 19: Integrated service and data lifecycle

### Lesson explanation
A small service connects input validation, data structures, resource ownership and transactional persistence. Boundaries should validate data, handle errors, close resources and avoid leaking implementation details.

### Worked example
Model enrolment: validate student/course, begin transaction, insert enrolment, commit; on failure roll back and return a clear error.

### Guided classroom practical
Build a CLI or small service using Java/C plus PostgreSQL SQL; include schema, tests and cleanup paths.

### Independent assignment
Trace one request from input through validation to durable database state.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.

## Day 20: Capstone: memory-safe data platform

### Lesson explanation
The capstone combines Java object/reference reasoning, algorithmic structure choice, C memory management, diagnostics and PostgreSQL integrity. Benchmark and correctness claims must be reproducible.

### Worked example
Build a small enrolment registry: Java client or C CLI, balanced-tree/hash lookup comparison, PostgreSQL persistence and test suite.

### Guided classroom practical
Submit repository, architecture diagram, tests, Valgrind report if applicable, SQL schema, benchmark methodology and a short defense.

### Independent assignment
Defend the data structure, ownership contract, transaction boundary and known limitations.

### Exit ticket
1. State the invariant or guarantee that matters in this lesson.
2. Identify one edge case or failure mode.
3. Describe the test or observation that supports your conclusion.


## Assessment and grading
- Five short formative checks, one after each block of four days: 20%.
- Practical portfolio: Java/JVM trace, balanced-tree implementation, C dynamic vector/list, Valgrind evidence and PostgreSQL schema/transaction tests: 35%.
- Capstone implementation and reproducibility: 30%.
- Oral defense and technical explanation: 15%.

## Required submission standards
Include source code, build/run commands, compiler/JVM/database versions, automated tests, expected outputs, error handling, diagrams and citations. Do not claim performance improvements without repeatable measurements. Do not copy code without attribution.
