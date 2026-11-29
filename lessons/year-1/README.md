# Year 1 — Mathematical Rigor & the Imperative Paradigm

**Source alignment:** Python 3.x, LEGB scope, CPython execution, Boolean logic, predicate reasoning, iterators/generators, pytest, dictionaries/lists/abstract structures, Calculus I, Discrete Mathematics I and Nand2Tetris digital logic. The original PDF groups Days 1–5, 6–10 and 11–20 into themes; this page expands those ranges into an explicit 20-day classroom sequence. The added order is a teaching interpretation, not extra claims about the original PDF.

**Suggested daily rhythm (about 60 minutes):** 10 min retrieval/prerequisite review; 15 min concept explanation; 15 min worked example; 15 min practical exercise; 5 min exit check. Longer labs may span multiple study sessions.

## Day 1: Python environment, expressions and the REPL

**Estimated study time:** 75–90 minutes  
**Prerequisites:** None beyond being able to use a keyboard, open a browser and follow file/folder instructions.  
**Tools:** Python 3.11 or later, or an online Python interpreter. You can complete the reading without installing anything.

## What you will be able to do

By the end of this lesson, you should be able to:

1. Explain what a programming language and a Python interpreter do.
2. Distinguish an expression from a statement.
3. Predict the result and type of basic Python expressions.
4. run a Python instruction in the interactive shell (REPL) and run a saved `.py` script.
5. Write and test a small program that converts temperatures and calculates a rectangle's area.
6. Explain a syntax error and a runtime error at a beginner level.

## 1. Begin with the problem: giving precise instructions

A computer does not infer what you meant. It follows instructions expressed in a language whose rules it can process. A program is a sequence of instructions that describes a computation.

Suppose you want a computer to convert 25 degrees Celsius to Fahrenheit. The mathematical relationship is:

`F = (C × 9 / 5) + 32`

For C = 25:

- Multiply 25 by 9: 225.
- Divide 225 by 5: 45.
- Add 32: 77.
- Therefore, 25°C is 77°F.

Python lets us express that procedure precisely:

```python
celsius = 25
fahrenheit = (celsius * 9 / 5) + 32
print(fahrenheit)
```

The computer evaluates the right-hand expression, stores the resulting value under the name `fahrenheit`, and sends the value to the output stream through `print`.

## 2. What Python does when you run a program

Python is both a language and the name commonly used for its interpreter implementation. The language defines syntax and behaviour; the interpreter executes a program.

A simplified execution cycle is:

1. You write source code in a text file, commonly ending in `.py`.
2. Python reads and parses the source. Invalid syntax is reported before the affected code can run.
3. The implementation executes the program. CPython, the most widely used implementation, normally compiles source to bytecode and evaluates that bytecode in its virtual machine.
4. The program may display output, read input, calculate values or interact with files and other systems.

Do not confuse this simplified description with a promise that every Python implementation uses CPython's internal bytecode or memory model. Python language behaviour is the portable contract; CPython internals are implementation details.

## 3. Expressions, values and types

An **expression** is code that Python evaluates to produce a value. Examples include `2 + 3`, `"Nova"`, and `(25 * 9 / 5) + 32`.

A **statement** performs an action in the program. An assignment statement such as `score = 10` binds a name to the value produced by its expression. A `print(...)` call is an expression used as part of a statement-like instruction in everyday beginner descriptions; technically, a call expression evaluates to the return value of the called function.

Try these expressions in order:

```python
2 + 3
10 / 4
10 // 4
10 % 4
2 ** 3
"Nova" + " Se"
```

Expected results:

| Expression | Result | Explanation |
|---|---:|---|
| `2 + 3` | `5` | Addition |
| `10 / 4` | `2.5` | True division produces a float |
| `10 // 4` | `2` | Floor division rounds down |
| `10 % 4` | `2` | Remainder after division |
| `2 ** 3` | `8` | Exponentiation |
| `"Nova" + " Se"` | `'Nova Se'` | String concatenation |

A value has a type. The built-in `type()` function lets you inspect it:

```python
type(7)          # int
type(7.0)        # float
type("seven")    # str
type(True)       # bool
```

The four types above represent an integer, a floating-point number, a string of text and a Boolean truth value. Python is dynamically typed: a name is not permanently declared as one type, although each value still has a type.

## 4. Run Python in two different ways

### The interactive shell (REPL)

REPL means Read–Eval–Print Loop. Python reads one instruction, evaluates it, displays the result and waits for the next instruction. It is useful for experimentation.

Open a terminal and enter `python` or `python3`. At the `>>>` prompt, type:

```python
2 + 2
name = "Nova"
name.upper()
```

You should see `4` and then `'NOVA'`. The assignment itself displays no result because assigning a name does not automatically print it.

To leave the shell, enter `exit()` or use your terminal's end-of-input shortcut.

### A saved script

Create a file named `day1.py` and put the following program in it:

```python
student = "Amina"
hours_studied = 2
print("Student:", student)
print("Study hours:", hours_studied)
```

Save the file. In the terminal, move to the folder containing it and run `python day1.py` (or `python3 day1.py`). The output should be:

```text
Student: Amina
Study hours: 2
```

The REPL is excellent for short experiments. A saved script is better when you want to keep, test, share and rerun a complete program.

## 5. Worked example: a rectangle calculator

**Problem:** Given a rectangle's width and height, calculate its area and perimeter.

**Step 1 — Identify the inputs.** We need a width and a height.

**Step 2 — Identify the rules.** Area = width × height. Perimeter = 2 × (width + height).

**Step 3 — Translate the rules into expressions.**

```python
width = 8
height = 3

area = width * height
perimeter = 2 * (width + height)

print("Area:", area)
print("Perimeter:", perimeter)
```

**Step 4 — Trace the values.**

- `width` is bound to `8`; `height` is bound to `3`.
- `width * height` evaluates to `24`, so `area` is bound to `24`.
- `width + height` evaluates to `11`; multiplying by 2 gives `22`.
- The output is `Area: 24` and `Perimeter: 22`.

**Step 5 — Test a second case.** For width 5 and height 5, area should be 25 and perimeter should be 20. A square is a rectangle, so this is a useful check.

## 6. Guided practical: temperature converter

Create a file named `temperature.py`. Type the program yourself rather than copying it without thought:

```python
celsius = 25
fahrenheit = (celsius * 9 / 5) + 32
print("Celsius:", celsius)
print("Fahrenheit:", fahrenheit)
```

Run it. Confirm that the Fahrenheit result is `77.0`.

Now change `celsius` to `0`. The result should be `32.0`. Change it to `100`; the result should be `212.0`.

**Why these tests?** They check the freezing and boiling points of water at standard atmospheric pressure, giving you two recognisable reference cases. They do not prove every possible input is correct, but they are stronger than testing only one arbitrary value.

## 7. Debugging: read the error, do not guess

A **syntax error** means Python cannot parse the code as written. For example, a missing closing parenthesis:

```python
print("Hello"
```

A **runtime error** occurs while a syntactically valid program is running. For example:

```python
result = 10 / 0
```

This raises `ZeroDivisionError`. The expression is grammatically valid, but division by zero is not defined.

When an error occurs:

1. Read the last line of the traceback first; it usually names the exception.
2. Read the line number and inspect that exact line.
3. Check the values and types involved.
4. Make one change at a time, then run the program again.

## 8. Independent practice

Complete these tasks without looking at the worked examples first.

**Exercise A — Unit conversion:** Write a program that converts 12 kilometres to metres and centimetres. Use named variables and labelled output.

**Exercise B — Circle measurements:** Set `radius = 4`. Calculate circumference using `2 * 3.14159 * radius` and area using `3.14159 * radius ** 2`. Label both outputs. State why the value of pi is an approximation here.

**Exercise C — Predict before running:** Write down the result and type of each expression, then check your predictions in Python:

- `7 / 2`
- `7 // 2`
- `7 % 2`
- `"7" * 2`
- `bool(0)`
- `bool("0")`

**Exercise D — Explain:** In your own words, explain why `width = 8` does not automatically display `8` in a saved script, while entering `2 + 2` at the interactive prompt displays `4`.

### Hints

- One kilometre is 1,000 metres; one metre is 100 centimetres.
- The circle calculations should use the exponentiation operator `**`.
- An empty string and the string `"0"` are not the same value.
- The interactive shell displays the representation of an expression result; a script normally needs an explicit `print()` call to display output.

### Worked solutions

Exercise A:
```python
kilometres = 12
metres = kilometres * 1000
centimetres = metres * 100
print("Metres:", metres)
print("Centimetres:", centimetres)
```
Expected output: `Metres: 12000`, `Centimetres: 1200000`.

Exercise B:
```python
radius = 4
pi = 3.14159
circumference = 2 * pi * radius
area = pi * radius ** 2
print("Circumference:", circumference)
print("Area:", area)
```
Expected values: circumference `25.13272`, area `50.26544`. The decimal `3.14159` is a finite approximation of the irrational number π.

Exercise C: `3.5` (float), `3` (int), `1` (int), `77` (str), `False` (bool), `True` (bool).

Exercise D: In a script, assignment binds a name but does not request output. The interactive shell automatically displays the result of an expression entered at the prompt; a script uses `print()` when output is required.

## 9. Knowledge check

Choose the best answer for each question. Try to answer before revealing the explanation.

1. Which is an expression?
   - A. `score = 12`
   - B. `3 * (4 + 1)`
   - C. `if score > 10:`
   - **Correct: B.** Python evaluates it to the integer value 15. A is an assignment statement; C begins a compound statement and is incomplete without a suite.

2. What is the result of `9 / 2` in Python 3?
   - A. `4`
   - B. `4.5`
   - C. `1`
   - **Correct: B.** The `/` operator performs true division and returns a float.

3. Why does `print(10 / 0)` fail?
   - A. Syntax error
   - B. Runtime `ZeroDivisionError`
   - C. The number 0 is not a Python value
   - **Correct: B.** The expression parses, but the operation fails during execution.

4. Which statement about Python types is accurate?
   - A. Every variable must be declared as an integer first.
   - B. Values have types; names can be rebound to values of different types.
   - C. `type()` changes a value into a string.
   - **Correct: B.** Python is dynamically typed, and `type()` reports the type of its argument.

## 10. Lesson summary

- A program is a precise set of instructions.
- Python evaluates expressions to produce values; values have types.
- Assignment binds a name to an object/value and does not itself print output.
- The REPL is suited to experimentation; saved scripts are suited to repeatable programs.
- Syntax errors prevent parsing; runtime errors occur during execution.
- A reliable beginner workflow is predict → run → inspect → explain → test again.

## 11. References and further study

The following resources are selected for this lesson's exact topics. Access and licensing are not interchangeable: free-to-read does not automatically mean open-licensed.

1. **Python Software Foundation, The Python Tutorial — Using the Python Interpreter; An Informal Introduction to Python.**  
   https://docs.python.org/3/tutorial/interpreter.html  
   https://docs.python.org/3/tutorial/introduction.html  
   Access: free online official documentation. The Python documentation is licensed under the PSF documentation license; check the current license before republishing excerpts.

2. **Harvard University, CS50P — Introduction to Programming with Python.**  
   https://cs50.harvard.edu/python/  
   Access: free course materials and videos; course platform may require an account for some activities. Use the functions, expressions and debugging material as supplementary instruction.

3. **MIT OpenCourseWare, 6.100L Introduction to Computer Science and Programming Using Python.**  
   https://ocw.mit.edu/courses/6-100l-introduction-to-computer-science-and-programming-using-python-fall-2022/  
   Access: free-to-read course materials. MIT OCW course materials commonly use CC BY-NC-SA; verify the notice attached to each item before reuse.

4. **Python Software Foundation, Built-in Functions — `print()` and `type()`.**  
   https://docs.python.org/3/library/functions.html  
   Access: free official documentation.

**Study method:** Read the relevant Python Tutorial sections, run every example, then complete the independent exercises without copying the solutions. The external courses supplement Nova's instruction; they do not replace the guided lesson and assessment here.

## Day 2: Names, assignment and LEGB scope

**Estimated study time:** 75–100 minutes  
**Prerequisites:** Day 1: expressions, values, types, the REPL and saved scripts  
**Tools:** Python 3.11+ or the Nova browser Python lab

## Learning objectives

By the end of this lesson, you should be able to:

1. Explain the difference between an object, a value and a name that refers to an object.
2. Trace a simple assignment statement without confusing copying with rebinding.
3. Predict the effect of rebinding and mutation on lists.
4. Explain local, enclosing, global and built-in scope (LEGB).
5. Diagnose a `NameError` by tracing where Python looks for a name.
6. Use local variables and parameters instead of unnecessary global state.

## 1. Start with a concrete problem

Imagine that a program stores a student's study hours:

```python
hours = 2
print(hours)
hours = 3
print(hours)
```

The output is:

```text
2
3
```

The second assignment does not travel back in time and change the first output. It makes the name `hours` refer to a new integer value for subsequent instructions.

This distinction matters because Python programs are built from names that refer to objects. If you understand how names are bound and how Python resolves them, many confusing bugs become easier to explain.

## 2. Objects, values and names

An **object** is a runtime entity with an identity, a type and a value. A **name** is an identifier that can be bound to an object. A name is not a labelled box that permanently contains one value.

Consider:

```python
score = 12
```

Read this as: evaluate the expression `12`, then bind the name `score` to the resulting integer object. Assignment uses the equals sign, but it is not a mathematical assertion that two quantities are permanently identical.

You can bind another name to the same object:

```python
first = [10, 20]
second = first
print(first is second)  # True
```

The expression `is` tests object identity. Here both names refer to the same list object. This is different from `==`, which tests value equality.

```python
first = [10, 20]
second = [10, 20]
print(first == second)  # True: same contents
print(first is second)  # False: distinct list objects
```

**Rule of thumb:** use `==` when asking whether values are equal. Use `is` mainly for identity checks such as `value is None`, not as a general substitute for equality.

## 3. Assignment means binding or rebinding

Python evaluates the right-hand side before binding the target name.

```python
a = 4
b = a
a = 9
print(a, b)
```

Trace it one instruction at a time:

| Instruction | Binding after the instruction |
|---|---|
| `a = 4` | `a` refers to integer 4 |
| `b = a` | `b` also refers to integer 4 |
| `a = 9` | `a` now refers to integer 9; `b` still refers to 4 |

Output: `9 4`.

The third line rebinds `a`; it does not mutate the integer object 4. Integers are immutable: their value cannot be changed in place.

### Worked example A — two names, one list

```python
marks = [60, 70]
backup = marks
marks.append(80)
print(marks)
print(backup)
```

Reasoning:

1. `marks` refers to a list containing 60 and 70.
2. `backup = marks` binds a second name to that same list.
3. `append(80)` mutates the shared list object.
4. Both names still refer to that object, so both display `[60, 70, 80]`.

This is called an aliasing relationship: multiple names refer to one mutable object.

### Worked example B — rebinding one name

```python
marks = [60, 70]
backup = marks
marks = marks + [80]
print(marks)
print(backup)
```

The expression `marks + [80]` creates a new list. The assignment then rebinds `marks` to that new list. `backup` remains attached to the original list.

Output:

```text
[60, 70, 80]
[60, 70]
```

Compare this with `marks.append(80)`: the first expression creates a new list, while `append` mutates the existing list.

## 4. Mutable and immutable objects

An object is **mutable** if its state can change after creation. A list is mutable. An object is **immutable** if its value cannot be changed in place. Integers, floats, strings and tuples are common immutable types.

```python
name = "Nova"
# name[0] = "n"  # TypeError: strings are immutable

items = ["book", "pen"]
items[0] = "laptop"  # allowed: list is mutable
print(items)
```

Do not infer mutability from the name. A name can be rebound to a different object regardless of the type of its previous object.

### A practical debugging question

When two variables appear to change together, ask:

1. Do the names refer to the same object?
2. Is that object mutable?
3. Did the code mutate the object, or rebind one name?

Use `id(x)` as a diagnostic identity value during an experiment, but do not rely on a particular numeric identity across runs.

## 5. Scope: where a name can be used

A **scope** is a region of a program where a name binding is directly accessible. Python uses lexical scoping for ordinary function code. A function's local variables do not automatically become global variables.

```python
def calculate_total():
    subtotal = 40
    tax = 5
    return subtotal + tax

print(calculate_total())
# print(subtotal)  # NameError: subtotal is local to the function
```

The names `subtotal` and `tax` are local to the function call. They are created when the function executes and are not available as global names after the call.

Parameters are also local names:

```python
def greet(student_name):
    message = "Welcome, " + student_name
    return message

print(greet("Ama"))
```

The function receives an argument and binds the parameter name `student_name` during that call.

## 6. The LEGB lookup rule

When Python evaluates a name inside a function, it searches these scopes in order:

1. **L — Local:** the current function's local namespace.
2. **E — Enclosing:** the local namespaces of enclosing functions, from nearest outward.
3. **G — Global:** the module's global namespace.
4. **B — Built-in:** Python's built-in namespace, containing names such as `len`, `print` and `sum`.

Python stops at the first matching binding. If no binding is found, a `NameError` is raised.

### Worked example C — local wins

```python
message = "module"

def show_message():
    message = "local"
    print(message)

show_message()
print(message)
```

Inside `show_message`, Python finds the local binding first, so it prints `local`. At module level, the name resolves to the global binding, so the second print displays `module`.

### Worked example D — enclosing scope

```python
def outer():
    topic = "Python"

    def inner():
        print(topic)

    inner()

outer()
```

The name `topic` is not local to `inner`, so Python searches the enclosing function scope and finds it there. Output: `Python`.

### Worked example E — global lookup and built-ins

```python
course = "Computer Science"

def describe():
    print(course)
    print(len(course))

describe()
```

Python finds `course` in the module's global namespace. It finds `len` in the built-in namespace. The result is:

```text
Computer Science
16
```

## 7. Why global state is usually a poor default

A function that silently reads and changes global variables is harder to test because its behaviour depends on state outside its parameters.

Avoid this pattern when a parameter and return value are clearer:

```python
total = 0

def add_to_total(amount):
    global total
    total += amount
```

Prefer:

```python
def add_to_total(current_total, amount):
    return current_total + amount

new_total = add_to_total(10, 5)
print(new_total)  # 15
```

The second function makes its inputs and output explicit. The same inputs produce the same result, and a test does not need to reset hidden global state.

The `global` statement changes how assignment to a name is interpreted inside a function. The `nonlocal` statement can target a binding in an enclosing function scope. Both have legitimate uses, but they should not be used to avoid designing clear function interfaces.

## 8. Guided practice — predict before running

Study this code without running it first:

```python
count = 1

def outer():
    count = 2

    def inner():
        count = 3
        print("inner:", count)

    inner()
    print("outer:", count)

outer()
print("global:", count)
```

Write down the three output lines. Then run the code and compare.

**Reasoning:** each assignment creates or updates a binding in its own scope. The local `count` in `inner` does not overwrite the `count` in `outer`, and neither overwrites the module-level `count`.

Expected output:

```text
inner: 3
outer: 2
global: 1
```

## 9. Guided debugging — diagnose NameError

Run:

```python
def calculate():
    result = 12 * 4
    return result

print(result)
```

Python raises `NameError` because `result` is local to `calculate`; the function has not been called, and its local binding is not visible at module level.

Correct it by using the function's return value:

```python
answer = calculate()
print(answer)
```

Expected output: `48`.

## 10. Independent practice

Complete these tasks without looking at the solutions first.

1. **Assignment trace:** predict the output of `x = 5; y = x; x = 8; print(x, y)`. Explain each rebinding.
2. **Aliasing:** create a list, assign a second name to it, append one value through the first name, and explain why the second name sees the change.
3. **New object:** repeat task 2 using `new_list = original + [value]`. Explain why the old name does not change.
4. **Scope:** create a global variable called `subject`, then a function with a local variable of the same name. Predict both print statements.
5. **Nested functions:** write an `outer` function with a local variable and an `inner` function that reads it. Explain the E in LEGB.
6. **Debugging:** create a function that computes a value locally. Trigger a `NameError` by reading the local name outside the function, then fix the program by returning the value.
7. **Design challenge:** write a function `apply_discount(price, percentage)` that returns the discounted price without changing a global variable. Test it with at least two inputs.

### Hints

- For tasks 1–3, draw names as arrows to objects after every statement.
- For task 4, remember that a local binding takes precedence over a global binding inside the function.
- For task 6, return the local result and bind the returned value to a name in the caller.
- For task 7, convert the percentage to a fraction: `percentage / 100`.

### Worked solutions

**Task 1:** output is `8 5`. The name `y` remains bound to the integer 5 after `x` is rebound to 8.

**Task 2:**

```python
original = [1, 2]
alias = original
original.append(3)
print(alias)  # [1, 2, 3]
```

Both names refer to the same mutable list.

**Task 3:**

```python
original = [1, 2]
alias = original
original = original + [3]
print(alias)  # [1, 2]
```

The addition creates a new list and only `original` is rebound.

**Task 4:**

```python
subject = "global"

def show():
    subject = "local"
    print(subject)

show()          # local
print(subject)  # global
```

**Task 6:**

```python
def compute():
    result = 6 * 7
    return result

answer = compute()
print(answer)  # 42
```

**Task 7:**

```python
def apply_discount(price, percentage):
    discount = price * (percentage / 100)
    return price - discount

print(apply_discount(100, 10))  # 90.0
print(apply_discount(80, 25))   # 60.0
```

The function depends only on its arguments and returns the result. It does not mutate global state.

## 11. Knowledge check

**Question 1.** After `a = [1]; b = a; a.append(2)`, what does `b` refer to?

- A. A separate list containing only 1
- B. The same list, now containing 1 and 2
- C. The integer 2

Correct answer: **B**. Assignment binds `b` to the same list object. `append` mutates that object.

**Question 2.** Which order describes LEGB?

- A. Local, Enclosing, Global, Built-in
- B. Local, External, General, Base
- C. List, Expression, Global, Boolean

Correct answer: **A**. Python searches local, enclosing, global and built-in namespaces in that order.

**Question 3.** Why does reading a function-local variable outside the function usually raise `NameError`?

- A. Python deletes every variable after each line
- B. The local binding belongs to the function's scope
- C. Local variables cannot store numbers

Correct answer: **B**. A local name is available in the function's scope, not automatically in the module namespace.

**Question 4.** Which function design is easier to test?

- A. A function that reads and changes hidden global state
- B. A function that receives inputs as parameters and returns a result

Correct answer: **B**. Explicit inputs and outputs reduce hidden dependencies and make tests repeatable.

### Misconceptions to avoid

- `b = a` does not automatically copy a list.
- Rebinding a name is not the same operation as mutating an object.
- A function's local name is not automatically global.
- LEGB describes name lookup; it does not mean every assignment changes the nearest existing name. Assignment rules also depend on whether the name is declared `global` or `nonlocal`.
- Avoid using `is` to compare ordinary values; use `==`.

## 12. Summary and reflection

You have learned that names are bindings to objects, assignment can rebind a name, and mutation changes a mutable object. Multiple names can refer to the same object. Python resolves names through Local, Enclosing, Global and Built-in scopes.

Before moving on, explain aloud:

1. Why can two names display the same list after one name calls `append`?
2. Why does a local variable not automatically exist outside its function?
3. How would you redesign a function that depends on a global variable?

**Evidence of learning:** save your seven practice solutions, the output of the nested-scope experiment, and a short explanation of one `NameError` you diagnosed. You should be able to predict the output before running the examples.

## 13. References and further study

1. Python Software Foundation, *The Python Tutorial — Python Scopes and Namespaces*: https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces  
   Free-to-read official documentation. This section explains namespaces, local/global variables and nested scopes. It is not a separately licensed open textbook.
2. Python Language Reference, *Execution model — Naming and binding*: https://docs.python.org/3/reference/executionmodel.html#resolution-of-names  
   Free-to-read official language reference. Use this for the formal name-resolution rules and the LEGB model.
3. Python Language Reference, *Simple statements — Assignment statements*: https://docs.python.org/3/reference/simple_stmts.html#assignment-statements  
   Free-to-read official reference for assignment semantics.
4. Python Tutorial, *Data structures*: https://docs.python.org/3/tutorial/datastructures.html  
   Free-to-read official documentation for mutable lists and list operations.

**Reference check date:** 29 November 2026. Links identify the relevant official documentation sections; confirm current version details when teaching from them. The documentation is freely readable, but free access should not be confused with permission to reproduce or redistribute it.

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
