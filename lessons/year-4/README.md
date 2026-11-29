# Year 4 — Theory of Computation, Language Paradigms & Parallel Runtimes

**20-day guided sequence.** This is an instructional expansion aligned with the supplied curriculum scope. It does not replace the source PDF or imply every cloud/tool feature is free.

## Day 1: Mathematical foundations of computation — sets, strings and formal languages

**Study time:** 100–130 minutes  
**Prerequisites:** Discrete mathematics, functions, relations, proof by induction and basic programming.  
**Tools:** Paper, a text editor and a small Python script for finite examples.

### Learning outcomes
1. Define an alphabet, string, empty string, language and concatenation.
2. Use set operations to describe languages.
3. Distinguish a finite string from an infinite language.
4. Define a language using set-builder notation, examples and a grammar.
5. Prove simple language identities and construct counterexamples when an identity is false.

### 1. From symbols to languages
An **alphabet** Σ is a finite, non-empty set of symbols. For example, Σ = {0,1}. A **string** over Σ is a finite sequence of symbols from Σ. The empty string, written ε, contains no symbols and has length zero. The set of all finite strings over Σ is written Σ*; it includes ε. The set of non-empty strings is Σ+.

A **formal language** over Σ is any subset of Σ*. A language may be finite or infinite. For example, L = {0, 01, 11} is finite, while the language of all binary strings ending in 01 is infinite.

### 2. Operations on languages
For languages A and B:
- Union A ∪ B contains strings in A or B (or both).
- Intersection A ∩ B contains strings in both.
- Difference A \ B contains strings in A but not B.
- Concatenation AB = {xy | x ∈ A and y ∈ B}.
- Kleene star A* contains ε and every finite concatenation of zero or more strings from A.
- Positive closure A+ contains one or more concatenated strings from A.

Concatenation is generally not commutative: AB need not equal BA. It is associative. The empty language ∅ is an identity for union, while {ε} is an identity for concatenation. Be careful: ∅ and {ε} are different languages.

### 3. Worked example: concatenation
Let A = {0, 1} and B = {01, 10}. Then:
AB = {001, 010, 101, 110}.
BA = {010, 100, 011, 101}.
These sets are not equal, so concatenation is not commutative. The string 010 appears in both, but the other elements differ.

### 4. Worked example: a language by property
Let L be all binary strings containing an even number of 1 symbols. Examples include ε, 0, 00, 11, 1010 and 1100. Non-examples include 1, 01 and 111. The property is about the count of 1s, not the numeric value of the binary string.

Define the count function ones(w) as the number of occurrences of symbol 1 in w. Then:
L = {w ∈ {0,1}* | ones(w) is even}.
This is a precise language definition. It includes ε because zero is even.

### 5. Prove an identity carefully
For any languages A, B and C, concatenation distributes over union:
A(B ∪ C) = AB ∪ AC.
To prove the left-to-right inclusion, take any string z in A(B ∪ C). Then z = xy for some x ∈ A and y ∈ B ∪ C. Since y is in B or C, z is in AB or AC. For the reverse inclusion, a string in AB has the form xy with x ∈ A and y ∈ B; because B ⊆ B ∪ C, it is in A(B ∪ C). The same argument applies to AC. Thus both inclusions hold.

### 6. Guided exercises
1. Let Σ = {a,b}. List all strings of length at most 2.
2. Let A = {a, ab} and B = {b, ba}. Compute AB and BA.
3. Give a language containing ε but not the empty language.
4. Write a set-builder definition for strings over {0,1} with exactly two 1s.
5. Decide whether A(B ∪ C) = AB ∪ AC is true and prove it.
6. Find a counterexample showing AB = BA is not true for all languages.

**Hint:** To disprove a universal equality, one counterexample is sufficient. To prove equality, show both set inclusions.

### 7. Independent practice
Define four languages over {0,1}: strings beginning with 1, strings ending with 0, strings with exactly one 1, and strings with an even number of 0s. For each, give five members and three non-members, then combine the languages using union, intersection and concatenation. Write a short script that enumerates strings up to length 5 and checks your predicates. Explain why finite enumeration is evidence for examples, not a proof about all strings.

### 8. Knowledge check
1. Is ε the same as ∅?  
   **Answer:** No. ε is a string; {ε} is a language containing one string; ∅ contains no strings.
2. Does Σ* contain ε?  
   **Answer:** Yes, for any alphabet Σ.
3. Is language concatenation commutative?  
   **Answer:** Not in general.
4. What is needed to prove two languages are equal?  
   **Answer:** Show each is a subset of the other, or provide an equivalent rigorous argument.
5. Does checking all strings up to length 5 prove a statement about Σ*?  
   **Answer:** No. It checks only a finite subset of an infinite language.

### 9. Mastery evidence
Submit formal definitions for four languages, membership/non-membership examples, concatenation calculations, one proof by double inclusion, one counterexample, and the enumeration script with a statement of its limitations.

### 10. References
- Sipser, *Introduction to the Theory of Computation*, introductory chapters — standard textbook; typically paid, library access may be available.
- MIT OpenCourseWare 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials; check individual licence notices.
- OpenDSA, finite automata and formal languages: https://opendsa-server.cs.vt.edu/ — free interactive materials; check module-specific reuse terms.
- Stanford Encyclopedia/lecture notes are useful supplements, but use a formal textbook or course specification for definitions and proofs.

## Day 2: Deterministic finite automata — formal definition and design

**Study time:** 100–130 minutes  
**Prerequisites:** Day 1 alphabets, strings, languages, sets and functions.  
**Tools:** Paper, state-diagram editor or graph paper, optional automata simulator.

### Learning outcomes
1. Define a DFA as a five-tuple (Q, Σ, δ, q₀, F).
2. Explain the roles of states, alphabet, transition function, start state and accepting states.
3. Compute the extended transition function for a string.
4. Design a DFA for a language with a finite amount of memory.
5. Prove that a DFA accepts exactly the intended language using a state invariant.

### 1. The five-tuple
A deterministic finite automaton is a tuple:
- Q: a finite set of states;
- Σ: a finite input alphabet;
- δ: a transition function Q × Σ → Q;
- q₀ ∈ Q: the start state;
- F ⊆ Q: the accepting states.

Deterministic means that from each state, for each input symbol, exactly one next state is defined. A complete DFA has a transition for every state-symbol pair. If a design omits a transition, add a sink/rejecting state to make the transition function total.

### 2. How a DFA processes a string
The machine starts at q₀ and consumes the input one symbol at a time, applying δ. The extended transition function δ* is defined recursively:
- δ*(q, ε) = q;
- δ*(q, xa) = δ(δ*(q, x), a), where a is the final symbol.

A string w is accepted exactly when δ*(q₀, w) ∈ F. Acceptance is determined after the entire input is consumed; reaching an accepting state partway through does not mean the whole string is accepted if later symbols lead to a rejecting state.

### 3. Worked design: binary strings ending in 01
We want to accept strings over Σ = {0,1} whose final two symbols are 01.

Use three states:
- q0: no useful suffix has been matched;
- q1: the most recent symbol is 0;
- q2: the most recent two symbols are 01; accepting.

Transition table:

| State | Input 0 | Input 1 |
|---|---|---|
| q0 | q1 | q0 |
| q1 | q1 | q2 |
| q2 | q1 | q0 |

Start state q0; accepting set F = {q2}. The table tracks the longest suffix of the input that is also a prefix of the target pattern 01.

Trace input 1101:
- q0 --1--> q0
- q0 --1--> q0
- q0 --0--> q1
- q1 --1--> q2
The final state is accepting, so 1101 is accepted.

Trace input 010:
- q0 --0--> q1
- q1 --1--> q2
- q2 --0--> q1
The final state is q1, so 010 is rejected. The machine does not accept merely because it visited q2 before the input ended.

### 4. State meaning is an invariant
A correct design gives each state a precise meaning. For the ending-01 DFA:
- q0 means the processed prefix does not end in 0 or 01;
- q1 means it ends in 0 but not 01;
- q2 means it ends in 01.

Prove by induction on the length of the processed prefix that the current state has the stated suffix meaning. The base case is ε at q0. For the inductive step, consider appending 0 or 1 and check the transition table. At the end, q2 is reached exactly when the full input ends in 01.

### 5. Guided construction
Design DFAs for:
1. strings over {0,1} ending in 0;
2. strings containing at least one 1;
3. strings with an even number of 1s;
4. strings containing substring 11.

For each, define the meaning of every state before drawing transitions. Then complete the transition table for every symbol. Use a sink state when needed.

### 6. Independent practice
Construct a DFA for binary strings whose numeric interpretation is divisible by 3. Hint: track the remainder modulo 3 as bits are read from left to right. If the current remainder is r and the next bit is b, the new remainder is (2r+b) mod 3. Define three states for remainders 0, 1 and 2, with remainder 0 accepting. Prove the invariant and test strings 0, 11, 110, 1001 and ε according to the chosen convention for leading zeros and the empty string.

### 7. Knowledge check
1. What does the transition function δ map?  
   **Answer:** A state and an input symbol to exactly one next state.
2. When is a string accepted?  
   **Answer:** After the entire input is consumed, if the resulting state is in F.
3. Why add a sink state?  
   **Answer:** To define a transition for every state-symbol pair in a complete DFA.
4. What is a state invariant?  
   **Answer:** A precise property describing what the state represents after processing a prefix.
5. Can a DFA have multiple possible next states for one state-symbol pair?  
   **Answer:** No. That would be nondeterministic, not deterministic.

### 8. Mastery evidence
Submit the five-tuple, full transition table, state diagram, traces for accepted and rejected strings, state-invariant proof, and a test suite that enumerates strings up to a stated length. Clearly distinguish finite testing from the proof.

### 9. References
- MIT OpenCourseWare 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Sipser, *Introduction to the Theory of Computation*, Chapter 1 — standard textbook; typically paid, library access may be available.
- JFLAP: https://www.jflap.org/ — free automata construction and simulation tool; inspect current licence and platform requirements.
- OpenDSA finite automata modules: https://opendsa-server.cs.vt.edu/ — free interactive materials; check module-specific terms.

## Day 3: DFA design and minimization

**Lesson:** State equivalence and distinguishing suffixes; minimize a small DFA.

**Practical and evidence:** Minimize a supplied automaton and justify merged states.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 4: NFA and epsilon transitions

**Lesson:** NFA acceptance, epsilon closure and subset construction.

**Practical and evidence:** Convert an NFA to an equivalent DFA.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 5: Regular expressions and regular languages

**Lesson:** Regex-language equivalence and closure properties.

**Practical and evidence:** Construct an automaton and regex for a simple language.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 6: Context-free grammars

**Lesson:** Variables, terminals, productions, derivations and parse trees.

**Practical and evidence:** Write a grammar for balanced parentheses and trace a derivation.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 7: Ambiguity and parsing

**Lesson:** Ambiguous grammars, precedence, associativity and parse-tree structure.

**Practical and evidence:** Resolve expression grammar ambiguity.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 8: Pushdown automata

**Lesson:** Stack behavior and relation to context-free languages.

**Practical and evidence:** Trace a PDA for balanced delimiters.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 9: Compiler pipeline and lexical analysis

**Lesson:** Source text, tokens, lexemes, regular expressions and lexical errors.

**Practical and evidence:** Build a tokenizer for a small expression language.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 10: Parsing and syntax trees

**Lesson:** Recursive descent, FIRST/FOLLOW intuition and AST construction.

**Practical and evidence:** Implement parser for arithmetic expressions.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 11: Semantic analysis and symbol tables

**Lesson:** Scopes, bindings, type checking and semantic errors.

**Practical and evidence:** Add symbol table and undeclared-variable checks.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 12: Type systems: static and dynamic

**Lesson:** Type judgments, runtime checks, gradual typing and trade-offs.

**Practical and evidence:** Compare same operations in Python and TypeScript.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 13: Rust ownership

**Lesson:** Move/copy, borrowing, references and data-race prevention.

**Practical and evidence:** Implement a safe data-processing routine and resolve borrow errors.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 14: Rust lifetimes and traits

**Lesson:** Lifetime relationships, trait bounds, generics and dynamic dispatch.

**Practical and evidence:** Model a generic interface with traits and lifetimes.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 15: TypeScript type system

**Lesson:** Structural typing, unions, narrowing, generics and strict mode.

**Practical and evidence:** Create typed API models and narrow untrusted input.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 16: Compiler intermediate representation

**Lesson:** AST-to-IR transformation, control-flow graph and basic blocks.

**Practical and evidence:** Translate arithmetic and conditional expressions into three-address code.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 17: CUDA execution model

**Lesson:** Host/device, threads, blocks, grids, memory hierarchy and launch configuration.

**Practical and evidence:** Map vector addition indices to thread/block coordinates.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 18: Parallel correctness and performance

**Lesson:** Race conditions, memory transfer overhead, coalescing and profiling.

**Practical and evidence:** Analyze a simple kernel for correctness and bottlenecks.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 19: Research proposal and reproducibility

**Lesson:** Question, related work, methods, ethics, evaluation and limitations.

**Practical and evidence:** Write a two-page proposal and reproducible experiment plan.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 20: Capstone and defense

**Lesson:** Integrate automata/compiler/type/parallel concepts; distinguish measured results from hypotheses.

**Practical and evidence:** Submit parser/compiler prototype or formal computation project, tests and oral defense.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.


## Final assessment
Submit source, tests, architecture/API diagrams, setup instructions, security notes, cost assumptions and an oral defense. Never deploy paid cloud resources without explicit budget approval.