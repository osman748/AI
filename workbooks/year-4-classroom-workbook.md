# Year 4 Classroom Workbook

**Curriculum:** Theory of Computation, Compilers, Rust, TypeScript and CUDA  
**Format:** 20 guided sessions, each with objectives, example, guided lab, independent task and exit ticket.

## Teaching approach
Begin with retrieval practice, explain the core concepts, work through the example, complete the guided lab and assign the independent task. Learners maintain a technical journal containing definitions, diagrams, code, test results and reflections. This is a teaching expansion of Nova's supplied Year 4 topic areas, not a claim to reproduce an external institution's official syllabus.

**Prerequisites:** programming fundamentals, data structures, discrete mathematics, basic algorithms, command-line use and Git. CUDA execution requires compatible NVIDIA hardware, drivers and toolkit. Without them, complete conceptual/code-analysis exercises but do not report simulated work as GPU measurements.

## Learning outcomes
- Model regular languages, grammars and computational limits.
- Construct a small compiler front end and semantics-preserving optimizations.
- Write safe, modular Rust programs with explicit error handling and concurrency.
- Design maintainable TypeScript interfaces and validate runtime data.
- Explain GPU execution and evaluate introductory CUDA kernels honestly.

## Unit 1 — Theory of Computation

### Day 1: Finite-state machines

**Learning objectives:** Understand and apply the core ideas in finite-state machines.  define alphabets, states, transitions and acceptance; draw a DFA for binary strings ending in 01; implement and test it.

**Worked example:** A DFA for binary strings ending in 01 tracks the longest suffix that is also a prefix of 01.

**Guided practical:** Test at least 12 accepted/rejected strings and explain the state transitions.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

### Day 2: Regular expressions

**Learning objectives:** Understand and apply the core ideas in regular expressions.  relate regexes and finite automata; build token patterns and compare them with a DFA.

**Worked example:** The pattern `(0|1)*01` describes binary strings ending in 01.

**Guided practical:** Create patterns for identifiers, integers and operators; test valid and invalid examples.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

### Day 3: Grammars and parsing

**Learning objectives:** Understand and apply the core ideas in grammars and parsing.  write context-free production rules, derive arithmetic expressions and draw parse trees; expose ambiguity and encode precedence.

**Worked example:** For `E → E + T | T`, `T → T * F | F`, `F → (E) | id`, multiplication binds more tightly than addition.

**Guided practical:** Derive `id + id * id` and annotate the parse tree.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 4: Pushdown automata and computability

**Learning objectives:** Understand and apply the core ideas in pushdown automata and computability.  trace a stack machine for balanced parentheses; compare DFA/PDA/Turing-machine capabilities and explain the halting problem.

**Worked example:** A PDA pushes `(` and pops on `)`; acceptance requires a valid final stack state.

**Guided practical:** Trace balanced and unbalanced strings and write a short explanation of the halting problem.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

## Unit 2 — Compiler Construction

### Day 5: Compiler pipeline and lexing

**Learning objectives:** Understand and apply the core ideas in compiler pipeline and lexing.  tokenize source, track line/column positions and reject malformed tokens.

**Worked example:** `total = price * 3` becomes identifier, assignment, identifier, multiplication and integer tokens.

**Guided practical:** Implement a lexer with whitespace handling, comments and source-position diagnostics.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

### Day 6: Parsing and ASTs

**Learning objectives:** Understand and apply the core ideas in parsing and asts.  implement recursive-descent parsing for arithmetic expressions; encode precedence and associativity.

**Worked example:** For `a + b * c`, multiplication is a child operation beneath addition in the AST.

**Guided practical:** Parse arithmetic expressions and print the AST; add unary minus and parentheses.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 7: Semantic analysis

**Learning objectives:** Understand and apply the core ideas in semantic analysis.  build scoped symbol tables and type checks; detect undeclared names, duplicate declarations and invalid operations.

**Worked example:** A symbol table maps names to type, scope and storage metadata.

**Guided practical:** Add scope nesting and tests for undeclared variables, duplicate declarations and invalid operations.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

### Day 8: Intermediate representation and optimization

**Learning objectives:** Understand and apply the core ideas in intermediate representation and optimization.  generate three-address code; implement constant folding and dead-code elimination; test semantic equivalence.

**Worked example:** `t1=b*c; t2=a+t1; x=t2` is a three-address representation of `x=a+b*c`.

**Guided practical:** Optimize constant expressions and dead assignments; verify outputs with tests.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

## Unit 3 — Rust Systems Programming

### Day 9: Ownership and borrowing

**Learning objectives:** Understand and apply the core ideas in ownership and borrowing.  demonstrate moves, immutable borrows and mutable borrows; remove unnecessary clones while satisfying the borrow checker.

**Worked example:** Moving a String transfers ownership; borrowing lets a function use it without taking ownership.

**Guided practical:** Write functions demonstrating moves and both borrow types; inspect compiler diagnostics.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 10: Lifetimes and error handling

**Learning objectives:** Understand and apply the core ideas in lifetimes and error handling.  use slices and explicit lifetimes when needed; replace panic-prone flows with Result and `?`.

**Worked example:** A returned slice must not outlive the data it references; Result models recoverable failure.

**Guided practical:** Use slices and lifetime annotations where necessary; propagate errors with `?`.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

### Day 11: Data structures, traits and generics

**Learning objectives:** Understand and apply the core ideas in data structures, traits and generics.  model domain states with enums; implement generic helpers and trait-based behavior.

**Worked example:** An enum can represent only the permitted variants of a command or message.

**Guided practical:** Build a typed command parser with enums, pattern matching, a generic helper and a trait.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

### Day 12: Concurrency

**Learning objectives:** Understand and apply the core ideas in concurrency.  build a worker pool with threads and channels; handle shutdown and compare sequential versus parallel execution.

**Worked example:** A channel transfers owned messages between producer and consumer threads.

**Guided practical:** Build a worker pool, implement clean shutdown and benchmark against a sequential baseline.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 13: Project engineering

**Learning objectives:** Understand and apply the core ideas in project engineering.  create a modular CLI log analyser with unit/integration tests, formatting, linting, documentation and reproducible builds.

**Worked example:** Unit tests protect module behavior; integration tests exercise public interfaces.

**Guided practical:** Create a CLI log analyser with modular code, edge-case tests, formatting, linting and README instructions.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

## Unit 4 — TypeScript Engineering

### Day 14: Type system and structural typing

**Learning objectives:** Understand and apply the core ideas in type system and structural typing.  migrate a JavaScript module to strict TypeScript; model optional properties, unions and narrowing.

**Worked example:** An object type `{id:number; name:string}` uses structural compatibility rather than nominal identity.

**Guided practical:** Enable strict mode, model API objects and avoid `any`; use exhaustive narrowing.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

### Day 15: Generics and type-level design

**Learning objectives:** Understand and apply the core ideas in generics and type-level design.  build typed repository interfaces using generics, Pick, Omit, Partial and discriminated unions.

**Worked example:** A generic `identity<T>(value:T):T` preserves the caller's type.

**Guided practical:** Design typed repository methods and API models using utility types and discriminated unions.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 16: Application architecture and runtime validation

**Learning objectives:** Understand and apply the core ideas in application architecture and runtime validation.  build a typed REST client; validate unknown JSON at runtime and test malformed responses.

**Worked example:** TypeScript interfaces are erased at runtime; external JSON remains untrusted.

**Guided practical:** Validate parsed JSON before use and test missing, malformed and unexpected fields.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

## Unit 5 — CUDA and GPU Computing

### Day 17: GPU architecture and execution

**Learning objectives:** Understand and apply the core ideas in gpu architecture and execution.  explain SIMT, threads, blocks, grids and memory; calculate global thread indices and guard bounds.

**Worked example:** `i = blockIdx.x * blockDim.x + threadIdx.x` computes a global 1D thread index.

**Guided practical:** Calculate launch dimensions for several input sizes and handle a partial final block.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

### Day 18: CUDA kernels and transfers

**Learning objectives:** Understand and apply the core ideas in cuda kernels and transfers.  implement vector addition where hardware permits; compare with CPU reference and test boundary sizes.

**Worked example:** Vector addition assigns one GPU thread to each output index, with a bounds check.

**Guided practical:** Implement a kernel and compare to a CPU reference on compatible hardware; otherwise annotate and simulate indexing.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** What evidence would convince a reviewer that your implementation is correct?

### Day 19: Memory hierarchy and profiling

**Learning objectives:** Understand and apply the core ideas in memory hierarchy and profiling.  examine coalescing, shared memory and transfer costs; measure correctly and avoid unsupported speedup claims.

**Worked example:** Adjacent threads accessing adjacent elements can enable coalesced memory transactions.

**Guided practical:** Profile a baseline, identify transfers and memory bottlenecks, and report the measurement method.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Define the central abstraction and explain when it is useful.

### Day 20: Integrated capstone

**Learning objectives:** Understand and apply the core ideas in integrated capstone.  connect formal reasoning, a mini compiler, Rust runtime, TypeScript interface and a suitable CUDA experiment; deliver tests, architecture and technical defence.

**Worked example:** A mini-language pipeline can tokenize, parse, type-check and execute a small program.

**Guided practical:** Deliver source, architecture diagram, tests, reproducible instructions, limitations and a short technical defence.

**Independent assignment:** Extend the guided work with at least three additional edge cases. Submit source code or formal diagrams, tests, a brief explanation of design choices and known limitations.

**Exit ticket:** Identify one failure case and explain how your design handles it.

## Assessment plan

| Component | Weight | Evidence |
|---|---:|---|
| Daily labs and technical journal | 20% | Reproducible code, diagrams, test notes and reflections |
| Theory and compiler project | 20% | Formal models, parser/AST, semantic checks and optimization tests |
| Rust systems project | 20% | Ownership, error handling, concurrency and automated tests |
| TypeScript engineering task | 15% | Strict typing, runtime validation and maintainable interfaces |
| CUDA practical and analysis | 10% | Correct kernel reasoning, CPU comparison and profiling evidence |
| Integrated capstone and defence | 15% | Architecture, implementation, tests, report and oral defence |

## Capstone rubric

- Correctness and edge-case handling: 30%
- Technical reasoning and design justification: 20%
- Code quality, modularity and documentation: 20%
- Verification and reproducibility: 15%
- Communication and technical defence: 15%

## Laboratory safeguards

Use isolated, authorized development environments. Do not execute untrusted compiler output on production systems. Pin dependencies and document toolchain versions. GPU timings must distinguish kernel execution from host-device transfer time and use comparable workloads. Submit source and test evidence, not screenshots alone.

## Open learning references

- [Introduction to Theoretical Computer Science — Boaz Barak](https://introtcs.org/public/index.html)
- [Crafting Interpreters — Robert Nystrom](https://craftinginterpreters.com/) (online text free; print edition commercial)
- [The Rust Programming Language](https://doc.rust-lang.org/book/)
- [Rust By Example](https://doc.rust-lang.org/rust-by-example/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [CUDA C++ Programming Guide](https://docs.nvidia.com/cuda/cuda-c-programming-guide/)

Documentation is freely readable; software and hardware requirements vary. CUDA execution requires compatible NVIDIA hardware. Learners without it can complete conceptual and code-analysis activities but cannot report GPU execution measurements.
