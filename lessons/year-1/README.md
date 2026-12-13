# Year 1 — Computational Foundations: Programming, Logic & Digital Systems

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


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

## Mastery evidence
Submit the temperature converter and rectangle calculator, the exact commands used to run them, predicted and actual outputs for at least three test inputs, and one annotated example of a syntax or runtime error you corrected. Your explanation must distinguish source code, interpreter execution and the values produced. A program that merely runs once is not sufficient evidence; include boundary tests and explain the result.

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

## Independent practice
Write a small eligibility checker for a fictional learning portal. It must combine at least three Boolean conditions, explain whether OR is inclusive, and include tests for every input combination. Then rewrite one compound condition using De Morgan's law and verify that both expressions produce identical results for all combinations. Submit the truth table, code, tests and a short explanation of the most likely logic mistake.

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

## Day 5: CPython execution, names and memory model

**Study time:** 90–120 minutes  
**Prerequisites:** Python expressions, assignment, functions, lists and dictionaries.  
**Tools:** Python 3.11+, terminal or an interactive notebook, editor and debugger.

### Learning outcomes
1. Distinguish Python names from the objects to which they are bound.
2. Explain object identity, type and value.
3. Trace function calls using local namespaces and a conceptual call stack.
4. Distinguish rebinding from mutation and predict aliasing behaviour.
5. Explain CPython bytecode as an implementation detail rather than a Python language guarantee.

### 1. Names are bindings, not boxes
In Python, assignment binds a name to an object. It does not mean that the name is a permanently typed storage box containing a raw value. An object has an identity, a type and a value. The built-in `id()` returns an identity value that is unique and constant during that object's lifetime; in CPython it is commonly related to a memory address, but portable Python code must not rely on that representation.

Run:
```python
a = [1, 2]
b = a
print(a is b)
print(a == b)
```
Both are true: the names refer to the same list, and the lists have equal values.

Now run:
```python
b = [1, 2]
print(a is b)
print(a == b)
```
The values compare equal, but the objects are distinct. `is` tests identity; `==` tests equality as defined by the objects' comparison behaviour.

### 2. Rebinding versus mutation
```python
items = [10, 20]
alias = items
alias.append(30)
print(items)          # [10, 20, 30]

alias = ["new list"]
print(items)          # [10, 20, 30]
```
The append mutates the shared list, so both names observe the changed object. The later assignment rebinds only `alias`; it does not replace the object bound to `items`.

This distinction explains many surprising bugs with mutable default arguments, shared dictionaries and lists passed into functions.

### 3. Worked example: function parameters
```python
def add_item(values, item):
    values.append(item)

def replace_list(values):
    values = ["replacement"]

data = ["a"]
add_item(data, "b")
replace_list(data)
print(data)
```
Output is `['a', 'b']`. The first function mutates the object referenced by its local parameter. The second rebinds its local name and does not change the caller's binding. Python's argument passing is often described as object sharing or call-by-object-reference; it is not call-by-reference in the sense of allowing assignment to the parameter name to rebind the caller's variable.

### 4. Function frames and namespaces
When a function is called, Python creates a new local namespace for that invocation. The function's parameters and local names live in that namespace. Nested calls create nested execution contexts. When a function returns, its local namespace may become unreachable unless objects are still referenced elsewhere.

Use:
```python
def outer(value):
    label = "outer"
    def inner(extra):
        return value + extra
    return inner(5)

print(outer(7))
```
Trace the call: `outer(7)` binds `value`; `inner(5)` reads the enclosing `value` through lexical scope and returns 12. Explain the closure relationship rather than assuming all local names are copied into a single global namespace.

### 5. CPython bytecode: observe, do not overgeneralise
CPython compiles source into bytecode for its virtual machine. You can inspect it with:
```python
import dis

def area(length, width):
    return length * width

dis.dis(area)
```
Instruction names and bytecode format change between Python releases. The Python language specifies program behaviour, not the exact CPython bytecode sequence. Record `python --version` with your observations. Do not build application logic that depends on opcode names or memory addresses.

### 6. Guided lab
1. Create two names referring to the same list. Mutate through one and inspect through the other.
2. Create a second list with equal values. Compare `is` and `==`.
3. Write a function that mutates a dictionary and another that rebinds its parameter. Predict output before execution.
4. Add nested functions and use `locals()` and `globals()` to inspect namespaces; explain why introspection output is a snapshot, not a substitute for understanding scope.
5. Use `dis.dis` on two short functions. Compare their bytecode on your Python version and record the version.
6. Use a debugger or print tracing to follow function entry, local variables and return values.

### 7. Independent practice
Write a function that receives a list of records and returns a filtered result without unexpectedly mutating the caller's list. Add a second version that deliberately mutates in place. Document the contract for each. Test:
- empty input;
- one record;
- duplicate values;
- nested mutable values;
- caller retaining an alias to the original object.

### 8. Knowledge check
1. What does assignment do in Python?  
   **Answer:** It binds a name to an object; it does not necessarily copy the object.
2. What is the difference between `is` and `==`?  
   **Answer:** `is` tests identity; `==` tests equality.
3. Why does mutating a list parameter affect the caller's list?  
   **Answer:** The caller and parameter can refer to the same mutable object.
4. Why does rebinding a parameter not rebind the caller's variable?  
   **Answer:** The assignment changes the local name binding in the function's namespace.
5. Is CPython bytecode a stable Python language contract?  
   **Answer:** No. It is an implementation detail that can change between CPython versions.

### 9. Mastery evidence
Submit the source and outputs, a name/object graph before and after each operation, a call trace for the nested function, CPython version and disassembly excerpt, and a written comparison of mutation and rebinding.

### 10. References
- Python tutorial, *Names and Objects*: https://docs.python.org/3/tutorial/classes.html — free official documentation; see the sections on namespaces and objects.
- Python data model: https://docs.python.org/3/reference/datamodel.html — free official language reference.
- `dis` module documentation: https://docs.python.org/3/library/dis.html — free official CPython bytecode inspection reference.
- Python execution model: https://docs.python.org/3/reference/executionmodel.html — free official language reference.

## Day 6: Conditionals, Boolean reasoning and branch invariants

**Study time:** 90–120 minutes  
**Prerequisites:** Boolean values, comparisons, logical operators, input/output and functions.  
**Tools:** Python 3.11+, editor, terminal and pytest.

### Learning outcomes
1. Evaluate compound Boolean expressions using precedence and truth tables.
2. Design mutually exclusive and exhaustive conditional branches.
3. Identify boundary conditions and invalid inputs.
4. Express a branch invariant and test it with representative cases.
5. Use guard clauses to make validation and control flow easier to reason about.

### 1. Conditions are Boolean expressions
An `if` statement evaluates a condition and selects a suite. Python's Boolean operators are `and`, `or` and `not`. Their precedence is not the same as arithmetic operators; use parentheses when grouping matters. Python also has truth-value testing for non-Boolean objects, but explicit comparisons often make business rules easier to read.

Example:
```python
age = 19
has_id = True
eligible = age >= 18 and has_id
print(eligible)
```
The result is true only when both conditions are true.

### 2. Worked example: leap-year predicate
The Gregorian leap-year rule is:
- divisible by 400; or
- divisible by 4 and not divisible by 100.

```python
def is_leap_year(year):
    if not isinstance(year, int) or isinstance(year, bool):
        raise TypeError("year must be an integer")
    if year < 1:
        raise ValueError("year must be positive")
    return year % 400 == 0 or (year % 4 == 0 and year % 100 != 0)
```

Trace the expression for 2000, 1900, 2024 and 2023:
- 2000 is divisible by 400, so true.
- 1900 is divisible by 100 but not 400, so false.
- 2024 is divisible by 4 and not 100, so true.
- 2023 is not divisible by 4, so false.

The explicit parentheses make the intended grouping clear. In Python, `bool` is a subclass of `int`, which is why the type check explicitly rejects booleans if the domain requires a genuine year number.

### 3. Worked example: grade classification
Suppose a course defines marks from 0 through 100:
- A: 80–100
- B: 70–79
- C: 60–69
- D: 50–59
- F: 0–49

```python
def grade(mark):
    if not isinstance(mark, (int, float)) or isinstance(mark, bool):
        raise TypeError("mark must be numeric")
    if not 0 <= mark <= 100:
        raise ValueError("mark must be between 0 and 100")
    if mark >= 80:
        return "A"
    elif mark >= 70:
        return "B"
    elif mark >= 60:
        return "C"
    elif mark >= 50:
        return "D"
    else:
        return "F"
```

The order matters: after the range check, a mark of 85 enters the first branch and never reaches the later branches. The ranges are exhaustive and non-overlapping under the descending threshold design. If the institution uses a different grading policy, encode that published policy rather than assuming these thresholds are universal.

### 4. Branch invariants
An invariant is a property that should hold at a particular point in the program. Before classifying a mark, the range check establishes the invariant 0 ≤ mark ≤ 100. The subsequent branches can rely on that precondition. Guard clauses make invalid states fail early and keep the main decision tree focused.

For each conditional, ask:
- Are all valid inputs covered?
- Can two branches match the same input?
- What happens at each boundary?
- What happens for invalid types and values?
- Is the rule stated in a way that can be tested?

### 5. Guided truth-table exercise
Construct truth tables for:
- `A and B`;
- `A or B`;
- `not A`;
- `A and not B`;
- `(A or B) and C`.

Use all combinations of true and false. Then compare the table to Python output for all combinations. This reveals precedence errors and tests the implementation against a complete finite input space.

### 6. Guided lab
1. Implement `is_leap_year` and test the four worked years.
2. Implement `grade` and test 0, 49, 50, 59, 60, 69, 70, 79, 80 and 100.
3. Test −1 and 101; verify that they raise the expected exception.
4. Test strings, `None` and booleans; verify that type validation is deliberate.
5. Refactor one deeply nested conditional into guard clauses and compare readability without changing behaviour.

### 7. Independent practice
Design an admission eligibility function using three published conditions of your choice. Write a decision table before writing code. Include boundary and invalid-input cases. Implement the function, then use pytest parameterisation to cover every row in your table. Explain any assumption that is not explicitly part of the policy.

### 8. Knowledge check
1. Why are parentheses useful in compound conditions?  
   **Answer:** They make grouping explicit and prevent precedence misunderstandings.
2. What does it mean for branches to be exhaustive?  
   **Answer:** Every valid input in the stated domain is handled by one branch.
3. Why validate the range before grade thresholds?  
   **Answer:** It establishes the valid input domain so later branches can rely on it.
4. Why reject `True` when the function expects an integer year?  
   **Answer:** In Python, bool is a subclass of int; domain validation may need to distinguish logical values from numeric years.
5. What is a branch invariant?  
   **Answer:** A property established or assumed at a decision point that helps reason about the correctness of subsequent code.

### 9. Mastery evidence
Submit both functions, truth tables, a decision table, pytest tests for all boundaries and invalid inputs, and a short explanation of branch exhaustiveness and invariants.

### 10. References
- Python tutorial, *More Control Flow Tools*: https://docs.python.org/3/tutorial/controlflow.html — free official documentation.
- Python expression reference, Boolean operations: https://docs.python.org/3/reference/expressions.html#boolean-operations — free official language reference.
- pytest documentation, parametrization: https://docs.pytest.org/en/stable/how-to/parametrize.html — free official project documentation.
- Python built-in exceptions: https://docs.python.org/3/library/exceptions.html — free official documentation.

## Day 7: Loops, iteration and loop invariants

**Study time:** 90–120 minutes  
**Prerequisites:** Variables, assignment, Boolean conditions and sequences.  
**Tools:** Python 3.11+, editor, terminal and pytest.

### Learning outcomes
1. Choose between `for` and `while` loops based on the problem.
2. Trace loop state using a table of variables and conditions.
3. State a loop invariant and explain how it is preserved.
4. Prove termination using a decreasing measure for a simple loop.
5. Test empty, single-element, boundary and non-terminating edge cases.

### 1. Repetition and iteration
A loop repeats a block of code. A `for` loop iterates over an iterable, while a `while` loop repeats as long as its condition is true. Prefer `for` when iterating over a known collection or range; use `while` when repetition depends on a condition that changes during execution.

The key correctness questions are:
- **Initialisation:** Are loop variables and accumulators given valid starting values?
- **Condition:** Does the loop continue exactly when another iteration is required?
- **Progress:** Does each iteration move toward termination?
- **Postcondition:** What is true when the loop finishes?

### 2. Worked example: sum a sequence
```python
def sum_values(values):
    total = 0
    for value in values:
        total += value
    return total

print(sum_values([3, 4, 5]))  # 12
```

A useful invariant is: after processing the first k elements, `total` equals the sum of those k elements. Initially k = 0 and total = 0, so the invariant holds. Each iteration adds the next element, preserving the invariant. After all n elements, the invariant says total is the sum of the entire sequence.

This is an informal loop proof: initialisation, preservation and termination/postcondition.

### 3. Worked example: while-loop progress
```python
def countdown(start):
    if start < 0:
        raise ValueError("start must be non-negative")
    values = []
    current = start
    while current > 0:
        values.append(current)
        current -= 1
    return values
```

A decreasing measure is `current`, a non-negative integer that decreases by one on each iteration. It cannot decrease forever while remaining non-negative, so the loop terminates. If the update were removed, the loop would not make progress and could run indefinitely.

### 4. Worked example: linear search
```python
def find_index(values, target):
    for index, value in enumerate(values):
        if value == target:
            return index
    return -1
```
Before each iteration, every earlier position has already been checked and does not contain the target. If the function returns an index, it identifies a matching element. If the loop ends, no element matches. The algorithm takes O(n) time in the worst case and O(1) auxiliary space.

### 5. Guided tracing
For each example, create a trace table with columns iteration, loop variables, condition, body action and state after the iteration. Trace:
- summing [3, 4, 5];
- countdown(3);
- searching for a value at the beginning, middle, end and not present.

Predict the result before running each program. Include the zero-iteration case.

### 6. Guided lab
1. Implement sum and product functions for a sequence.
2. Implement factorial iteratively; validate that n is a non-negative integer and reject booleans if the domain requires an integer count.
3. Implement linear search and return the first matching index.
4. Add a loop invariant comment to each function.
5. Use a debugger or print trace to verify the invariant for the first, middle and final iterations.
6. Remove a progress update in a separate test copy and explain why the loop no longer has a termination argument. Do not run an infinite loop in a shared or production environment.

### 7. Independent practice
Implement a function that finds the longest consecutive run of equal values in a list. Define behaviour for an empty list. State an invariant for the current run and best run, then test:
- empty list;
- one element;
- all equal;
- all distinct;
- equal runs at the beginning, middle and end;
- negative and string values if your function supports generic equality.

### 8. Knowledge check
1. When is a `for` loop usually preferable?  
   **Answer:** When iterating over an iterable or known collection of values.
2. What are the three main parts of an informal loop-invariant proof?  
   **Answer:** Initialisation, preservation and the termination/postcondition argument.
3. Why is a decreasing non-negative measure useful?  
   **Answer:** It provides a well-founded progress argument showing that a loop cannot continue indefinitely.
4. What is the worst-case time complexity of linear search?  
   **Answer:** O(n), because it may inspect every element.
5. Why test an empty sequence?  
   **Answer:** It verifies the zero-iteration path and often reveals incorrect initialisation or assumptions.

### 9. Mastery evidence
Submit the three algorithms, trace tables, invariant statements, termination argument, tests for edge cases and a short complexity analysis.

### 10. References
- Python tutorial, *More Control Flow Tools*: https://docs.python.org/3/tutorial/controlflow.html — free official documentation.
- Python built-in functions, `range` and `enumerate`: https://docs.python.org/3/library/functions.html — free official documentation.
- OpenDSA, algorithm analysis and loop reasoning modules: https://opendsa-server.cs.vt.edu/ — free educational materials; check individual reuse terms.
- MIT OpenCourseWare, 6.006: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — free course materials.

## Day 8: Functions, parameters, return values and contracts

**Study time:** 90–120 minutes  
**Prerequisites:** Variables, conditionals, loops and basic data types.  
**Tools:** Python 3.11+, editor, terminal and pytest.

### Learning outcomes
1. Define and call functions with positional, keyword and default parameters.
2. Distinguish returning a value from printing output.
3. State a function's preconditions, postconditions and side effects.
4. Decompose a problem into small cohesive functions.
5. Test normal, boundary and invalid inputs.

### 1. Why functions?
Functions give a name to a reusable operation. A well-designed function has a clear responsibility, explicit inputs and a documented result. It can hide implementation details while exposing a useful contract.

A function is not automatically pure. It may mutate an object, write a file, read global state or make a network request. A pure function returns a result determined by its inputs and has no observable side effects. Pure functions are easier to test and reason about, but side-effecting functions are necessary for useful programs.

### 2. Define, call and return
```python
def rectangle_area(length, width):
    return length * width

area = rectangle_area(5, 3)
print(area)  # 15
```
The `def` statement creates a function object and binds its name. Calling the function supplies arguments. The `return` statement sends a value to the caller and exits that invocation. A function that reaches its end without returning a value returns `None`.

Printing and returning are different: printing displays text to an output stream; returning makes a value available to the caller.

### 3. Parameters and arguments
```python
def greet(name, greeting="Hello"):
    return f"{greeting}, {name}!"

print(greet("Ama"))
print(greet(name="Kojo", greeting="Good morning"))
```
The first call uses the default greeting. The second supplies keyword arguments. Positional arguments are matched by position; keyword arguments by parameter name. Avoid mutable default values such as `items=[]` because the same default object is reused across calls. Prefer `None` and create a new object inside the function.

### 4. Worked example: calculator decomposition
```python
def add(a, b):
    return a + b

def subtract(a, b):
    return a - b

def calculate(a, operator, b):
    operations = {"+": add, "-": subtract}
    if operator not in operations:
        raise ValueError("unsupported operator")
    return operations[operator](a, b)

print(calculate(10, "+", 4))  # 14
```
The small functions isolate arithmetic operations. The dispatcher validates the operator and delegates. The design separates the interface from the operation details and makes each function independently testable.

### 5. Contracts and validation
A function contract describes:
- preconditions: what must be true before the call;
- postconditions: what the function guarantees on successful return;
- invariants: properties maintained by the function or object;
- side effects: state changes or external interactions.

For `rectangle_area`, a possible contract is that both dimensions are non-negative numbers and the result is their product. Decide whether invalid input should raise an exception or be represented another way; document the choice and apply it consistently.

### 6. Guided lab
1. Refactor a single long calculator into input parsing, operation selection and arithmetic functions.
2. Ensure arithmetic functions return values and do not print.
3. Add docstrings describing parameters, return values and exceptions.
4. Add keyword-argument calls and a default parameter.
5. Add a function that uses a mutable collection safely without a shared mutable default.
6. Use pytest to test each function independently and test the dispatcher separately.

### 7. Independent practice
Build a small grade-report module with functions to validate a mark, classify a grade, calculate a class average and format a report. Keep formatting separate from calculation. Test empty input, a single value, boundary marks, invalid types and values outside the accepted range. Explain each function's contract.

### 8. Knowledge check
1. What does `return` do?  
   **Answer:** It ends the current function call and provides a value to the caller.
2. Does `print(x)` return x?  
   **Answer:** No. `print` writes output and returns None.
3. Why are mutable default arguments dangerous?  
   **Answer:** The same default object is reused across calls, so mutations can leak between calls.
4. What is a precondition?  
   **Answer:** A requirement that must hold before the function is called.
5. What makes a function pure?  
   **Answer:** Its result depends only on its inputs and it has no observable side effects.

### 9. Mastery evidence
Submit the decomposed calculator, documented contracts, tests for each function, a grade-report module and a short reflection on cohesion, side effects and testability.

### 10. References
- Python tutorial, *Defining Functions*: https://docs.python.org/3/tutorial/controlflow.html#defining-functions — free official documentation.
- Python tutorial, *Default Argument Values*: https://docs.python.org/3/tutorial/controlflow.html#default-argument-values — free official documentation.
- pytest documentation: https://docs.pytest.org/en/stable/ — free official project documentation.
- Python typing documentation: https://docs.python.org/3/library/typing.html — free official documentation; annotations are not automatic runtime validation.

## Day 9: Lists, tuples, slicing and sequence semantics

**Study time:** 90–120 minutes  
**Prerequisites:** Variables, loops, functions and object identity from Day 5.  
**Tools:** Python 3.11+, editor, terminal and pytest.

### Learning outcomes
1. Use indexing, slicing and iteration safely.
2. Explain list mutability and tuple immutability.
3. Predict aliasing behaviour and distinguish shallow from deep copying.
4. Choose a suitable sequence operation for a task.
5. Analyse the time and space costs of common list operations.

### 1. Sequence basics
Lists and tuples are ordered sequences. Lists are mutable; tuples are immutable as containers. Both support indexing and slicing. A sequence index starts at zero; negative indices count from the end. Slicing `sequence[start:stop:step]` includes start and excludes stop.

```python
values = [10, 20, 30, 40, 50]
print(values[0])      # 10
print(values[-1])     # 50
print(values[1:4])    # [20, 30, 40]
print(values[::2])   # [10, 30, 50]
```

### 2. Worked example: aliasing
```python
original = [[1, 2], [3, 4]]
shallow = original[:]
shallow[0].append(99)
print(original)  # [[1, 2, 99], [3, 4]]
```
The outer list was copied, but the inner lists are still shared references. A shallow copy creates a new outer container and copies references to its elements. Use a deep copy only when the data structure and desired semantics require recursively copying nested objects; deep copying is not always correct or efficient.

### 3. Tuple immutability nuance
A tuple cannot have its element bindings reassigned, but it can contain a mutable object:
```python
record = ("student", ["Python", "Math"])
record[1].append("Logic")
print(record)
```
The tuple still refers to the same list object, whose contents changed. “Tuple is immutable” does not mean every object reachable through a tuple is immutable.

### 4. Worked example: non-mutating transformation
```python
def normalise_names(names):
    return [name.strip().title() for name in names]

source = [" ama ", "KOJO"]
result = normalise_names(source)
print(source)  # [' ama ', 'KOJO']
print(result)  # ['Ama', 'Kojo']
```
The list comprehension creates a new list. The function does not mutate the caller's list. For strings, `strip` and `title` return new string values because strings are immutable.

### 5. Common operation costs
For a Python list:
- indexing by position is O(1) on the usual implementation model;
- appending is amortised O(1);
- inserting or deleting near the beginning is O(n) because elements shift;
- membership search is O(n);
- slicing k elements takes O(k) time and space for a new list.

These are CPython-style implementation expectations for standard lists, not a promise that every Python implementation has identical internal representation.

### 6. Guided lab
1. Implement a function that returns a reversed copy without changing the input.
2. Compare `values[::-1]`, `reversed(values)` and `list(reversed(values))`.
3. Demonstrate aliasing with nested lists and compare shallow and deep copy.
4. Create a tuple containing a list and demonstrate the nuance above.
5. Write tests that verify both returned values and whether the original input was mutated.

### 7. Independent practice
Implement a function that receives a list of transaction records and returns a new list containing only records above a threshold, sorted by amount. The input must remain unchanged. Define behaviour for empty input, equal amounts, missing fields and invalid values. State the time and auxiliary-space complexity.

### 8. Knowledge check
1. Is the stop index included in a slice?  
   **Answer:** No. The stop index is excluded.
2. Does a shallow copy recursively copy nested lists?  
   **Answer:** No. It copies the outer container and retains references to nested objects.
3. Can a tuple contain a mutable list?  
   **Answer:** Yes. The tuple's element reference cannot be reassigned, but the referenced list can be mutated.
4. Why is inserting at the front of a list O(n)?  
   **Answer:** Existing elements must be shifted to make room.
5. What should a non-mutating function test?  
   **Answer:** Both the returned value and the fact that the original input remains unchanged.

### 9. Mastery evidence
Submit sequence-operation examples, aliasing diagrams, tests for mutation behaviour, the transaction filter and complexity analysis. Include a short explanation of shallow versus deep copy and tuple semantics.

### 10. References
- Python tutorial, *Data Structures*: https://docs.python.org/3/tutorial/datastructures.html — free official documentation.
- Python sequence types: https://docs.python.org/3/library/stdtypes.html#sequence-types-list-tuple-range — free official reference.
- Python `copy` module: https://docs.python.org/3/library/copy.html — free official documentation.

## Day 10: Dictionaries, sets, hashing and data aggregation

**Study time:** 90–120 minutes  
**Prerequisites:** Lists, tuples, loops, functions and equality/identity.  
**Tools:** Python 3.11+, editor, terminal and pytest.

### Learning outcomes
1. Use dictionaries for key-value lookup and sets for uniqueness and membership.
2. Explain hashing, equality and the hashability requirement.
3. Implement frequency counting and grouping.
4. Explain average-case versus worst-case lookup assumptions.
5. Test aggregation logic with empty input, duplicates and missing data.

### 1. Dictionaries and sets
A dictionary maps hashable keys to values. A set stores distinct hashable elements. Both are implemented using hash-table techniques in CPython. Hashing helps locate a candidate storage position; equality checks distinguish keys that share a hash. A hash value is not a unique identifier, and collisions are possible.

Dictionary keys must be hashable: their hash and equality behaviour must remain stable while they are used as keys. Immutable built-in values such as strings and many tuples are commonly hashable; lists and dictionaries are not.

### 2. Worked example: frequency counting
```python
def word_counts(words):
    counts = {}
    for word in words:
        normalised = word.casefold()
        counts[normalised] = counts.get(normalised, 0) + 1
    return counts

print(word_counts(["Nova", "AI", "nova"]))
# {'nova': 2, 'ai': 1}
```
The dictionary stores one count per distinct normalised word. Each input word performs an expected average O(1) lookup/update under normal hash-table assumptions, so the overall expected time is O(n) for n words. Worst-case behaviour can be worse; do not turn average-case assumptions into guarantees.

### 3. Worked example: grouping records
```python
def group_by_department(records):
    groups = {}
    for record in records:
        department = record["department"]
        groups.setdefault(department, []).append(record)
    return groups
```
The dictionary maps each department to a list of records. `setdefault` creates a list when the key is first encountered and returns the existing list on later encounters. The function groups references to the original records; it does not deep-copy them. Document that behaviour if callers may mutate records.

### 4. Set operations
```python
required = {"Python", "Math", "Logic"}
completed = {"Python", "Logic"}
print(required - completed)  # {'Math'}
print(required & completed)  # {'Python', 'Logic'}
```
Difference identifies missing items; intersection identifies shared items; union combines distinct items. Set iteration order is not a sorting guarantee. Sort explicitly when deterministic presentation order is required.

### 5. Guided lab
1. Implement word-frequency counting using `dict.get`.
2. Reimplement with `collections.Counter` and compare readability and output.
3. Group student records by programme.
4. Use sets to find missing prerequisites and duplicate identifiers.
5. Test keys that are equal but not identical, and explain why equality and hashing must agree.
6. Verify that your output is deterministic where required; sort keys for reports rather than relying on incidental set order.

### 6. Independent practice
Build a small course-enrolment aggregation report. Given records with student ID, programme and completed modules, produce:
- enrolment count by programme;
- unique student IDs;
- most frequently completed modules;
- missing prerequisite sets for each student.

Validate missing fields and duplicate records explicitly. State which operations use hash-based average-case assumptions and where sorting adds O(n log n) cost.

### 7. Knowledge check
1. What is a hash collision?  
   **Answer:** Two unequal keys produce the same hash value; equality is then used to distinguish them.
2. Why must dictionary keys be hashable?  
   **Answer:** Their hash and equality behaviour must remain stable while stored in the hash table.
3. Does a set guarantee sorted iteration?  
   **Answer:** No. Sort explicitly if order matters.
4. What is the expected average lookup cost for a well-behaved dictionary?  
   **Answer:** O(1) under typical hash distribution assumptions, not a universal worst-case guarantee.
5. Why must equal objects have compatible hashes?  
   **Answer:** Hash-based containers rely on equal keys being placed and found consistently.

### 8. Mastery evidence
Submit the aggregation program, unit tests, examples of set operations, a brief hash-collision explanation, complexity assumptions and a deterministic report output.

### 9. References
- Python tutorial, *Dictionaries*: https://docs.python.org/3/tutorial/datastructures.html#dictionaries — free official documentation.
- Python set types: https://docs.python.org/3/library/stdtypes.html#set-types-set-frozenset — free official reference.
- Python `collections.Counter` and `defaultdict`: https://docs.python.org/3/library/collections.html — free official documentation.
- Python data model, `__hash__` and `__eq__`: https://docs.python.org/3/reference/datamodel.html#object.__hash__ — free official language reference.

## Day 11: Python's iteration protocol — iterators, iter and next

**Study time:** 90–120 minutes  
**Prerequisites:** Python functions, loops, lists, dictionaries, exceptions and object references.  
**Tools:** Python 3.11+, terminal, editor and optional pytest.

### Learning outcomes
By the end of this lesson, you should be able to:
1. Distinguish an iterable from an iterator.
2. Explain the roles of `iter()`, `next()` and `StopIteration`.
3. Trace how a `for` loop consumes an iterator.
4. Implement a small custom iterator with a well-defined state invariant.
5. Explain why iterators are usually one-pass and how that differs from a reusable collection.

### 1. The problem iteration solves
A loop needs a consistent way to obtain the next value from many different kinds of data. A list, file object, dictionary view and generator can all be used in a `for` loop even though their internal structures differ. Python provides an iteration protocol so the loop does not need to know how each object stores its data.

An **iterable** is an object from which an iterator can be obtained, commonly by implementing `__iter__`. An **iterator** produces values one at a time and remembers its current position. It implements `__next__`; when no values remain, it raises `StopIteration`.

### 2. What a for loop does
Conceptually, this code:

```python
for value in [10, 20, 30]:
    print(value)
```

behaves like:

```python
items = iter([10, 20, 30])
while True:
    try:
        value = next(items)
    except StopIteration:
        break
    print(value)
```

The loop calls `iter` once, repeatedly calls `next`, and stops when `StopIteration` is raised. It does not repeatedly index the list. This protocol is why the same syntax works with streams and lazy data sources.

### 3. Worked example: inspect an iterator
```python
numbers = [4, 7, 9]
cursor = iter(numbers)

print(next(cursor))  # 4
print(next(cursor))  # 7
print(next(cursor))  # 9
# next(cursor) now raises StopIteration
```

The list is reusable: calling `iter(numbers)` again creates a new iterator starting at the beginning. The iterator `cursor` is stateful and has already consumed three values. Calling `list(cursor)` now produces an empty list.

### 4. Worked example: a custom iterator
```python
class Countdown:
    def __init__(self, start):
        self.current = start

    def __iter__(self):
        return self

    def __next__(self):
        if self.current < 1:
            raise StopIteration
        value = self.current
        self.current -= 1
        return value

print(list(Countdown(3)))  # [3, 2, 1]
```

The invariant is: `current` is the next value to produce. Each successful call returns the current value and decreases it by one. Once it falls below one, every subsequent call raises `StopIteration`. Returning `self` from `__iter__` makes this object both iterable and its own iterator; it is therefore one-pass.

### 5. Guided practice
1. Create a list and call `iter` on it.
2. Call `next` twice and record the returned values.
3. Create a second iterator from the same list and show that it starts at the beginning.
4. Exhaust the first iterator and catch `StopIteration`.
5. Modify Countdown to count down by two. State the invariant and test start values 0, 1, 2 and 7.
6. Use `for` to consume the custom iterator and explain why you should not manually catch `StopIteration` inside an ordinary loop body.

### 6. Independent practice
Implement `TakeFirst(iterable, limit)` as an iterator that yields at most `limit` values from another iterable. Validate that the limit is a non-negative integer. Test:
- empty input;
- limit zero;
- limit smaller than input length;
- limit larger than input length;
- a one-pass iterator as input.

Do not convert the entire input to a list. Your implementation should consume values lazily and must not request an extra value after reaching the limit.

### 7. Knowledge check
1. What is the difference between an iterable and an iterator?  
   **Answer:** An iterable can produce an iterator; an iterator produces successive values and maintains consumption state.
2. What does `iter(x)` do?  
   **Answer:** It obtains an iterator from x by using the iteration protocol.
3. What signals that an iterator is exhausted?  
   **Answer:** `next()` raises `StopIteration`.
4. Why does a list iterator usually not restart after exhaustion?  
   **Answer:** It is a stateful iterator that has advanced past the final element; request a new iterator from the list to start again.
5. Why is laziness useful?  
   **Answer:** It can avoid materializing all values in memory and can process streams incrementally.

### 8. Mastery evidence
Submit the custom iterator, unit tests, a trace of iterator state after each call and a short explanation of iterable, iterator, `StopIteration` and one-pass consumption. Include the exact Python version and test command.

### 9. References
- Python documentation, *Iterator Types*: https://docs.python.org/3/library/stdtypes.html#iterator-types — free official documentation.
- Python documentation, *Iterator Protocol*: https://docs.python.org/3/library/collections.abc.html#collections.abc.Iterator — free official documentation.
- Python language reference, *The for statement*: https://docs.python.org/3/reference/compound_stmts.html#the-for-statement — free specification.
- Python tutorial, *Looping Techniques*: https://docs.python.org/3/tutorial/datastructures.html#looping-techniques — free official tutorial.

## Day 12: Generators, yield and lazy evaluation

**Study time:** 90–120 minutes  
**Prerequisites:** Day 11's iteration protocol, functions, loops, exceptions and basic memory reasoning.  
**Tools:** Python 3.11+, terminal and editor.

### Learning outcomes
1. Explain how a generator function differs from an ordinary function.
2. Use `yield` to produce a sequence lazily.
3. Trace generator suspension and resumption.
4. Use generator expressions and generator pipelines.
5. Identify cases where lazy evaluation saves memory and cases where it complicates debugging or repeated access.

### 1. From iterator classes to generators
A custom iterator requires explicit state and a `__next__` method. A generator function lets Python manage much of that state. When a function contains `yield`, calling it returns a generator iterator. The function body does not run to completion immediately; execution pauses at each `yield` and resumes when the consumer requests the next value.

A generator is one-pass. Once exhausted, it does not automatically restart. If values must be traversed repeatedly, create a new generator or materialize a collection when the data size makes that appropriate.

### 2. Worked example: generator state
```python
def count_up_to(limit):
    current = 1
    while current <= limit:
        yield current
        current += 1

numbers = count_up_to(3)
print(next(numbers))  # 1
print(next(numbers))  # 2
print(list(numbers))  # [3]
```

The first call to `next` starts the function and runs until `yield current`. The local variable `current` is preserved while suspended. The next call resumes after the yield, increments the value and reaches the next yield. After the final value, the function returns and the generator raises `StopIteration`.

### 3. Generator expressions and pipelines
A list comprehension creates a list immediately:

```python
squares = [n * n for n in range(1_000_000)]
```

A generator expression produces values on demand:

```python
squares = (n * n for n in range(1_000_000))
```

A pipeline can combine transformations without building intermediate lists:

```python
values = (n for n in range(20))
evens = (n for n in values if n % 2 == 0)
squares = (n * n for n in evens)
print(list(squares))
```

The final `list` consumes the pipeline. Until then, the intermediate generator expressions retain only the state needed to continue iteration rather than storing every result.

### 4. Worked example: stream a file
```python
def nonempty_lines(path):
    with open(path, encoding="utf-8") as source:
        for line in source:
            cleaned = line.strip()
            if cleaned:
                yield cleaned

for line in nonempty_lines("notes.txt"):
    print(line)
```

The generator opens the file when iteration begins and yields one cleaned line at a time. The context manager closes the file when iteration finishes normally or the generator is closed. If a consumer stops early, explicitly close the generator or use a context-managed pattern for resources where deterministic cleanup matters.

### 5. Guided lab
1. Write a generator for the first n positive integers.
2. Write a generator that yields only even values from an iterable.
3. Chain a filter and transform using generator expressions.
4. Compare a list comprehension and generator expression with a small input; inspect their types and consumption behaviour.
5. Use `next` to consume part of a generator, then use a loop to consume the remainder.
6. Attempt to iterate the exhausted generator again and explain the result.

### 6. Independent practice
Implement a log-processing pipeline that:
- reads a text file line by line;
- skips blank lines;
- yields only lines containing a chosen severity label;
- extracts a timestamp and message;
- counts matching lines without storing every line in a list.

Test an empty file, a file with blank lines and a malformed record. Document what happens if parsing fails halfway through. Do not claim that generators make every program faster; measure memory and runtime for the workload you care about.

### 7. Knowledge check
1. What does calling a generator function return?  
   **Answer:** A generator iterator; the function body executes as values are requested.
2. What does `yield` do?  
   **Answer:** It produces a value and suspends the generator, preserving local state for resumption.
3. Can an exhausted generator be restarted by calling `iter` on it?  
   **Answer:** No. Create a new generator by calling the generator function again.
4. When does a generator expression compute each value?  
   **Answer:** When the consumer requests it.
5. Is lazy evaluation always faster?  
   **Answer:** No. It can reduce memory use but may add per-item overhead or make repeated traversal impossible without recreation.

### 8. Mastery evidence
Submit three generators, tests for partial and full consumption, a file-processing pipeline and a brief comparison of eager versus lazy memory behaviour. State how resource cleanup is guaranteed.

### 9. References
- Python tutorial, *Generators*: https://docs.python.org/3/tutorial/classes.html#generators — free official tutorial.
- Python language reference, *Yield expressions*: https://docs.python.org/3/reference/expressions.html#yield-expressions — free specification.
- PEP 255, *Simple Generators*: https://peps.python.org/pep-0255/ — free Python Enhancement Proposal.
- Python documentation, *Generator-iterator methods*: https://docs.python.org/3/reference/expressions.html#generator-iterator-methods — free official reference.

## Day 13: Exceptions, debugging and pytest

**Study time:** 100–130 minutes  
**Prerequisites:** Python functions, control flow, files, data structures and basic command-line use.  
**Tools:** Python 3.11+, terminal, editor and pytest.

### Learning outcomes
1. Distinguish syntax errors, runtime exceptions and incorrect program results.
2. Use try/except/else/finally without hiding unexpected failures.
3. Raise meaningful exceptions when a function's contract is violated.
4. Debug with tracebacks, breakpoints and minimal reproducible examples.
5. Write automated tests with pytest, including boundary and failure cases.

### 1. Errors are evidence
A syntax error prevents Python from parsing the program. A runtime exception occurs while executing valid syntax, such as dividing by zero or opening a missing file. A logical error produces a result that is wrong even though the program runs without raising an exception.

Different failures require different responses. Read the traceback from the final exception line upward to locate the call path. The last line names the exception and often explains the immediate cause; earlier frames show how execution reached it.

### 2. Exception handling and contracts
Use exceptions for exceptional conditions and make function contracts explicit:

```python
def average(values):
    if not values:
        raise ValueError("values must not be empty")
    return sum(values) / len(values)
```

The caller can decide how to respond:

```python
try:
    result = average([])
except ValueError as error:
    print(f"Cannot calculate average: {error}")
else:
    print(result)
```

Avoid a broad `except Exception:` that silently continues. It can hide programming defects and corrupt later results. Catch the narrow exception you can handle meaningfully. Use `finally` for cleanup that must occur regardless of success or failure; for files, prefer a `with` statement.

### 3. Worked example: identify a bug from a traceback
```python
def total_price(prices):
    total = 0
    for price in prices:
        total += price
    return total / len(prices)

print(total_price([]))
```

The traceback ends with `ZeroDivisionError` because `len(prices)` is zero. The bug is not fixed by printing zero unconditionally; first define the function's contract. Should an empty price list be invalid? Should the function return zero? Either can be valid if specified. For this lesson, choose invalid input and raise `ValueError`.

### 4. Debug systematically
1. Reproduce the failure with the smallest input.
2. Read the complete traceback.
3. Identify the first line in your own code that violates an assumption.
4. Inspect variable values immediately before the failure.
5. Form one hypothesis and test it.
6. Add a regression test so the same defect is caught later.

Use `breakpoint()` or your editor's debugger to inspect state. Avoid changing several things at once; otherwise you will not know which change fixed the problem.

### 5. Guided lab: pytest
Create `test_average.py`:

```python
import pytest
from app import average

def test_average_of_positive_values():
    assert average([2, 4, 6]) == 4

def test_average_accepts_negative_values():
    assert average([-2, 2]) == 0

def test_average_rejects_empty_input():
    with pytest.raises(ValueError, match="not be empty"):
        average([])
```

Run:

```sh
python -m pip install pytest
python -m pytest -q
```

The test suite checks normal values, a boundary case and a documented error condition. A test that merely repeats the implementation logic can repeat the same bug; choose expected values independently.

### 6. Independent practice
Write a function that parses a line containing a product code and integer quantity. Define rules for:
- missing fields;
- extra fields;
- non-integer quantity;
- negative quantity;
- valid zero quantity.

Write at least six pytest tests, including one test for each invalid case. Add a regression test for any bug you discover. Keep input parsing separate from business logic so each can be tested independently.

### 7. Knowledge check
1. What is the difference between a syntax error and a logical error?  
   **Answer:** A syntax error prevents parsing; a logical error allows execution but produces incorrect behaviour.
2. Why avoid silently catching every exception?  
   **Answer:** It can hide defects and leave the program in an invalid state.
3. What does `pytest.raises` verify?  
   **Answer:** That the code under test raises the expected exception.
4. What is a regression test?  
   **Answer:** A test that protects against reintroducing a previously fixed defect.
5. What is the first step in debugging?  
   **Answer:** Reproduce the failure reliably, ideally with a minimal example.

### 8. Mastery evidence
Submit the implementation, pytest suite, exact test command and output, one annotated traceback and a debugging note describing the hypothesis tested. Your suite must cover valid inputs, boundaries and invalid inputs.

### 9. References
- Python tutorial, *Errors and Exceptions*: https://docs.python.org/3/tutorial/errors.html — free official tutorial.
- Python documentation, *Built-in Exceptions*: https://docs.python.org/3/library/exceptions.html — free official reference.
- pytest documentation, *Getting Started*: https://docs.pytest.org/en/stable/getting-started.html — free documentation.
- Python debugger documentation, `pdb`: https://docs.python.org/3/library/pdb.html — free official documentation.
- Python style guide, PEP 8: https://peps.python.org/pep-0008/ — free standard.

## Day 14: Object-oriented foundations — classes, state and invariants

**Study time:** 100–120 minutes  
**Prerequisites:** Python functions, dictionaries, lists, exceptions and basic data modelling.  
**Tools:** Python 3.11+, terminal, editor and pytest.

### Learning outcomes
1. Distinguish a class from an instance and an attribute from a local variable.
2. Explain the purpose of `self` and the instance method call model.
3. Define object invariants and protect them through methods.
4. Distinguish mutable instance state from class-level attributes.
5. Test object behaviour rather than relying only on printed output.

### 1. Why classes?
A class defines a type of object: the data it carries and the operations that make sense for that data. An instance is one concrete object created from the class. Classes are useful when data and behaviour belong together and when the program needs multiple independent instances that obey the same rules.

Do not create a class for every noun in a problem. A simple function and dictionary may be clearer for a small transformation. Use a class when the object has meaningful state, invariants or a lifecycle.

### 2. Worked example: a bank account model
```python
class BankAccount:
    def __init__(self, owner, opening_balance=0):
        if not owner.strip():
            raise ValueError("owner is required")
        if opening_balance < 0:
            raise ValueError("opening balance cannot be negative")
        self.owner = owner
        self._balance = opening_balance

    @property
    def balance(self):
        return self._balance

    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("deposit must be positive")
        self._balance += amount

    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("withdrawal must be positive")
        if amount > self._balance:
            raise ValueError("insufficient funds")
        self._balance -= amount
```

The invariant is that balance never becomes negative through the public operations. The constructor establishes a valid initial state; deposit and withdraw preserve the invariant. The underscore in `_balance` signals internal-use convention, not strict privacy. Python does not make this attribute inaccessible.

### 3. Understand self and instance state
When you call `account.deposit(10)`, Python binds the instance to the method's first parameter, conventionally named `self`. Two BankAccount instances have separate `_balance` attributes. If you instead define a mutable list at class scope, all instances may share that same list; this is a common bug.

### 4. Guided practice
1. Create two accounts with different opening balances.
2. Deposit into one account and prove the other account is unchanged.
3. Attempt a negative deposit and an overdrawn withdrawal.
4. Verify that invalid operations raise the documented exception and leave the original balance unchanged.
5. Add a method that transfers money between two accounts. Decide how to ensure both accounts are updated only if the transfer is valid.
6. Write down the class invariant and identify which methods can change the state.

### 5. Independent practice
Model a library Book and Loan system. Define:
- book identifier and title;
- whether the book is currently loaned;
- a borrow operation that rejects an already-loaned book;
- a return operation that rejects a book that is not loaned.

Write tests for normal transitions, invalid transitions and two independent books. Keep the model independent of console input and file storage.

### 6. Knowledge check
1. What is a class?  
   **Answer:** A definition of the data and behaviour for instances of a type.
2. What is an instance?  
   **Answer:** A concrete object created from a class.
3. Why is `self` used?  
   **Answer:** It refers to the instance on which an instance method is operating.
4. What is an invariant?  
   **Answer:** A condition that must remain true for every valid object state.
5. Does a leading underscore enforce privacy in Python?  
   **Answer:** No. It is a convention indicating that an attribute is intended for internal use.

### 7. Mastery evidence
Submit the class, tests for at least six valid and invalid state transitions, a written invariant and a short explanation of instance versus class attributes. Demonstrate that failed operations do not corrupt object state.

### 8. References
- Python tutorial, *Classes*: https://docs.python.org/3/tutorial/classes.html — free official tutorial.
- Python documentation, *Data model*: https://docs.python.org/3/reference/datamodel.html — free language reference.
- Python documentation, *unittest*: https://docs.python.org/3/library/unittest.html — free standard-library testing reference.
- pytest documentation: https://docs.pytest.org/en/stable/ — free testing documentation.

## Day 15: Composition, inheritance and polymorphism

**Study time:** 100–120 minutes  
**Prerequisites:** Day 14 classes and instance methods, functions, exceptions and basic interface design.  
**Tools:** Python 3.11+, terminal, editor and pytest.

### Learning outcomes
1. Explain inheritance as an “is-a” relationship and composition as a “has-a” relationship.
2. Override a method while preserving a documented base-class contract.
3. Use polymorphism to write code that depends on behaviour rather than concrete class names.
4. Recognize fragile base-class and deep-inheritance designs.
5. Choose composition or inheritance with a reasoned trade-off.

### 1. Inheritance and composition
Inheritance allows a subclass to reuse and specialize behaviour from a base class. It is appropriate when the subtype can safely be used wherever the base type is expected. Composition builds an object from other objects and delegates work to them. It is often more flexible because components can be replaced without creating a large inheritance tree.

The Liskov substitution principle is a useful design test: code that works with the base type should continue to behave correctly when given a valid subtype. A subclass that strengthens preconditions or breaks promised postconditions may violate the contract.

### 2. Worked example: polymorphic notifications
```python
class Notifier:
    def send(self, message):
        raise NotImplementedError

class ConsoleNotifier(Notifier):
    def send(self, message):
        return f"console: {message}"

class RecordingNotifier(Notifier):
    def __init__(self):
        self.messages = []

    def send(self, message):
        self.messages.append(message)
        return "recorded"

def announce(notifier, message):
    return notifier.send(message)
```

The `announce` function does not need to know which concrete notifier it receives. Both objects provide the same behaviour contract. This is polymorphism: the same operation can produce different implementation behaviour depending on the object.

### 3. Worked example: composition
```python
class Formatter:
    def format(self, message):
        return message.strip().upper()

class NotificationService:
    def __init__(self, notifier, formatter):
        self.notifier = notifier
        self.formatter = formatter

    def announce(self, message):
        clean = self.formatter.format(message)
        return self.notifier.send(clean)
```

The service has a formatter and a notifier. It does not inherit from either. Tests can inject a fake notifier or a different formatter without changing the service's inheritance hierarchy.

### 4. Guided comparison
Implement two designs for a report exporter:
- inheritance: CSVExporter and JSONExporter inherit from Exporter;
- composition: ReportService receives a serializer object.

Compare how each design handles adding a third output format, testing, configuration and shared behaviour. Do not assume one design is always superior; explain the coupling introduced by each.

### 5. Independent practice
Build a small payment-processing model using a PaymentMethod behaviour contract. Implement two safe test-only methods (for example, a recording method and a mock wallet); do not connect to a real payment service. Use composition to inject the selected method into a Checkout service. Test successful and failed results without exposing secrets or making network requests.

### 6. Knowledge check
1. What relationship is commonly modelled by inheritance?  
   **Answer:** An “is-a” subtype relationship where the subclass preserves the base contract.
2. What relationship is commonly modelled by composition?  
   **Answer:** A “has-a” relationship in which one object contains or delegates to another.
3. What is polymorphism?  
   **Answer:** Different concrete objects can be used through a shared behaviour contract.
4. Why can deep inheritance become fragile?  
   **Answer:** Behaviour and state become tightly coupled across a hierarchy, making changes and reasoning harder.
5. Does composition remove all coupling?  
   **Answer:** No. It changes where coupling occurs; interfaces and clear contracts are still needed.

### 7. Mastery evidence
Submit both exporter designs, the composed notification or checkout service, automated tests and a decision note explaining which design you would maintain and why. Include one example of a subtype that would violate the base contract and how you would redesign it.

### 8. References
- Python tutorial, *Inheritance*: https://docs.python.org/3/tutorial/classes.html#inheritance — free official tutorial.
- Python typing documentation, *Protocols*: https://docs.python.org/3/library/typing.html#typing.Protocol — free official reference.
- Liskov and Wing, *A Behavioral Notion of Subtyping*: https://doi.org/10.1145/197320.197383 — research paper; access may vary.
- Python documentation, *abc*: https://docs.python.org/3/library/abc.html — free standard-library reference.

## Day 16: Abstract data types and algorithmic problem solving

**Study time:** 100–130 minutes  
**Prerequisites:** Lists, dictionaries, sets, classes, loops, functions and Big-O intuition.  
**Tools:** Python 3.11+, terminal, editor and pytest.

### Learning outcomes
1. Define an abstract data type by its operations and behavioural contract.
2. Distinguish an abstract data type from one concrete implementation.
3. Choose list, stack, queue, set or dictionary based on required operations.
4. Analyze simple time and space costs using input size.
5. Test an implementation against its contract rather than its internal representation.

### 1. Abstract data types
An abstract data type (ADT) describes what operations are available and what they mean, without prescribing the internal representation. A stack supports push, pop and peek with last-in, first-out semantics. A queue supports enqueue and dequeue with first-in, first-out semantics. A set supports membership without duplicates. Multiple data structures can implement the same ADT with different performance trade-offs.

This distinction helps separate program requirements from implementation choices.

### 2. Worked example: stack
```python
class Stack:
    def __init__(self):
        self._items = []

    def push(self, value):
        self._items.append(value)

    def pop(self):
        if not self._items:
            raise IndexError("pop from empty stack")
        return self._items.pop()

    def peek(self):
        if not self._items:
            raise IndexError("peek from empty stack")
        return self._items[-1]

    def is_empty(self):
        return not self._items
```

The list is a concrete implementation; the stack is the ADT. The contract says the most recently pushed item is the next popped item. The empty-stack behaviour is explicitly defined with an exception.

### 3. Complexity reasoning
For a Python list used as a stack, append and pop at the end are amortized O(1). Removing the first element with `pop(0)` is O(n) because later elements must shift. A deque is a better queue implementation because append and popleft are approximately O(1) at either end.

Big-O describes growth as input size increases; it does not tell you exact wall-clock time. Constant factors, memory allocation, cache behaviour and the input distribution also matter.

### 4. Guided practice
1. Implement a queue using `collections.deque`.
2. Write tests for empty queue, one element, several elements and FIFO order.
3. Implement a balanced-bracket checker using a stack.
4. Trace the stack contents for `{[()]}` and for `{[(])}`.
5. Compare list front-removal with deque popleft for increasing input sizes using `timeit`. Record machine and Python version; do not treat one noisy measurement as a universal performance law.

### 5. Independent practice
Design a simple task scheduler with a FIFO queue and a set of completed task IDs. Define operations, duplicate handling and empty behaviour. Provide tests and a short complexity table for enqueue, dequeue, membership and completion marking. Explain why the chosen structures fit the required operations.

### 6. Knowledge check
1. What does an ADT specify?  
   **Answer:** The operations and their semantics, not a particular internal representation.
2. What ordering does a stack use?  
   **Answer:** Last-in, first-out.
3. What ordering does a queue use?  
   **Answer:** First-in, first-out.
4. Why is `list.pop(0)` generally costly?  
   **Answer:** Remaining elements need to shift to fill the gap.
5. Does Big-O give exact runtime in seconds?  
   **Answer:** No. It describes asymptotic growth and ignores many constant and hardware factors.

### 7. Mastery evidence
Submit stack and queue implementations, balanced-bracket checker, unit tests, a complexity table and a short data-structure choice rationale. Tests must verify behaviour, not inspect private list contents.

### 8. References
- Python tutorial, *Data Structures*: https://docs.python.org/3/tutorial/datastructures.html — free official tutorial.
- Python documentation, `collections.deque`: https://docs.python.org/3/library/collections.html#collections.deque — free standard-library reference.
- Open Data Structures: https://opendatastructures.org/ — free open textbook.
- MIT OpenCourseWare, Introduction to Algorithms: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — free course materials; check the syllabus and lecture coverage.

## Day 17: Calculus I for computing — functions, limits and continuity

**Study time:** 110–140 minutes  
**Prerequisites:** Algebra, functions, graph interpretation, inequalities and basic coordinate geometry.  
**Tools:** Paper or a mathematical notebook, calculator or Python for numerical checks, and a graphing tool such as Desmos (optional).

### Learning outcomes
1. Define a function, domain, range and limit using precise notation.
2. Estimate a limit numerically and interpret it graphically.
3. Distinguish a function value from a limiting value.
4. Explain continuity at a point using the three required conditions.
5. Apply limits to reason about rates, numerical stability and algorithmic behaviour.

### 1. Functions as models
A function assigns each input in its domain exactly one output. For a function `f(x)`, the domain is the set of allowed inputs and the range is the set of outputs produced. A formula alone does not fully define a function unless its domain is understood.

For example, `f(x) = 1/x` is not defined at x = 0. A graph may show a curve approaching a vertical asymptote, but the function has no value at that input.

### 2. What a limit means
The notation `lim(x→a) f(x) = L` means that values of f(x) can be made arbitrarily close to L by taking x sufficiently close to a (but not necessarily equal to a). A limit describes nearby behaviour. It does not automatically equal f(a), and f(a) may be undefined.

### 3. Worked example: a removable discontinuity
For x ≠ 1, define:

`f(x) = (x² − 1)/(x − 1)`

Factor the numerator:
`x² − 1 = (x − 1)(x + 1)`.

For x ≠ 1, simplify:
`f(x) = x + 1`.

As x approaches 1, f(x) approaches 2. Thus the limit is 2 even though the original expression is undefined at x = 1. If we separately define f(1) = 2, the resulting function is continuous at 1. If we define f(1) = 5, the limit remains 2 but the function is not continuous there.

### 4. Numerical investigation
Evaluate the expression for x = 0.9, 0.99, 1.01 and 1.1. Compare the original expression with the simplified expression. Explain why floating-point arithmetic may produce small rounding differences and why direct substitution into the original expression at x = 1 causes division by zero.

A numerical table supports intuition but does not prove a limit. Mathematical proof requires a valid argument using the definition or established limit laws.

### 5. Continuity
A function is continuous at x = a when:
1. f(a) is defined;
2. the limit as x approaches a exists;
3. the limit equals f(a).

All three conditions matter. A graph with a hole fails the first condition; a jump fails the second; a point defined at a different height fails the third.

### 6. Guided practice
1. Find the domain of `g(x) = sqrt(x − 2)`.
2. Evaluate `lim(x→3) (x² − 9)/(x − 3)` by factoring.
3. Explain whether the limit and function value are the same at x = 3 for the simplified extension.
4. Sketch a function with a jump discontinuity and identify which continuity condition fails.
5. Use a graphing tool to inspect `sin(x)/x` near zero. State the known limit and distinguish the graph evidence from the proof.

### 7. Independent practice
Create a one-page mathematical note with three examples:
- a continuous function;
- a removable discontinuity;
- a jump or infinite discontinuity.

For each, state the domain, function value at the point (if defined), left-hand limit, right-hand limit and continuity conclusion. Include one computing example, such as a ratio that becomes numerically unstable near a particular input.

### 8. Knowledge check
1. Must x equal a for a limit to be evaluated?  
   **Answer:** No. A limit concerns values near a, not necessarily the value at a.
2. Can a limit exist when f(a) is undefined?  
   **Answer:** Yes, as in a removable discontinuity.
3. What are the three continuity conditions?  
   **Answer:** f(a) exists, the limit exists, and the limit equals f(a).
4. Does a numerical table prove a limit?  
   **Answer:** No. It provides evidence and intuition, not a mathematical proof.
5. What does the domain describe?  
   **Answer:** The allowed inputs for which the function is defined.

### 9. Mastery evidence
Submit the worked limit derivations, numerical table, three continuity sketches and a written explanation distinguishing function value, limit and continuity. Show each algebraic step and state all domain restrictions.

### 10. References
- OpenStax, *Calculus Volume 1*, Chapter 2 (Limits): https://openstax.org/details/books/calculus-volume-1 — free online textbook; check the book's CC BY licence details for reuse.
- Paul’s Online Math Notes, Calculus I: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx — free instructional notes.
- MIT OpenCourseWare, Single Variable Calculus: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ — free course materials.
- Python documentation, floating-point arithmetic: https://docs.python.org/3/tutorial/floatingpoint.html — free technical reference for numerical limitations.

## Day 18: Derivatives, rates of change and optimization

**Study time:** 110–140 minutes  
**Prerequisites:** Day 17 limits, algebraic manipulation, coordinate geometry and basic function graphs.  
**Tools:** Paper or math notebook, calculator/Python and optional graphing tool.

### Learning outcomes
1. Interpret a derivative as an instantaneous rate of change and tangent slope.
2. Calculate simple derivatives using the power, sum and constant-multiple rules.
3. Use the product and chain rules in introductory examples.
4. Identify critical points and use derivative signs to classify local extrema.
5. Formulate a simple optimization problem with a domain and verify that the candidate is meaningful.

### 1. From average to instantaneous change
For a function f, the average rate of change from x to x+h is:

`[f(x+h) − f(x)] / h`.

The derivative is the limit of this average rate as h approaches zero, when the limit exists:

`f'(x) = lim(h→0) [f(x+h) − f(x)] / h`.

Geometrically, it is the slope of the tangent line at x. In an applied setting, it may represent speed, marginal cost or sensitivity.

### 2. Worked example from first principles
Let f(x) = x². Then:

`[f(x+h) − f(x)] / h = [(x+h)² − x²]/h`

Expand:
`= [x² + 2xh + h² − x²]/h`

Simplify for h ≠ 0:
`= 2x + h`.

Take the limit as h approaches zero:
`f'(x) = 2x`.

At x = 3, the instantaneous slope is 6. The derivative is a new function describing the slope at each input.

### 3. Basic derivative rules
For differentiable functions:
- constant: derivative of c is 0;
- power: derivative of xⁿ is n xⁿ⁻¹;
- constant multiple: derivative of c f is c f';
- sum: derivative of f+g is f'+g';
- product: (fg)' = f'g + fg';
- chain: derivative of f(g(x)) is f'(g(x))g'(x).

The chain rule is especially important in computing because nested transformations are common. Practice identifying the outer and inner functions before differentiating.

### 4. Worked example: a simple optimization
A rectangle has perimeter 20 units. Let width be x and length be 10 − x. Its area is:

`A(x) = x(10 − x) = 10x − x²`, with 0 < x < 10.

Differentiate:
`A'(x) = 10 − 2x`.

Set the derivative to zero:
`10 − 2x = 0`, so x = 5.

The second derivative is `A''(x) = −2`, which is negative, so the stationary point is a local maximum. The rectangle is 5 by 5 and has area 25 square units. The domain matters: widths outside 0–10 are not physically valid.

### 5. Guided practice
1. Differentiate `f(x)=3x⁴−2x²+7`.
2. Find the derivative of `g(x)=(2x+1)³` using the chain rule.
3. Find the slope of `x²+3x` at x = 2.
4. A quantity has cost `C(q)=q²+4q+20`. Find marginal cost and evaluate it at q = 5.
5. For `A(x)=12x−x²`, find the stationary point and classify it.
6. Explain why checking the domain and endpoints is important in a constrained optimization problem.

### 6. Independent practice
A rectangular enclosure uses 40 metres of fencing for three sides, with a wall forming the fourth side. Let x be the width perpendicular to the wall. Express area as a function of x, state the feasible domain, differentiate, find the maximum and verify the result using a graph or numerical table. Submit the algebraic derivation and a short interpretation of the units.

### 7. Knowledge check
1. What does a derivative represent?  
   **Answer:** An instantaneous rate of change; geometrically, the tangent slope where the derivative exists.
2. What is the derivative of x⁵?  
   **Answer:** 5x⁴.
3. When is the chain rule used?  
   **Answer:** When differentiating a composition of functions.
4. Does a zero derivative always mean a maximum?  
   **Answer:** No. It may be a minimum, a stationary inflection or another critical situation.
5. Why must an optimization problem state its domain?  
   **Answer:** It defines feasible inputs and determines whether a stationary point is valid or whether an endpoint may be optimal.

### 8. Mastery evidence
Submit derivatives with intermediate steps, one optimization model with a domain, derivative-sign or second-derivative analysis, and a numerical/graphical check. Explain the meaning and units of the derivative in one applied example.

### 9. References
- OpenStax, *Calculus Volume 1*, Chapter 3 (Derivatives): https://openstax.org/details/books/calculus-volume-1 — free online textbook; verify CC BY reuse terms.
- Paul’s Online Math Notes, Derivatives: https://tutorial.math.lamar.edu/Classes/CalcI/CalcI.aspx — free instructional notes.
- MIT OpenCourseWare, Single Variable Calculus: https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ — free course materials.
- Khan Academy, Differential Calculus: https://www.khanacademy.org/math/differential-calculus — free learning materials; account may be useful for tracking.

## Day 19: Discrete structures and digital logic synthesis

**Study time:** 110–140 minutes  
**Prerequisites:** Boolean algebra, truth tables, sets, functions, binary numbers and basic algebra.  
**Tools:** Paper, logic simulator such as Logisim Evolution (optional), and a Python truth-table checker.

### Learning outcomes
1. Represent Boolean functions with expressions and truth tables.
2. Apply identity, complement, absorption and De Morgan's laws.
3. Convert a truth table into a sum-of-products expression.
4. Simplify a Boolean expression and verify equivalence exhaustively for a small number of inputs.
5. Map a Boolean expression to AND, OR and NOT gates and estimate gate count.

### 1. Boolean functions and combinational logic
A Boolean variable has one of two values: false/true or 0/1. A Boolean function maps one or more Boolean inputs to one Boolean output. A combinational circuit implements such a function using logic gates; its output depends on the current inputs, not stored state.

Digital design begins with a precise truth table. The table defines the desired behaviour before choosing a circuit implementation.

### 2. Core identities
Useful identities include:
- identity: A AND 1 = A; A OR 0 = A;
- domination: A AND 0 = 0; A OR 1 = 1;
- complement: A AND NOT A = 0; A OR NOT A = 1;
- idempotence: A AND A = A; A OR A = A;
- absorption: A OR (A AND B) = A;
- De Morgan: NOT(A AND B) = NOT A OR NOT B.

Parentheses matter. AND and OR are different operations and should not be treated as ordinary arithmetic multiplication and addition without clearly stating the Boolean algebra context.

### 3. Worked example: derive a function from a truth table
Suppose output F is 1 when exactly one of A and B is 1:

| A | B | F |
|---:|---:|---:|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 0 |

The sum-of-products form takes one minterm for each row where F=1:
`F = (NOT A AND B) OR (A AND NOT B)`.

This is XOR. Verify:
- A=0, B=1: first term is 1, so F=1;
- A=1, B=0: second term is 1, so F=1;
- equal inputs: both terms are 0, so F=0.

### 4. Simplification and equivalence
A simplified expression may use fewer gates or less depth. Simplification is not just visual tidiness: hardware cost, propagation delay, fan-out and technology mapping matter. For small functions, exhaustive truth-table evaluation is an effective correctness check. For larger systems, use formal equivalence tools or systematic methods such as Karnaugh maps and Boolean minimization.

### 5. Guided lab
1. Write a Python function for a three-input Boolean expression.
2. Enumerate all eight input combinations with `itertools.product`.
3. Compare two candidate expressions for equivalence.
4. Build the XOR example in a logic simulator using AND, OR and NOT gates.
5. Replace the network with an XOR gate and compare gate count and logical depth.
6. Test all four input combinations and record the outputs.

### 6. Independent practice
Design a simple two-bit access-control function:
- inputs A and B represent two independent permission bits;
- output should be 1 if at least one permission bit is set, except when a separate inhibit input I is 1;
- define the full truth table for A, B and I;
- derive a sum-of-products expression;
- simplify it using Boolean identities;
- implement and verify the circuit.

State the intended meaning of every input. Do not claim a hardware security property merely because a Boolean circuit implements the table; real access-control systems need a correct threat model and system-level design.

### 7. Knowledge check
1. What does a truth table specify?  
   **Answer:** The output of a Boolean function for every possible input combination.
2. What does De Morgan's law say for NOT(A AND B)?  
   **Answer:** NOT A OR NOT B.
3. What is a minterm?  
   **Answer:** An AND term containing each input variable in either complemented or uncomplemented form, corresponding to one truth-table row.
4. Why verify equivalent expressions?  
   **Answer:** To ensure simplification has not changed the specified function.
5. Does fewer gates always mean a faster circuit?  
   **Answer:** Not necessarily; gate delay, depth, fan-out and physical implementation also matter.

### 8. Mastery evidence
Submit the complete truth table, derivation, simplified expression, Python equivalence test and circuit diagram. Include a table comparing gate count and logic depth for the two implementations and explain why these are only simplified cost measures.

### 9. References
- Mano and Ciletti, *Digital Design* — textbook; paid access may apply.
- All About Circuits, Digital Textbook: https://www.allaboutcircuits.com/textbook/digital/ — free online instructional material; check reuse terms.
- Logisim Evolution: https://github.com/logisim-evolution/logisim-evolution — open-source logic simulator; inspect its licence before redistribution.
- Python documentation, `itertools.product`: https://docs.python.org/3/library/itertools.html#itertools.product — free official reference.
- Neso Academy, Digital Electronics: https://www.youtube.com/@nesoacademy — free videos; supplement with worked problem solving.

## Day 20: Integrated Year 1 capstone — a tested data summariser and NAND logic design

**Study time:** 3–4 hours, which may be split across several sessions.  
**Prerequisites:** Python functions, collections, iteration, exceptions, pytest basics, classes/composition, Boolean algebra, binary representation and truth tables (Days 1–19).  
**Tools:** Python 3.11+, pytest, a text editor or browser Python environment, paper, and Logisim Evolution or another logic simulator. The software task and digital-logic task are separate deliverables; do not pretend a Python simulation is a physical CPU.

## Learning outcomes
By the end of this capstone, you will deliver a tested Python data-processing program and a verified combinational logic design. You will demonstrate requirements analysis, decomposition, defensive input validation, automated testing, truth-table derivation and reproducible technical communication.

### 1. The engineering problem

A small learning centre receives assessment records. Staff need a reproducible summary showing the number of valid records, the mean score, the highest score and the number of learners who meet a pass threshold. A second requirement is to design a simple hardware-style permission circuit that enables an output only when at least one permission input is active and an inhibit input is inactive.

These tasks bring together two different ways of specifying computation:

- **Software:** define data, algorithms, interfaces, error behaviour and tests.
- **Digital logic:** define inputs and outputs with a truth table, derive a Boolean expression, and verify the circuit for every input combination.

The common engineering discipline is the same: specify behaviour before implementation, make assumptions explicit, and test edge cases.

### 2. Capstone outcomes and acceptance criteria

By the end, you should be able to:

1. Design a small Python program with clear functions and a cohesive data model.
2. Process a collection using iteration and aggregation without mutating the input accidentally.
3. reject malformed records with useful errors rather than silently calculating misleading results.
4. Write deterministic unit tests for normal cases, boundaries and invalid input.
5. derive a three-input Boolean function from a written requirement and truth table.
6. simplify and implement the function, then verify all eight possible input combinations.
7. document assumptions, limitations, test evidence and reproducible run instructions.

**Software acceptance criteria:** valid scores are numeric, finite and between 0 and 100 inclusive; the input collection is not modified; an empty collection is rejected with a clear exception; the mean is calculated from valid records; the pass threshold is configurable; output ordering and rounding are documented.

**Logic acceptance criteria:** let A and B be permission bits and I be an inhibit bit. The output F is 1 exactly when at least one permission bit is 1 and inhibit is 0. The circuit must match the truth table for all eight rows.

### 3. Plan the data model before coding

A record contains a learner identifier and a score. A simple representation is a dictionary:

`{"learner_id": "L-001", "score": 78.5}`

The identifier is a string because it is a label, not a quantity. The score is a number because arithmetic is required. Do not use the learner's name or other personal information in a public demonstration dataset.

Define the behaviour of the summariser:

- input: an iterable of record mappings and a pass mark;
- validation: every record has a non-empty learner identifier and a finite numeric score in the inclusive interval [0, 100];
- output: a new summary mapping containing count, mean, minimum, maximum and pass count;
- failure: raise `ValueError` for an empty dataset or invalid score and `KeyError` for a missing required field.

A deliberate limitation: this small program does not persist records, authenticate users, handle concurrent updates or provide a production-grade privacy model. It is a local educational exercise.

### 4. Worked example A — calculate an aggregate by hand

Consider scores 60, 75 and 90, with a pass mark of 70.

1. Count: there are 3 scores.
2. Sum: 60 + 75 + 90 = 225.
3. Mean: 225 / 3 = 75.
4. Minimum: 60.
5. Maximum: 90.
6. Pass count: 75 and 90 meet or exceed 70, so the count is 2.

The result is count = 3, mean = 75, minimum = 60, maximum = 90, pass_count = 2. Notice that the pass mark affects pass_count but does not change the mean.

### 5. Worked example B — implement the algorithm

Create `summariser.py`:

```python
from math import isfinite
from collections.abc import Iterable, Mapping

def summarise(records: Iterable[Mapping], pass_mark: float = 50.0) -> dict:
    if not isinstance(pass_mark, (int, float)) or not isfinite(pass_mark):
        raise ValueError("pass_mark must be a finite number")
    if not 0 <= pass_mark <= 100:
        raise ValueError("pass_mark must be between 0 and 100")

    scores = []
    for index, record in enumerate(records):
        if "learner_id" not in record:
            raise KeyError(f"record {index} is missing learner_id")
        if not str(record["learner_id"]).strip():
            raise ValueError(f"record {index} has an empty learner_id")
        if "score" not in record:
            raise KeyError(f"record {index} is missing score")

        score = record["score"]
        if isinstance(score, bool) or not isinstance(score, (int, float)):
            raise ValueError(f"record {index} score must be numeric")
        if not isfinite(score) or not 0 <= score <= 100:
            raise ValueError(f"record {index} score must be finite and in [0, 100]")
        scores.append(float(score))

    if not scores:
        raise ValueError("at least one assessment record is required")

    return {
        "count": len(scores),
        "mean": sum(scores) / len(scores),
        "minimum": min(scores),
        "maximum": max(scores),
        "pass_count": sum(score >= pass_mark for score in scores),
    }
```

Trace the loop for the three-score example. Each iteration validates one record and appends one numeric score. The final aggregate operations each traverse the scores list; this is still linear time overall because the number of passes is a fixed constant. The time complexity is O(n), and the additional space complexity is O(n) because the implementation stores the validated scores. A streaming version could reduce extra space to O(1), but would need to maintain count, sum, minimum, maximum and pass count as it iterates.

The function deliberately rejects booleans even though Python treats `bool` as a subclass of `int`. A value of `True` should not silently become a score of 1.

### 6. Guided practice — test the behaviour

Create `test_summariser.py`:

```python
import pytest
from summariser import summarise

def test_summary_for_three_records():
    records = [
        {"learner_id": "L-1", "score": 60},
        {"learner_id": "L-2", "score": 75},
        {"learner_id": "L-3", "score": 90},
    ]
    result = summarise(records, pass_mark=70)
    assert result == {
        "count": 3, "mean": 75.0, "minimum": 60.0,
        "maximum": 90.0, "pass_count": 2,
    }

def test_input_is_not_modified():
    records = [{"learner_id": "L-1", "score": 80}]
    before = [record.copy() for record in records]
    summarise(records)
    assert records == before

def test_empty_input_is_rejected():
    with pytest.raises(ValueError, match="at least one"):
        summarise([])

@pytest.mark.parametrize("score", [-1, 101, float("nan"), float("inf"), True, "80"])
def test_invalid_scores_are_rejected(score):
    with pytest.raises(ValueError):
        summarise([{"learner_id": "L-1", "score": score}])
```

Run `python -m pytest -q`. If pytest is not installed, install it in a virtual environment using `python -m pip install pytest`. Do not install packages globally on a shared or managed machine without permission.

**Progressive hints if a test fails:**
1. Read the first failing assertion; do not change several functions at once.
2. Check whether the input is being mutated or whether the result uses the wrong key.
3. For a boundary failure, inspect the inclusive comparisons at 0 and 100.
4. For a NaN failure, remember that NaN does not behave like an ordinary finite number; use `math.isfinite`.
5. Re-run the full suite after the smallest correction.

### 7. Independent practice — software challenges

- **Introductory:** add a `median` field. Sort a copy of the score list, not the caller's list. Explain the even- and odd-length cases.
- **Intermediate:** accept a generator expression as input and show that your function consumes it only once. Explain why an iterable is not necessarily a reusable collection.
- **Challenge:** implement a streaming summariser that uses O(1) auxiliary space. Add a variance or standard-deviation measure and state whether you calculate population or sample variance. Test a one-record dataset and avoid division by zero.
- **Design review:** explain when a dataclass would be clearer than dictionaries and when a custom iterator or generator would be useful.

### 8. Digital logic — derive the permission circuit

The requirement is: output is enabled if A or B is active, unless I is active. The Boolean expression is:

`F = (A OR B) AND NOT I`

Construct the complete truth table:

| A | B | I | F |
|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 0 |
| 0 | 1 | 0 | 1 |
| 0 | 1 | 1 | 0 |
| 1 | 0 | 0 | 1 |
| 1 | 0 | 1 | 0 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 0 |

The sum-of-products expression from the rows where F=1 is:

`F = (NOT A AND B AND NOT I) OR (A AND NOT B AND NOT I) OR (A AND B AND NOT I)`

Factor the common term `NOT I`:

`F = NOT I AND ((NOT A AND B) OR (A AND NOT B) OR (A AND B))`

The bracketed expression is equivalent to `A OR B`, so the simplified result is the original expression. Verify the simplification with a truth table rather than relying only on visual intuition.

**Guided simulator lab:**
1. Place two-input OR, one-input NOT and two-input AND gates.
2. Connect A and B to OR; connect I to NOT; connect both outputs to AND.
3. Add three input switches and one output indicator.
4. Exercise all eight rows in the table and record the output.
5. Build the unfactored sum-of-products circuit if time permits; compare gate count and logical depth.
6. Save a screenshot or native circuit file and label the inputs.

### 9. Knowledge check with explanations

1. **Why validate a score before aggregation?**  
   **Correct answer:** Invalid values can make a mathematically correct aggregation meaningless. For example, a score of 140 or NaN should not be silently accepted. Validation makes the input contract explicit.

2. **Why does the function reject `True` as a score?**  
   **Correct answer:** Python's `bool` is a subclass of `int`, but a Boolean flag is not a meaningful assessment score. The explicit type guard prevents this surprising coercion.

3. **What is the time complexity of the provided implementation?**  
   **Correct answer:** O(n). It performs a fixed number of linear passes over n records. A fixed number of O(n) passes remains O(n).

4. **Why is a generator useful for a large input?**  
   **Correct answer:** It can produce records lazily without storing the entire source collection. The current implementation still stores validated scores, so it is not yet O(1) space; the streaming challenge removes that list.

5. **What does the inhibit input do in the logic circuit?**  
   **Correct answer:** When I=1, NOT I=0, so the AND gate forces F=0 regardless of A and B.

6. **How many input combinations must be checked for three Boolean inputs?**  
   **Correct answer:** (2^3=8). Every input bit has two possible values, so exhaustive checking is practical.

7. **Does passing unit tests prove a program is free of defects?**  
   **Correct answer:** No. Tests provide evidence for specified cases. Unspecified behaviours, incorrect requirements and untested edge cases may still contain defects.

**Retry and remediation:** For any missed item, write the relevant rule in your own words, create a new example not shown above, and answer the question again without looking at the solution. Then add a test or truth-table row that would catch the misconception.

### 10. Final portfolio and assessment rubric

Submit:
- source code and tests;
- a README with Python version, setup, run and test commands;
- sample input and output using synthetic learner IDs;
- a short complexity analysis;
- the full truth table, simplified expression and simulator file or labelled circuit image;
- a reflection describing one bug, how you isolated it and what evidence shows the fix works.

| Criterion | Weight | Evidence |
|---|---:|---|
| Correctness and edge-case handling | 30% | Program output and passing tests |
| Reasoning and algorithm analysis | 20% | Trace, complexity and design explanation |
| Verification | 20% | Test suite and all eight circuit cases |
| Design quality | 15% | Clear interfaces, validation and circuit structure |
| Documentation and reflection | 15% | Reproducible README and engineering reflection |

A suggested pass threshold is 70%, with no critical correctness or integrity failure. A learner who misses the threshold should revise the failed criterion and resubmit the relevant evidence; a single aggregate score must not hide a serious safety, data-integrity or correctness problem.

### 11. Reflection and next steps

Answer in your own words:
- Which assumption in your program would be most dangerous if it were wrong?
- What is the difference between evidence that a program ran and evidence that it behaved correctly?
- Which part of the digital-logic design was easiest to get wrong, and how did exhaustive testing help?
- What would need to change before this software could safely process real student records?

### 12. References and access notes

- Python documentation, *Data model* and *Built-in types*: https://docs.python.org/3/reference/datamodel.html and https://docs.python.org/3/library/stdtypes.html — free official documentation; documentation is not automatically a blanket licence to republish.
- Python documentation, *math.isfinite*: https://docs.python.org/3/library/math.html#math.isfinite — free official API reference.
- pytest documentation, *Getting started* and *Parametrizing fixtures and test functions*: https://docs.pytest.org/en/stable/getting-started.html and https://docs.pytest.org/en/stable/how-to/parametrize.html — free documentation; pytest is open-source (MIT licence).
- OpenStax, *Calculus Volume 1*, Chapter 3 (for the Year 1 calculus review): https://openstax.org/details/books/calculus-volume-1 — free-to-read; verify the book's stated CC BY licence and attribution requirements before adapting content.
- All About Circuits, *Digital Circuits*: https://www.allaboutcircuits.com/textbook/digital/ — free-to-read instructional material; check the site's reuse terms before copying.
- Logisim Evolution source repository and licence: https://github.com/logisim-evolution/logisim-evolution — open-source simulator; check the current release and licence before redistribution.
- Nand2Tetris, *The Elements of Computing Systems* and course materials: https://www.nand2tetris.org/ — course resources are available online; verify the current access and reuse terms for each item.

**Integrity and privacy:** use synthetic records only. Do not upload real learner data to a public notebook or third-party coding service. Cite external code and explain any AI assistance. This exercise is not a production student-records system or a professional hardware safety certification.

## Year 1 assessment plan
- **Weekly formative checks:** short recall questions and code tracing after every five lessons.
- **Practical portfolio:** Python scripts, pytest tests, iterator/generator implementation, OOP model, discrete-math workings and NAND circuit diagrams/simulator files.
- **Final capstone:** command-line data summarizer plus a separate combinational-logic build.
- **Rubric:** correctness 30%; conceptual reasoning 20%; testing/evidence 20%; design 15%; documentation and oral explanation 15%.

## Prerequisite and resource notes
Start with basic computer use and arithmetic. Calculus and discrete mathematics should be taught alongside programming, not treated as prerequisites for writing the first Python programs. The named resources in the source curriculum include Harvard CS50P, MIT 6.100L, Kenneth Rosen's Discrete Mathematics and Nand2Tetris. Check each course's current edition, access and licensing before relying on a specific version.

**Academic integrity and safety:** cite borrowed code and datasets. AI can assist with explanations and boilerplate, but you must understand, test and defend the core logic. This curriculum blueprint is not medical or legal advice or professional engineering safety certification.
