# Year 4 — Theory of Computation, Language Paradigms & Parallel Runtimes

**20-day guided sequence.** This is an instructional expansion aligned with the supplied curriculum scope. It does not replace the source PDF or imply every cloud/tool feature is free.

## Day 1: Mathematical foundations of computation

**Lesson:** Sets, relations, functions, alphabets, strings and languages.

**Practical and evidence:** Prove simple set/language identities and classify strings.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

## Day 2: DFA 5-tuples

**Lesson:** Define states, alphabet, transition function, start state and accepting states.

**Practical and evidence:** Design a DFA for binary strings ending in 01.

**Check:** Explain the design choice, identify one failure mode and state how you tested it.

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