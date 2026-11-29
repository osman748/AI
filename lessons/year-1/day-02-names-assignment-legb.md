# Year 1 — Day 2: Names, assignment and LEGB scope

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
