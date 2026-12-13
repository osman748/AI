# Year 4 — Theory of Computation, Language Paradigms & Parallel Runtimes

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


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

## Day 3: DFA equivalence, distinguishability and minimization

**Study time:** 100–130 minutes  
**Prerequisites:** DFA five-tuples, transition tables, language acceptance and state invariants.  
**Tools:** JFLAP or paper, and a small automata simulator if available.

### Learning outcomes
1. Explain when two DFA states are equivalent.
2. Use distinguishing suffixes to show that states are not equivalent.
3. Partition states into accepting and non-accepting classes as the starting point for minimization.
4. Refine partitions until no further split is required.
5. Construct a minimal DFA equivalent to a supplied DFA and justify minimality.

### 1. Equivalent states
Two states p and q in a DFA are equivalent if every possible suffix w leads either both states to acceptance or both to rejection:
[
p sim q iff orall w in Sigma^*,; delta^*(p,w)in F Leftrightarrow delta^*(q,w)in F.
]
If there exists at least one suffix that makes one state accept and the other reject, the states are distinguishable. A suffix that separates them is called a distinguishing string.

Equivalent states can be merged without changing the language recognised by the automaton. Distinguishable states cannot be merged in a language-preserving minimisation.

### 2. Worked example: immediate distinction
In a DFA, any accepting state is distinguishable from any rejecting state using ε, because the empty suffix leaves the machine in its current state. Thus the initial partition must separate F from Q  F.

For states that are both accepting, or both rejecting, ε does not distinguish them. Examine one-symbol suffixes and then longer suffixes. If reading 0 from p leads to an accepting class but reading 0 from q leads to a rejecting class, then suffix 0 distinguishes p and q.

### 3. Partition refinement
A standard refinement method:
1. Remove unreachable states; they cannot affect accepted strings from the start state.
2. Partition the remaining states into accepting and non-accepting blocks.
3. For each block, split states whose transitions on some symbol lead to different current blocks.
4. Repeat until no block can be split.
5. Each final block becomes one state in the quotient DFA; transitions are induced by the original transitions.

The algorithm's correctness relies on the stable partition: states in one block have the same acceptance status and transitions into the same blocks for every symbol.

### 4. Guided example
Use a DFA with states {A,B,C,D}, alphabet {0,1}, start A and accepting set {C,D}. Suppose:
- A: 0→B, 1→A
- B: 0→B, 1→C
- C: 0→D, 1→A
- D: 0→D, 1→A

Start with partitions {A,B} and {C,D}. Compare A and B: on input 1, A goes to A (non-accepting block) while B goes to C (accepting block), so A and B must split. Compare C and D: on 0, C goes to D and D goes to D, both in the accepting block; on 1, both go to A. They remain equivalent and can be merged. The minimal machine has three states.

Trace several strings before and after merging to check language preservation.

### 5. Guided lab
1. Implement a DFA representation with a transition map.
2. Compute reachable states using graph traversal from the start state.
3. Implement partition refinement.
4. Print the partition after each iteration.
5. Build the quotient automaton.
6. Enumerate strings up to a chosen length and compare acceptance before and after minimization. This is a regression check, not a proof; justify the refinement invariant separately.

### 6. Independent practice
Minimise a supplied DFA with at least six states, including one unreachable state and two equivalent accepting states. Show the reachable-state set, initial partition, every refinement step, final quotient transition table and a proof that each pair of distinct final states is distinguishable. Explain why the result is minimal.

### 7. Knowledge check
1. What makes two DFA states equivalent?  
   **Answer:** Every suffix produces the same acceptance result from both states.
2. Why are accepting and rejecting states initially separated?  
   **Answer:** The empty suffix ε distinguishes them.
3. Can unreachable states be removed before minimization?  
   **Answer:** Yes. They cannot be reached from the start state and do not affect the recognised language.
4. What causes a partition block to split?  
   **Answer:** States transition on some symbol into different current partition blocks.
5. Does testing all strings up to length 5 prove two automata equivalent?  
   **Answer:** No. A proof follows from the equivalence/refinement argument, not a bounded test alone.

### 8. Mastery evidence
Submit the original DFA, reachable-state analysis, refinement trace, quotient DFA, bounded equivalence tests and a proof sketch of language preservation and minimality.

### 9. References
- Hopcroft, Motwani and Ullman, *Introduction to Automata Theory, Languages, and Computation*, DFA minimization chapter — standard textbook; typically paid.
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- JFLAP: https://www.jflap.org/ — free automata construction/simulation tool; inspect current licence.
- OpenDSA finite automata modules: https://opendsa-server.cs.vt.edu/ — free interactive materials.

## Day 4: Nondeterministic finite automata and ε-transitions

**Study time:** 110–140 minutes  
**Prerequisites:** DFA transitions, language concatenation, Kleene star and set operations.  
**Tools:** JFLAP or paper, graph paper and an automata simulator.

### Learning outcomes
1. Define an NFA and explain nondeterministic transition choices.
2. Explain acceptance as the existence of at least one accepting computation path.
3. Compute ε-closure of a set of states.
4. Convert an ε-NFA into an equivalent DFA using subset construction.
5. Explain why a DFA can simulate an NFA and why determinisation may cause exponential state growth.

### 1. NFA definition
An NFA can be defined as a tuple (Q, Σ, δ, q₀, F), where δ maps a state and input symbol to a set of possible next states:
[
delta: Q 	imes Sigma ightarrow mathcal{P}(Q).
]
An ε-NFA also permits transitions that consume no input symbol. Some definitions incorporate ε into the transition alphabet; state the convention you use.

An NFA accepts a string if at least one path beginning at q₀ consumes the entire string and ends in an accepting state. A path that gets stuck or ends in a rejecting state does not invalidate another accepting path.

### 2. Worked example: multiple possible paths
Suppose from q0 on input 0 the NFA can move to q1 or q2. If q1 is accepting but q2 is not, the input prefix may leave the machine in both states. The NFA accepts only if some complete path consumes the full string and ends in an accepting state. Do not treat nondeterminism as random choice: it is a mathematical model of possible paths.

### 3. ε-closure
The ε-closure of a set S is the set of all states reachable from any state in S using zero or more ε-transitions. It always includes S itself because zero ε-transitions are allowed.

To compute it:
1. Start with all states in S.
2. Add every state reachable by one ε-transition from a state already included.
3. Repeat until no new state can be added.

### 4. Subset construction
A DFA state represents a set of NFA states. For an ε-NFA:
- the DFA start state is ε-closure({q₀});
- on symbol a, take all a-transitions from states in the current set, then take ε-closure of the result;
- a DFA subset is accepting if it contains at least one NFA accepting state.

The empty subset may be included as a sink state to make the DFA transition function complete. In the worst case, an NFA with n states can produce up to 2ⁿ DFA subsets, although many subsets may be unreachable.

### 5. Worked calculation
Let an ε-NFA have states {q0,q1,q2}, start q0, accepting q2, with ε-transition q0→q1, transition q1 --a--> q1, and transition q1 --b--> q2.

- ε-closure({q0}) = {q0,q1}, the DFA start subset.
- On a, q1 transitions to q1; ε-closure({q1}) = {q1}.
- On b, q1 transitions to q2; ε-closure({q2}) = {q2}.
- The subset {q2} is accepting because it contains q2.

The resulting DFA recognises strings consisting of zero or more a symbols followed by one b, under the specified transition table. Add missing transitions to the empty subset if constructing a complete DFA.

### 6. Guided lab
1. Draw the NFA with all transitions labelled.
2. Calculate ε-closure for every relevant subset.
3. Start the subset construction from the ε-closure of the start state.
4. Apply every alphabet symbol to each discovered subset.
5. Continue until no new subsets appear.
6. Mark accepting subsets and add the empty sink subset if required.
7. Trace ε, a, b, ab, aab, ba and compare NFA and DFA acceptance.

### 7. Independent practice
Construct an NFA for strings over {0,1} containing substring 101. Then convert it to a DFA using subset construction. Show the subset-state table, identify unreachable subsets and compare the number of states before and after conversion. Explain why an NFA can be simpler to design even if the equivalent DFA is larger.

### 8. Knowledge check
1. What does NFA acceptance require?  
   **Answer:** At least one complete computation path consumes the entire input and ends in an accepting state.
2. Does an ε-transition consume an input symbol?  
   **Answer:** No.
3. What is included in ε-closure(S)?  
   **Answer:** Every state in S and every state reachable from S by zero or more ε-transitions.
4. When is a DFA subset accepting?  
   **Answer:** When it contains at least one accepting NFA state.
5. What is the worst-case number of DFA subsets for an n-state NFA?  
   **Answer:** Up to 2ⁿ, including the empty subset.

### 9. Mastery evidence
Submit an NFA definition, ε-closure calculations, full subset-construction table, equivalent DFA diagram, acceptance traces and an explanation of the possible exponential blow-up.

### 10. References
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Sipser, *Introduction to the Theory of Computation*, Chapter 1 — standard textbook; typically paid.
- JFLAP: https://www.jflap.org/ — free automata construction/simulation tool.
- OpenDSA, NFAs and subset construction: https://opendsa-server.cs.vt.edu/ — free interactive materials.

## Day 5: Regular expressions, regular languages and closure

**Study time:** 100–130 minutes  
**Prerequisites:** DFA/NFA definitions, language operations, concatenation and Kleene star.  
**Tools:** JFLAP, a regular-expression tester with a documented engine, and Python 3.11+.

### Learning outcomes
1. Interpret regular expressions as descriptions of languages.
2. Translate between a simple regular expression and a finite automaton.
3. Apply union, concatenation and Kleene star to language descriptions.
4. Explain closure of regular languages under common operations.
5. Distinguish formal-language regular expressions from practical regex engine features such as backreferences.

### 1. Formal regular expressions
Over an alphabet Σ, regular expressions are built recursively:
- ∅ denotes the empty language;
- ε denotes the language containing the empty string;
- each symbol a ∈ Σ denotes the language {a};
- if R and S are expressions, then R ∪ S, RS and R* denote union, concatenation and Kleene star.

Parentheses control grouping. Precedence is commonly star, concatenation, then union. State the convention being used because practical regex engines may use syntax that differs from the formal definition.

### 2. Worked example: strings ending in 01
Over Σ = {0,1}, the expression (0 ∪ 1)*01 denotes all binary strings ending in 01. The starred part can produce any binary prefix, including ε, and the final concatenation requires 01. Thus 01, 001, 101 and 1101 are members; ε, 0, 10 and 011 are not.

In a practical regex engine, a whole-string pattern such as ^(0|1)*01$ may express the same intent, but anchor and newline semantics depend on the engine and flags. Do not silently assume all regex libraries implement exactly the formal regular-expression model.

### 3. Translate a DFA into an expression
A finite automaton and a formal regular expression describe exactly the regular languages. One constructive conversion method is state elimination:
1. Add a new start state with an ε-edge to the old start.
2. Add a new final state with ε-edges from every old accepting state.
3. Eliminate intermediate states one at a time, updating labels with union, concatenation and star.
4. When only the new start and final remain, the edge label describes the language.

State elimination can produce very large expressions depending on elimination order. The goal is correctness, not necessarily a short expression.

### 4. Closure properties
Regular languages are closed under union, intersection, complement (relative to a fixed alphabet), concatenation, Kleene star, reversal and difference. Closure means that applying the operation to regular languages produces another regular language.

For complement, make the DFA complete before swapping accepting and rejecting states. If transitions are missing, simply swapping the current final-state set may not produce the correct complement.

### 5. Worked closure argument: complement
Let a complete DFA M recognise L. Construct M' with the same states, alphabet, transitions and start state, but accepting set Q \ F. Every input string ends in exactly one state. M' accepts precisely when M rejects. Therefore M' recognises Σ* \ L, proving closure under complement.

### 6. Guided lab
1. Write a formal regex for binary strings ending in 01.
2. Build a DFA for the same language.
3. Compare acceptance on a test suite including ε and short boundary strings.
4. Construct a complete DFA for strings containing at least one 1, then complement it to obtain strings containing no 1.
5. Use state elimination on a small DFA and record each updated edge label.
6. Compare the formal expression with a practical regex implementation and document engine-specific syntax.

### 7. Independent practice
For each language below, provide a formal regex and an equivalent DFA:
- strings over {a,b} containing at least one a;
- strings over {0,1} with an even number of 1s;
- strings over {0,1} ending in 00 or 11.

Then prove one closure property by constructing an automaton. Include counterexamples to any closure claim you believe is false; do not confuse formal regular expressions with all features of a modern backtracking regex engine.

### 8. Knowledge check
1. What language does R* always contain?  
   **Answer:** It always contains ε, representing zero repetitions.
2. What does (0 ∪ 1)*01 describe?  
   **Answer:** All binary strings ending in 01.
3. Why must a DFA be complete before complementing by swapping final states?  
   **Answer:** Every input must have a defined final state so acceptance and rejection are exact complements.
4. Are formal regular expressions equivalent in expressive power to DFAs?  
   **Answer:** Yes; both describe exactly the regular languages.
5. Do practical regex backreferences necessarily describe regular languages?  
   **Answer:** No. Backreferences add expressive power beyond formal regular expressions.

### 9. Mastery evidence
Submit three regex/DFA pairs, state-elimination trace, a complement construction, closure proof, and an engine comparison that identifies the exact regex dialect and flags used.

### 10. References
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Sipser, Introduction to the Theory of Computation, regular languages chapter — standard textbook; typically paid.
- Python re documentation: https://docs.python.org/3/library/re.html — free official documentation; this describes Python's practical regex dialect, not the formal theory by itself.
- JFLAP: https://www.jflap.org/ — free automata and regular-expression tool; inspect current licence.

## Day 6: Context-free grammars, derivations and parse trees

**Study time:** 110–140 minutes  
**Prerequisites:** Sets, strings, formal languages, regular languages and recursive definitions.  
**Tools:** Paper, grammar notation, Python 3.11+ and a parser visualiser if available.

### Learning outcomes
1. Define a context-free grammar (CFG) as a four-tuple (V, Σ, R, S).
2. Distinguish terminals, non-terminals, productions and the start symbol.
3. Derive strings using leftmost and rightmost derivations.
4. Construct parse trees and identify ambiguous grammars.
5. Explain why some languages, such as balanced parentheses, are not regular but are context-free.

### 1. CFG definition
A context-free grammar is G = (V, Σ, R, S):
- V is a finite set of non-terminal variables;
- Σ is a finite set of terminals, disjoint from V;
- R is a finite set of productions A → α, where A ∈ V and α ∈ (V ∪ Σ)*;
- S ∈ V is the start symbol.

A derivation repeatedly replaces one non-terminal using a production. The language L(G) contains exactly the terminal-only strings derivable from S.

### 2. Worked example: balanced parentheses
Consider the grammar:

    S → (S)S | ε

This grammar generates balanced-parenthesis strings, including ε, (), (()), ()(), and (()()). It does not generate )( or ((). The recursive production wraps a balanced string in a pair of parentheses and then appends another balanced string. The ε production supplies the base case.

### 3. Worked derivation
Derive ()():
- S ⇒ (S)S
- ⇒ ()S, by replacing the inner S with ε
- ⇒ ()(S)S
- ⇒ ()()S, by replacing the inner S with ε
- ⇒ ()(), by replacing the final S with ε

Each step replaces exactly one non-terminal with the right-hand side of a production. Parentheses in the derived string are terminals, not grammar variables.

### 4. Parse tree
A parse tree makes the hierarchical structure explicit. The root is S. Internal variable nodes expand according to productions; leaves are terminals or ε. Reading terminal leaves from left to right yields the derived string (ignore ε leaves). Two different parse trees for the same string indicate ambiguity in the grammar.

### 5. Worked example: arithmetic expressions
A deliberately ambiguous grammar is:

    E → E+E | E*E | (E) | id

The string id + id * id can be parsed as (id + id) * id or id + (id * id). The grammar does not encode precedence or associativity, so it is ambiguous.

A common unambiguous grammar separates precedence levels:

    E → E+T | T
    T → T*F | F
    F → (E) | id

Multiplication is represented lower in the derivation hierarchy than addition, giving it higher precedence. Left recursion encodes left associativity in this grammar.

### 6. Guided lab
1. Write the balanced-parenthesis grammar and derive (), (()) and ()().
2. Attempt to derive )( and record where no production can produce the required prefix.
3. Draw parse trees for id + id * id under the ambiguous grammar.
4. Draw both parses and explain why the grammar is ambiguous.
5. Replace it with the precedence grammar and derive the expression again.
6. Implement a small recogniser or use a parser tool; state whether it supports CFGs, PEGs or another formalism.

### 7. Independent practice
Design a CFG for comma-separated identifiers with optional whitespace, and another for arithmetic expressions with parentheses, addition and multiplication. For each, state terminals and non-terminals, give productions, derive three valid strings, show three invalid strings and explain why, and identify ambiguity or prove the intended precedence structure.

For balanced parentheses, explain informally why a finite automaton cannot remember an unbounded nesting depth, while a pushdown automaton can use a stack. This motivates the distinction between regular and context-free languages.

### 8. Knowledge check
1. What is the difference between a terminal and a non-terminal?  
   **Answer:** Terminals appear in the generated strings; non-terminals are variables expanded by productions.
2. What does a CFG production replace?  
   **Answer:** One non-terminal with a string of terminals and/or non-terminals.
3. What is a parse tree?  
   **Answer:** A tree representation of the grammar expansions that produce a string.
4. What makes a grammar ambiguous?  
   **Answer:** At least one string in its language has more than one distinct parse tree (equivalently, more than one leftmost/rightmost derivation).
5. Why is balanced parentheses a useful example beyond regular languages?  
   **Answer:** Arbitrarily nested pairs require unbounded memory; a stack-based model can track nesting depth.

### 9. Mastery evidence
Submit the grammar four-tuple, leftmost and rightmost derivations, parse trees, an ambiguity demonstration and a revised unambiguous expression grammar. Include a short explanation of why a stack is useful for nested structures.

### 10. References
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Sipser, Introduction to the Theory of Computation, context-free languages chapter — standard textbook; typically paid.
- Cornell computer science course materials: https://www.cs.cornell.edu/courses/ — free course materials vary by offering.
- Crafting Interpreters, parsing chapters: https://craftinginterpreters.com/ — free online book; verify licence before redistributing.

## Day 7: Grammar ambiguity, parsing strategies and expression structure

**Study time:** 110–140 minutes  
**Prerequisites:** Context-free grammars, derivations, parse trees and regular-language foundations.  
**Tools:** Python 3.11+, a parser generator or grammar visualiser, and graph paper.

### Learning outcomes
1. Distinguish a grammar's derivation from a parser's construction procedure.
2. Identify ambiguity using two distinct parse trees for one string.
3. Encode precedence and associativity in an expression grammar.
4. Compare top-down and bottom-up parsing at a conceptual level.
5. Diagnose left recursion and explain why naive recursive-descent parsers can fail on it.

### 1. Grammar versus parser
A grammar defines a language and the possible syntactic structures of its strings. A parser is an algorithm that analyses an input according to a grammar or parsing formalism and constructs a parse tree, abstract syntax tree or another representation. Different parsers can process the same grammar, and a parser's implementation strategy does not redefine the grammar's language.

### 2. Ambiguity
A CFG is ambiguous if at least one string in its language has two distinct parse trees (equivalently, two distinct leftmost derivations or two distinct rightmost derivations). Ambiguity is a property of a grammar, not merely a parser's error message.

For arithmetic, the grammar E → E+E | E*E | id is ambiguous for id + id * id. One parse groups the addition first; another groups multiplication first. A parser cannot infer the intended precedence from an ambiguous grammar alone.

### 3. Encode precedence and associativity
A layered grammar can encode precedence:
- E handles addition and subtraction;
- T handles multiplication and division;
- F handles atoms, identifiers and parenthesised expressions.

For example:

    E → E + T | E - T | T
    T → T * F | T / F | F
    F → (E) | id | number

The grammar gives multiplication and division tighter binding than addition and subtraction. Left recursion makes operators at a level left-associative. Thus a-b-c groups as (a-b)-c under this grammar, not a-(b-c).

A language specification must define operator semantics as well as syntax. Division by zero, integer versus floating-point division and overflow are semantic questions, not resolved by the grammar.

### 4. Top-down and bottom-up parsing
- **Recursive descent** is a top-down strategy that expands productions from the start symbol. It is intuitive but direct left recursion causes a naive implementation to recurse indefinitely.
- **Predictive parsing** uses lookahead to choose a production; LL(1) grammars are designed so one lookahead symbol is sufficient.
- **Shift-reduce parsing** is a bottom-up strategy that shifts input symbols and reduces recognised handles to grammar variables.
- **LR parsing** handles a broader class of deterministic CFGs than simple LL(1) parsing, but its tables and conflict diagnostics are more complex.

Do not claim that every CFG is LL(1) or that every CFG has an unambiguous equivalent grammar. Some context-free languages are inherently ambiguous.

### 5. Worked example: eliminate immediate left recursion
For A → Aα | β, a common transformation is:
- A → βA'
- A' → αA' | ε

For the expression production E → E + T | T, transform to:
- E → T E'
- E' → + T E' | ε

This preserves the intended sequence of additions while making the grammar suitable for a simple top-down parser. The transformation changes parse-tree shape, so an AST builder may need to reconstruct left associativity explicitly.

### 6. Guided lab
1. Draw both parse trees for id + id * id under the ambiguous grammar.
2. Rewrite the grammar with separate precedence levels.
3. Write a recursive-descent parser for factors, terms and expressions.
4. Parse 2+3*4, (2+3)*4 and 10-3-2.
5. Construct an AST and evaluate it, keeping parsing separate from evaluation.
6. Add malformed inputs such as 2+*3, unmatched parentheses and an empty expression; report useful syntax errors.
7. Explain why a naive parser for left-recursive E → E+T | T does not terminate.

### 7. Independent practice
Extend the expression language with unary minus, exponentiation and function calls. Define precedence and associativity explicitly, then write the grammar and parser. Include tests for -2^2, (-2)^2, 2^3^2 and nested calls. State whether exponentiation is left- or right-associative and ensure the grammar matches that choice.

### 8. Knowledge check
1. Is ambiguity a property of a parser or a grammar?  
   **Answer:** It is a property of a grammar.
2. Why is E → E+T | T problematic for naive recursive descent?  
   **Answer:** The first production immediately calls E again without consuming input, causing unbounded recursion.
3. How does a layered expression grammar encode precedence?  
   **Answer:** Higher-precedence operators are placed deeper in the grammar hierarchy.
4. What is the difference between a parse tree and an AST?  
   **Answer:** A parse tree represents grammar productions; an AST removes syntactic detail and keeps the semantic structure needed by later compiler stages.
5. Does removing left recursion guarantee a grammar is LL(1)?  
   **Answer:** No. Other conflicts or shared prefixes may still require factoring or a different parsing method.

### 9. Mastery evidence
Submit ambiguous and unambiguous parse trees, transformed grammar, parser source, AST examples, tests for precedence/associativity and malformed inputs, and a written explanation of parser limitations.

### 10. References
- Crafting Interpreters, parsing and expression evaluation: https://craftinginterpreters.com/ — free online book; check its licence before redistribution.
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Aho, Lam, Sethi and Ullman, Compilers: Principles, Techniques, and Tools — standard textbook; typically paid.
- GNU Bison manual: https://www.gnu.org/software/bison/manual/ — free parser-generator documentation.

## Day 8: Pushdown automata and stack-based computation

**Study time:** 110–140 minutes  
**Prerequisites:** CFGs, derivations, balanced-parenthesis language and finite automata.  
**Tools:** Paper, Python 3.11+ and a PDA simulator such as JFLAP.

### Learning outcomes
1. Explain how a pushdown automaton (PDA) extends a finite automaton with a stack.
2. Trace push, pop and no-op transitions.
3. Design a PDA for balanced parentheses.
4. Explain acceptance by final state and acceptance by empty stack.
5. Relate context-free grammars and pushdown automata.

### 1. Why a stack?
A DFA has only finitely many states, so it cannot remember an arbitrarily large count or nesting depth. A PDA adds a stack, a last-in-first-out memory structure. The stack can store an unbounded sequence of symbols in the mathematical model, enabling recognition of nested structures such as balanced parentheses.

A PDA transition may depend on the current state, next input symbol (or ε) and top stack symbol. It can change state, consume input and push or pop stack symbols according to its transition relation.

### 2. Worked example: balanced parentheses
Use stack symbol Z as the bottom marker and X for each unmatched opening parenthesis.
- On input (, push X.
- On input ), require X at the top and pop it.
- If ) appears when only Z remains, reject.
- Accept at end of input when only Z remains.

Trace (()()):
1. Start with Z.
2. Read (: push X → XZ.
3. Read (: push X → XXZ.
4. Read ): pop X → XZ.
5. Read (: push X → XXZ.
6. Read ): pop X → XZ.
7. Read ): pop X → Z.
8. Input ends and only Z remains, so accept.

Trace (() and the stack retains an X at end, so reject. Trace )( and the first symbol has no matching X to pop, so reject.

### 3. Acceptance conventions
A PDA can be defined to accept by final state after all input is consumed, or by empty stack after all input is consumed. These conventions are equivalent in expressive power for nondeterministic PDAs, but the construction and transition rules differ. State which convention your design uses. Do not accept merely because the stack becomes empty before the input ends unless the model explicitly allows it.

### 4. Grammar-to-PDA intuition
A nondeterministic PDA can simulate a CFG derivation by placing the start variable on its stack, replacing a variable by a production's right-hand side, and matching terminals against the input. This gives the central relationship: a language is context-free exactly when some nondeterministic PDA recognises it.

The exact stack orientation and transition notation vary by textbook; specify whether the leftmost or rightmost symbol is considered the top.

### 5. Guided lab
1. Implement a deterministic stack recogniser for balanced parentheses.
2. Record the stack after every input symbol.
3. Reject an unmatched closing parenthesis immediately.
4. Reject if unmatched opening symbols remain after input ends.
5. Extend the alphabet with square brackets and braces, using distinct stack symbols.
6. Test empty input, nested pairs, sequential pairs, crossed delimiters and incomplete prefixes.
7. Compare your recogniser with a DFA attempt and explain why a finite state set cannot encode unbounded nesting depth.

### 6. Independent practice
Design a PDA for the language {a^n b^n | n ≥ 0}. Push one marker for each a, then pop one marker for each b. Reject if a appears after the b phase begins, if a b has no matching marker, or if markers remain at end. Explain why this language is not regular using a pumping-lemma argument or Myhill–Nerode distinguishability, and why the stack recognises it.

### 7. Knowledge check
1. What extra memory does a PDA have compared with a DFA?  
   **Answer:** A stack.
2. Why can a PDA recognise balanced parentheses?  
   **Answer:** It pushes for opening delimiters and pops for matching closing delimiters, tracking unbounded nesting.
3. What does the stack represent in the worked trace?  
   **Answer:** The unmatched opening parentheses.
4. Are final-state and empty-stack acceptance equally expressive for nondeterministic PDAs?  
   **Answer:** Yes, they recognise the same class of context-free languages, though constructions differ.
5. Why is {a^n b^n | n ≥ 0} not regular?  
   **Answer:** A finite automaton cannot retain the unbounded count of a symbols needed to match the subsequent b symbols; a pumping-lemma or Myhill–Nerode proof formalises this.

### 8. Mastery evidence
Submit the PDA definition, transition diagram, complete stack traces for accepted and rejected inputs, balanced-delimiter implementation and tests, and a proof sketch that the a^n b^n language is not regular.

### 9. References
- MIT OCW 18.404J Theory of Computation: https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/ — free course materials.
- Sipser, Introduction to the Theory of Computation, context-free languages chapter — standard textbook; typically paid.
- JFLAP: https://www.jflap.org/ — free PDA and automata simulator; inspect current licence.
- OpenDSA, pushdown automata: https://opendsa-server.cs.vt.edu/ — free interactive material.

## Day 9: Compiler pipeline and lexical analysis

**Study time:** 110–140 minutes  
**Prerequisites:** Regular expressions, finite automata, context-free grammars and basic programming.  
**Tools:** Python 3.11+ or Java 17+, editor, terminal and unit-test framework.

### Learning outcomes
1. Explain the major compiler stages and the role of a lexer.
2. Distinguish a token type, lexeme, literal value and source location.
3. Tokenise identifiers, numbers, operators, punctuation and keywords.
4. Apply longest-match and rule-priority policies deliberately.
5. Detect and report lexical errors with useful source positions.

### 1. Compiler pipeline
A typical compiler pipeline includes lexical analysis (source characters to tokens), parsing (tokens to syntactic structure), semantic analysis (names, types and language rules), intermediate representation construction, optimisation, and code generation/linking. Real compilers may combine or reorder phases, but the conceptual separation makes errors easier to locate. A lexer does not normally decide whether an expression is type-correct; it identifies tokens such as identifiers, numbers and operators.

### 2. Token, lexeme and literal value
For source text such as count = 42, a lexer might emit:
- IDENTIFIER with lexeme count;
- EQUAL with lexeme =;
- NUMBER with lexeme 42 and numeric literal value 42.

The token type is the syntactic category. The lexeme is the exact source substring. The literal value is the interpreted value when the token represents a literal. Source location (line and column or byte offset) supports diagnostics.

### 3. Longest match and rule priority
Suppose the language has operators = and ==. At input ==, a lexer should normally choose the longest valid operator token, not emit two equals tokens. This is the maximal-munch or longest-match principle. If keywords are also identifier-shaped, first scan the identifier lexeme and then check whether it is a reserved word, or define an explicit priority rule.

Ambiguous token specifications need an explicit policy. A lexer that silently chooses whichever regular expression happens to be checked first can produce confusing results.

### 4. Worked example: token specification
For a small arithmetic language:
- NUMBER: one or more decimal digits, optionally followed by a decimal point and one or more digits;
- IDENTIFIER: letter or underscore followed by letters, digits or underscores;
- PLUS, MINUS, STAR, SLASH;
- LEFT_PAREN, RIGHT_PAREN;
- WHITESPACE: spaces, tabs and line breaks, normally skipped while updating source position.

Specify whether decimal forms such as .5, 5. or exponent notation are allowed. A language definition must decide rather than letting the implementation accidentally define the grammar.

### 5. Guided tokenizer
Implement a scanner that walks the source from left to right:
1. Skip whitespace while updating line and column.
2. Recognise the longest operator.
3. Scan a number according to the numeric-literal grammar.
4. Scan an identifier, then classify reserved keywords.
5. Emit punctuation tokens.
6. If no rule matches, report a lexical error with the unexpected character and source position.

Do not silently discard unknown characters. Keep the original lexeme so later diagnostics can point to the source.

### 6. Guided lab
Tokenise these sample programs: total = 12 + 3 * value; if (count >= 10) count = count - 1; and 2.5 + 0.75. Add comments only if you have specified comment syntax. Test multi-character operators before their prefixes, keyword/identifier boundaries (if versus iffy), whitespace, newlines, malformed numbers and unknown symbols.

### 7. Independent practice
Extend the lexer with strings and escape sequences. Specify whether strings may span lines and how invalid escapes are handled. Add source spans and tests for unterminated strings, escaped quotes, empty strings and Unicode characters. Document whether columns count Unicode code points, UTF-16 code units or bytes.

### 8. Knowledge check
1. What is a lexeme?  
   **Answer:** The exact source substring matched for a token.
2. Why is longest-match useful?  
   **Answer:** It ensures a multi-character operator such as == is recognised as one token rather than two shorter tokens.
3. Should a lexer silently ignore an unknown character?  
   **Answer:** No. It should report a lexical error with source location.
4. Does lexical analysis usually perform type checking?  
   **Answer:** No. Type and semantic rules are handled in later compiler phases.
5. Why retain source positions in tokens?  
   **Answer:** They allow parser and semantic diagnostics to identify the relevant source location.

### 9. Mastery evidence
Submit token definitions, lexer implementation, token streams for the sample programs, source-position tests, malformed-input diagnostics and a short explanation of longest-match and rule priority.

### 10. References
- Crafting Interpreters, scanning: https://craftinginterpreters.com/scanning.html — free online book; check licence before redistribution.
- LLVM Kaleidoscope tutorial, lexer: https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/LangImpl01.html — free official documentation.
- ANTLR documentation: https://www.antlr.org/ — free tool and documentation; inspect current licence.
- Aho, Lam, Sethi and Ullman, Compilers: Principles, Techniques, and Tools — standard textbook; typically paid.

## Day 10: Parsing, recursive descent and abstract syntax trees

**Study time:** 110–140 minutes  
**Prerequisites:** Day 9 tokens, CFGs, precedence and associativity.  
**Tools:** Python 3.11+ or Java 17+, editor, terminal and unit-test framework.

### Learning outcomes
1. Explain parsing as recognition of token sequences according to a grammar.
2. Implement recursive-descent functions for a layered expression grammar.
3. Construct an abstract syntax tree (AST).
4. Use lookahead and grammar structure to handle precedence and associativity.
5. Detect syntax errors and report their token positions.

### 1. Parser responsibilities
A parser consumes tokens and checks whether their sequence conforms to the language grammar. It may build a concrete parse tree or a more compact AST. The lexer recognises tokens; the parser recognises their grammatical arrangement. Semantic analysis later checks issues such as whether a variable is declared or whether types are compatible.

### 2. Grammar for expressions
Use the precedence grammar:
- expression → term (("+" | "-") term)*
- term → unary (("*" | "/") unary)*
- unary → ("-" | "+") unary | primary
- primary → NUMBER | IDENTIFIER | "(" expression ")"

This grammar gives multiplication and division higher precedence than addition and subtraction. The repeated operator groups are folded from left to right to encode left associativity.

### 3. Worked parse: 2 + 3 * 4
The parser starts at expression:
1. Parse the first term as number 2.
2. See +, so parse another term.
3. That term parses 3 as unary/primary, then consumes * and parses 4.
4. Construct Multiply(3,4).
5. Construct Add(2,Multiply(3,4)).

The AST shape encodes 2 + (3 * 4). Evaluation produces 14. For (2+3)*4, the parentheses force the inner Add node to be built first, and the root is Multiply(Add(2,3),4), producing 20.

### 4. Recursive-descent design
Each grammar rule becomes a function: parseExpression calls parseTerm; parseTerm calls parseUnary; parseUnary handles prefix operators or delegates to parsePrimary; parsePrimary handles literals, identifiers and parenthesised expressions. Use helper functions such as match, consume and peek. A consume operation should fail with a structured syntax error if the expected token is absent. Avoid advancing past end-of-input without a deliberate EOF token or sentinel.

### 5. AST representation
Use explicit node types such as Number(value), Variable(name), Unary(operator, operand) and Binary(operator, left, right). Do not store source text alone and later try to re-parse it. An AST should preserve the semantic structure needed by interpretation or code generation. Source spans can be attached to nodes to improve diagnostics.

### 6. Guided lab
1. Reuse the Day 9 lexer.
2. Implement the expression grammar with recursive-descent functions.
3. Construct AST nodes rather than calculating values during parsing.
4. Add a separate evaluator that recursively visits the AST.
5. Test 2+3*4, (2+3)*4, 10-3-2, -4*5 and nested parentheses.
6. Test malformed input: missing operand, extra operator, unmatched parenthesis, unexpected token and empty input.
7. Confirm that parser errors report the correct token and location.

### 7. FIRST/FOLLOW intuition
FIRST(A) is the set of terminals that can begin strings derived from grammar symbol A. FOLLOW(A) is the set of terminals that can appear immediately after A in a sentential form. These sets help determine whether a predictive parser can choose one production using a limited lookahead. If two alternatives have overlapping FIRST sets, a simple LL(1) parser may not be able to choose without more grammar transformation or lookahead.

For the expression grammar, a primary begins with NUMBER, IDENTIFIER or left parenthesis; unary may also begin with + or -. This helps determine which parser branch to select from the next token.

### 8. Independent practice
Extend the parser with function calls, comma-separated arguments and comparison operators. Add a static syntax tree printer. Define the grammar before implementation and test nested calls, empty argument lists, missing commas and precedence interactions. Explain how the parser handles lookahead and where it reports an error.

### 9. Knowledge check
1. What is the parser's input in this architecture?  
   **Answer:** A token stream from the lexer.
2. Why separate parsing from evaluation?  
   **Answer:** Parsing constructs syntax; evaluation gives that structure meaning. Separation improves testing and supports later compiler stages.
3. Why is multiplication nested under term?  
   **Answer:** The grammar gives multiplication higher precedence than addition.
4. What does an AST omit compared with a concrete parse tree?  
   **Answer:** Often punctuation and grammar-only nodes that are not needed for later semantic processing.
5. What is the purpose of FIRST/FOLLOW sets?  
   **Answer:** They help determine which productions can be selected based on upcoming input tokens in predictive parsing.

### 10. Mastery evidence
Submit the grammar, parser source, AST definitions, printed ASTs for at least five expressions, evaluator tests, malformed-input diagnostics and an explanation of precedence, associativity and parser lookahead.

### 11. References
- Crafting Interpreters, parsing expressions: https://craftinginterpreters.com/parsing-expressions.html — free online book.
- LLVM Kaleidoscope tutorial, parser and AST: https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/LangImpl02.html — free official documentation.
- ANTLR documentation: https://www.antlr.org/ — free tool and documentation.
- Aho, Lam, Sethi and Ullman, Compilers: Principles, Techniques, and Tools — standard textbook; typically paid.

## Day 11: Semantic analysis, scopes and symbol tables

**Study time:** 110–140 minutes  
**Prerequisites:** Lexing, parsing, ASTs, functions, variable scope and basic type concepts.  
**Tools:** Python 3.11+ or Java 17+, editor, terminal and unit-test framework.

### Learning outcomes
1. Distinguish syntactic validity from semantic validity.
2. Explain lexical scope, declaration, binding and shadowing.
3. Design a symbol table for nested scopes.
4. Perform name resolution and detect undeclared or duplicate declarations.
5. Explain how semantic analysis annotates an AST for later compilation.

### 1. Syntax versus semantics
A parser can accept a structurally valid program that is still meaningless under the language rules. For example, an expression may refer to an undeclared variable, call a function with the wrong number of arguments, or add values of incompatible types. These are semantic errors, not lexical errors.

Semantic analysis checks relationships that require context beyond the grammar. It often resolves identifiers, checks types, verifies function calls and annotates AST nodes with binding/type information.

### 2. Scope and binding
A declaration introduces a name in some scope. A binding associates that name with a variable, function, type or other entity. Lexical scope means the visibility of a name is determined by the program's textual structure, not by the runtime call path.

Nested scopes can shadow outer names. A language must define whether redeclaration in the same scope is allowed, whether inner declarations can shadow outer ones and how references are resolved. These are language-design rules, not universal facts shared by every language.

### 3. Worked example: nested scopes
Consider:
- outer scope declares x as integer;
- inner block declares y as string;
- inner block also declares a new x as Boolean.

Inside the inner block, x refers to the Boolean declaration and y refers to the string declaration. After leaving the inner block, the inner x and y are no longer visible; x again refers to the outer integer declaration. Draw a scope tree and annotate every identifier use with the declaration it resolves to.

### 4. Symbol-table model
A simple symbol table can map names to entries containing declaration kind, type, source location and other attributes. For nested scopes, use a stack of tables or a tree of environments with parent links. Name lookup checks the current scope, then walks outward until a declaration is found or the global scope is exhausted.

A compiler should distinguish:
- declaration insertion;
- lookup;
- duplicate declaration detection in the current scope;
- shadowing of an outer declaration;
- scope entry and exit.

Do not implement lookup as a single global dictionary if the language has nested lexical scopes.

### 5. Worked semantic checks
For an AST containing a variable reference:
1. Extract the identifier name.
2. Search the current environment and parent environments.
3. If no binding exists, report an undeclared-name error at the identifier's source span.
4. If found, attach the binding or resolved declaration to the AST node.
5. Return the declared type for later type checking.

For a function call, resolve the function name, verify the argument count and compare argument types with parameter types according to the language's conversion rules.

### 6. Guided lab
1. Add block statements to the Day 10 expression language.
2. Implement enterScope and exitScope operations.
3. Add variable declarations and identifier expressions.
4. Detect use-before-declaration and undeclared variables.
5. Define whether same-scope redeclaration is an error.
6. Demonstrate legal shadowing and verify that leaving a block restores the outer binding.
7. Attach source locations to errors and test nested-scope cases.

### 7. Independent practice
Extend the language with function declarations and calls. Add symbol entries for functions, parameters and return types. Detect duplicate function declarations, unknown functions, wrong argument counts and invalid returns. Include at least one nested-scope program that is valid and three semantically invalid programs with precise diagnostics.

### 8. Knowledge check
1. Can a program be syntactically valid but semantically invalid?  
   **Answer:** Yes. A variable may be undeclared even though the token sequence parses correctly.
2. What is shadowing?  
   **Answer:** A declaration in an inner scope hides an outer declaration with the same name within the inner scope.
3. Why is one global dictionary insufficient for nested lexical scopes?  
   **Answer:** It cannot accurately represent visibility, scope exit and shadowing.
4. What should a symbol-table entry contain?  
   **Answer:** At minimum the name's declaration/binding and relevant attributes such as kind, type and source location.
5. Why attach resolved bindings to AST nodes?  
   **Answer:** Later phases can use the resolved declaration directly rather than repeating name lookup.

### 9. Mastery evidence
Submit scope-tree diagrams, symbol-table implementation, valid and invalid program tests, AST binding annotations and semantic diagnostics with source positions. Explain the language's shadowing and redeclaration rules.

### 10. References
- Crafting Interpreters, resolving and binding: https://craftinginterpreters.com/resolving-and-binding.html — free online book.
- LLVM Kaleidoscope tutorial, code generation and semantic context: https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/ — free official documentation.
- Aho, Lam, Sethi and Ullman, Compilers: Principles, Techniques, and Tools — standard textbook; typically paid.
- *Engineering a Compiler* by Cooper and Torczon — standard textbook; typically paid.

## Day 12: Type systems, static and dynamic checking

**Study time:** 110–140 minutes  
**Prerequisites:** ASTs, symbol tables, functions, values and basic programming in Python and TypeScript.  
**Tools:** Python 3.11+, TypeScript 5+, Node.js, editor and type checker.

### Learning outcomes
1. Distinguish static type checking from dynamic runtime checks.
2. Read and construct simple type judgments.
3. Explain type soundness at an introductory level and distinguish it from program correctness.
4. Compare Python's dynamic typing with TypeScript's static analysis and JavaScript runtime.
5. Explain gradual typing, type inference and the limits of static guarantees.

### 1. What is a type system?
A type system assigns categories to expressions and defines which operations are valid for those categories. A typing judgment is often written Γ ⊢ e : T, meaning under environment Γ, expression e has type T. The environment maps names to types.

A type system can reject some programs before execution or insert/check runtime constraints. Static checking happens before the program runs; dynamic checking occurs during execution. Languages can combine both approaches.

### 2. Worked comparison: same operation
Python:
    def add_one(value):
        return value + 1

TypeScript:
    function addOne(value: number): number {
      return value + 1;
    }

Python accepts the function definition without a static declaration of the parameter type. Calling add_one("x") raises a TypeError at runtime. TypeScript's checker rejects addOne("x") when the program is type-checked, but TypeScript annotations are erased from ordinary JavaScript output. They do not automatically validate untrusted runtime JSON or network input.

### 3. Static checking is not runtime validation
A TypeScript value received from JSON should begin as unknown or be validated against a runtime schema. A compile-time annotation does not prove that external data has the declared shape. Similarly, Python type annotations help tools such as mypy or Pyright but Python does not enforce them automatically at runtime.

A reliable system uses static analysis to catch developer mistakes and runtime validation at trust boundaries.

### 4. Type inference
Some languages infer types from expressions and declarations. Type inference can reduce annotation burden while preserving static checking. In TypeScript, the compiler often infers local variable and return types, but explicit annotations can improve API contracts and diagnostics. In Python, annotations can be combined with static type checkers, but inference and enforcement depend on the tool configuration.

### 5. Type soundness intuition
A sound type system aims to ensure that well-typed programs do not encounter certain classes of type errors under the language's formal semantics. This is not the same as proving that a program is free of all bugs, exceptions, security flaws or incorrect business logic. A program can be well-typed and still calculate the wrong answer.

### 6. Guided lab
1. Write a Python function with annotations and run it with both valid and invalid values.
2. Run mypy or Pyright and observe what static checking reports.
3. Write the equivalent TypeScript function and run the TypeScript compiler.
4. Pass untrusted JSON into a TypeScript function typed as unknown; add runtime validation before using it.
5. Compare compile-time diagnostics with runtime exceptions.
6. Record which guarantees come from the language, compiler configuration and runtime validation library.

### 7. Independent practice
Build a small data-validation module in Python and TypeScript. It must parse a user record with name, age and email fields. Use static types for internal program structure and runtime validation for untrusted input. Test missing fields, wrong types, boundary values and malformed email strings. Explain why the type checker alone cannot validate data received over HTTP.

### 8. Knowledge check
1. When does static type checking occur?  
   **Answer:** Before program execution, as part of compilation or static analysis.
2. Does TypeScript's number annotation automatically validate JSON at runtime?  
   **Answer:** No. Type annotations are erased; runtime input must be validated explicitly.
3. Are Python annotations automatically enforced by the interpreter?  
   **Answer:** No. Static tools can use them, but runtime enforcement requires additional code or libraries.
4. Does a well-typed program have no bugs?  
   **Answer:** No. Type systems address certain classes of errors, not all correctness or security properties.
5. What does Γ ⊢ e : T mean?  
   **Answer:** Under typing environment Γ, expression e has type T.

### 9. Mastery evidence
Submit Python and TypeScript implementations, static-checker output, runtime validation tests, and a comparison table of guarantees and limitations. Include an example of a well-typed but logically incorrect program.

### 10. References
- TypeScript Handbook, everyday types: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html — free official documentation.
- Python typing documentation: https://docs.python.org/3/library/typing.html — free official documentation.
- mypy documentation: https://mypy.readthedocs.io/ — free official documentation.
- Pyright documentation: https://microsoft.github.io/pyright/ — free official documentation.
- Pierce, Types and Programming Languages — standard theoretical textbook; typically paid.

## Day 13: Rust ownership, moves, borrowing and lifetimes

**Study time:** 110–140 minutes  
**Prerequisites:** Variables, references, stack/heap concepts, functions and basic systems programming.  
**Tools:** Rust stable toolchain, Cargo, rustc, editor and compiler diagnostics.

### Learning outcomes
1. Explain ownership, move semantics and the single-owner rule.
2. Distinguish Copy types from moved values.
3. Use immutable and mutable borrowing while respecting aliasing rules.
4. Interpret borrow-checker diagnostics and redesign code safely.
5. Explain how ownership provides memory-safety guarantees without a tracing garbage collector.

### 1. Ownership model
Rust associates each value with an owner. When the owner goes out of scope, the value is dropped. Moving a non-Copy value transfers ownership; the previous binding can no longer be used. Copy types such as many simple scalar values are copied by assignment rather than moved.

Ownership is a compile-time discipline. It is not a runtime garbage collector and does not mean Rust never allocates memory. Values can live on the stack or heap according to their representation and use; ownership governs who is responsible for a value and when it is destroyed.

### 2. Worked example: move
    let first = String::from("Nova");
    let second = first;
    // first is no longer usable here
    println!("{second}");

A String owns a heap allocation. Assigning first to second moves ownership rather than duplicating the allocation. If the program tries to print first after the move, the compiler rejects the use-after-move.

By contrast, assigning an i32 copies the scalar value because i32 implements Copy.

### 3. Borrowing
A reference borrows a value without taking ownership:
- many immutable references (&T) may coexist;
- a mutable reference (&mut T) must be exclusive for the relevant borrow period;
- references must not outlive the data they refer to.

These rules prevent invalid aliasing patterns that could otherwise lead to data races or use-after-free. The borrow checker analyses the program statically; it is not a runtime lock manager.

### 4. Worked example: mutable borrow
    fn add_suffix(name: &mut String) {
        name.push_str(" Se");
    }

    fn main() {
        let mut title = String::from("Nova");
        add_suffix(&mut title);
        println!("{title}");
    }

The caller retains ownership of title and temporarily lends an exclusive mutable reference. While that mutable borrow is active, the caller cannot also use another conflicting reference to the same value.

### 5. Common borrow-checker problem
Returning a reference to a local String is invalid because the local value is dropped at function exit. Return an owned String instead, or accept an input reference and return a reference whose lifetime is tied to the input when that relationship is valid. Do not silence the compiler with unsafe code merely to make an example compile; first understand the lifetime relationship.

### 6. Guided lab
1. Create a Cargo project and run cargo check and cargo test.
2. Demonstrate a move of String and a Copy of i32.
3. Write a function that accepts &String and another that accepts &mut String.
4. Deliberately create conflicting borrows and read the compiler diagnostic.
5. Refactor the code into shorter borrow scopes.
6. Implement a function that returns an owned filtered collection rather than references to temporary local values.
7. Use tests to verify content and ownership-safe behaviour.

### 7. Independent practice
Implement a text-processing routine that accepts a borrowed input string, counts words and returns an owned summary. Add a mutable accumulator version. Explain which function owns the input, which borrows it, and why returned data remains valid after the call. Test empty input, Unicode text, repeated whitespace and large input.

### 8. Knowledge check
1. What happens when a non-Copy String is assigned to another binding?  
   **Answer:** Ownership moves; the original binding cannot be used afterward.
2. Why can an i32 be assigned without invalidating the original?  
   **Answer:** i32 implements Copy, so the scalar value is copied.
3. How many mutable references may be active under the ordinary borrowing rules?  
   **Answer:** One exclusive mutable borrow for the relevant lifetime/region, with no conflicting references.
4. Why is returning a reference to a local variable invalid?  
   **Answer:** The local value is dropped at function exit, so the reference would dangle.
5. Does ownership eliminate every possible concurrency bug?  
   **Answer:** No. It prevents many unsafe aliasing/data-race patterns, but logic errors, deadlocks and unsafe-code defects remain possible.

### 9. Mastery evidence
Submit a Cargo project, tests, move/borrow examples, compiler diagnostics for deliberately invalid programs, corrected implementations and a written ownership diagram for the text-processing routine.

### 10. References
- The Rust Programming Language, ownership: https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html — free official online book.
- Rust By Example, ownership and borrowing: https://doc.rust-lang.org/rust-by-example/scope/move.html — free official learning material.
- Rustonomicon: https://doc.rust-lang.org/nomicon/ — free advanced reference; use only after mastering safe Rust.
- Rust standard library documentation: https://doc.rust-lang.org/std/ — free official API reference.

## Day 14: Rust lifetimes, traits, generics and dynamic dispatch

**Study time:** 110–140 minutes  
**Prerequisites:** Rust ownership and borrowing, structs, enums, functions and modules.  
**Tools:** Rust stable toolchain, Cargo and editor.

### Learning outcomes
1. Explain lifetime annotations as relationships between references, not as runtime timers.
2. Identify when lifetime elision rules apply and when explicit annotations are required.
3. Define traits and implement them for custom types.
4. Use generic type parameters and trait bounds.
5. Distinguish static dispatch through generics from dynamic dispatch through trait objects.

### 1. Lifetimes express validity relationships
A reference must not outlive the value it points to. The compiler often infers lifetimes from context. Explicit lifetime parameters describe relationships between input and output references when the compiler cannot infer the intended relationship from the signature.

A lifetime annotation does not extend an object's lifetime. It constrains the program so the compiler can verify that the reference remains valid.

### 2. Worked example: returned reference
    fn longer<'a>(left: &'a str, right: &'a str) -> &'a str {
        if left.len() >= right.len() { left } else { right }
    }

The signature states that the returned reference is valid for a lifetime no longer than the common lifetime 'a of both inputs. It does not say the two inputs have identical physical lifetimes; the caller must provide references that satisfy the relationship.

### 3. Traits define shared behaviour
A trait declares methods that implementing types provide. A generic function can require T: Display, for example, and call the Display behaviour without knowing the concrete type. Trait bounds express compile-time requirements on generic types.

### 4. Static and dynamic dispatch
Generic code such as fn show<T: Display>(value: T) is commonly monomorphised for concrete types, enabling static dispatch and optimisation. A trait object such as &dyn Display uses dynamic dispatch through a runtime vtable-like mechanism. This is a common implementation model; understand the language contract and object-safety rules rather than assuming every detail of memory representation.

### 5. Worked example: trait bound
    use std::fmt::Display;

    fn print_twice<T: Display>(value: T) {
        println!("{value}");
        println!("{value}");
    }

Any type implementing Display can be passed. The generic function is checked against the trait contract, not against one concrete type.

### 6. Guided lab
1. Implement a trait named Summary for two different structs.
2. Write a generic function that accepts any Summary type.
3. Add a lifetime-aware function that returns one of its input string slices.
4. Create a trait-object collection using Box<dyn Summary> or references to dyn Summary.
5. Compare the generic and trait-object versions; explain static versus dynamic dispatch.
6. Deliberately write a function whose output reference could outlive its source and inspect the compiler error.
7. Add tests for each implementation and edge case.

### 7. Independent practice
Create a generic cache or collection interface with a trait describing insertion and lookup. Implement it for two concrete types. Add a function that accepts a trait object and a generic function with a trait bound. Explain trade-offs in code reuse, monomorphisation, object safety and runtime dispatch. Include a lifetime diagram for any borrowed values.

### 8. Knowledge check
1. Do lifetime annotations extend the life of an object?  
   **Answer:** No. They describe and constrain reference-validity relationships.
2. What does a trait define?  
   **Answer:** A shared behaviour contract that types can implement.
3. What is a trait bound?  
   **Answer:** A constraint requiring a generic type to implement specified traits.
4. What is the difference between generic dispatch and a trait object?  
   **Answer:** Generics commonly use static dispatch; trait objects use dynamic dispatch.
5. Can every trait be used as a dyn trait object?  
   **Answer:** No. Object-safety and other trait-object rules apply.

### 9. Mastery evidence
Submit the trait implementations, generic and dynamic-dispatch examples, lifetime-aware function, compiler diagnostics, tests and a written comparison of dispatch strategies and lifetime relationships.

### 10. References
- The Rust Programming Language, validating references with lifetimes: https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html — free official online book.
- The Rust Programming Language, traits: https://doc.rust-lang.org/book/ch10-02-traits.html — free official online book.
- Rust Reference, trait objects: https://doc.rust-lang.org/reference/types/trait-object.html — free language reference.
- Rustonomicon, advanced lifetimes and trait objects: https://doc.rust-lang.org/nomicon/ — free advanced reference.

## Day 15: TypeScript type system, narrowing and API contracts

**Study time:** 100–130 minutes  
**Prerequisites:** JavaScript functions/objects, static versus dynamic typing and basic HTTP/JSON.  
**Tools:** Node.js LTS, TypeScript 5+, editor, terminal and a test framework.

### Learning outcomes
1. Explain TypeScript's structural type system.
2. Model data with interfaces, type aliases, unions and generics.
3. Narrow union types safely using discriminants and control-flow analysis.
4. Use strict compiler options to catch common errors.
5. Validate untrusted runtime data rather than trusting erased compile-time annotations.

### 1. Structural typing
TypeScript primarily uses structural compatibility: a value is compatible with a type when it has the required members with compatible types. This differs from nominal systems where declared type names are central to compatibility. Structural typing makes interfaces flexible but can allow values to flow between types that happen to share the same shape.

### 2. Worked example: discriminated union
    type Result<T> =
      | { ok: true; value: T }
      | { ok: false; error: string };

    function describe<T>(result: Result<T>): string {
      if (result.ok) {
        return "Success";
      }
      return result.error;
    }

The literal property ok is a discriminant. Inside the true branch, TypeScript narrows the union to the success member; in the false branch it narrows to the error member. Narrowing is based on control flow and type guards.

### 3. Generics
A generic function or type abstracts over a type parameter:
    function first<T>(items: readonly T[]): T | undefined {
      return items[0];
    }

The function works for arrays of different element types while preserving the element type in its result. The readonly parameter communicates that the function does not mutate the array through this reference; it does not make every object stored in the array deeply immutable.

### 4. Strict mode and nullability
Enable strict compiler options, including strictNullChecks. A value that may be undefined should be represented as a union such as T | undefined. Avoid using non-null assertions merely to silence the compiler; prove the value exists with a check or validate the external data.

### 5. Runtime validation boundary
TypeScript types are erased from emitted JavaScript. A response from fetch or JSON.parse is untrusted runtime data. Treat it as unknown and validate its shape before using it. A type assertion changes the compiler's view but does not check the object at runtime.

### 6. Guided lab
1. Create a strict TypeScript project.
2. Model a course record and a learner-enrolment union.
3. Write a generic paginated-response type.
4. Implement a type guard for a discriminated result.
5. Fetch or parse a sample JSON object as unknown and validate required fields.
6. Deliberately remove a required property and verify the validator rejects it.
7. Add tests for missing fields, null values, unexpected union variants and boundary data.

### 7. Independent practice
Build typed request/response models for a learning-platform endpoint. Include a success/error discriminated union, generic pagination, readonly inputs and a runtime validator. Explain which guarantees come from the compiler and which from the validator. Test malformed and adversarial JSON.

### 8. Knowledge check
1. What is structural typing?  
   **Answer:** Compatibility is based primarily on the required shape of members.
2. What does a discriminated union enable?  
   **Answer:** Control-flow narrowing based on a shared literal property.
3. Do TypeScript annotations validate network JSON at runtime?  
   **Answer:** No. They are erased; runtime validation is required.
4. What does strictNullChecks help detect?  
   **Answer:** Potential null and undefined values that must be handled.
5. Does readonly make nested objects deeply immutable?  
   **Answer:** No. It restricts mutation through that type/reference according to TypeScript's shallow typing rules.

### 9. Mastery evidence
Submit a strict TypeScript project, API type definitions, generic examples, runtime validator, tests for malformed inputs and a written explanation of compile-time versus runtime guarantees.

### 10. References
- TypeScript Handbook, everyday types: https://www.typescriptlang.org/docs/handbook/2/everyday-types.html — free official documentation.
- TypeScript Handbook, narrowing: https://www.typescriptlang.org/docs/handbook/2/narrowing.html — free official documentation.
- TypeScript Handbook, generics: https://www.typescriptlang.org/docs/handbook/2/generics.html — free official documentation.
- TypeScript compiler options: https://www.typescriptlang.org/tsconfig — free official reference.

## Day 16: Compiler intermediate representation and control-flow graphs

**Study time:** 110–140 minutes  
**Prerequisites:** ASTs, parsing, semantic analysis, basic assembly concepts and control flow.  
**Tools:** Python 3.11+ or Java 17+, editor, terminal and a graph visualiser.

### Learning outcomes
1. Explain why compilers transform ASTs into an intermediate representation (IR).
2. Translate arithmetic expressions into three-address instructions.
3. Represent branches and loops using basic blocks and control-flow graphs.
4. Identify definitions, uses and temporary values in IR.
5. Explain how IR enables analysis and optimisation independently of source syntax and target machine code.

### 1. Why an intermediate representation?
An AST captures source-level structure, while machine code is target-specific. An IR provides a middle layer that is easier to analyse and transform. A compiler may have several IR levels, from high-level operations to low-level instructions. No single IR is required by all compilers.

### 2. Three-address code
A simple three-address instruction has at most one operator and a small number of operands, for example:
    t1 = b * c
    t2 = a + t1
    result = t2

For source expression a + b * c, multiplication is emitted first because the AST encodes precedence. Temporary names make data dependencies explicit.

### 3. Basic blocks
A basic block is a maximal straight-line sequence of instructions with one entry and one exit, containing no internal control-flow branch targets. A control-flow graph (CFG) has basic blocks as nodes and possible transfers of control as directed edges.

Conditional branches create multiple outgoing edges. A join point receives control from multiple predecessors. Loops create back edges. These graph structures support data-flow analysis and optimisation.

### 4. Worked example: conditional
For:
    if (x < 0) {
      y = -x;
    } else {
      y = x;
    }

One possible IR:
    B0:
      t1 = x < 0
      if t1 goto B1 else B2
    B1:
      y = 0 - x
      goto B3
    B2:
      y = x
    B3:
      return y

Draw the CFG edges B0→B1, B0→B2, B1→B3 and B2→B3. The join block B3 has two predecessors. Different IRs may represent the same control flow differently, for example using SSA phi nodes at the join.

### 5. Static single assignment intuition
In static single assignment (SSA) form, each variable is assigned exactly once. Different definitions receive different versions. At a control-flow join, a phi function selects the value corresponding to the predecessor path. SSA makes data dependencies explicit and simplifies many optimisations.

### 6. Guided lab
1. Reuse the Day 10 AST for arithmetic expressions.
2. Emit three-address instructions for arithmetic expressions.
3. Add if/else statements and labels.
4. Add while loops and explicit back edges.
5. Construct basic blocks and a control-flow graph.
6. Verify that each branch target exists and every block has a valid terminator.
7. Optionally convert a small example to SSA form and explain each phi node.

### 7. Independent practice
Translate a program that computes the maximum of three numbers and loops through an array into three-address code and a CFG. Annotate each block's predecessors and successors, variable definitions and uses, and branch conditions. Include one data-flow fact such as which variables are live at each block boundary.

### 8. Knowledge check
1. Why use an IR between AST and machine code?  
   **Answer:** It separates source-language concerns from target-specific code generation and enables reusable analysis/optimisation.
2. What is a basic block?  
   **Answer:** A maximal straight-line instruction sequence with one entry and one exit.
3. What does a CFG edge represent?  
   **Answer:** A possible transfer of control from one basic block to another.
4. What is the SSA property?  
   **Answer:** Each variable version is assigned exactly once.
5. Why might a phi node be needed?  
   **Answer:** To select the value defined along the predecessor path that reaches a control-flow join.

### 9. Mastery evidence
Submit AST-to-IR translation, basic-block partition, CFG diagram, branch/loop representation, definition-use annotations and an explanation of SSA and phi nodes.

### 10. References
- LLVM Language Reference, LLVM IR: https://llvm.org/docs/LangRef.html — free official documentation.
- LLVM Kaleidoscope tutorial, code generation: https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/LangImpl03.html — free official documentation.
- Cornell CS 6120, advanced compiler course notes: https://www.cs.cornell.edu/courses/cs6120/ — free course materials.
- Muchnick, Advanced Compiler Design and Implementation — standard reference; typically paid.

## Day 17: CUDA execution model and GPU programming

**Study time:** 110–140 minutes  
**Prerequisites:** C/C++ basics, arrays, functions, parallelism and memory hierarchy.  
**Tools:** NVIDIA CUDA Toolkit and a CUDA-capable GPU where available. If hardware is unavailable, complete the mapping calculations and use a CPU simulator; label simulated results clearly.

### Learning outcomes
1. Distinguish host and device execution and memory.
2. Explain CUDA threads, blocks, grids and kernel launches.
3. Calculate global thread indices from block and thread coordinates.
4. Explain the purpose of the memory hierarchy and thread cooperation.
5. Implement and validate a simple vector-add kernel.

### 1. Host and device
In CUDA's programming model, the host is the CPU and the device is the GPU. Host code allocates or manages device memory, transfers data as required and launches kernels. A kernel is a function executed by many GPU threads. The host and device have distinct execution and memory considerations; data movement can be a significant fraction of total runtime.

CUDA APIs and hardware capabilities vary by toolkit and GPU generation. Record the toolkit version, driver version and GPU model in every experiment.

### 2. Grid, block and thread
A kernel launch specifies a grid of thread blocks. Each block contains threads that can cooperate through block-level shared memory and synchronisation. Threads have built-in indices:
- threadIdx identifies a thread within its block;
- blockIdx identifies the block within the grid;
- blockDim gives the block dimensions;
- gridDim gives the grid dimensions.

For a one-dimensional launch, the global index is blockIdx.x * blockDim.x + threadIdx.x. A common error is to omit the block offset and have every block process the same initial indices.

### 3. Worked example: vector addition
    __global__ void add(const float* a, const float* b,
                        float* c, int n) {
        int i = blockIdx.x * blockDim.x + threadIdx.x;
        if (i < n) {
            c[i] = a[i] + b[i];
        }
    }

If n is 1,000 and blockDim.x is 256, the grid needs ceil(1000/256) = 4 blocks. The final block has threads whose global indices exceed 999; the bounds check prevents out-of-range access. Without the check, threads in the final block may access invalid memory.

### 4. Launch configuration
A launch might use:
    int threads = 256;
    int blocks = (n + threads - 1) / threads;
    add<<<blocks, threads>>>(deviceA, deviceB, deviceC, n);

The expression rounds up the number of blocks. Choosing a block size is a hardware/workload tuning decision; 256 is a common teaching example, not a universal optimum. Check launch errors and synchronise at appropriate points when collecting results or debugging.

### 5. Memory hierarchy
CUDA devices expose several memory spaces with different scope and performance characteristics:
- registers are private to a thread;
- shared memory is visible to threads in a block;
- global memory is accessible across the device and typically has higher latency;
- constant and texture/read-only caches serve specialised access patterns.

The exact hierarchy, capacity and behaviour depend on GPU architecture. Do not assume that shared memory is always faster: synchronisation, bank conflicts and occupancy can outweigh benefits for some workloads.

### 6. Guided lab
1. Implement vector addition using a kernel.
2. Calculate block count for n = 1, 1000 and 1003 with block size 256.
3. Draw the index ranges assigned to each block.
4. Test n = 0, n smaller than a block, n exactly divisible by a block and n requiring a partial final block.
5. Compare every GPU output element with a CPU reference.
6. Check kernel launch and execution errors; do not report success merely because the host program exits.
7. If no GPU is available, implement the index mapping in a CPU program and mark performance measurements as unavailable.

### 7. Independent practice
Implement element-wise vector scaling and a simple reduction. For the reduction, explain why threads must cooperate and how partial results are combined. Do not assume a global synchronisation point exists inside an ordinary kernel; use supported synchronisation and multi-kernel strategies. Test non-power-of-two input sizes and compare with a CPU reference.

### 8. Knowledge check
1. What does a CUDA kernel launch create?  
   **Answer:** A grid of thread blocks that execute the kernel.
2. How is a 1D global thread index calculated?  
   **Answer:** blockIdx.x * blockDim.x + threadIdx.x.
3. Why is a bounds check needed?  
   **Answer:** The final block may contain more threads than remaining input elements.
4. What is shared memory's scope?  
   **Answer:** Threads within the same block can access it.
5. Is 256 threads per block always optimal?  
   **Answer:** No. Optimal configuration depends on architecture, register/shared-memory use and workload.

### 9. Mastery evidence
Submit kernel source, launch configuration, index calculations, tests for edge sizes, CPU/GPU comparison and environment details. If no GPU was available, clearly separate functional simulation from hardware execution evidence.

### 10. References
- NVIDIA CUDA C++ Programming Guide: https://docs.nvidia.com/cuda/cuda-c-programming-guide/ — free official documentation.
- NVIDIA CUDA Samples: https://github.com/NVIDIA/cuda-samples — source examples; inspect current licence.
- NVIDIA CUDA Toolkit documentation: https://docs.nvidia.com/cuda/ — free official documentation.
- Programming Massively Parallel Processors by Kirk and Hwu — standard textbook; typically paid.

## Day 18: Parallel correctness, memory races and performance analysis

**Study time:** 110–140 minutes  
**Prerequisites:** CUDA execution model, threads, memory hierarchy, data races and basic algorithm analysis.  
**Tools:** CUDA-capable GPU, CUDA Toolkit, Nsight Systems/Compute if available; CPU-only learners can analyse provided traces and write correctness proofs.

### Learning outcomes
1. Distinguish a data race from a race-free but incorrectly synchronised algorithm.
2. Explain why independent output ownership simplifies kernel correctness.
3. Identify global-memory coalescing and transfer overhead as performance factors.
4. Use profiling evidence to distinguish compute, memory and launch bottlenecks.
5. Compare a parallel implementation against a correct serial reference.

### 1. Correctness before performance
A parallel program must define which thread owns each output element and whether threads communicate. If two threads write the same location without a correct synchronisation/atomic protocol, the result may be nondeterministic. If a thread reads data before another thread has produced it, the kernel may use stale or uninitialised values.

A simple vector-add kernel is easier to reason about because each global index maps to exactly one output element. A reduction or histogram is harder because many threads contribute to shared results.

### 2. Worked race example: shared counter
If every thread executes counter++ on one shared global integer, the operation is a read-modify-write and concurrent updates can be lost. Use an appropriate atomic operation or a reduction strategy. Atomics can provide correctness but may serialize contended updates and reduce throughput.

### 3. Memory coalescing
When neighbouring threads access neighbouring addresses, the hardware can often combine accesses into fewer memory transactions. Strided or scattered access can require more transactions and reduce effective bandwidth. The exact transaction rules depend on GPU architecture and access size/alignment; use profiler evidence rather than memorising a single universal number.

### 4. Transfer and launch overhead
For small arrays, copying input to the GPU, launching a kernel and copying output back can cost more than a CPU loop. A fair comparison must include or separately report transfer time and kernel-only time. Keep data on the device across multiple operations when the workload permits. Report which timing boundary you measured.

### 5. Guided experiment
1. Benchmark CPU vector addition and GPU vector addition at several sizes.
2. Report allocation, host-to-device transfer, kernel and device-to-host transfer separately.
3. Repeat runs and report median plus spread.
4. Compare a coalesced access pattern with a deliberately strided pattern.
5. Use Nsight Compute or an equivalent profiler to inspect memory throughput, occupancy and kernel duration if available.
6. Verify output against a CPU reference for every benchmark input.
7. Record GPU model, driver, toolkit, power state and clock behaviour where available.

### 6. Independent practice
Implement a histogram for integer values in a bounded range. First create a correct CPU reference. Then implement a GPU version with a clear strategy for concurrent updates (for example, atomics or per-block partial histograms). Test skewed distributions, uniform distributions, empty input and values at range boundaries. Explain the contention trade-off and compare results without claiming one method is universally faster.

### 7. Knowledge check
1. Why is counter++ unsafe as an unsynchronised shared update?  
   **Answer:** It is a read-modify-write operation; concurrent updates can race and be lost.
2. What is memory coalescing?  
   **Answer:** Combining nearby thread memory accesses into fewer memory transactions.
3. Why can a GPU lose to a CPU for a small workload?  
   **Answer:** Transfer and launch overhead may exceed the parallel computation savings.
4. What should a performance comparison report?  
   **Answer:** Workload, hardware/software environment, timing boundaries, repetitions, correctness checks and variability.
5. Does a faster benchmark prove the algorithm is correct?  
   **Answer:** No. Correctness must be tested and reasoned about separately from performance.

### 8. Mastery evidence
Submit CPU reference and GPU implementation, correctness tests, race analysis, profiler output, timing breakdown and an interpretation of bottlenecks. Separate measured results from hypotheses.

### 9. References
- NVIDIA CUDA C++ Programming Guide: https://docs.nvidia.com/cuda/cuda-c-programming-guide/ — free official documentation.
- NVIDIA Nsight Compute documentation: https://docs.nvidia.com/nsight-compute/ — free official profiler documentation.
- NVIDIA Nsight Systems documentation: https://docs.nvidia.com/nsight-systems/ — free official profiler documentation.
- CUDA Best Practices Guide: https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/ — free official guidance.

## Day 19: Research proposal, reproducibility and responsible evaluation

**Study time:** 110–140 minutes  
**Prerequisites:** Automata, grammars, parsing, type systems, compiler IR and parallel programming fundamentals.  
**Tools:** Word processor or Markdown editor, reference manager, Git, test framework and a reproducible experiment environment.

### Learning outcomes
1. Formulate a focused research or engineering question.
2. Distinguish a research question, hypothesis, method and evaluation metric.
3. Conduct a targeted related-work review with traceable sources.
4. Design a reproducible experiment and record its environment.
5. Identify ethical, safety, privacy, licensing and resource risks.

### 1. From topic to research question
A broad topic such as compiler optimisation is not yet a research question. A useful question specifies the system, workload, comparison and outcome. For example: “On a fixed set of arithmetic and control-flow programs, how does optimisation X affect compile time and generated instruction count compared with baseline Y under compiler version Z?”

The question should be answerable with available data and resources. Avoid questions that assume the desired result or use vague terms such as better, faster or more efficient without measurable definitions.

### 2. Hypothesis and method
A hypothesis predicts an observable outcome. The method defines the implementation, dataset, baseline, variables, controls and measurement procedure. A fair experiment changes one independent variable at a time where possible and records confounding factors. If the method cannot distinguish the hypothesis from alternative explanations, redesign it before collecting results.

### 3. Related work and evidence
Search primary papers, standards, technical reports and official documentation. Record complete bibliographic details, DOI or stable URL, publication year, access model and the exact claim supported. Distinguish peer-reviewed findings from vendor documentation, blog posts and unreviewed preprints. A citation is not evidence unless the cited source actually supports the claim.

### 4. Reproducibility plan
A reproducible computational study should record:
- source repository and exact commit;
- compiler/interpreter and dependency versions;
- operating system, hardware and relevant configuration;
- dataset source, licence, version and preprocessing;
- commands and random seeds;
- measurement boundaries and repetitions;
- raw results and analysis scripts;
- known limitations and steps another person needs to reproduce the result.

Use version control and avoid placing secrets, private data or licensed datasets in a public repository.

### 5. Worked proposal structure
A concise proposal can contain:
1. Title and abstract.
2. Problem statement and motivation.
3. Research question and hypothesis.
4. Related work and gap.
5. Proposed method and baseline.
6. Dataset/workload and measures.
7. Threats to validity and limitations.
8. Ethical, privacy, safety and licence considerations.
9. Timeline, compute requirements and risk plan.
10. References.

### 6. Guided lab
Choose one question related to the Year 4 compiler or formal-language work. Write a two-page proposal and create a repository containing:
- README with objective and reproduction steps;
- environment or dependency lock file;
- minimal test dataset or a documented public dataset source;
- experiment script;
- test suite;
- results directory with raw and processed data;
- limitations and licence notes.

Have a peer attempt to reproduce one result using only the README. Record every missing instruction they encounter.

### 7. Independent practice
Prepare a reproducibility package for the Day 18 CUDA or Day 10 parser experiment. Include at least one baseline, a justified evaluation metric, multiple runs where appropriate, raw output and a discussion of measurement uncertainty. If you lack GPU hardware, propose a valid CPU-only or simulation alternative and label it honestly.

### 8. Knowledge check
1. What distinguishes a research question from a broad topic?  
   **Answer:** A research question is focused and answerable using a defined method and evidence.
2. Why is a baseline necessary?  
   **Answer:** It provides a comparison point for interpreting the effect of the proposed method.
3. What is a threat to validity?  
   **Answer:** A factor that may undermine the interpretation or generalisability of the results.
4. Does citing a paper prove that it supports your statement?  
   **Answer:** No. The source must be checked and the exact claim must match the evidence.
5. What makes an experiment reproducible?  
   **Answer:** Traceable code, data, environment, parameters, commands and analysis sufficient for another person to repeat it.

### 9. Mastery evidence
Submit the proposal, annotated bibliography, research question/hypothesis, method, baseline, evaluation plan, risk/ethics assessment and a repository that another student can use to reproduce at least one result.

### 10. References
- ACM, artifact review and badging: https://www.acm.org/publications/policies/artifact-review-and-badging-current — guidance for reproducible computing artifacts.
- ACM Code of Ethics: https://www.acm.org/code-of-ethics — professional ethics reference.
- FAIR principles: https://www.go-fair.org/fair-principles/ — data stewardship guidance; FAIR does not itself grant reuse permission.
- Zenodo: https://zenodo.org/ — research artifact repository; check dataset/software licence and privacy constraints before upload.
- MIT OCW research and technical course materials: https://ocw.mit.edu/ — free learning materials; check each resource's licence.

## Day 20: Capstone integration and oral defense

**Study time:** 2–4 study sessions plus a 15–20 minute defense  
**Prerequisites:** Completion of the Year 4 lessons or an approved equivalent portfolio.  
**Tools:** Git repository, compiler/parser project or formal computation project, test framework, diagrams and presentation notes.

### Learning outcomes
1. Integrate concepts from formal languages, automata, grammars, parsing, semantic analysis, types and parallel computing.
2. Produce a working artefact with reproducible build and test instructions.
3. Justify design decisions using formal reasoning and measured evidence.
4. Identify limitations, failure modes, security and ethical considerations.
5. Defend the work orally and respond to technical questions.

### 1. Choose a capstone pathway
Choose one pathway and define its scope:
- **Compiler pathway:** build a small language with lexer, parser, AST, semantic checks and interpreter or code generator.
- **Formal methods pathway:** define a protocol or language, model it with automata/grammar, prove selected properties and test implementation traces.
- **Parallel computing pathway:** implement a CPU baseline and parallel kernel, prove index/data ownership, profile the workload and analyse performance.
- **Type-safe systems pathway:** implement a typed API or data-processing system with static contracts and runtime validation at trust boundaries.

The capstone must demonstrate the core concepts rather than merely assemble copied tutorial code.

### 2. Required artefact
Your repository should contain:
- problem statement and learning objectives;
- architecture and component diagrams;
- source code and dependency/version information;
- build/run instructions;
- automated tests and expected outputs;
- at least one worked example or trace;
- design decisions and alternatives considered;
- limitations, risks and future work;
- licence and third-party attribution;
- reproducibility instructions.

### 3. Worked example: compiler capstone scope
A realistic small compiler can support integer literals, variables, arithmetic, if/else and while loops. It can:
1. tokenise source text with source positions;
2. parse tokens into an AST;
3. resolve names and reject undeclared variables;
4. check basic types;
5. interpret the AST or emit three-address IR;
6. run tests for valid and invalid programs.

Do not claim to implement a full production language. Document the subset and unsupported constructs.

### Guided capstone workshop
1. Write the problem statement and acceptance criteria before implementation.
2. Select the pathway and define the smallest working vertical slice.
3. Draw the architecture or formal model and identify trust/resource boundaries.
4. Implement one end-to-end path, then add unit and negative tests.
5. Add reproducible build commands and a clean setup environment.
6. Record baseline measurements or formal proof obligations.
7. Conduct a peer review and resolve at least one identified defect.
8. Freeze a tagged candidate and rehearse the defense using the evidence, not slides alone.

### 4. Testing and evidence
Include unit tests for lexer, parser, semantic analysis and execution; integration tests for complete programs; negative tests for malformed input; and regression tests for previously fixed bugs. For parallel projects, include correctness checks against a serial reference and a reproducible benchmark. For formal projects, include definitions, proofs and counterexamples.

### 5. Oral defense
Prepare a 15–20 minute defense:
- 2 minutes: problem and motivation;
- 3 minutes: formal model or architecture;
- 5 minutes: demonstration;
- 4 minutes: test and evaluation evidence;
- 3 minutes: limitations and risks;
- remaining time: questions.

Be prepared to explain one important design decision, one bug you found, one limitation, one alternative you rejected and how your results could be reproduced.

### 6. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Technical correctness | 25% | Tests, proofs, behaviour and edge cases |
| Conceptual understanding | 20% | Accurate explanation and oral defense |
| Design and implementation | 20% | Architecture, code quality and justified trade-offs |
| Evaluation and reproducibility | 20% | Baselines, methods, raw evidence and reproduction |
| Ethics, documentation and communication | 15% | Attribution, risks, limitations and clear report |

A project cannot receive a passing result if it is not reproducible or if its core technical claim is unsupported, even if the demonstration appears polished.

### 8. Independent practice and reflection
After the defense, write a one-page reflection identifying:
- the strongest evidence supporting your main claim;
- the weakest assumption in your method;
- what you would change with another two weeks;
- which parts are original and which are adapted from references;
- what you learned about the limits of your implementation.

### 9. Mastery evidence
Submit the repository, tagged release or commit, test report, technical report, architecture diagrams, reproducibility package, oral-defense recording or assessor notes, and reflection. The assessor should be able to build and test the artefact without relying on your personal machine.

### 10. References
- ACM artifact review and badging: https://www.acm.org/publications/policies/artifact-review-and-badging-current — reproducibility guidance.
- ACM Code of Ethics: https://www.acm.org/code-of-ethics — professional practice.
- GitHub documentation, repositories and releases: https://docs.github.com/ — free official documentation.
- Zenodo: https://zenodo.org/ — research artifact archiving; verify privacy and licence requirements.
- MIT OCW: https://ocw.mit.edu/ — free course materials; check resource-specific licences.

## Final assessment
Submit source, tests, architecture/API diagrams, setup instructions, security notes, cost assumptions and an oral defense. Never deploy paid cloud resources without explicit budget approval.