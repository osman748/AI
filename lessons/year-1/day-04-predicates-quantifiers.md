# Year 1 — Day 4: Predicates, quantifiers and logical reasoning

## Day 4: Predicates, quantifiers and logical reasoning

**Estimated study time:** 80–100 minutes  
**Prerequisites:** Day 3 Boolean operations and truth tables; basic set notation is helpful but not required  
**Tools:** Paper or a text editor; Python 3.11+ for testing finite examples

## Learning objectives

By the end of this lesson, you should be able to:

1. Distinguish a proposition from a predicate with an unfilled variable.
2. Define a domain and evaluate a predicate for a particular value.
3. Explain universal and existential quantifiers in plain language.
4. Negate quantified statements correctly.
5. Translate simple requirements into predicates and quantified statements.
6. Use finite Python loops to test examples while explaining why finite testing is not a proof over an infinite domain.

## 1. From propositions to predicates

A proposition is a statement with a truth value. A **predicate** is an expression containing one or more variables; it becomes a proposition when values are supplied.

Consider:

`P(x): x is greater than 10`

By itself, `P(x)` is not yet true or false because x has not been specified. After choosing a value:

- `P(12)` is true.
- `P(10)` is false.
- `P(-4)` is false.

The **domain** tells us which values x is allowed to represent. If the domain is all integers, x may be negative, zero or positive. If the domain is positive integers, negative values are excluded.

A statement's truth can depend on its domain. For example, “there exists an integer x such that x² = 2” is false, but “there exists a real number x such that x² = 2” is true.

**Always state the domain** when a mathematical claim depends on which objects are allowed.

## 2. Evaluate a predicate

Let the domain be the integers and define:

`Even(n): n is divisible by 2`

A precise mathematical definition is:

`Even(n) is true exactly when there exists an integer k such that n = 2k.`

For a few values:

| n | Even(n) | Reason |
|---:|---|---|
| -4 | True | -4 = 2 × -2 |
| 0 | True | 0 = 2 × 0 |
| 3 | False | No integer k satisfies 3 = 2k |
| 10 | True | 10 = 2 × 5 |

Python can test particular integer values:

```python
def is_even(n):
    return n % 2 == 0

for value in [-4, 0, 3, 10]:
    print(value, is_even(value))
```

Expected output:

```text
-4 True
0 True
3 False
10 True
```

This program evaluates the predicate for four inputs. It does not by itself prove a statement about every integer.

## 3. Universal quantifier — for every

The universal quantifier is written `∀` and read “for every” or “for all”.

`∀x ∈ D, P(x)`

means: for every element x in domain D, predicate P(x) is true.

Example:

`∀n ∈ integers, n + 0 = n`

This is true because adding zero leaves every integer unchanged.

A universal statement is disproved by one **counterexample**: a single domain value for which the predicate is false.

### Worked example A — test a universal claim

Claim: “Every integer greater than 2 is prime.”

The domain is the integers greater than 2. The predicate is `Prime(n)`.

Try n = 4:

- 4 is greater than 2.
- 4 is divisible by 2 and by 4.
- Therefore 4 is not prime.
- One counterexample is enough to disprove the universal claim.

The corrected statement is not “every integer greater than 2 is prime”. A more accurate statement is: “Every integer greater than 1 is either prime or can be expressed as a product of primes.”

Do not confuse an example that supports a claim with a proof of a universal claim.

## 4. Existential quantifier — there exists

The existential quantifier is written `∃` and read “there exists”.

`∃x ∈ D, P(x)`

means: at least one element x in domain D makes P(x) true.

Example:

`∃n ∈ integers, n² = 9`

This is true because n = 3 works (and n = -3 also works). To prove an existential statement, it is enough to provide one valid witness and verify it.

### Worked example B — find a witness

Claim: “There exists an even integer greater than 10.”

Choose n = 12.

- 12 is greater than 10.
- 12 is even because 12 = 2 × 6.
- Therefore 12 is a witness and the existential statement is true.

A Python search over a finite range can find a witness:

```python
witness = None
for n in range(11, 30):
    if n % 2 == 0:
        witness = n
        break

print(witness)  # 12
```

The program finds a witness in the searched range. The mathematical proof is the direct verification that 12 satisfies the predicate.

## 5. Negating quantified statements

Quantifier negation is one of the most important logical skills in computing and mathematics.

[

eg(orall x in D, P(x)) equiv exists x in D, 
eg P(x)
]

The negation of “every x has property P” is “there is at least one x that does not have property P”.

[

eg(exists x in D, P(x)) equiv orall x in D, 
eg P(x)
]

The negation of “there exists an x with property P” is “no x in the domain has property P”.

### Worked example C — negate a requirement

Original statement: “Every submitted assignment has a timestamp.”

Its negation is: “There exists at least one submitted assignment that does not have a timestamp.”

It is not enough to say “not every assignment has a timestamp” without understanding that this means at least one counterexample exists.

### Worked example D — negate an existential claim

Original: “There is a learner who completed every required lesson.”

Logical form:

`∃learner L, ∀lesson M, Completed(L, M)`

Negation:

`∀learner L, ∃lesson M, NOT Completed(L, M)`

In words: “Every learner has at least one required lesson they have not completed.”

Notice that the quantifiers switch and the predicate is negated. The order also matters: “every learner has some incomplete lesson” is not the same as “there is one lesson that every learner has left incomplete.”

## 6. Quantifier order changes meaning

Consider two statements:

1. `∀x ∃y, y > x`
2. `∃y ∀x, y > x`

If the domain is the integers:

- Statement 1 is true: for any integer x, choose y = x + 1.
- Statement 2 is false: there is no single integer y greater than every integer x.

The quantifiers cannot be swapped casually. The first allows y to depend on x. The second requires one fixed y to work for all x.

### A software example

Let `CanAccess(user, resource)` be a predicate.

- `∀user ∃resource, CanAccess(user, resource)`: every user can access at least one resource.
- `∃resource ∀user, CanAccess(user, resource)`: there is one resource that every user can access.

These statements describe different permission policies.

## 7. Translate requirements into predicates

A precise requirement can be modelled by defining its domain and predicate before writing code.

Requirement: “Every enrolled learner must have a verified email.”

Let:
- D be the set of enrolled learners.
- `VerifiedEmail(u)` mean learner u has a verified email.

Formal form:

`∀u ∈ D, VerifiedEmail(u)`

A violation exists if:

`∃u ∈ D, NOT VerifiedEmail(u)`

In Python, for a finite list:

```python
learners = [
    {"name": "Ama", "enrolled": True, "verified": True},
    {"name": "Kojo", "enrolled": True, "verified": False},
    {"name": "Esi", "enrolled": False, "verified": False},
]

violations = [
    learner for learner in learners
    if learner["enrolled"] and not learner["verified"]
]

print([learner["name"] for learner in violations])
# ['Kojo']
```

The list comprehension finds enrolled learners who violate the requirement. It does not flag Esi because she is not enrolled.

## 8. Use all() and any() carefully

Python provides `all()` and `any()` for finite iterables:

- `all(items)` is true if every item is truthy.
- `any(items)` is true if at least one item is truthy.

They correspond to universal and existential checks over the supplied finite collection.

```python
scores = [72, 88, 65]
print(all(score >= 50 for score in scores))  # True
print(any(score >= 90 for score in scores))  # False
```

For an empty iterable, `all([])` is True and `any([])` is False. This follows the mathematical convention for universal and existential statements over an empty domain: “every element satisfies P” is vacuously true when there are no elements, while “there exists an element satisfying P” is false.

This behaviour can surprise programmers. If an empty collection should be rejected by your business rule, check that it is non-empty explicitly.

```python
scores = []
all_passed = bool(scores) and all(score >= 50 for score in scores)
print(all_passed)  # False
```

## 9. Guided practice

For each statement, identify the domain, the predicate, and whether it is universal or existential.

1. Every integer multiple of 4 is even.
2. There exists a natural number whose square is 16.
3. Every active account has at least one valid authentication method.
4. There is a course that every enrolled learner has completed.
5. Every learner has completed at least one course.

For statements 4 and 5, write the quantifiers in the correct order. Do not assume they mean the same thing.

### Hints

- “Every” introduces `∀`.
- “There exists” or “at least one” introduces `∃`.
- “At least one for every learner” usually means `∀learner ∃course`.
- “One course for all learners” means `∃course ∀learner`.
- To disprove a universal statement, search for a counterexample.
- To prove an existential statement, provide a witness.

## 10. Independent exercises

1. **Domain:** Explain why “there exists x such that x² = 2” changes truth value when the domain changes from integers to real numbers.
2. **Counterexample:** Disprove “Every positive integer is prime” with the smallest counterexample.
3. **Witness:** Give a witness for “There exists an integer divisible by 3 and greater than 20”.
4. **Negation:** Write the negation of “Every learner submitted every assignment”.
5. **Quantifier order:** Explain the difference between “Every student has a favourite book” and “There is one book that is every student's favourite”.
6. **Python finite test:** Use `all()` to check whether every value in a list is non-negative. Then use `any()` to check whether at least one value is zero.
7. **Design challenge:** Write a function that finds all enrolled learners without a verified email. Include at least one enrolled verified learner, one enrolled unverified learner and one non-enrolled learner in your test data.

### Worked solutions

**Exercise 2:** 4 is the smallest counterexample because it is positive and composite: 4 = 2 × 2.

**Exercise 3:** 21 is a witness because 21 is greater than 20 and 21 = 3 × 7.

**Exercise 4:** The negation of “Every learner submitted every assignment” is “There exists a learner and an assignment that the learner did not submit.”

Formal structure:

`¬(∀learner ∀assignment Submitted(learner, assignment))`

Equivalent:

`∃learner ∃assignment ¬Submitted(learner, assignment)`

**Exercise 6:**

```python
values = [0, 4, 9]
all_non_negative = all(value >= 0 for value in values)
some_zero = any(value == 0 for value in values)
print(all_non_negative, some_zero)  # True True
```

**Exercise 7:**

```python
def find_unverified_enrolled(learners):
    return [
        learner["name"]
        for learner in learners
        if learner["enrolled"] and not learner["verified"]
    ]

learners = [
    {"name": "Ama", "enrolled": True, "verified": True},
    {"name": "Kojo", "enrolled": True, "verified": False},
    {"name": "Esi", "enrolled": False, "verified": False},
]
print(find_unverified_enrolled(learners))  # ['Kojo']
```

The predicate is `enrolled AND NOT verified`. Both conditions must be true for a learner to appear in the result.

## 11. Knowledge check

**Question 1.** What does `∀x ∈ D, P(x)` mean?

- A. At least one x in D satisfies P
- B. Every x in D satisfies P
- C. No x in D satisfies P

Correct answer: **B**. The universal quantifier applies the predicate to every member of the stated domain.

**Question 2.** How do you negate “Every learner passed”?

- A. Every learner failed
- B. At least one learner did not pass
- C. No learner attempted the exam

Correct answer: **B**. The negation of a universal statement is an existential counterexample.

**Question 3.** What is a witness for an existential statement?

- A. A value that makes the predicate true
- B. A value that makes the predicate false
- C. A list of every possible value

Correct answer: **A**. One valid witness is enough to establish an existential claim.

**Question 4.** Over the integers, which statement is true?

- A. `∃y ∀x, y > x`
- B. `∀x ∃y, y > x`
- C. Both

Correct answer: **B**. For each integer x, choose y = x + 1. No fixed integer is greater than all integers.

**Question 5.** What does `all([])` return in Python?

- A. False
- B. True
- C. None

Correct answer: **B**. Universal statements over an empty domain are vacuously true. If an application requires at least one item, check non-emptiness separately.

### Misconceptions to avoid

- A predicate needs a value or quantifier before it becomes a complete proposition.
- A universal statement is disproved by one counterexample; many supporting examples do not prove it.
- An existential statement needs one valid witness, not a list of all possible witnesses.
- Negating a quantified statement switches `∀` and `∃` and negates the predicate.
- Quantifier order changes meaning.
- Testing a finite list is not a mathematical proof about an infinite domain.

## 12. Summary and reflection

Predicates express properties of objects. A domain defines the objects under discussion. Universal quantification says every domain element satisfies a predicate; existential quantification says at least one does. Negation swaps the quantifiers and negates the predicate. Quantifier order matters, especially when one value may depend on another.

Before moving on, explain:

1. What is the difference between a predicate and a proposition?
2. What is the smallest counterexample to a universal statement you tested today?
3. Why does `∀x ∃y` not generally mean the same as `∃y ∀x`?
4. Why can `all([])` be true even though the list contains no values?

**Evidence of learning:** submit your domain/predicate definitions, one counterexample, one existential witness, the quantified negation of exercise 4, and your Python `all()`/`any()` experiment.

## 13. References and further study

1. Python Software Foundation, *Built-in Functions — all and any*: https://docs.python.org/3/library/functions.html#all  
   Free-to-read official documentation for finite universal and existential checks.
2. OpenStax, *Contemporary Mathematics — Logic*: https://openstax.org/subjects/math  
   Free-to-read textbook collection for propositions, predicates and quantifiers. Select a current edition and verify the relevant chapter and license before reuse.
3. MIT OpenCourseWare, *Mathematics for Computer Science*: https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/  
   Free course materials covering logic, proofs, predicates and quantifiers. Review the course syllabus and individual material terms before redistribution.
4. Python Language Reference, *Boolean operations*: https://docs.python.org/3/reference/expressions.html#boolean-operations  
   Formal reference for the Boolean expressions used in the practical work.

**Reference check date:** 29 November 2026. Official Python references are free to read. MIT OCW materials are provided under course-specific terms; verify the license of an individual item before copying or redistributing it. The OpenStax URL is a collection landing page, not a pinpoint chapter citation.
