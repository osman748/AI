# Year 1 — Day 3: Boolean algebra and truth tables

## Day 3: Boolean algebra and truth tables

**Estimated study time:** 80–100 minutes  
**Prerequisites:** Day 1 expressions and types; basic arithmetic and the idea of a true/false statement  
**Tools:** Python 3.11+ or the Nova browser Python lab; paper for truth tables

## Learning objectives

By the end of this lesson, you should be able to:

1. Distinguish a proposition from a command or question.
2. Evaluate logical NOT, AND and OR using truth tables.
3. Explain why logical OR is inclusive unless exclusive OR is explicitly requested.
4. Apply De Morgan's laws to negate compound conditions.
5. Distinguish Boolean operators (`and`, `or`, `not`) from bitwise operators (`&`, `|`, `~`).
6. Translate a plain-language requirement into a Boolean expression and test it systematically.

## 1. Why computers need Boolean reasoning

Many programs make decisions: allow a user to sign in, accept a payment, open a gate, or display a warning. These decisions depend on conditions that evaluate to either true or false.

A **proposition** is a declarative statement that has a truth value. For example:

- “The temperature is above 30 degrees” can be true or false for a particular reading.
- “The account is active” can be true or false for a particular account.
- “Close the door” is a command, not a proposition.
- “Is the account active?” is a question, not a proposition.

Boolean algebra is a mathematical system for reasoning about truth values and logical operations. It is foundational to conditional statements, digital circuits, database filters and formal verification.

In Python, the Boolean values are `True` and `False`. Their type is `bool`.

```python
temperature = 32
is_hot = temperature > 30
print(is_hot)        # True
print(type(is_hot))  # <class 'bool'>
```

The comparison `temperature > 30` produces a Boolean value. The variable `is_hot` is bound to that result.

## 2. The three fundamental logical operations

Let `P` and `Q` represent propositions.

### NOT — logical negation

NOT reverses a truth value:

| P | NOT P |
|---|---|
| False | True |
| True | False |

In Python, use `not`:

```python
is_locked = True
print(not is_locked)  # False
```

The negation of “the account is active” is “the account is not active”. Be precise: negating a proposition reverses its truth value, not necessarily its everyday wording in an intuitive way.

### AND — conjunction

P AND Q is true only when both P and Q are true:

| P | Q | P AND Q |
|---|---|---|
| False | False | False |
| False | True | False |
| True | False | False |
| True | True | True |

In Python:

```python
has_password = True
account_verified = False
can_sign_in = has_password and account_verified
print(can_sign_in)  # False
```

A requirement such as “the user has supplied a password and the account is verified” is a conjunction. Both conditions must hold.

### OR — inclusive disjunction

P OR Q is true when at least one proposition is true, including when both are true:

| P | Q | P OR Q |
|---|---|---|
| False | False | False |
| False | True | True |
| True | False | True |
| True | True | True |

In Python:

```python
has_email = False
has_phone = True
has_contact_method = has_email or has_phone
print(has_contact_method)  # True
```

**Important:** ordinary logical OR is inclusive. “Email or phone” normally means one or both are acceptable. If a requirement means exactly one but not both, it is exclusive OR (XOR).

### Exclusive OR — exactly one is true

| P | Q | P XOR Q |
|---|---|---|
| False | False | False |
| False | True | True |
| True | False | True |
| True | True | False |

Python does not use a keyword named `xor` for Boolean values. You can express XOR with inequality:

```python
def exactly_one(p, q):
    return p != q

print(exactly_one(False, True))  # True
print(exactly_one(True, True))   # False
```

For Boolean inputs, `p != q` is true exactly when the values differ.

## 3. Construct a truth table systematically

A truth table lists every possible input combination and the output of a logical expression.

For two Boolean inputs there are (2^2 = 4) combinations. For three inputs there are (2^3 = 8). In general, (n) independent Boolean inputs have (2^n) possible combinations.

To build a table for `(P AND Q) OR NOT R`:

1. List all eight combinations of P, Q and R.
2. Calculate `P AND Q`.
3. Calculate `NOT R`.
4. OR those two intermediate results.
5. Check the final column against the original expression.

| P | Q | R | P AND Q | NOT R | (P AND Q) OR NOT R |
|---|---|---|---|---|---|
| F | F | F | F | T | T |
| F | F | T | F | F | F |
| F | T | F | F | T | T |
| F | T | T | F | F | F |
| T | F | F | F | T | T |
| T | F | T | F | F | F |
| T | T | F | T | T | T |
| T | T | T | T | F | T |

Do not skip intermediate columns when an expression becomes complicated. They expose exactly where a mistake occurred.

## 4. Precedence and parentheses

Parentheses make the intended grouping explicit. Python's Boolean operators have a precedence order: `not` binds more tightly than `and`, and `and` binds more tightly than `or`.

```python
p = True
q = False
r = False

print(p or q and r)       # True
print((p or q) and r)     # False
print(p or (q and r))     # True
```

The first expression is evaluated as `p or (q and r)`. Although Python defines precedence, parentheses are usually preferable when they make a decision rule easier to read.

### Worked example A — access policy

**Requirement:** A learner may access a lesson if their account is active and they are either enrolled or have an administrator role.

Define:

- `active`: account is active
- `enrolled`: learner is enrolled in the course
- `admin`: user has an administrator role

The requirement is:

`active AND (enrolled OR admin)`

Python:

```python
def can_access(active, enrolled, admin):
    return active and (enrolled or admin)

print(can_access(True, True, False))   # True
print(can_access(True, False, True))   # True
print(can_access(False, True, True))   # False
print(can_access(True, False, False))  # False
```

**Reasoning:** the account must be active in every allowed case. Once that condition is met, either enrolment or administrator status is sufficient.

## 5. De Morgan's laws

De Morgan's laws explain how negation distributes across AND and OR:

[

eg(P land Q) equiv (
eg P lor 
eg Q)
]

[

eg(P lor Q) equiv (
eg P land 
eg Q)
]

Read the first law as: “not both P and Q” is equivalent to “not P or not Q”. The second law says: “not P or Q” is equivalent to “not P and not Q”.

### Worked example B — negate a requirement

Original requirement: “A user is eligible if they are at least 18 and have verified their identity.”

`eligible = adult AND verified`

The negation is:

`NOT eligible = NOT adult OR NOT verified`

A user is ineligible if they are not an adult or their identity is not verified (or both).

Python:

```python
def eligible(age, verified):
    return age >= 18 and verified

def ineligible(age, verified):
    return not (age >= 18 and verified)

for age, verified in [(17, True), (20, False), (20, True)]:
    print(eligible(age, verified), ineligible(age, verified))
```

Expected output:

```text
False True
False True
True False
```

You can also write the negated condition as `age < 18 or not verified`. This is a direct application of De Morgan's law and the negation of `age >= 18`.

## 6. Boolean algebra laws

The following laws help simplify logical expressions. Here, 1 represents True and 0 represents False.

| Law | Identity |
|---|---|
| Identity | P AND True = P; P OR False = P |
| Domination | P OR True = True; P AND False = False |
| Idempotent | P OR P = P; P AND P = P |
| Complement | P OR NOT P = True; P AND NOT P = False |
| Double negation | NOT (NOT P) = P |
| Commutative | P AND Q = Q AND P; P OR Q = Q OR P |
| Associative | (P AND Q) AND R = P AND (Q AND R) |
| Distributive | P AND (Q OR R) = (P AND Q) OR (P AND R) |

The identities are useful for proving that two expressions are equivalent. For a small number of variables, you can also verify equivalence by building a truth table and comparing the output columns.

### Worked example C — simplify a condition

Consider:

`(P AND Q) OR (P AND NOT Q)`

Factor out P using the distributive law:

`P AND (Q OR NOT Q)`

The complement law gives:

`P AND True`

The identity law gives:

`P`

So the original expression is equivalent to P. Q does not affect the final result.

## 7. Boolean logic in Python: avoid a common operator mistake

Python has both logical operators and bitwise operators.

- `and`, `or`, `not` express Boolean logic and use short-circuit evaluation.
- `&`, `|`, `~` are bitwise operators. For integers they operate on binary digits. They can also be overloaded by types such as arrays.

Example:

```python
p = True
q = False

print(p and q)  # False: logical conjunction
print(p or q)   # True: logical disjunction

x = 6           # binary 0110
y = 3           # binary 0011
print(x & y)    # 2: binary 0010
print(x | y)    # 7: binary 0111
```

Do not replace `and` with `&` in ordinary conditions. The two operations have different semantics and precedence.

### Short-circuit evaluation

For `A and B`, Python does not evaluate B if A is false, because the final result must already be false. For `A or B`, Python does not evaluate B if A is true, because the final result must already be true.

```python
items = []

if items and items[0] == "Nova":
    print("Found Nova")
else:
    print("Empty or first item differs")
```

The expression `items[0]` is not evaluated when `items` is an empty list because the left side of `and` is false. Short-circuiting can protect code from invalid operations, but it should not be used to hide confusing side effects.

## 8. Guided practice — translate requirements

For each requirement, write a Boolean expression before writing Python.

1. A discount applies when the customer is a member and the purchase is at least 100 units.
2. A user can reset a password when they have a verified email or a verified phone number.
3. A safety warning appears when the temperature is below 0 or above 40.
4. A student passes only when the exam score is at least 50 and the required project has been submitted.
5. A switch is active when exactly one of two control inputs is true.

### Suggested expressions

1. `member and purchase >= 100`
2. `email_verified or phone_verified`
3. `temperature < 0 or temperature > 40`
4. `score >= 50 and project_submitted`
5. `left_input != right_input`

For each one, test all meaningful edge cases. In particular, test values exactly on a threshold: 100, 50, 0 and 40.

## 9. Independent practical lab

Write a Python function called `classify_temperature(celsius)` that returns:

- `"freezing"` when the temperature is less than or equal to 0
- `"comfortable"` when it is greater than 0 and less than or equal to 25
- `"hot"` when it is greater than 25

Then write a function `can_submit(score, attendance_ok, project_submitted)` that returns True only when all three requirements are met: score is at least 50, attendance is acceptable, and the project has been submitted.

Test these values:

```python
for value in [-5, 0, 1, 25, 26, 40]:
    print(value, classify_temperature(value))

tests = [
    (50, True, True),
    (49, True, True),
    (70, False, True),
    (80, True, False),
]
for test in tests:
    print(test, can_submit(*test))
```

### Hints

- Use `if`, `elif` and `else` so exactly one temperature category is returned.
- The boundary 0 belongs to freezing; the boundary 25 belongs to comfortable.
- For `can_submit`, translate “all three” into a conjunction.
- Test one failing condition at a time so you know which rule rejects the submission.

### Worked solution

```python
def classify_temperature(celsius):
    if celsius <= 0:
        return "freezing"
    elif celsius <= 25:
        return "comfortable"
    else:
        return "hot"

def can_submit(score, attendance_ok, project_submitted):
    return score >= 50 and attendance_ok and project_submitted
```

The second branch does not need to repeat `celsius > 0`: reaching the `elif` already means the first condition `celsius <= 0` was false. Therefore, the value must be greater than 0.

## 10. Knowledge check

**Question 1.** When is `P and Q` true?

- A. When at least one input is true
- B. Only when both inputs are true
- C. Only when both inputs are false

Correct answer: **B**. Conjunction requires both propositions to be true.

**Question 2.** What is the result of `not (True or False)`?

- A. True
- B. False
- C. None

Correct answer: **B**. The OR expression is True, and NOT reverses it to False.

**Question 3.** Which expression is equivalent to `not (P and Q)`?

- A. `(not P) and (not Q)`
- B. `(not P) or (not Q)`
- C. `P or Q`

Correct answer: **B**. This is De Morgan's first law.

**Question 4.** What is the key difference between `and` and `&`?

- A. They are always interchangeable
- B. `and` is logical conjunction; `&` is bitwise AND
- C. `&` means logical NOT

Correct answer: **B**. Bitwise AND operates on binary representations for integers, while logical AND combines truth-valued conditions.

**Question 5.** Why is `items and items[0] == "Nova"` safe for an empty list?

- A. Python automatically inserts a first item
- B. The second operand is skipped when the first operand is false
- C. Empty lists are equal to the string "Nova"

Correct answer: **B**. This is short-circuit evaluation.

### Common misconceptions

- OR is inclusive unless the requirement explicitly says “exactly one”.
- NOT changes a truth value; it does not mean “the opposite-sounding phrase” in every domain without careful definition.
- `and` and `or` short-circuit; `&` and `|` are different operators.
- A truth table must include every possible input combination.
- Boundary values deserve explicit tests. “At least 50” means 50 is accepted, not rejected.

## 11. Summary and reflection

Boolean algebra gives a precise language for decisions. You can combine propositions with NOT, AND and OR; enumerate cases with truth tables; transform conditions with De Morgan's laws; and simplify expressions using algebraic identities.

Before moving on, explain:

1. Why is inclusive OR different from exclusive OR?
2. How does a truth table help verify a complicated expression?
3. Why might `and` be safer than `&` in a Python condition?
4. How would you negate “A and B” without using parentheses around the original expression?

**Evidence of learning:** submit your truth table for `(P AND Q) OR NOT R`, your five requirement translations, the temperature classifier, and a short explanation of one boundary test.

## 12. References and further study

1. Python Software Foundation, *The Python Tutorial — Boolean operations*: https://docs.python.org/3/library/stdtypes.html#boolean-operations-and-or-not  
   Free-to-read official documentation for Python's Boolean operators and truth testing.
2. Python Language Reference, *Expressions — Boolean operations*: https://docs.python.org/3/reference/expressions.html#boolean-operations  
   Formal description of `not`, `and`, `or` and their evaluation behaviour.
3. Nand2Tetris, *The Elements of Computing Systems*: https://www.nand2tetris.org/  
   Course materials and projects connecting Boolean logic to digital circuits and computer architecture. Check the current course site for material-specific terms and licensing.
4. OpenStax, *Contemporary Mathematics — Logic*: https://openstax.org/subjects/math  
   Free-to-read mathematics textbook collection; use the logic chapter in a suitable edition for supplementary propositions and truth tables. Confirm the exact edition and license before reproducing material.

**Reference check date:** 29 November 2026. The Python documentation links identify specific reference sections. The OpenStax link is a collection landing page rather than a pinpoint chapter link, so it is supplementary discovery, not the core lesson reference. Free access does not automatically grant redistribution rights.
