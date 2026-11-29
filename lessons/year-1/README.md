# Year 1 — Mathematical Rigor & the Imperative Paradigm

**Source alignment:** Python 3.x, LEGB scope, CPython execution, Boolean logic, predicate reasoning, iterators/generators, pytest, dictionaries/lists/abstract structures, Calculus I, Discrete Mathematics I and Nand2Tetris digital logic. The original PDF groups Days 1–5, 6–10 and 11–20 into themes; this page expands those ranges into an explicit 20-day classroom sequence. The added order is a teaching interpretation, not extra claims about the original PDF.

**Suggested daily rhythm (about 60 minutes):** 10 min retrieval/prerequisite review; 15 min concept explanation; 15 min worked example; 15 min practical exercise; 5 min exit check. Longer labs may span multiple study sessions.

## Day 1: Python environment, expressions and the REPL

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Set up Python 3, run a script, use the REPL, distinguish expressions from statements, and inspect types with type(). Explain source code execution at a beginner level.

### Guided practical
Create a script that converts a temperature, computes a rectangle's area and prints labelled results. Run it from the terminal or an online Python environment.

### Independent exercise and evidence
Submit the script, three test inputs and a short explanation of expression versus statement.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 2: Names, assignment and LEGB scope

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain names as references to objects, assignment, mutability preview, local/enclosing/global/built-in lookup (LEGB), and why scope matters.

### Guided practical
Write functions using local variables; inspect a NameError and resolve it without unnecessary globals.

### Independent exercise and evidence
Draw the lookup path for a name in nested functions and explain the output.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 3: Boolean algebra and truth tables

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Define propositions, NOT/AND/OR/XOR, implication and equivalence. Build truth tables and connect Boolean expressions to Python bool operations.

### Guided practical
Implement truth tables for two variables; compare logical operators with bitwise operators on integers.

### Independent exercise and evidence
Complete truth tables for conjunction, disjunction, implication and equivalence.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 4: Predicates, quantifiers and logical reasoning

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Introduce predicates, domains, universal/existential quantifiers, negation of quantified statements and counterexamples.

### Guided practical
Translate everyday statements into predicate notation; write Python checks over finite domains.

### Independent exercise and evidence
Negate two quantified statements correctly and provide a counterexample.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 5: CPython execution and memory model

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Describe source parsing/bytecode execution at a high level, object references, frames, call stack and heap-managed objects. Avoid treating one CPython version's internals as a language guarantee.

### Guided practical
Use id(), type() and a simple call stack trace to observe references; compare rebinding and mutation.

### Independent exercise and evidence
Annotate a short program showing names, objects and function frames.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 6: Conditionals and branch invariants

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Use if/elif/else, comparison and Boolean operators; design mutually exclusive branches and boundary conditions.

### Guided practical
Implement grade classification and a leap-year predicate with explicit boundaries.

### Independent exercise and evidence
Create test cases for boundaries, invalid inputs and ordinary values.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 7: Loops and loop invariants

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Use for/while, range, break/continue and accumulators; explain termination and loop invariants.

### Guided practical
Compute sums, factorials and search through a list; state what remains true after each iteration.

### Independent exercise and evidence
Trace a loop table and justify its termination condition.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 8: Functions, parameters and return values

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Define functions, positional/keyword/default parameters, return values, docstrings and pure-function intuition.

### Guided practical
Refactor a procedural calculator into small tested functions.

### Independent exercise and evidence
Write unit tests for normal, boundary and invalid cases.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 9: Lists, tuples and sequence operations

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain indexing, slicing, iteration, aliasing, mutability and tuple immutability.

### Guided practical
Implement list transformations without changing the original input; compare shallow aliasing examples.

### Independent exercise and evidence
Predict outputs for aliasing and slicing examples.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 10: Dictionaries, sets and data aggregation

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain hash-based lookup conceptually, key uniqueness, set membership and aggregation patterns.

### Guided practical
Count word frequencies from text; group records by category and remove duplicates with sets.

### Independent exercise and evidence
Submit frequency map, tests and complexity discussion.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 11: Iteration protocol: iter and next

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain iterable versus iterator, iter(obj), next(it), StopIteration and single-pass iterator state.

### Guided practical
Build a custom iterator class implementing __iter__ and __next__ with a finite sequence.

### Independent exercise and evidence
Demonstrate iterator exhaustion and explain why a second pass differs.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 12: Generators and lazy evaluation

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain yield, generator state, lazy evaluation, memory trade-offs and generator expressions.

### Guided practical
Convert a list-producing pipeline into a generator pipeline and measure items consumed.

### Independent exercise and evidence
Compare memory/work behavior for eager and lazy processing.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 13: Exceptions, debugging and pytest

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Use try/except/else/finally, raise, assertions, tracebacks and test isolation. Introduce pytest test functions and parametrization.

### Guided practical
Test the grade and leap-year functions; reproduce and fix a deliberate exception bug.

### Independent exercise and evidence
Provide tests, test output and a concise debugging record.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 14: Object-oriented foundations

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Explain classes, instances, attributes, methods, __init__, self and encapsulation as interface design.

### Guided practical
Model a simple bank account or course enrolment object with validated state transitions.

### Independent exercise and evidence
Write class tests including invalid operations and invariants.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 15: Composition, inheritance and polymorphism

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Compare composition and inheritance; explain overriding, dynamic dispatch and substitutability at an introductory level.

### Guided practical
Create a base notification interface and two implementations; prefer composition when behavior varies independently.

### Independent exercise and evidence
Draw a class relationship diagram and justify one composition/inheritance decision.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 16: Abstract data structures and algorithmic thinking

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Introduce stack, queue, map and set as abstract data types; distinguish interface from implementation; estimate simple operation costs.

### Guided practical
Implement stack and queue using Python lists or collections.deque and test operation sequences.

### Independent exercise and evidence
State invariants and compare implementation trade-offs.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 17: Calculus I for computing: functions and limits

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Review functions, domain/range, graphs, limits and continuity; connect limits to local behavior and numerical approximation.

### Guided practical
Estimate limits numerically with Python tables and sketch simple functions.

### Independent exercise and evidence
Explain a limit using both numeric evidence and the formal idea.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 18: Derivatives and optimization

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Define derivative as limit of difference quotient, apply power/product/chain rules and interpret slope/rate of change.

### Guided practical
Differentiate simple functions by hand; use numerical finite differences to check results.

### Independent exercise and evidence
Solve a basic optimization problem and compare analytic/numeric answers.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 19: Discrete structures and digital logic synthesis

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Connect binary numbers, Boolean expressions, logic gates, truth tables and NAND universality. Introduce combinational circuits and Nand2Tetris simulator workflow.

### Guided practical
Build NOT, AND, OR and XOR from NAND gates; verify with truth tables or the hardware simulator.

### Independent exercise and evidence
Submit gate diagrams, truth tables and simulator verification.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.

## Day 20: Integrated Year 1 capstone and examination

### Learning objectives
By the end of this lesson, you should be able to explain and apply the concepts in the lesson focus, complete the practical task and justify your result.

### Lesson notes
Integrate Python data processing, custom iteration, OOP design, discrete reasoning and a simple NAND-based circuit. Review reproducibility and academic integrity.

### Guided practical
Build a command-line data summarizer with tests and documentation; separately implement a small combinational circuit in the simulator.

### Independent exercise and evidence
Rubric: correctness 30%, reasoning 20%, tests 20%, design 15%, documentation and oral explanation 15%.

### Exit ticket
1. State the central concept without copying the definition.
2. Give one example and one counterexample or edge case.
3. Explain how you checked your answer.


## Year 1 assessment plan
- **Weekly formative checks:** short recall questions and code tracing after every five lessons.
- **Practical portfolio:** Python scripts, pytest tests, iterator/generator implementation, OOP model, discrete-math workings and NAND circuit diagrams/simulator files.
- **Final capstone:** command-line data summarizer plus a separate combinational-logic build.
- **Rubric:** correctness 30%; conceptual reasoning 20%; testing/evidence 20%; design 15%; documentation and oral explanation 15%.

## Prerequisite and resource notes
Start with basic computer use and arithmetic. Calculus and discrete mathematics should be taught alongside programming, not treated as prerequisites for writing the first Python programs. The named resources in the source curriculum include Harvard CS50P, MIT 6.100L, Kenneth Rosen's Discrete Mathematics and Nand2Tetris. Check each course's current edition, access and licensing before relying on a specific version.

**Academic integrity and safety:** cite borrowed code and datasets. AI can assist with explanations and boilerplate, but you must understand, test and defend the core logic. This curriculum blueprint is not medical or legal advice or professional engineering safety certification.
