# Year 2 — Object-Oriented Architecture & Low-Level Memory Models

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


**Teaching sequence:** 20 instructional days, aligned to the supplied October 2026 curriculum. The source PDF defines the scope; lesson explanations, labs and assessments below are teaching expansions. Verify local tool availability and never submit private or unauthorized network captures.

## Learning outcomes
Explain JVM execution and object behavior; analyze tree complexity; implement balanced-tree concepts; manage C memory safely; diagnose memory errors; design PostgreSQL schemas and transactions.

## Required entry bridges — complete before the relevant lessons

The Year 1 Nova computing sequence teaches Python, logic and digital systems, not Java or C syntax. The original prerequisites for Year 2 Day 1 and Day 11 therefore assumed knowledge that the preceding Nova year did not explicitly teach. Complete the following short bridges first; they are prerequisite preparation, not additional numbered curriculum days.

### Bridge A — Java syntax and command-line essentials (before Day 1)

**Target time:** 2–3 hours. **Tools:** JDK 17+ and a text editor, or a browser Java runner.

You should be able to declare variables using `int`, `double` and `String`; write an `if/else`; use a `for` loop; declare and call a method with parameters and a return value; create a class and an object; read compiler errors; and compile/run a small program from the command line.

Worked mini-example:

```java
public class BridgeJava {
    static int rectangleArea(int width, int height) {
        if (width < 0 || height < 0) {
            throw new IllegalArgumentException("Dimensions must be non-negative");
        }
        return width * height;
    }

    public static void main(String[] args) {
        System.out.println(rectangleArea(4, 6)); // 24
    }
}
```

Compile with `javac BridgeJava.java` and run with `java BridgeJava`. Change one dimension to zero, then try a negative dimension and explain the exception. Before Day 1, submit a short trace identifying the method parameters, local variables, return value and output.

Free preparation: [Dev.java — Learn Java](https://dev.java/learn/) and [Java Language Specification, Java SE 17](https://docs.oracle.com/javase/specs/jls/se17/html/). Use the tutorial for learning and the specification to resolve exact language rules.

### Bridge B — C syntax and safe compilation essentials (before Day 11)

**Target time:** 3–4 hours. **Tools:** GCC or Clang; an online C compiler is acceptable for the first exercises.

You should be able to write a `main` function; include standard headers; declare and initialise integer variables; use arithmetic and comparisons; write `if/else` and loops; declare and call a function; pass arguments; return a value; use a fixed-size array; print values with correctly matched format specifiers; and compile with warnings.

Worked mini-example:

```c
#include <stdio.h>

int rectangle_area(int width, int height) {
    if (width < 0 || height < 0) {
        return -1; /* bridge example: -1 signals invalid input */
    }
    return width * height;
}

int main(void) {
    int width = 4;
    int height = 6;
    int area = rectangle_area(width, height);
    printf("Area: %d\n", area);
    return 0;
}
```

Compile with `cc -std=c17 -Wall -Wextra -Wpedantic -Wconversion bridge.c -o bridge` and run `./bridge`. Expected output:

```text
Area: 24
```

The `\n` escape in the `printf` format string emits a line break; the doubled-backslash form would print the characters `\n` instead. Then change the function to accept an array and a separate length; do not assume a C pointer carries its array length. This bridge does not yet teach dynamic allocation or pointer arithmetic—that is covered in Days 12–15.

Free preparation: [Beej's Guide to C Programming](https://beej.us/guide/bgc/) and [GNU C Introduction and Reference](https://www.gnu.org/software/c-intro-and-ref/manual/). Check compiler availability and version; do not treat one compiler's diagnostics as the C standard.

**Bridge readiness check:** compile and run both examples, explain each function call and return, modify the inputs, and submit the source plus actual output. If you cannot complete either bridge, study the linked preparation material before progressing; do not skip directly to JVM internals or C memory tooling.

## Day 1: JVM execution model

**Study time:** 90–120 minutes  
**Prerequisites:** Basic Java syntax, variables, methods and the command line; complete Required entry bridge A above if these are not already secure.  
**Tools:** JDK 17 or later, terminal, text editor, and `javap` (included with the JDK). No paid service is required.

### Learning outcomes
By the end of this lesson, you should be able to:
1. Distinguish the JDK, JVM and Java class-file format.
2. Trace source code through compilation, class loading, verification, linking and execution.
3. Explain what bytecode instructions represent and why bytecode is not native machine code.
4. Use `javac` and `javap -c -v` to inspect a compiled class.
5. Explain, at a high level, how interpretation and just-in-time compilation can both contribute to execution.

### 1. The problem the JVM solves
A compiled native program is commonly built for a particular instruction-set architecture and operating-system ABI. A Java compiler instead translates Java source into a platform-neutral class-file format. A compatible Java Virtual Machine implementation on the target platform loads and executes that bytecode. This is a major portability mechanism, but it does not mean every Java program behaves identically on every machine: native libraries, file paths, encodings, available resources and JVM versions can still matter.

Keep three terms separate:
- **JDK (Java Development Kit):** development tools and a runtime environment, including tools such as `javac` and `javap`.
- **JVM (Java Virtual Machine):** the abstract machine and runtime implementation that loads and executes class files.
- **JRE (Java Runtime Environment):** the runtime components needed to run Java applications. Modern distributions package and name runtime components differently; do not assume every vendor provides a separately downloadable JRE.

### 2. The execution pipeline
A useful mental model is:

1. **Source:** a developer writes `.java` files.
2. **Compilation:** `javac` checks Java language rules and emits `.class` files.
3. **Loading:** a class loader locates class definitions and creates runtime representations.
4. **Verification and linking:** the JVM checks class-file structure and bytecode safety constraints, resolves symbolic references as required, and prepares class state.
5. **Initialization:** static initialization runs when the class is actively initialized.
6. **Execution:** the JVM executes bytecode. Implementations may interpret instructions, compile hot code to native machine code, or use other optimizations.

These are conceptual stages, not a promise that every implementation performs every internal operation in one simple linear pass. Class loading and resolution can be lazy, and JIT compilation is an implementation strategy rather than a Java language guarantee.

### 3. Worked example: compile, run, inspect
Create `ExecutionTrace.java`:

```java
public class ExecutionTrace {
    static int twice(int value) {
        return value * 2;
    }

    public static void main(String[] args) {
        int input = 21;
        int result = twice(input);
        System.out.println("Result: " + result);
    }
}
```

Compile and run:

```sh
javac ExecutionTrace.java
java ExecutionTrace
```

Expected output:

```text
Result: 42
```

Inspect the bytecode:

```sh
javap -c -v ExecutionTrace
```

Find the `main` method and the call to `twice`. You should see instructions that load constants or local variables, invoke a method, store a result and call `println`. The exact offsets, constant-pool indexes and instruction sequence can differ between compiler versions. Explain the operation each instruction performs rather than memorising numeric offsets.

### 4. Understand the method call
When `main` calls `twice(21)`, the JVM's abstract execution model creates a frame for the invoked method. Its local-variable area receives the argument value; the method computes the product and returns an integer. The caller then continues with the returned value. The frame model helps reason about method calls, but do not equate it too literally with a guaranteed physical memory layout in a particular JVM.

### 5. Guided investigation
Work through these prompts in order:
1. Run `java -version` and `javac -version`. Record vendor and version.
2. Compile the example. List the files created and explain why the `.class` file is not a native executable for one CPU.
3. Run `javap -c ExecutionTrace`. Locate the invocation of `twice`.
4. Change the input to 30. Predict the output before running the program.
5. Add a second method that returns the square of its input. Inspect the new method's bytecode.
6. Compile with `javac -g` and compare debug information with a build made without `-g`. Explain what debug metadata is for.

**Hint:** Start by identifying the method boundaries in the disassembly. Then trace values from the caller's local variables into the callee and back through the return instruction.

### 6. Independent practice
Create a class with:
- a method that converts Celsius to Fahrenheit;
- a method that computes a rectangle's area;
- a `main` method that calls both methods with at least two test inputs.

Submit the source, exact compile/run commands, expected and actual output, and a short annotated `javap -c` excerpt. Include one test that would fail if you accidentally used addition instead of multiplication for area.

### 7. Knowledge check
1. Which tool normally translates Java source into class files?  
   **Answer:** `javac`. The JVM executes the resulting class-file bytecode.
2. Is bytecode the same as native CPU machine code?  
   **Answer:** No. Bytecode is defined by the JVM class-file instruction set; a JVM implementation interprets it or compiles it for the host as appropriate.
3. Does the Java language specification require a particular JIT compiler?  
   **Answer:** No. JIT compilation is a common JVM implementation technique, not a required Java-language feature.
4. Why can a Java program still have platform-dependent behaviour?  
   **Answer:** It may depend on native libraries, OS interfaces, file systems, encodings, hardware resources or implementation details beyond the portable language and class-file contract.

**Common misconception:** “Write once, run anywhere” means no environment differences exist. The accurate claim is narrower: compatible JVMs provide a common execution contract for class files, while external dependencies and platform assumptions still need testing.

### 8. Mastery evidence
A satisfactory submission contains a reproducible build, correct output for at least three inputs, a bytecode trace that identifies the method invocation and return, and a paragraph distinguishing the JDK, JVM and class-file format. A successful run alone is not enough; the explanation and trace are part of the evidence.

### 9. References
- Oracle, *The Java Virtual Machine Specification*, Java SE 17, Chapter 2 (The Structure of the JVM) and Chapter 5 (Loading, Linking, and Initializing): https://docs.oracle.com/javase/specs/jvms/se17/html/ — free to read; specification text, not a step-by-step tutorial.
- Oracle, *The Java Language Specification*, Java SE 17, Chapter 12 (Execution): https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html — free to read.
- OpenJDK, `javap` tool documentation: https://docs.oracle.com/en/java/javase/17/docs/specs/man/javap.html — free to read; command reference.
- Dev.java learning material: https://dev.java/learn/ — free learning material; use the relevant language and runtime sections.


## Day 2: Stack frames and method calls

**Study time:** 90–120 minutes  
**Prerequisites:** Day 1's source-to-bytecode pipeline, Java methods, parameters, return values and basic recursion.  
**Tools:** JDK 17+, terminal, editor and `javap`.

### Learning outcomes
You will be able to:
1. Explain a method invocation using the JVM frame model.
2. Distinguish a method's local variables, operand stack and runtime constant-pool references at a conceptual level.
3. Trace nested calls and recursive calls without confusing caller and callee state.
4. Identify a base case and recursive case and predict recursion depth.
5. Diagnose a `StackOverflowError` and distinguish it from heap exhaustion.

### 1. Why a frame model matters
A method call needs a place to keep the method's current execution state. The JVM specification models this with a *frame* associated with each method invocation. A frame contains a local-variable array, an operand stack and a reference to the run-time constant pool of the current class. A frame is created when a method is invoked and discarded when that invocation completes normally or abruptly.

Do not confuse the abstract JVM frame with a fixed-size physical stack record. The JVM specification defines observable execution semantics; a particular runtime may optimise, inline or otherwise represent calls internally.

### 2. Local variables and operand stack
For an instance method, local variable slot 0 conventionally holds `this`; parameter values occupy subsequent local-variable slots according to JVM rules. A static method has no `this` parameter. The operand stack is used by bytecode instructions to hold intermediate values while an expression is evaluated.

Consider:

```java
static int combine(int a, int b) {
    int total = a + b;
    return total * 2;
}
```

At a conceptual level, the method receives two integer parameters, loads them, adds them, stores the sum in a local variable, loads that value, multiplies it by two and returns the result. Use `javap -c -v` to inspect the concrete instruction sequence produced by your compiler. The exact bytecode offsets and constant-pool indexes are not the concept to memorise.

### 3. Worked example: nested calls
Create:

```java
public class FrameTrace {
    static int addOne(int value) {
        return value + 1;
    }

    static int twice(int value) {
        return value * 2;
    }

    static int calculate(int input) {
        int first = addOne(input);
        int second = twice(first);
        return second;
    }

    public static void main(String[] args) {
        System.out.println(calculate(4));
    }
}
```

The expected output is `10`. Trace the calls in this order:
1. `main` invokes `calculate(4)`.
2. `calculate` invokes `addOne(4)`, which returns 5.
3. `calculate` stores 5 in `first` and invokes `twice(5)`.
4. `twice` returns 10.
5. `calculate` returns 10 to `main`, which prints it.

Draw a table with columns **active method**, **argument**, **local result**, and **next action**. Add a row each time execution enters or leaves a method. This prevents a common error: treating a callee's local variable as though it overwrites the caller's local variable with the same name.

### 4. Worked example: recursion and base cases
A recursive method must make progress toward a base case:

```java
static long factorial(int n) {
    if (n < 0) {
        throw new IllegalArgumentException("n must be non-negative");
    }
    if (n <= 1) {
        return 1;
    }
    return n * factorial(n - 1);
}
```

For `factorial(4)`, the calls descend as 4 → 3 → 2 → 1. The base case returns 1. Results then unwind: 2 × 1 = 2; 3 × 2 = 6; 4 × 6 = 24. The call depth is proportional to n for this implementation. Large n can exhaust available call-stack resources even when the mathematical result would fit in a different representation. Here, `long` also overflows for sufficiently large factorials; stack capacity and numeric range are separate limits.

### 5. Guided lab
1. Compile both examples and run them.
2. Use `javap -c -v FrameTrace` and identify the invocation instructions.
3. Add a third nested method call. Update your call trace before executing.
4. Change `factorial(4)` to `factorial(6)`; predict the result and verify it.
5. Add a print statement before and after the recursive call. Explain why the output appears in two phases: descent and unwinding.
6. Deliberately remove the base case in a separate test method. Run it only with a small input and observe the resulting error. Restore the base case immediately.

**Safety note:** Do not run an unbounded recursive method on a shared or production process. Use a disposable local process and a small input.

### 6. Independent practice
Implement:
- a recursive sum from 1 through n;
- an iterative version of the same computation;
- a method that calculates the maximum recursion depth reached for a controlled input.

For each, test n = 0, 1, 5 and a larger value appropriate for your environment. State the time complexity, auxiliary space complexity and the input constraints. Do not claim that recursion is always slower or always clearer; justify the choice for this problem.

### 7. Knowledge check
1. What three major components are represented in a JVM frame?  
   **Answer:** Local-variable array, operand stack and a reference to the current class's run-time constant pool.
2. Does a recursive call overwrite the caller's local variables?  
   **Answer:** No. Each active invocation has its own frame and local execution state.
3. Why does a recursive method need a base case?  
   **Answer:** It defines a terminating condition; without progress toward it, calls may continue until resources are exhausted.
4. Is `StackOverflowError` the same as integer overflow?  
   **Answer:** No. Stack overflow concerns call-stack capacity; integer overflow concerns a numeric type's representable range.
5. Does the JVM specification require a specific physical stack-frame byte layout?  
   **Answer:** No. It specifies the abstract frame semantics, while implementations may optimise representation.

### 8. Mastery evidence
Submit the source code, outputs, a call-frame trace for the nested example, a recursion descent/unwind trace, and a comparison of recursive and iterative solutions. Your explanation must identify the base case, progress measure, time complexity and auxiliary-space implications.

### 9. References
- Oracle, *Java Virtual Machine Specification*, Java SE 17, §2.6 (Frames): https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.6 — free specification text.
- Oracle, *Java Virtual Machine Specification*, §2.5.2 (Java Virtual Machine Stacks): https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.5.2 — free specification text.
- Oracle, *Java Language Specification*, §15.12 (Method Invocation Expressions): https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12 — free specification text.
- Dev.java, *Methods*: https://dev.java/learn/language/oop/classes-objects/defining-methods — free learning material; pair it with the JVM specification for runtime semantics.


## Day 3: Heap objects and references

**Study time:** 90–120 minutes  
**Prerequisites:** Java variables, classes, fields, constructors, method calls and the JVM frame model.  
**Tools:** JDK 17+, editor, terminal and (optionally) Java Object Layout or a heap visualizer.

### Learning outcomes
1. Distinguish a reference variable from the object it may refer to.
2. Explain object identity, aliasing, field mutation and `null`.
3. Draw a heap object graph for a small Java program.
4. Predict how two references to the same object observe a mutation.
5. Explain reachability and why garbage collection is not a substitute for resource management.

### 1. Variables, references and objects
A Java variable of a class type holds a reference value, not the complete object. An object has identity and state. A reference can identify an object, or it can be `null`. Two different variables can hold references to the same object; this is called aliasing. Changing the object's mutable state through one alias is visible when the object is later read through another alias.

The Java language specification describes reference values and object creation; the JVM specification describes runtime structures. Avoid overclaiming that a reference is always a raw memory address. The language does not require a particular object layout or pointer representation.

### 2. Worked example: aliasing
```java
class Counter {
    int value;
}

public class Aliasing {
    public static void main(String[] args) {
        Counter first = new Counter();
        first.value = 3;

        Counter second = first;
        second.value = 9;

        System.out.println(first.value);
        System.out.println(first == second);
    }
}
```

Expected output:
```text
9
true
```

Reasoning:
1. `new Counter()` creates one object and returns a reference to it.
2. `first` stores that reference.
3. Assigning `first` to `second` copies the reference value; it does not clone the object.
4. Both variables now refer to the same object.
5. The mutation through `second` changes the one object's `value` field, so reading through `first` produces 9.
6. For reference operands, `==` tests whether the references identify the same object, not whether two distinct objects have equal field values.

### 3. Distinguish identity from equality
Consider two separate `Counter` instances whose `value` fields are both 9. They may contain equivalent state while still being different objects. The `==` operator tests reference identity. A class may implement `equals` to define logical equality, but the default `Object.equals` behaviour is identity-based. When overriding `equals`, also implement `hashCode` consistently.

### 4. Worked example: null and defensive checks
```java
static int readValue(Counter counter) {
    if (counter == null) {
        throw new IllegalArgumentException("counter is required");
    }
    return counter.value;
}
```

The check makes the method's precondition explicit. Without it, dereferencing a null reference causes a `NullPointerException`. A null check does not make every input valid: the object may still contain an out-of-range value or violate a business invariant. Validate the actual contract, not merely the reference.

### 5. Heap graph exercise
Draw boxes for objects and arrows for references. For the aliasing program, draw two variable labels pointing to one Counter object. Then change the program to create a second object and assign its field the same value. Draw the two-object graph and predict:
- the result of `first == second`;
- the result of comparing their field values;
- what changes when one field is mutated.

Use a table of **statement**, **reference bindings**, **object state** and **predicted output**. This is a more reliable method than guessing based on variable names.

### 6. Guided lab
1. Create two `Student` objects with the same name and identifier.
2. Compare them with `==`; then implement a considered `equals` method and compare again.
3. Add both objects to a `HashSet`. If equality is value-based, implement `hashCode` consistently and test membership.
4. Create a third reference that points to the first object, mutate through the third reference and observe through the first.
5. Assign one reference to `null`. Explain why the other alias still keeps the object reachable.
6. Remove every strong reference to a test object and explain why garbage collection timing is not deterministic and should not be used as a correctness signal.

### 7. Independent practice
Implement a small mutable `ShoppingCart` class. Demonstrate:
- two references aliasing the same cart;
- two independent carts with equal item contents;
- a safe method that rejects a null item;
- a value-based equality decision, or a reason the cart should retain identity semantics.

Include unit tests for aliasing, independent state, null handling and equality/hash-code consistency.

### 8. Knowledge check
1. Does assigning one object reference variable to another copy the object?  
   **Answer:** No. It copies the reference value; both variables can refer to the same object.
2. What does `==` test for two class-type references?  
   **Answer:** Whether they refer to the same object, or are both null.
3. Can two different objects be logically equal?  
   **Answer:** Yes, if their class defines equality that way; identity and logical equality are distinct.
4. If one alias is set to null, does that automatically make the object collectible?  
   **Answer:** No. Other reachable references may still identify the object.
5. Does garbage collection guarantee immediate cleanup of an external file or socket?  
   **Answer:** No. Use explicit resource management such as try-with-resources for closeable resources.

### 9. Mastery evidence
Submit a heap graph for each program state, a trace table, the program and tests, and a short explanation distinguishing reference assignment, identity, logical equality and reachability. Include the JDK version and reproducible commands.

### 10. References
- Oracle, *Java Language Specification*, §4.3 (Reference Types and Values): https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html#jls-4.3 — free specification text.
- Oracle, *Java Language Specification*, §15.21.3 (Reference Equality Operators): https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.21.3 — free specification text.
- Oracle, *Java Language Specification*, §12.6 (Execution of Finalizers): https://docs.oracle.com/javase/specs/jls/se17/html/jls-12.html#jls-12.6 — historical finalization semantics; do not use finalizers for resource management.
- Dev.java, *Objects and Classes*: https://dev.java/learn/classes-objects/ — free learning material.

## Day 4: Object layout and instance overhead

**Study time:** 90–120 minutes  
**Prerequisites:** Java classes, fields, references, object identity and the distinction between language guarantees and runtime implementation details.  
**Tools:** JDK 17+, Maven or Gradle, Java Object Layout (JOL) if available. A written layout model is an acceptable alternative when external downloads are unavailable.

### Learning outcomes
1. Explain why object layout is partly implementation-dependent.
2. Distinguish object headers, instance fields, alignment and padding.
3. Explain the purpose of compressed ordinary object pointers without treating them as universal.
4. Use a measurement tool to compare object layouts on a recorded JVM.
5. Separate measured results from assumptions and portable Java guarantees.

### 1. Why layout matters
A Java object is not merely the fields listed in its source declaration. A JVM implementation needs runtime metadata and an object representation. A typical HotSpot object may include a mark word, a class pointer, instance fields and alignment padding. Arrays also carry length information. Exact details depend on JVM implementation, architecture, configuration, object type and runtime version.

The Java language does not promise a fixed header size, field order, reference width or object size. Treat any diagram or byte count as a measurement of a particular runtime configuration, not as a universal property of Java.

### 2. Header, fields and alignment
A conceptual instance layout may contain:
- **Object header:** runtime metadata used for identity-related state, locking/GC information and class metadata association.
- **Instance fields:** primitive values and reference fields declared by the class and inherited classes.
- **Padding:** unused bytes added to satisfy alignment constraints or object-size rules.

A field's declared type alone is not enough to infer the final offset. The VM may reorder fields, compress references or use different alignment rules. Never hard-code observed offsets into application logic.

### 3. Worked example: compare two classes
```java
class CompactRecord {
    int count;
    boolean active;
}

class ReferenceRecord {
    Object first;
    Object second;
    long sequence;
}
```

Before measuring, make a hypothesis:
- Which class has more declared payload bytes?
- How might reference width affect `ReferenceRecord`?
- Could padding make the final object size larger than the sum of field widths?

Do not assume the answer from source order. The runtime's actual layout is the evidence.

### 4. Guided measurement with JOL
Add JOL to a local Maven or Gradle project using the current official JOL documentation. Then inspect:

```java
import org.openjdk.jol.info.ClassLayout;

public class LayoutStudy {
    public static void main(String[] args) {
        System.out.println(ClassLayout.parseClass(CompactRecord.class).toPrintable());
        System.out.println(ClassLayout.parseClass(ReferenceRecord.class).toPrintable());
    }
}
```

Run with the same JDK and JVM flags for each measurement. Record:
1. JDK vendor and exact version;
2. JVM implementation and architecture;
3. command-line flags affecting object pointers or alignment;
4. JOL version;
5. output and date.

If JOL cannot be installed, document the expected conceptual components and state clearly that no runtime measurement was performed.

### 5. Interpret the result
For each class, identify the header region, fields, padding and total instance size reported by the tool. Explain why two adjacent fields may not appear in source declaration order. If compressed references are enabled, describe how a narrower encoded reference can reduce footprint under a particular heap configuration; do not claim that every Java reference is always 4 bytes.

### 6. Independent practice
Design three class variants:
- a primitive-only record;
- a record with several object references;
- a record with mixed primitive and reference fields.

Measure each under one documented configuration. Then, if your environment permits, change one JVM option that affects object layout and compare. Do not change multiple variables at once. Explain whether the difference is material for a real workload; a small object-size difference does not automatically justify redesign.

### 7. Knowledge check
1. Does the Java language specify a universal object-header size?  
   **Answer:** No. Object layout is an implementation detail.
2. What is padding used for?  
   **Answer:** To satisfy alignment or layout constraints; it can increase the allocated size beyond the sum of field widths.
3. Does source field order guarantee physical field order?  
   **Answer:** No.
4. What must accompany a trustworthy object-size measurement?  
   **Answer:** JVM vendor/version, architecture, relevant flags, tool version and reproducible method.
5. Is a smaller object always a faster application?  
   **Answer:** No. Performance depends on allocation rate, access patterns, cache behaviour, GC, workload and other factors.

### 8. Mastery evidence
Submit the three class definitions, raw layout output or an explicitly labelled conceptual alternative, configuration record, annotated diagrams and a one-page interpretation. Separate facts guaranteed by Java specifications from observations specific to your measured JVM.

### 9. References
- OpenJDK JOL project and documentation: https://github.com/openjdk/jol — open-source project; inspect the current license and build instructions before redistribution.
- Oracle, *Java Virtual Machine Specification*, §2.7 (Representation of Objects): https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-2.html#jvms-2.7 — free specification text; describes the abstract runtime model, not one vendor's concrete object layout.
- OpenJDK HotSpot documentation: https://openjdk.org/groups/hotspot/ — free technical material; implementation-specific.
- Java Object Layout examples: https://github.com/openjdk/jol/tree/master/jol-samples — source examples; verify version compatibility before running.

## Day 5: Virtual dispatch and V-tables

**Study time:** 90–120 minutes  
**Prerequisites:** Java classes, inheritance, interfaces, method overloading and overriding.  
**Tools:** JDK 17+, terminal and editor.

### Learning outcomes
1. Distinguish compile-time overload resolution from runtime method dispatch.
2. Explain overriding, dynamic dispatch and interface-based polymorphism.
3. Trace which implementation is selected from a variable's declared type and an object's runtime class.
4. Explain why a V-table is a useful implementation model but not a Java language requirement.
5. Design a small polymorphic API using composition or interfaces where appropriate.

### 1. Two different decisions
Java makes more than one method-selection decision:
- **Overloading** chooses among methods with the same name but different parameter lists using compile-time types and overload-resolution rules.
- **Overriding** allows a subclass to provide an implementation of an inherited instance method. For a virtual invocation, the runtime object class determines which overriding implementation is selected.

A variable's declared type controls which members are available to the compiler. The runtime object's class controls the overriding implementation used for a virtual method invocation. These are related but different questions.

### 2. Worked example: overriding
```java
class Notification {
    String send() { return "generic"; }
}

class EmailNotification extends Notification {
    @Override
    String send() { return "email"; }
}

class SmsNotification extends Notification {
    @Override
    String send() { return "sms"; }
}

public class DispatchTrace {
    static void deliver(Notification item) {
        System.out.println(item.send());
    }

    public static void main(String[] args) {
        Notification first = new EmailNotification();
        Notification second = new SmsNotification();
        deliver(first);
        deliver(second);
    }
}
```

Expected output:
```text
email
sms
```

The parameter type in `deliver` is `Notification`, so the compiler verifies that `send()` is a valid method. At runtime, the first object is an `EmailNotification` and the second is an `SmsNotification`, so their overriding methods execute.

### 3. Worked example: overloading is different
```java
static String describe(Notification item) { return "notification"; }
static String describe(EmailNotification item) { return "email"; }

Notification value = new EmailNotification();
System.out.println(describe(value));
```

The call selects `describe(Notification)` because overload resolution uses the compile-time type of `value`. This does not contradict runtime overriding: overload selection and virtual dispatch are separate stages.

### 4. V-table as a mental model
Many object-oriented runtimes use dispatch tables or related metadata to locate method implementations efficiently. A V-table is a useful conceptual model: a class has a table of method targets, and a virtual call uses the runtime class's dispatch information. However, the Java language specification does not require every JVM to implement dispatch with a literal C++-style V-table. JIT compilers may inline calls, devirtualize calls when safe, or use other implementation strategies.

Use the model to reason about behaviour, not to assert a particular memory layout.

### 5. Guided lab
1. Compile and run `DispatchTrace`.
2. Add a third subclass and override `send`.
3. Add an overloaded `describe` method for the base class and one subclass.
4. Predict each output before running. For every call, write down the declared type, runtime class, compile-time overload selected and runtime override executed.
5. Use `javap -c -v` to locate invocation instructions. Explain the role of the invocation form at a high level; do not infer a universal physical dispatch table from one disassembly.
6. Add an interface `Deliverable` and implement it in two unrelated classes. Refactor the client to depend on the interface.

### 6. Independent practice
Build a payment-notification example with at least three implementations. Include:
- one interface or abstract base contract;
- at least one overridden method;
- one overloaded helper;
- a client method that depends on the abstraction;
- tests that prove each runtime implementation behaves as expected.

Then compare inheritance with composition. State when a shared interface is useful and when a large inheritance hierarchy would make the design harder to maintain.

### 7. Knowledge check
1. Which type determines overload resolution?  
   **Answer:** The compile-time types of the expressions and the language's overload-resolution rules.
2. Which class determines the overriding implementation for a virtual call?  
   **Answer:** The runtime class of the receiver object.
3. Does a V-table have to exist as a literal table in every JVM?  
   **Answer:** No. It is a conceptual implementation model.
4. Can a variable declared as a base type refer to a subclass instance?  
   **Answer:** Yes, subject to the type system; this is a common use of polymorphism.
5. Does method overriding change which overload the compiler selected?  
   **Answer:** No. Overload resolution and runtime overriding are distinct decisions.

### 8. Mastery evidence
Submit the runnable source, tests, a call-selection table for at least six calls and a short explanation separating declared type, runtime class, overload resolution and overriding. Include one design trade-off between inheritance and composition.

### 9. References
- Oracle, *Java Language Specification*, §8.4.8 (Overriding): https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html#jls-8.4.8 — free specification text.
- Oracle, *Java Language Specification*, §15.12 (Method Invocation Expressions): https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html#jls-15.12 — free specification text.
- Oracle, *Java Virtual Machine Specification*, §6.5 (`invokevirtual`, `invokeinterface`): https://docs.oracle.com/javase/specs/jvms/se17/html/jvms-6.html — free specification text; bytecode instruction reference.
- Dev.java, *Inheritance and Polymorphism*: https://dev.java/learn/inheritance/ — free learning material.

## Day 6: Asymptotic analysis and algorithmic growth

**Study time:** 100–130 minutes  
**Prerequisites:** Basic Java or pseudocode, loops, functions, arrays and elementary algebra.  
**Tools:** JDK 17+ or Python 3, spreadsheet or plotting tool (optional).

### Learning outcomes
1. Define input size and identify the dominant operation in an algorithm.
2. Distinguish O, Ω and Θ notation as asymptotic upper, lower and tight bounds.
3. Compare worst-case, average-case and best-case analysis.
4. Derive bounds for constant, linear, logarithmic, quadratic and n log n growth.
5. Validate a theoretical prediction with measurements while explaining why measurements do not prove asymptotic complexity.

### 1. Why asymptotic analysis?
Two programs may both solve the same problem but behave very differently as the input grows. Timing one small input is not enough to understand scalability: machine load, runtime warm-up, caching, compiler optimisations and implementation details all affect observed time.

Asymptotic analysis studies how resource use grows as input size n increases. It deliberately ignores constant factors and lower-order terms when describing long-run growth. It helps compare algorithmic strategies, but it does not replace profiling or careful engineering.

### 2. Choose a meaningful input-size variable
For an array algorithm, n may be the number of elements. For a graph, the relevant parameters may be both vertices V and edges E. For a string algorithm, n may be the number of characters. State the input model before deriving a bound. A statement such as O(n) is incomplete if the reader cannot tell what n represents.

### 3. O, Ω and Θ
- **O(g(n))**: an asymptotic upper bound; beyond some input size, the function is bounded above by a constant multiple of g(n).
- **Ω(g(n))**: an asymptotic lower bound.
- **Θ(g(n))**: a tight asymptotic bound, meaning both an O and Ω bound of the same order hold.

These symbols describe mathematical bounds. They are not synonyms for worst case, average case and best case. You can analyse the worst-case running time using Θ, or the average-case using O, depending on the function being bounded.

### 4. Worked example: one loop
```java
static long sum(int[] values) {
    long total = 0;
    for (int i = 0; i < values.length; i++) {
        total += values[i];
    }
    return total;
}
```

If n is the array length, the loop body executes n times. Assuming constant-time array access and addition under the chosen machine model, the running time is Θ(n). The extra space used by the algorithm is Θ(1), excluding the input array.

Do not claim the total time is literally n nanoseconds. Big-Theta describes growth, not a wall-clock duration.

### 5. Worked example: nested loops and triangular work
```java
static long countPairs(int n) {
    long count = 0;
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            count++;
        }
    }
    return count;
}
```

For i = 0, the inner loop runs n−1 times; for i = 1, n−2 times; and so on. The total is:
[
(n-1)+(n-2)+cdots+1 = \frac{n(n-1)}{2}
]
The dominant term is n²/2, so the growth is Θ(n²). This derivation is more reliable than merely seeing two loops and asserting that every nested loop is quadratic; inner-loop bounds can depend on the outer index or input values.

### 6. Growth-rate comparison
For sufficiently large n, constant growth scales better than logarithmic, linear, n log n, quadratic, cubic and exponential growth. But a theoretically superior algorithm can lose on small inputs because of constants, allocation, cache locality or setup costs. State the range and workload before recommending an implementation.

### 7. Guided analysis
For each fragment below:
1. Define n.
2. Count the dominant operation.
3. Express the count as a sum if necessary.
4. Simplify to O, Ω and Θ where possible.
5. State auxiliary space.

Investigate:
- a loop that halves n each iteration;
- two independent loops each running n times;
- nested loops where the inner bound is i;
- merge sort's recurrence T(n)=2T(n/2)+Θ(n).

**Hint:** A loop that repeatedly halves its remaining input performs approximately log₂(n) iterations. A pair of independent linear loops is still linear, not quadratic.

### 8. Measurement lab
Implement linear search, binary search (on sorted data) and merge sort. For each, record input size, repetitions, warm-up strategy, median time and environment. Use multiple input sizes and plot runtime against n or n log₂ n. Explain why a timing chart can support but cannot establish a proof of asymptotic complexity. Ensure the binary-search precondition (sorted input) is satisfied.

### 9. Independent practice
Analyse six algorithms of your own choosing, including:
- one O(1) operation;
- one O(log n) search;
- one O(n) traversal;
- one O(n log n) divide-and-conquer algorithm;
- one O(n²) algorithm;
- one algorithm with input-dependent best and worst cases.

For each, submit pseudocode, a derivation, assumptions, auxiliary-space analysis and at least one edge case.

### 10. Knowledge check
1. Does O(n) mean the algorithm takes n seconds?  
   **Answer:** No. It describes an asymptotic upper bound on growth, not a time unit.
2. Are O, Ω and Θ synonyms for worst, best and average case?  
   **Answer:** No. They describe upper, lower and tight bounds; each can be applied to a selected case function.
3. What is the sum 1+2+...+(n−1)?  
   **Answer:** n(n−1)/2, which is Θ(n²).
4. Why is binary search O(log n) only under a precondition?  
   **Answer:** The input must be ordered according to the search key and support efficient indexed access for the usual array analysis.
5. Do benchmark results prove an algorithm's asymptotic bound?  
   **Answer:** No. They are empirical evidence under a particular environment; proof comes from reasoning about the algorithm and input model.

### 11. Mastery evidence
Submit derivations for all six growth classes, a table distinguishing O/Ω/Θ from case analysis, source code and measurements, plots, environment details and a short critique of benchmark limitations.

### 12. References
- MIT OpenCourseWare, 6.006 Introduction to Algorithms, lecture notes and assignments: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — free course materials; check individual resource licences before redistribution.
- Open Data Structures, analysis and searching chapters: https://opendatastructures.org/ — free online textbook; verify the licence on the book site.
- *OpenDSA* algorithm analysis modules: https://opendsa-server.cs.vt.edu/ — free interactive materials; access and reuse terms vary by module.
- *Introduction to Algorithms* (CLRS), chapter on growth of functions — standard textbook; typically paid, library access may be available.

## Day 7: Binary-search-tree invariants and degeneration

**Study time:** 100–130 minutes  
**Prerequisites:** Day 6 asymptotic analysis, Java classes, recursion and comparator-based ordering.  
**Tools:** JDK 17+, editor, terminal and a unit-test framework.

### Learning outcomes
1. State the binary-search-tree ordering invariant precisely.
2. Implement search and insertion while preserving the invariant.
3. Relate tree height to search and insertion cost.
4. Demonstrate why sorted insertion can produce a degenerate tree.
5. Test structural properties rather than relying only on example outputs.

### 1. The ordering invariant
For a binary search tree (BST), each node stores a key and has at most two children. Under a strict ordering policy, every key in the left subtree is less than the node's key, and every key in the right subtree is greater. A duplicate-key policy must be explicit: reject duplicates, count multiplicity or consistently place equal keys on one side. Mixing policies breaks reasoning and can break tests.

The invariant applies to entire subtrees, not only immediate children. A node in a left subtree must be less than every ancestor key that bounds that subtree.

### 2. Search
At each node:
- if the target compares equal, return the node;
- if the target is smaller, continue left;
- if larger, continue right.

Each comparison eliminates one subtree. The number of comparisons is proportional to the number of visited levels, so search is O(h), where h is tree height. A balanced tree has h = Θ(log n); a chain has h = Θ(n).

### 3. Worked example: a balanced insertion order
Insert keys 8, 4, 12, 2, 6, 10, 14. The resulting tree has 8 at the root, 4 and 12 at the next level, and the remaining keys as leaves. Search for 10 compares 8, then 12, then 10. Search for 5 compares 8, 4, 6 and then reaches a missing child. Draw the tree and write the comparison sequence before running code.

### 4. Worked example: sorted insertion
Insert 2, 4, 6, 8, 10 into an initially empty unbalanced BST. Each new key is greater than every previous key, so it becomes the right child of the last node. The result is a chain. Searching for 10 requires visiting every node; height is Θ(n), and building this particular tree by repeated insertion performs Θ(n²) comparisons in total.

The BST invariant is still correct. The problem is performance: ordering alone does not guarantee balance.

### 5. Guided implementation
Implement a generic or integer BST with:
- a node type;
- iterative or recursive search;
- insertion with a clearly documented duplicate policy;
- an in-order traversal;
- a height calculation;
- a structural invariant checker used by tests.

Use a comparator rather than assuming every key can be compared with arithmetic operators. Define height consistently (for example, empty tree height −1 and leaf height 0) and use that convention in all tests.

### 6. Guided testing
Test:
1. empty tree;
2. one-node tree;
3. ascending and descending insertion sequences;
4. a balanced insertion sequence;
5. duplicate keys according to your stated policy;
6. search for present and absent values;
7. in-order traversal produces sorted keys.

Add property-style tests: after every insertion, recursively verify that all keys in each subtree obey inherited lower and upper bounds. Checking only parent-child order is insufficient.

### 7. Independent practice
Generate 1,000 distinct keys in ascending order, descending order and shuffled order using a recorded random seed. Insert them into three BSTs. Record height, total comparisons during construction and average search comparisons over a fixed query set. Explain the effect of input order. Do not label a random tree guaranteed balanced; random insertion can still produce uneven shapes.

### 8. Knowledge check
1. What does BST ordering require?  
   **Answer:** Every key in a left subtree is less than its node key and every key in a right subtree is greater, under the chosen duplicate policy.
2. What determines the asymptotic cost of BST search?  
   **Answer:** Tree height h; search is O(h).
3. Is an ordinary BST guaranteed to have logarithmic height?  
   **Answer:** No. Sorted or adversarial insertion can create a chain with linear height.
4. Why is checking only each node's immediate children insufficient?  
   **Answer:** A deeper descendant may violate an ancestor's ordering constraint.
5. What should tests verify beyond returned values?  
   **Answer:** The structural invariant, traversal order, duplicate policy and height behaviour.

### 9. Mastery evidence
Submit source code, unit tests, an invariant-checking function, diagrams for balanced and degenerate trees, comparison counts for three input orders and a written explanation of O(h) versus O(log n) and O(n).

### 10. References
- Open Data Structures, Chapter 6: Binary Trees and Binary Search Trees: https://opendatastructures.org/ods-java/6_Binary_Trees.html — free online textbook.
- MIT OCW 6.006, binary search trees and data structures materials: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — free course materials.
- Princeton Algorithms, BSTs: https://algs4.cs.princeton.edu/32bst/ — free educational materials; check reuse terms.
- OpenDSA, Binary Search Trees: https://opendsa-server.cs.vt.edu/ — free interactive materials.

## Day 8: AVL trees and rotation proofs

**Study time:** 110–140 minutes  
**Prerequisites:** BST invariants, recursion, tree height and asymptotic analysis.  
**Tools:** JDK 17+, editor, terminal and unit-test framework.

### Learning outcomes
1. Define AVL balance factor and the height invariant.
2. Recognise LL, RR, LR and RL imbalance patterns.
3. Perform single and double rotations while preserving in-order key order.
4. Implement insertion rebalancing and validate every node's balance.
5. Explain why AVL search, insertion and deletion remain logarithmic in tree size.

### 1. Why AVL trees?
An ordinary BST can become a chain when keys arrive in sorted order. An AVL tree is a self-balancing BST: for every node, the heights of its left and right subtrees differ by at most one. This local invariant constrains the global height to O(log n), keeping search, insertion and deletion efficient.

Define height consistently. In this lesson use height(empty) = −1 and height(leaf) = 0. Define balance factor:
[
BF(v)=height(v.left)-height(v.right)
]
A node is balanced when BF is −1, 0 or +1.

### 2. Rotations preserve ordering
A rotation changes parent-child relationships without changing the in-order key sequence. This is the crucial reason it preserves the BST ordering invariant.

**Right rotation (LL case):** Let y be the unbalanced node and x = y.left. Move x.right to become y.left, then make y the right child of x. The in-order sequence remains unchanged.

**Left rotation (RR case):** Symmetrically, let x = y.right. Move x.left to become x.right, then make x the left child of y.

**LR case:** First left-rotate the left child, then right-rotate the unbalanced node.

**RL case:** First right-rotate the right child, then left-rotate the unbalanced node.

### 3. Worked traces
Use a fresh tree for each case:
- LL: insert 30, 20, 10. The root becomes 20 after a right rotation.
- RR: insert 10, 20, 30. The root becomes 20 after a left rotation.
- LR: insert 30, 10, 20. Rotate left at 10, then right at 30.
- RL: insert 10, 30, 20. Rotate right at 30, then left at 10.

For each trace, draw the tree before and after, calculate the balance factor of affected nodes, and verify the sorted in-order sequence is unchanged. Do not memorise only the four names: derive which child subtree is too tall and which direction moves the middle key to the root.

### 4. Height updates
When a rotation changes child pointers, update the height of the node moved down before updating the node moved up. Otherwise later balance factors use stale values. A common implementation defect is to compute the new root's height before its child has been recalculated.

### 5. Guided implementation
Implement:
- `height(node)`;
- `balanceFactor(node)`;
- `rotateLeft(node)`;
- `rotateRight(node)`;
- `rebalance(node)`;
- recursive insertion.

After inserting into a subtree, update its height, calculate its balance factor and select the appropriate single or double rotation. Return the new subtree root to the caller. Ensure the tree's public root is replaced with the returned root.

### 6. Guided validation
Build a recursive validator that returns:
- whether every key respects inherited lower/upper bounds;
- computed subtree height;
- whether every node has |BF| ≤ 1;
- node count.

Run it after every insertion in test builds. Test all four rotation patterns, duplicate-key policy, ascending sequences, descending sequences, alternating low/high sequences, and random sequences with fixed seeds. Compare the AVL in-order traversal with a sorted reference collection.

### 7. Independent practice
Insert at least 10,000 ordered keys into your AVL implementation. Record maximum height and compare it with an ordinary BST built from the same sequence. Add deletion only after insertion and rotation tests are stable; deletion may require rebalancing at multiple ancestors, so it deserves separate test coverage.

### 8. Knowledge check
1. What is the AVL balance-factor condition?  
   **Answer:** For every node, the left and right subtree heights differ by at most one; with our convention BF is −1, 0 or +1.
2. Which rotation repairs a left-left insertion imbalance?  
   **Answer:** A single right rotation.
3. Which operations form an LR repair?  
   **Answer:** Left rotation at the left child, then right rotation at the unbalanced node.
4. Why do rotations preserve BST order?  
   **Answer:** They rearrange links while preserving the relative in-order sequence of keys.
5. Why must heights be updated in a particular order?  
   **Answer:** The moved-down node's new height is needed to calculate the moved-up node's correct height and balance factor.

### 9. Mastery evidence
Submit implementation, diagrams for all four rotations, a proof sketch that each rotation preserves in-order ordering, tests that validate every node after each insertion, and a comparison against an unbalanced BST on ordered input.

### 10. References
- Open Data Structures, balanced binary search trees: https://opendatastructures.org/ — free online textbook; use the AVL/balanced-tree sections.
- Cornell CS 2110, AVL trees lecture material: https://www.cs.cornell.edu/courses/cs2110/ — free course materials; locate the AVL lecture for the current offering.
- University of San Francisco Data Structure Visualizations: https://www.cs.usfca.edu/~galles/visualization/AVLtree.html — free interactive visualisation; useful for checking rotation traces, not a substitute for implementation.
- MIT OCW 6.006: https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/ — free course materials on data structures and algorithm analysis.

## Day 9: Red-black trees and colour invariants

**Study time:** 110–140 minutes  
**Prerequisites:** BST ordering, tree rotations, recursion and AVL balance concepts.  
**Tools:** JDK 17+, editor, terminal and unit-test framework.

### Learning outcomes
1. State the five conventional red-black tree properties.
2. Explain how colour and black-height constraints limit tree height.
3. Trace insertion repair using recolouring and rotations.
4. Explain why red-black trees permit a looser balance than AVL trees.
5. Validate structural invariants with automated tests.

### 1. Red-black properties
A red-black tree is a BST whose nodes carry a colour. A common formulation uses:
1. Every node is red or black.
2. The root is black.
3. Every NIL (sentinel leaf) is black.
4. A red node has black children; no red node has a red child.
5. Every path from a node to descendant NIL leaves contains the same number of black nodes (black-height).

Implementations differ in representation: some use explicit sentinel NIL nodes; others use null references with conceptual black leaves. State which model your implementation uses and apply the invariants consistently.

### 2. Why the constraints imply logarithmic height
The equal-black-height property prevents one root-to-leaf path from accumulating arbitrarily more black nodes than another. The red-parent rule prevents adjacent red nodes, so between black nodes there can be at most one red node. These constraints imply the tree height is O(log n), although red-black trees are not as tightly height-balanced as AVL trees.

This is a structural guarantee, not a promise that every path has exactly the same number of nodes.

### 3. Worked insertion reasoning
Consider inserting a red node using ordinary BST insertion. The new node is red so it does not immediately increase black-height on any path. If its parent is black, the red-parent property is preserved. If its parent is red, a violation occurs and repair depends on the uncle:
- **Red uncle:** recolour parent and uncle black, grandparent red, then continue upward.
- **Black uncle, inner configuration:** rotate at the parent to convert to an outer configuration.
- **Black uncle, outer configuration:** rotate at the grandparent and recolour parent/grandparent.

Finally ensure the root is black. Work through the cases with diagrams; do not skip the uncle's colour because it determines the repair.

### 4. Worked trace
Start with an empty tree and insert 10, 20, 30. The initial BST insertion creates a right-leaning red chain. This produces a red-parent violation. The repair rotates left at 10 and recolours so that 20 becomes the black root with 10 and 30 as red children. Draw NIL leaves and verify black-height on all paths.

Then insert 15 and 25. Identify parent and uncle for each insertion, determine whether recolouring or rotation is required, and check the five properties after each step.

### 5. Guided implementation
Implement an insertion-only red-black tree before attempting deletion. Include:
- node colour;
- BST insertion;
- parent pointers or an explicitly documented alternative;
- uncle and grandparent helpers;
- left and right rotations;
- insertion fix-up;
- root-black enforcement;
- invariant validator.

Do not mix algorithms from different red-black variants. A bottom-up CLRS-style parent-pointer implementation and a left-leaning red-black implementation have different repair rules; choose one source and follow it consistently.

### 6. Guided validation
Your validator must check BST ordering, root colour, NIL convention, no red-red edge and equal black-height. Generate ascending, descending, alternating and seeded-random insertion sequences. Run validation after every insertion, not only at the end. Compare in-order output to a sorted reference set and test duplicates according to your policy.

### 7. Independent practice
Implement a visual tree printer that shows key and colour. Capture a trace for at least:
- red-uncle recolouring;
- inner rotation followed by outer rotation;
- outer rotation;
- a sequence that causes repair to propagate upward.

Compare the height and rotation/recolour counts of your red-black and AVL implementations on the same deterministic datasets. Explain why one may be preferable for a workload with frequent updates and another for lookup-heavy workloads, without asserting a universal winner.

### 8. Knowledge check
1. Can a red node have a red child?  
   **Answer:** No; that would violate the red-parent property.
2. What does equal black-height require?  
   **Answer:** Every path from a node to a descendant NIL leaf contains the same number of black nodes.
3. What happens when a newly inserted red node has a black parent?  
   **Answer:** The red-parent property remains valid; no insertion repair is needed at that point.
4. Why does a red uncle lead to recolouring?  
   **Answer:** Recolouring moves the possible violation upward while preserving the local black-height relationships.
5. Must red-black trees and AVL trees have identical heights?  
   **Answer:** No. Both guarantee logarithmic height but enforce different balance constraints.

### 9. Mastery evidence
Submit code, invariant checker, diagrams and step-by-step traces for the four insertion repair patterns, tests over ordered and random input, and a comparison with AVL trees. Your validator must fail when you deliberately inject each of the five invariant violations.

### 10. References
- CLRS, *Introduction to Algorithms*, red-black trees chapter — standard textbook; typically paid, library access may be available.
- Open Data Structures, balanced search trees: https://opendatastructures.org/ — free online textbook; compare the presented balanced-tree variant carefully.
- Princeton Algorithms, balanced search trees: https://algs4.cs.princeton.edu/33balanced/ — free educational material.
- Linux kernel documentation, red-black trees: https://docs.kernel.org/core-api/rbtree.html — free implementation-oriented documentation; Linux uses its own API and conventions.

## Day 10: Algorithmic bounds in production systems

**Study time:** 100–130 minutes  
**Prerequisites:** Asymptotic analysis, BSTs, AVL/red-black trees, lists, dictionaries and sets.  
**Tools:** JDK 17+, Python 3.11+ or both; benchmark harness; spreadsheet or plotting tool.

### Learning outcomes
1. Compare arrays, hash maps and balanced search trees by operation and workload.
2. Explain amortised analysis and distinguish it from average-case analysis.
3. Identify cache locality, allocation and constant-factor effects.
4. Design a reproducible benchmark that avoids common measurement errors.
5. Select a data structure based on explicit workload requirements rather than a universal ranking.

### 1. Big-O is not a complete engineering decision
Asymptotic complexity describes growth under a model. It does not include every constant factor, memory layout, cache miss, allocation, garbage collection, branch prediction, synchronisation or I/O cost. For small inputs, a linear scan over a contiguous array may outperform a theoretically faster tree because memory access is sequential and predictable.

A hash map often offers expected average O(1) lookup, but collisions and resizing affect behaviour. A balanced search tree offers O(log n) worst-case search and ordered traversal. A sorted array offers O(log n) binary search but insertion can require O(n) shifting. The correct choice depends on operations, ordering requirements, key type, data size and concurrency.

### 2. Amortised versus average-case analysis
Amortised analysis bounds the total cost of a sequence of operations, even if individual operations are occasionally expensive. A dynamic array append is amortised O(1): most appends are cheap, but a resize may copy O(n) elements. This is not the same as saying each append has an average-case random input distribution. Amortised guarantees apply to every valid operation sequence under the stated model.

### 3. Worked comparison
Suppose a service stores 100,000 integer keys and must:
- test membership frequently;
- return keys in sorted order occasionally;
- insert and delete keys regularly.

A hash set provides expected fast membership but requires sorting to produce ordered output. A balanced tree provides O(log n) membership/update and keeps keys ordered. A sorted array provides O(log n) membership but incurs O(n) insertion/deletion. The best choice depends on the ratio of reads, writes and ordered range queries. If ordered range scans are common, the tree may justify its overhead; if writes are rare, a sorted array can be attractive.

### 4. Benchmark design
A useful benchmark specifies:
- exact runtime and hardware;
- dataset size and key distribution;
- operation mix and query hit/miss ratio;
- warm-up and compilation effects;
- number of repetitions and summary statistic;
- memory usage and garbage-collection observations;
- random seed and data-generation method.

Do not benchmark one run and report it as a universal fact. Avoid including dataset construction in one timing and excluding it in another. Use the same logical workload and validate the resulting structures before measuring.

### 5. Guided experiment
Implement three structures for integer keys: sorted array/list, hash set/map and balanced tree (built-in library implementations are acceptable if you identify them). Benchmark:
1. membership hits;
2. membership misses;
3. insertions;
4. deletions;
5. ordered iteration or range queries.

Run small, medium and large data sizes. Record median and spread across repetitions. If using Java, use JMH rather than hand-written timing loops for serious microbenchmarks; if using Python, use `timeit` or a suitable benchmark harness and state its limitations.

### 6. Interpret cache locality
A contiguous array stores elements near each other in memory, which can improve spatial locality. A pointer-heavy tree may visit nodes in different memory locations, causing cache misses. Hash tables also use memory indirection and may have spare capacity. These effects depend on implementation and workload; do not infer a performance winner from data-structure theory alone.

### 7. Independent practice
Recommend a data structure for three scenarios:
- read-heavy membership with no ordering;
- frequent range queries and ordered updates;
- small dataset with rare writes and frequent full scans.

For each, justify the choice using asymptotic bounds, memory footprint, ordering needs and benchmark evidence. State a scenario in which your recommendation would change.

### 8. Knowledge check
1. Is amortised O(1) the same as average-case O(1)?  
   **Answer:** No. Amortised analysis bounds a sequence of operations; average-case analysis depends on a probability distribution over inputs.
2. Why can a linear scan beat a tree for small data?  
   **Answer:** Contiguous memory and low constant overhead can outweigh asymptotic advantages at small n.
3. Which structure naturally maintains sorted order?  
   **Answer:** A balanced search tree, or a sorted array maintained with insertion costs.
4. Why must benchmarks use identical workloads?  
   **Answer:** Otherwise they compare different work rather than data-structure performance.
5. Does one benchmark prove universal superiority?  
   **Answer:** No. It is evidence for one environment and workload.

### 9. Mastery evidence
Submit source code, benchmark harness, raw results, environment details, plots, operation mix and a recommendation memo that explains trade-offs and uncertainty. Include at least one case where the asymptotically superior structure loses in your measurements.

### 10. References
- Open Data Structures: https://opendatastructures.org/ — free online textbook; array, hash table and tree analyses.
- Java Microbenchmark Harness (JMH): https://github.com/openjdk/jmh — open-source benchmark harness; inspect current licence and usage documentation.
- Python `timeit`: https://docs.python.org/3/library/timeit.html — free official documentation.
- *Systems Performance* by Brendan Gregg — standard performance engineering reference; typically paid, library access may be available.
- *The Art of Computer Systems Performance Analysis* by Raj Jain — standard textbook; typically paid, library access may be available.

## Day 11: C toolchain, compilation and the abstract machine

**Study time:** 100–130 minutes  
**Prerequisites:** Basic C syntax, command-line use, binary/hexadecimal notation and functions; complete Required entry bridge B above if these are not already secure.  
**Tools:** GCC or Clang, shell, `nm`, `objdump`, `readelf` and a debugger where available.

### Learning outcomes
1. Trace a C source file through preprocessing, compilation, assembly and linking.
2. Distinguish declarations, definitions, translation units and external symbols.
3. Explain storage duration and object lifetime for automatic, static and allocated objects.
4. Compile a multi-file program with strict warnings and inspect its symbols.
5. Distinguish C language guarantees from a particular operating system's executable format and ABI.

### 1. The toolchain pipeline
A typical native C build can be understood in stages:
1. **Preprocessing:** expands macros and includes headers, producing a translation unit.
2. **Compilation:** translates the translation unit into assembly or an intermediate representation.
3. **Assembly:** converts assembly into an object file containing machine code and symbol/relocation information.
4. **Linking:** combines object files and libraries, resolves external symbols and produces an executable or library.

Modern compilers may combine or optimise stages internally, but the model helps diagnose errors. A syntax/type error usually appears during compilation; an unresolved external symbol usually appears during linking.

### 2. Worked multi-file program
Create `main.c`:
```c
#include <stdio.h>
#include "maths.h"

int main(void) {
    printf("%d\n", square(7));
    return 0;
}
```

Create `maths.h`:
```c
#ifndef NOVA_MATHS_H
#define NOVA_MATHS_H
int square(int value);
#endif
```

Create `maths.c`:
```c
#include "maths.h"
int square(int value) {
    return value * value;
}
```

Build:
```sh
cc -std=c17 -Wall -Wextra -Wpedantic -Wconversion -Wshadow -O0 -c main.c
cc -std=c17 -Wall -Wextra -Wpedantic -Wconversion -Wshadow -O0 -c maths.c
cc main.o maths.o -o nova_math
./nova_math
```
Expected output is 49. The header declares the function so the compiler can type-check the call; the definition in maths.c supplies the implementation. The linker resolves the reference to `square`.

### 3. Inspect symbols and executable structure
Run:
```sh
nm main.o
nm maths.o
readelf -s maths.o
objdump -d maths.o
```
Find the undefined reference to `square` in main.o and its definition in maths.o. Exact symbol formatting and object-file details depend on the platform and toolchain. Record compiler version, target architecture and object format.

### 4. Storage duration and lifetime
C distinguishes storage durations:
- **Automatic:** local objects in ordinary block scope without static storage duration; lifetime is associated with entering/exiting the block.
- **Static:** objects with program-long lifetime, including file-scope objects and block-scope objects declared `static`.
- **Allocated:** objects obtained through allocation functions such as `malloc`; their lifetime is controlled by allocation and deallocation.
- **Thread:** objects declared with thread-local storage duration where supported by the C standard and implementation.

Do not equate storage duration with a universal physical region called stack or heap. Those are common implementation models, not the complete language definition. A compiler may optimise objects away if observable behaviour is preserved.

### 5. Worked lifetime trace
```c
int global_count = 4;

int *make_value(void) {
    static int retained = 9;
    int automatic = 12;
    (void)automatic;
    return &retained;
}
```
The returned pointer refers to a static-duration object that remains alive after the function returns. Returning the address of `automatic` would produce a pointer whose target's lifetime has ended; using it would be undefined behaviour. A function must not return a pointer to a local automatic object.

### 6. Guided lab
1. Compile the multi-file program with warnings enabled.
2. Remove `maths.c` from the link command and observe the linker error.
3. Change the declaration in the header so it no longer matches the definition; inspect the compiler diagnostics.
4. Add a file-scope static function and inspect how its symbol visibility differs.
5. Use `readelf` and `objdump` to inspect object metadata and disassembly.
6. Record which observations are language semantics and which are ELF/toolchain details.

### 7. Independent practice
Create a three-file C program with a public header, one implementation file and one caller. Include:
- a public function;
- a file-local helper declared `static`;
- a static-duration counter;
- a local automatic variable;
- a dynamically allocated object with explicit cleanup.

Build with both GCC and Clang if available. Compare warnings and symbol tables, explain differences, and do not assume the output is identical across compilers.

### 8. Knowledge check
1. What is the purpose of a header declaration?  
   **Answer:** It communicates the function or object interface to other translation units for type checking.
2. Which stage resolves external symbols between object files?  
   **Answer:** Linking.
3. Does every local variable physically live on a machine stack?  
   **Answer:** No. Storage duration and lifetime are language concepts; physical placement is implementation-dependent and optimisation may eliminate storage.
4. Why is returning the address of an automatic local object unsafe?  
   **Answer:** Its lifetime ends when the function returns; dereferencing the dangling pointer has undefined behaviour.
5. What does file-scope `static` commonly do to a function or object name?  
   **Answer:** It gives internal linkage, limiting the name's visibility to that translation unit.

### 9. Mastery evidence
Submit all source files, build commands, successful output, a deliberate linker-failure example, symbol/disassembly excerpts and a storage-duration table. Include GCC/Clang version information if both are tested.

### 10. References
- ISO C draft N1570, translation units, linkage and storage duration: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — publicly available committee draft; the final ISO standard may be paid.
- GCC manual, overall options and compilation stages: https://gcc.gnu.org/onlinedocs/gcc/ — free official documentation.
- Clang command guide: https://clang.llvm.org/docs/CommandGuide/clang.html — free official documentation.
- GNU Binutils documentation: https://sourceware.org/binutils/docs/ — free official tool documentation.
- Linux man-pages, `elf(5)`: https://man7.org/linux/man-pages/man5/elf.5.html — free manual page; ELF-specific.

## Day 12: C pointers, addresses and object lifetime

**Study time:** 100–130 minutes  
**Prerequisites:** C syntax, variables, functions, integer types, arrays and command-line compilation.  
**Tools:** C17 compiler (GCC or Clang), debugger and terminal.

### Learning outcomes
1. Explain the relationship between an object, its address and a pointer.
2. Use address-of and dereference operators safely.
3. Distinguish a null pointer, a valid pointer and a dangling pointer.
4. Explain array-to-pointer conversion and pointer arithmetic within an array object.
5. Diagnose common pointer errors using compiler warnings and sanitizers.

### 1. Addresses and pointer values
An object in C has a type, lifetime and storage location. The address-of operator `&` produces a pointer to an object. The dereference operator `*` accesses the object designated by a valid pointer. A pointer is not an integer that may be freely incremented or dereferenced: pointer arithmetic is constrained by the array object (or one-past position) to which it relates.

A pointer can be null, point to a live object of a compatible type, or be invalid/dangling. Only the first two cases have defined uses, and a null pointer must not be dereferenced.

### 2. Worked example
```c
#include <stdio.h>

int main(void) {
    int score = 42;
    int *pointer = &score;

    printf("score = %d\n", score);
    printf("address stored in pointer = %p\n", (void *)pointer);
    printf("value through pointer = %d\n", *pointer);

    *pointer = 57;
    printf("updated score = %d\n", score);
    return 0;
}
```

The pointer stores the address of `score`. Dereferencing it reads or writes the same object. The cast to `void *` is used for the `%p` format specifier. The printed address is an implementation-dependent representation; do not expect a fixed address across runs.

### 3. Pointer arithmetic and arrays
For an array `int values[4]`, the expression `values` is converted in most expressions to a pointer to its first element. If `int *p = values;`, then `p + 1` points to the next element, not the next byte. The compiler scales the arithmetic by `sizeof(int)`.

A pointer one past the final element may be formed and compared, but it must not be dereferenced. Moving farther outside the array or dereferencing the one-past pointer is undefined behaviour.

### 4. Worked trace
```c
int values[] = {10, 20, 30};
int *p = values;
printf("%d\n", *p);       // 10
printf("%d\n", *(p + 1)); // 20
printf("%td\n", (p + 2) - p); // 2 elements
```

Pointer subtraction is defined for pointers into the same array object (or one past it) and produces an element difference of type `ptrdiff_t`. It is not a byte count.

### 5. Guided lab
1. Compile with `-std=c17 -Wall -Wextra -Wpedantic -Wconversion`.
2. Print an array's elements using indexing and pointer iteration; compare the results.
3. Write a function that accepts `int *values` and a length. Explain why the pointer alone does not carry the array length.
4. Pass a null pointer and a zero length to a function with a clearly defined contract. Validate before dereferencing.
5. Compile a separate unsafe example that dereferences a null pointer only under a debugger or sanitizer demonstration environment; do not include it in the final program.

### 6. Independent practice
Implement a function that finds the maximum value in an integer array using pointer traversal. Define behaviour for an empty array and null pointer. Write tests for one element, duplicates, negative values, mixed values and invalid input. Explain how the pointer advances and why every dereference remains within the array.

### 7. Knowledge check
1. What does `&score` produce?  
   **Answer:** A pointer to the object `score`.
2. What does `*pointer` mean when pointer is valid?  
   **Answer:** The object designated by pointer.
3. May a one-past pointer be dereferenced?  
   **Answer:** No. It may be formed for comparison or iteration termination but not dereferenced.
4. Does a pointer contain the array length?  
   **Answer:** No. The length must be passed or otherwise known.
5. Is a dangling pointer safe because it still contains an address?  
   **Answer:** No. The pointed-to object's lifetime has ended, so using the pointer to access it is undefined behaviour.

### 8. Mastery evidence
Submit source, warning-clean compile command, tests and a memory diagram showing objects and pointer relationships. Identify every pointer's target and lifetime in your explanation.

### 9. References
- ISO C draft N1570, §6.5.3.2 (Address and indirection operators) and §6.5.6 (Additive operators): https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — free committee draft; not the final ISO publication.
- GNU C manual: https://www.gnu.org/software/c-intro-and-ref/manual/ — free documentation.
- cppreference, C pointer: https://en.cppreference.com/w/c/language/pointer — free reference.
- SEI CERT C Coding Standard, pointer and memory rules: https://wiki.sei.cmu.edu/confluence/display/c/ — free secure-coding guidance.

## Day 13: Dynamic memory allocation — malloc, calloc, realloc and free

**Study time:** 100–130 minutes  
**Prerequisites:** Day 12 pointers, arrays, structs, functions and the distinction between automatic and allocated storage duration.  
**Tools:** GCC or Clang, AddressSanitizer and Valgrind where available.

### Learning outcomes
1. Explain why dynamic allocation is used when size or lifetime is not known at compile time.
2. Use `malloc`, `calloc`, `realloc` and `free` with correct size calculations.
3. Handle allocation failure without losing the original allocation.
4. Identify memory leaks, double frees, use-after-free and out-of-bounds access.
5. Apply a single-owner discipline to allocated memory.

### 1. Dynamic allocation
The standard library provides allocation functions:
- `malloc(size)` allocates a block of at least the requested size; its contents are indeterminate.
- `calloc(count, size)` allocates an array and initializes all bits to zero.
- `realloc(ptr, new_size)` changes the size of an allocation, possibly moving it.
- `free(ptr)` releases a previously allocated block; freeing null is a no-op.

Allocation may fail, in which case malloc/calloc return a null pointer. Never assume memory allocation succeeds.

### 2. Worked example: allocate an array
```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    size_t count = 5;
    int *values = malloc(count * sizeof *values);
    if (values == NULL) {
        fprintf(stderr, "allocation failed\n");
        return 1;
    }

    for (size_t i = 0; i < count; i++) {
        values[i] = (int)(i * 10);
    }

    for (size_t i = 0; i < count; i++) {
        printf("%d\n", values[i]);
    }

    free(values);
    values = NULL;
    return 0;
}
```

Using `sizeof *values` ties the allocation size to the pointed-to type. The program checks failure and releases the allocation exactly once. Setting the pointer to null after free is a useful local discipline, but it does not invalidate other aliases that may still point to the freed block.

### 3. Reallocation safely
Do not overwrite the only pointer to an allocation before checking whether `realloc` succeeded. Use a temporary:

```c
int *temporary = realloc(values, new_count * sizeof *values);
if (temporary == NULL) {
    /* values still owns the original allocation */
    free(values);
    return 1;
}
values = temporary;
```

If `realloc` succeeds, the old allocation is no longer usable; use the returned pointer. If it fails for a non-zero requested size, the original allocation remains valid. Handle zero-size requests explicitly because their semantics have portability nuances.

Also check multiplication overflow when calculating `count * sizeof *values` for untrusted or very large counts.

### 4. Common memory defects
- **Leak:** allocated memory becomes unreachable without being freed.
- **Double free:** the same allocation is released more than once.
- **Use after free:** code accesses an object after its allocated lifetime ends.
- **Out of bounds:** code accesses outside the allocated object.
- **Uninitialized read:** code reads indeterminate data from malloc storage.

These defects can cause crashes, data corruption and security vulnerabilities. Undefined behaviour means the C standard does not define the program's result; it is not merely a predictable crash.

### 5. Guided lab
1. Allocate an array of 10 integers, populate it and free it.
2. Use `calloc` and compare the initial values with malloc storage (do not read uninitialized malloc memory).
3. Expand the array with `realloc`, preserving the first 10 values.
4. Add failure handling using a temporary pointer.
5. Run AddressSanitizer with `-fsanitize=address -fno-omit-frame-pointer -g`.
6. Introduce a deliberate leak in a separate test program and observe the tool report; remove it before submission.

### 6. Independent practice
Implement a dynamic integer vector with fields `data`, `length` and `capacity`. Provide init, push, get and destroy functions. Define invariants:
- length is no greater than capacity;
- data is null exactly when capacity is zero (if you choose this representation);
- capacity growth does not lose existing values;
- destroy releases ownership and resets the structure.

Test empty, one-element, repeated growth, allocation-size overflow handling and destruction. Document who owns the allocation and whether copying the struct would create an unsafe alias.

### 7. Knowledge check
1. Does malloc initialize the allocated bytes to zero?  
   **Answer:** No. The contents are indeterminate.
2. What does calloc do differently?  
   **Answer:** It allocates an array and initializes the allocated bytes to all-bits-zero.
3. Why use a temporary for realloc?  
   **Answer:** If realloc fails, the original pointer remains valid; assigning directly could lose the only pointer.
4. What is a use-after-free?  
   **Answer:** Accessing an allocated object after its lifetime has ended.
5. Can setting one pointer to NULL fix all aliases after free?  
   **Answer:** No. Other pointers may still dangle.

### 8. Mastery evidence
Submit the dynamic vector, tests, sanitizer output and ownership diagram. Explain the allocation failure path and show that all allocated memory is released on every successful and error path.

### 9. References
- ISO C draft N1570, §7.22.3 (Memory management functions): https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — free committee draft.
- GNU C Library manual, *Memory Allocation*: https://www.gnu.org/software/libc/manual/html_node/Memory-Allocation.html — free documentation.
- AddressSanitizer documentation: https://clang.llvm.org/docs/AddressSanitizer.html — free tool documentation.
- Valgrind Quick Start: https://valgrind.org/docs/manual/quick-start.html — free tool documentation.

## Day 14: C structs, layout, padding and ownership

**Study time:** 100–130 minutes  
**Prerequisites:** C structs, pointers, arrays, dynamic allocation and integer types.  
**Tools:** C17 compiler, debugger, `sizeof`, `offsetof` and optional compiler record-layout output.

### Learning outcomes
1. Define a struct and access its members using dot and arrow operators.
2. Explain padding and alignment without assuming a universal struct layout.
3. Use `sizeof` and `offsetof` to inspect the current implementation.
4. Distinguish a struct value copy from a deep copy of pointed-to data.
5. Design an explicit ownership and destruction contract for a struct containing allocated memory.

### 1. Structs group related fields
A struct is an aggregate type whose members are stored as part of one object. It can make related data easier to pass between functions and document. A struct may contain pointers, but copying the struct copies pointer values; it does not automatically copy the objects those pointers designate.

### 2. Worked example: value and pointer access
```c
#include <stdio.h>

struct Point {
    int x;
    int y;
};

int main(void) {
    struct Point origin = { .x = 0, .y = 0 };
    struct Point *p = &origin;

    origin.x = 3;
    p->y = 4;
    printf("(%d, %d)\n", origin.x, origin.y);
}
```

The dot operator accesses a member through a struct value. The arrow operator accesses a member through a pointer and is equivalent to `(*p).y`. The output is `(3, 4)`.

### 3. Padding and alignment
A compiler may insert padding between members or at the end of a struct so that members satisfy alignment requirements. Consequently, `sizeof(struct)` can be larger than the sum of the member sizes. The exact layout depends on implementation and ABI; do not serialize a raw struct byte-for-byte as a portable file or network format.

Inspect the current compiler's layout:

```c
#include <stddef.h>
#include <stdio.h>

struct Sample {
    char flag;
    int count;
    short code;
};

int main(void) {
    printf("size=%zu\n", sizeof(struct Sample));
    printf("flag=%zu count=%zu code=%zu\n",
        offsetof(struct Sample, flag),
        offsetof(struct Sample, count),
        offsetof(struct Sample, code));
}
```

The output is evidence about this compiler, target and ABI. It is not a universal promise for all machines.

### 4. Shallow copy versus deep copy
Consider a struct with `char *name`. Assigning one struct to another copies the pointer value, so both structs refer to the same character array. If both objects believe they own the memory, destruction may double-free it. If one frees it, the other becomes dangling.

Choose one ownership model:
- borrowed pointer with documented lifetime;
- uniquely owned allocation with a destroy function and explicit move/transfer operation;
- shared ownership managed by a separate reference-counting design.

C does not automatically enforce these ownership contracts.

### 5. Guided lab
1. Define a `Student` struct with an ID, fixed-size name array and score.
2. Inspect its size and member offsets.
3. Create a second version with a dynamically allocated name pointer.
4. Copy the struct and draw the pointer graph.
5. Implement a clone function that allocates a separate name copy and a destroy function that frees only owned data.
6. Test clone independence by changing one name without changing the other.

### 6. Independent practice
Design a `Buffer` struct with pointer, length and capacity. Implement init, append, clone and destroy. State whether copying by assignment is allowed. If it is not safe, document that the caller must use clone or transfer ownership. Add tests for empty buffer, growth, clone independence and repeated destroy.

### 7. Knowledge check
1. What does assignment of a struct containing a pointer copy?  
   **Answer:** The member values, including the pointer value; it does not deep-copy the pointed-to object.
2. Why can sizeof(struct) exceed the sum of member sizes?  
   **Answer:** Padding may be inserted to satisfy alignment.
3. Is struct layout a portable serialization format?  
   **Answer:** No. Layout and padding depend on implementation and ABI.
4. What does the arrow operator do?  
   **Answer:** It accesses a member through a pointer to a struct.
5. Why must ownership be documented for pointer members?  
   **Answer:** To prevent leaks, double frees and use-after-free errors.

### 8. Mastery evidence
Submit source, layout output from your compiler, ownership diagrams, clone/destroy tests and a short portability note. Explain which properties are guaranteed by the C language and which are implementation observations.

### 9. References
- ISO C draft N1570, §6.7.2.1 (Structure and union specifiers): https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — free committee draft.
- cppreference, C struct: https://en.cppreference.com/w/c/language/struct — free reference.
- GNU C manual, structures: https://www.gnu.org/software/c-intro-and-ref/manual/ — free documentation.
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c/ — free secure-coding guidance.

## Day 15: Valgrind, sanitizers and systematic memory debugging

**Study time:** 100–130 minutes  
**Prerequisites:** C pointers, dynamic allocation, structs, compilation and the memory ownership model.  
**Tools:** GCC or Clang, Valgrind Memcheck on supported Linux systems, AddressSanitizer and a debugger.

### Learning outcomes
1. Distinguish invalid reads/writes, leaks, uninitialized reads and invalid frees.
2. Compile a diagnostic build with symbols and useful warnings.
3. Use Valgrind Memcheck or AddressSanitizer to identify a defect.
4. Trace a report to the responsible allocation and access site.
5. Build a minimal regression test and verify the fix.

### 1. Debugging memory errors
A program can compile and produce plausible output while still accessing invalid memory. The defect may surface much later because undefined behaviour does not have a predictable result. Memory tools instrument or observe execution to detect classes of defects that ordinary output checks may miss.

A diagnostic build should preserve useful information:
`cc -std=c17 -Wall -Wextra -Wpedantic -g -O0 program.c -o program`

For AddressSanitizer:
`cc -std=c17 -Wall -Wextra -Wpedantic -g -O1 -fsanitize=address,undefined -fno-omit-frame-pointer program.c -o program-asan`

### 2. Worked example: out-of-bounds access
```c
#include <stdlib.h>

int main(void) {
    int *values = malloc(3 * sizeof *values);
    if (!values) return 1;
    values[0] = 10;
    values[1] = 20;
    values[2] = 30;
    int bad = values[3]; /* invalid: valid indexes are 0, 1, 2 */
    free(values);
    return bad;
}
```

The access at index 3 is one element beyond the allocated array. A sanitizer build may report a heap-buffer-overflow and identify the source line. Fix the index or correct the loop bound; do not suppress the diagnostic.

### 3. Worked example: use-after-free
```c
int *value = malloc(sizeof *value);
if (!value) return 1;
*value = 12;
free(value);
value = NULL;
/* Any other alias to the allocation would still be dangling. */
```

Setting `value` to NULL prevents later accidental use through that particular variable, but aliases must also be managed. The real fix is a clear ownership contract that prevents references from outliving the allocation.

### 4. Guided lab
1. Run the safe dynamic-vector program from Day 13 under Memcheck or AddressSanitizer.
2. Create separate minimal programs for a leak, out-of-bounds read, use-after-free and double free.
3. Run each diagnostic build and save the relevant report.
4. Fix one defect at a time.
5. Re-run the same test and confirm the diagnostic is gone.
6. Add a regression test for the boundary that exposed the defect.

Do not run intentionally unsafe binaries on important data or production systems.

### 5. Interpret reports
Read the first invalid access report and the allocation stack. A report often contains both where memory was allocated and where the invalid operation occurred. Distinguish a direct leak from an indirect leak. Some allocations remain reachable at process exit; tool summaries should be interpreted rather than reduced to one headline number.

### 6. Independent practice
Take a small C program that owns a dynamic array and add a test harness covering empty input, capacity growth, invalid indexes and cleanup. Run both a normal build and a diagnostic build. Submit a table listing defect, evidence, root cause, fix and regression test.

### 7. Knowledge check
1. What does AddressSanitizer help detect?  
   **Answer:** Memory errors such as out-of-bounds accesses and use-after-free during an instrumented execution.
2. What does Valgrind Memcheck report?  
   **Answer:** Several memory-access and allocation errors, including invalid reads/writes and leaks.
3. Does a clean sanitizer run prove a program is defect-free?  
   **Answer:** No. Only executed paths are checked, and tools detect specific classes of errors.
4. Why compile with debug symbols?  
   **Answer:** They help tools map machine instructions and stack traces back to source locations.
5. Why create a regression test?  
   **Answer:** To ensure the same defect is not reintroduced.

### 8. Mastery evidence
Submit source, diagnostic commands, sanitized reports for the deliberate defects, corrected code and regression tests. Explain one limitation of the tool and why static reasoning about ownership remains necessary.

### 9. References
- Valgrind User Manual, Memcheck: https://valgrind.org/docs/manual/mc-manual.html — free tool documentation.
- Clang AddressSanitizer: https://clang.llvm.org/docs/AddressSanitizer.html — free tool documentation.
- Clang UndefinedBehaviorSanitizer: https://clang.llvm.org/docs/UndefinedBehaviorSanitizer.html — free tool documentation.
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c/ — free secure-coding guidance.

## Day 16: PostgreSQL relational foundations, keys and constraints

**Study time:** 100–130 minutes  
**Prerequisites:** Tables, records, data types, SQL basics and application-level data modelling.  
**Tools:** PostgreSQL 16+, psql or pgAdmin, and a local database. A free local installation is sufficient; a hosted service is optional.

### Learning outcomes
1. Model entities and relationships using relational tables.
2. Choose primary keys, foreign keys and appropriate data types.
3. Apply NOT NULL, UNIQUE, CHECK and referential constraints.
4. Write joins and aggregate queries over related tables.
5. Explain why integrity belongs in the database as well as the application.

### 1. Relational model
A relation is represented in practice as a table with rows and columns. A primary key identifies each row. A foreign key enforces a relationship to another table. Constraints encode rules that should remain true even when data is written by different application services or direct SQL clients.

A database is not merely a place to store JSON. A relational schema makes relationships and integrity requirements explicit.

### 2. Worked schema: students and courses
```sql
CREATE TABLE students (
    student_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL CHECK (length(trim(display_name)) >= 2)
);

CREATE TABLE courses (
    course_id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    course_code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL
);

CREATE TABLE enrollments (
    student_id BIGINT NOT NULL REFERENCES students(student_id) ON DELETE CASCADE,
    course_id BIGINT NOT NULL REFERENCES courses(course_id) ON DELETE RESTRICT,
    enrolled_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    PRIMARY KEY (student_id, course_id)
);
```

The enrollment table models a many-to-many relationship. Its composite primary key prevents the same student from enrolling in the same course twice. The foreign keys prevent orphan enrolment records.

### 3. Insert and query data
```sql
INSERT INTO students (email, display_name)
VALUES ('learner@example.test', 'Nova Learner');

INSERT INTO courses (course_code, title)
VALUES ('CS201', 'Data Structures');

INSERT INTO enrollments (student_id, course_id)
SELECT s.student_id, c.course_id
FROM students s CROSS JOIN courses c
WHERE s.email = 'learner@example.test'
  AND c.course_code = 'CS201';

SELECT s.display_name, c.course_code, c.title, e.enrolled_at
FROM enrollments e
JOIN students s USING (student_id)
JOIN courses c USING (course_id);
```

The `JOIN` combines related rows through keys. A join condition should be explicit; accidental cross joins can multiply row counts.

### 4. Guided lab
1. Create the schema in a disposable local database.
2. Insert two students and three courses.
3. Create several enrolments.
4. Attempt a duplicate enrolment and observe the primary-key violation.
5. Attempt an enrolment for a nonexistent student and observe the foreign-key violation.
6. Add a CHECK constraint for a valid course status.
7. Query enrolments by student and count learners per course.

### 5. Independent practice
Design a normalized schema for assignments and submissions. Identify entities, primary keys, foreign keys, uniqueness rules and deletion behaviour. Explain why an assignment submission should reference a learner and assignment rather than duplicate all their details in every row. Write a query that lists each assignment with its submission count, including assignments with zero submissions.

### 6. Knowledge check
1. What does a primary key guarantee?  
   **Answer:** A unique, non-null identifier for each row.
2. What does a foreign key enforce?  
   **Answer:** Referential integrity between related tables.
3. Why use a composite key in enrollments?  
   **Answer:** To prevent duplicate pairs of student and course.
4. What is the purpose of a CHECK constraint?  
   **Answer:** To enforce a predicate over inserted or updated values.
5. Why use a LEFT JOIN for assignments and submissions?  
   **Answer:** It retains assignments even when no matching submission exists.

### 7. Mastery evidence
Submit schema DDL, test inserts including invalid cases, at least four queries and an ER diagram. Explain the key constraints and deletion semantics in plain language.

### 8. References
- PostgreSQL 16 documentation, *SQL*: https://www.postgresql.org/docs/16/sql.html — free official documentation.
- PostgreSQL 16, *Constraints*: https://www.postgresql.org/docs/16/ddl-constraints.html — free official documentation.
- PostgreSQL Tutorial: https://www.postgresql.org/docs/16/tutorial.html — free official tutorial.
- *Database Design — 2nd Edition*, BCcampus: https://opentextbc.ca/dbdesign01/ — free open textbook; verify licence on the book page.

## Day 17: Transactions, ACID and failure handling

**Study time:** 100–130 minutes  
**Prerequisites:** Day 16 relational schema, SQL INSERT/UPDATE/DELETE and basic concurrency concepts.  
**Tools:** PostgreSQL 16+, psql and two terminal sessions.

### Learning outcomes
1. Explain atomicity, consistency, isolation and durability.
2. Group related SQL statements into a transaction.
3. Use COMMIT and ROLLBACK to preserve business invariants.
4. Demonstrate a lost update or conflicting write with two sessions.
5. Explain why transaction boundaries belong around a complete business operation.

### 1. Why transactions?
A business operation often changes several rows. A course enrolment might create an enrollment row and reserve a limited seat. If one update succeeds and another fails, the database may be left in an invalid state. A transaction groups the operations so they succeed together or are rolled back together.

ACID describes four important properties:
- **Atomicity:** all-or-nothing transaction effects.
- **Consistency:** a committed transaction preserves declared constraints and application invariants.
- **Isolation:** concurrent transactions are controlled according to the selected isolation level.
- **Durability:** committed changes survive failures according to the database's durability configuration.

### 2. Worked example: transfer between accounts
```sql
BEGIN;

UPDATE accounts
SET balance = balance - 25
WHERE account_id = 1 AND balance >= 25;

-- The application must verify exactly one row was updated.
UPDATE accounts
SET balance = balance + 25
WHERE account_id = 2;

COMMIT;
```

This illustrates the shape of a transfer, but a production-safe implementation must check both affected-row counts and handle errors. If the debit affects zero rows, the application should roll back rather than credit the destination. Use a stored procedure or application transaction that checks each step.

### 3. Worked transaction with rollback
In psql:
```sql
BEGIN;
UPDATE accounts SET balance = balance - 25 WHERE account_id = 1;
SELECT account_id, balance FROM accounts;
ROLLBACK;
SELECT account_id, balance FROM accounts;
```

The second query shows that the uncommitted change was undone. Other sessions do not see the uncommitted update under PostgreSQL's normal isolation model.

### 4. Guided lab: two sessions
1. Create two accounts and insert starting balances.
2. Open two psql sessions.
3. In session A, begin a transaction and update account 1 without committing.
4. In session B, read account 1 and observe the isolation behaviour.
5. Commit session A and repeat the read.
6. Try a transfer where the source balance is insufficient; verify that no partial transfer remains.
7. Record the commands and results.

### 5. Independent practice
Implement an order-placement transaction that creates an order and decrements inventory. Prevent inventory from becoming negative. Test two concurrent attempts to buy the final item. Your solution should allow at most one successful purchase. Explain the row lock or conditional update that enforces the invariant.

### 6. Knowledge check
1. What does atomicity mean?  
   **Answer:** A transaction's changes are committed together or rolled back together.
2. Does consistency mean every possible business rule is automatically known by PostgreSQL?  
   **Answer:** No. Constraints and transaction logic must encode the required invariants.
3. What does rollback do?  
   **Answer:** It aborts the current transaction and discards its uncommitted changes.
4. Why check affected-row counts?  
   **Answer:** A statement may match zero rows without raising an error, even when the business operation requires exactly one.
5. Does a successful COMMIT guarantee durability under every possible hardware failure?  
   **Answer:** Durability depends on database configuration and storage guarantees; correct production settings matter.

### 7. Mastery evidence
Submit transaction scripts, two-session trace, invalid-transfer tests and the inventory concurrency test. Explain how your design prevents partial updates and preserves the non-negative inventory invariant.

### 8. References
- PostgreSQL 16 documentation, *Transactions*: https://www.postgresql.org/docs/16/tutorial-transactions.html — free official tutorial.
- PostgreSQL 16, *Explicit Locking*: https://www.postgresql.org/docs/16/explicit-locking.html — free official documentation.
- PostgreSQL 16, *MVCC Introduction*: https://www.postgresql.org/docs/16/mvcc-intro.html — free official documentation.
- PostgreSQL 16, *INSERT ... ON CONFLICT*: https://www.postgresql.org/docs/16/sql-insert.html — free official reference.

## Day 18: Transaction isolation, locks and concurrent updates

**Study time:** 100–130 minutes  
**Prerequisites:** ACID, transactions, PostgreSQL SQL, primary/foreign keys and concurrent client sessions.  
**Tools:** PostgreSQL 16+, psql or a database client with two independent sessions.

### Learning outcomes
1. Explain dirty reads, non-repeatable reads, phantom reads and serialization anomalies.
2. Describe PostgreSQL's default READ COMMITTED behaviour.
3. Use row-level locks and conditional updates to protect a business invariant.
4. Recognize deadlock conditions and interpret a deadlock error.
5. Choose an isolation strategy based on correctness requirements and measured contention.

### 1. Why isolation matters
Two transactions may read and update the same data at the same time. Without an isolation model, one operation may overwrite another or observe a combination of values that never existed as a valid business state. Isolation defines which concurrent effects are visible.

PostgreSQL uses multiversion concurrency control (MVCC). Under READ COMMITTED, each statement sees a snapshot of committed data as of the start of that statement. A later statement in the same transaction can see commits that were not visible to an earlier statement. This is different from REPEATABLE READ, which provides a stable transaction snapshot, and SERIALIZABLE, which detects executions that cannot be explained by a serial ordering and may abort one transaction.

### 2. Anomaly vocabulary
- **Dirty read:** observing another transaction's uncommitted data. PostgreSQL does not allow this under its supported isolation levels.
- **Non-repeatable read:** the same row read twice yields a different committed value because another transaction changed it.
- **Phantom:** repeating a predicate query returns a different set of rows because another transaction inserted or deleted matching rows.
- **Lost update:** one transaction's write overwrites another's intended update.
- **Write skew:** transactions update different rows based on a shared predicate, jointly violating an invariant.

The exact anomaly behaviour depends on the isolation level and database implementation.

### 3. Worked example: lost update pattern
Suppose two sessions read a counter value of 10, each adds 1 in application code, then both write 11. The final value is 11 rather than 12. The update was not expressed as an atomic database operation.

A safer statement is:
```sql
UPDATE counters
SET value = value + 1
WHERE counter_id = 1;
```
The database applies the arithmetic update to the row under its concurrency controls. For more complex invariants, use a transaction and an appropriate lock or isolation level.

### 4. Guided lab: row locks
1. Create a `seats` table with one row and one available seat.
2. In session A, begin a transaction and select the row `FOR UPDATE`.
3. In session B, attempt to select the same row `FOR UPDATE`; observe that it waits.
4. In session A, decrement the seat count and commit.
5. Observe session B resume and re-read the current row.
6. Repeat with a conditional update:
```sql
UPDATE seats
SET available = available - 1
WHERE event_id = 1 AND available > 0
RETURNING available;
```
7. Run two clients concurrently and verify that the number of successful reservations never exceeds capacity.

### 5. Deadlocks
A deadlock occurs when transactions wait in a cycle. For example, transaction A locks row 1 and requests row 2, while transaction B locks row 2 and requests row 1. PostgreSQL detects deadlocks and aborts one transaction. Applications must be prepared to retry safe transactions after a deadlock or serialization failure.

A common prevention strategy is to acquire locks in a consistent order. Keep transactions short and avoid waiting for user input or remote network calls while holding database locks.

### 6. Independent practice
Build a concurrent inventory reservation test with two clients and a limited stock count. Compare:
- a read-then-write implementation;
- an atomic conditional update;
- a SELECT FOR UPDATE transaction;
- SERIALIZABLE isolation with retry handling.

Record correctness, number of aborted/retried transactions and latency under a repeatable workload. Do not infer performance from a single run.

### 7. Knowledge check
1. What is PostgreSQL's default isolation level?  
   **Answer:** READ COMMITTED.
2. Does PostgreSQL permit dirty reads?  
   **Answer:** No. READ UNCOMMITTED is treated as READ COMMITTED.
3. What does SELECT FOR UPDATE do?  
   **Answer:** It locks selected rows against conflicting updates/locking operations until the transaction ends.
4. What happens when PostgreSQL detects a deadlock?  
   **Answer:** It aborts one transaction to break the wait cycle.
5. Why can SERIALIZABLE transactions still fail?  
   **Answer:** PostgreSQL may abort a transaction when it detects a serialization anomaly; the application must safely retry.

### 8. Mastery evidence
Submit a two-session trace, inventory test, deadlock demonstration or controlled explanation, and a comparison of isolation choices. Show that no test run allows more reservations than available inventory.

### 9. References
- PostgreSQL 16, *Transaction Isolation*: https://www.postgresql.org/docs/16/transaction-iso.html — free official documentation.
- PostgreSQL 16, *Explicit Locking*: https://www.postgresql.org/docs/16/explicit-locking.html — free official documentation.
- PostgreSQL 16, *MVCC*: https://www.postgresql.org/docs/16/mvcc.html — free official documentation.
- Berenson et al., *A Critique of ANSI SQL Isolation Levels*: https://www.microsoft.com/en-us/research/publication/a-critique-of-ansi-sql-isolation-levels/ — research paper; free author-hosted copy.

## Day 19: Integrated memory-to-database service

**Study time:** 120–150 minutes  
**Prerequisites:** C pointers and allocation, structs, PostgreSQL schema design, transactions, isolation and basic network programming.  
**Tools:** C17 compiler, PostgreSQL 16+, libpq development headers, Make or CMake, and sanitizers.

### Learning outcomes
1. Design a small C service that validates input, manages memory and persists records in PostgreSQL.
2. Separate parsing, domain logic, database access and transport concerns.
3. Use parameterized SQL rather than string concatenation.
4. Handle allocation, database and transaction failures without leaking resources.
5. Test end-to-end behaviour and document ownership across module boundaries.

### 1. Architecture
Build a small inventory or reading-list service. Keep the baseline deliberately bounded:
- input layer parses a request;
- domain layer validates the operation;
- repository layer executes parameterized SQL;
- PostgreSQL enforces keys and constraints;
- output layer serializes the result.

Do not combine all code in one main function. Define ownership for strings and buffers passed between layers.

### 2. Worked example: parameterized SQL
With libpq, use `PQexecParams` rather than constructing SQL by concatenating user input. The SQL statement contains placeholders and values are passed separately. This prevents input such as quotes or SQL fragments from changing the query structure.

Illustrative call:
```c
const char *values[] = { item_name };
PGresult *result = PQexecParams(
    connection,
    "INSERT INTO items(name) VALUES($1) RETURNING item_id",
    1, NULL, values, NULL, NULL, 0
);
if (PQresultStatus(result) != PGRES_TUPLES_OK) {
    /* report a safe error; inspect PQerrorMessage for diagnostics */
}
PQclear(result);
```

This snippet omits connection setup, input validation and full error cleanup. In your implementation every `PGresult` must be cleared and every connection closed on all paths.

### 3. Transaction and resource lifecycle
A database transaction must not be left open after an error. Use a single cleanup path or carefully structured helper functions. A typical operation is:
1. validate request;
2. begin transaction;
3. execute parameterized statement;
4. verify result and affected row count;
5. commit;
6. on any failure, roll back;
7. release result and connection resources.

Avoid returning from multiple branches while leaking a result object or leaving a transaction active.

### 4. Guided lab
1. Create a local PostgreSQL database and the item table.
2. Build a C program that connects using environment-provided connection settings. Do not hard-code passwords in source or commit them.
3. Insert a record with PQexecParams.
4. Read it back and print a stable representation.
5. Attempt a duplicate or invalid insert and handle the database error.
6. Add a transaction that creates an item and an audit row together.
7. Run AddressSanitizer and Valgrind where available.
8. Test a failed connection and confirm the program exits cleanly without leaking memory.

### 5. Independent practice
Extend the service with an inventory quantity update. Use a transaction and a conditional update that prevents negative stock. Add an integration test that sends two concurrent reservations for the last item and verifies exactly one succeeds. Use a test database and clean up test records after each run.

### 6. Knowledge check
1. Why use PQexecParams?  
   **Answer:** It separates SQL structure from parameter values and helps prevent SQL injection.
2. Who owns the PGresult returned by libpq?  
   **Answer:** The caller must release it with PQclear.
3. Why use one cleanup path?  
   **Answer:** It reduces the chance of leaks and incomplete transaction cleanup.
4. Why store credentials outside source code?  
   **Answer:** To reduce secret exposure and allow secure environment-specific configuration.
5. What must the inventory transaction guarantee?  
   **Answer:** The quantity cannot become negative, even under concurrent requests.

### 7. Mastery evidence
Submit schema, C source, build instructions, tests, sanitizer report, SQL trace with sensitive values redacted and a module/ownership diagram. Demonstrate parameterized input and concurrent inventory correctness.

### 8. References
- PostgreSQL libpq documentation: https://www.postgresql.org/docs/16/libpq.html — free official documentation.
- PostgreSQL, *PQexecParams*: https://www.postgresql.org/docs/16/libpq-exec.html — free official reference.
- SEI CERT C Coding Standard: https://wiki.sei.cmu.edu/confluence/display/c/ — free secure-coding guidance.
- AddressSanitizer: https://clang.llvm.org/docs/AddressSanitizer.html — free tool documentation.
- PostgreSQL Tutorial: https://www.postgresql.org/docs/16/tutorial.html — free official tutorial.

## Day 20: Year 2 capstone and technical defense

**Study time:** 2–3 project days plus a 20–30 minute defense  
**Prerequisites:** All Year 2 lessons: JVM, object model, algorithms, C memory management, diagnostics and relational databases.  
**Tools:** JDK 17+, C17 compiler, PostgreSQL 16+, Git, test frameworks and a presentation/diagram tool.

### Capstone brief
Build a small, testable data-management service that combines a Java-facing API or command-line client, a C component that performs a well-defined memory-sensitive operation, and a PostgreSQL persistence layer. The system must have a clear reason for each language boundary. If an FFI boundary is unnecessary, justify a simpler design rather than adding complexity for appearance.

### Learning outcomes
You will demonstrate that you can:
1. analyze requirements and define measurable acceptance criteria;
2. explain JVM execution, object references and polymorphic design;
3. select data structures using complexity and workload evidence;
4. write C code with explicit ownership and safe allocation;
5. use diagnostic tools to identify and fix memory errors;
6. model relational data and preserve invariants under transactions;
7. test concurrency and communicate limitations.

### 1. Required deliverables
- problem statement, user stories and non-goals;
- architecture and data-flow diagrams;
- Java and C source with documented module contracts;
- database schema, constraints and migrations;
- parameterized database operations;
- unit and integration tests;
- C compiler warnings and sanitizer/Valgrind evidence;
- concurrency test for one stated invariant;
- performance note with workload and environment;
- reproducible build and setup instructions;
- final report and oral defense.

### 2. Suggested project
A small library inventory service is suitable:
- Java layer handles a typed command or API request;
- C library validates or transforms a bounded data buffer;
- PostgreSQL stores books, loans and audit records;
- transactions ensure that a book cannot be loaned twice;
- automated tests cover invalid input, memory boundaries and concurrent loan attempts.

The architecture is illustrative. A simpler single-language solution may be accepted if the assignment's goal is algorithmic and database reasoning rather than FFI; explain the design choice.


### Worked example
A complete submission for this capstone should be narrow enough to reproduce. For example, implement one end-to-end request that validates input, performs one domain operation, persists it transactionally, and returns a documented result. Demonstrate one invalid input, one injected dependency failure and one recovery path. Record exact commands, tool versions and outputs; do not substitute screenshots of an unrun design for execution evidence.

### Guided practice
Build the smallest vertical slice first. Write acceptance tests before implementation, then implement the domain operation, persistence boundary and error path. Run the tests after each layer and inspect the stored state after both success and rollback. Ask a peer to follow the README from a clean checkout and note every missing instruction.

### Independent practice
Add one additional requirement that is not in the starter example, such as a new query, a concurrency invariant or a recovery path. Update the tests, architecture diagram and documentation. Explain why the extension does not weaken the original requirements.

### Knowledge check
1. Why begin with a vertical slice? **Answer:** It validates the most important integration path before adding optional complexity.
2. What makes a test reproducible? **Answer:** Fixed inputs, documented environment, exact commands and verifiable expected results.
3. Why test failure paths? **Answer:** Correctness includes safe behaviour when dependencies or inputs fail.
4. Does a successful unit test prove the whole system works? **Answer:** No; integration and end-to-end behaviour need separate evidence.
5. Why state unimplemented work? **Answer:** It prevents a design proposal from being mistaken for a working feature.

### 3. Milestones
1. Define the invariants and acceptance tests.
2. Design schema and API contracts.
3. Implement and test the Java domain model.
4. Implement C data handling with explicit ownership.
5. Integrate PostgreSQL with parameterized statements and transactions.
6. Run memory diagnostics and correct defects.
7. Test concurrent updates and failure handling.
8. Measure one performance question using a reproducible workload.
9. Rebuild from a clean checkout and prepare the defense.

### 4. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Requirements and architecture | 15% | Scope, diagrams and justified boundaries |
| Java and algorithmic correctness | 15% | Source, tests and complexity analysis |
| C memory safety | 20% | Ownership contracts and diagnostic evidence |
| Database design and integrity | 20% | Schema, constraints and transaction tests |
| Testing and reproducibility | 15% | Clean build, integration tests and test data |
| Technical communication | 15% | Report, limitations and oral defense |

### 5. Oral defense questions
- Which object owns each allocated buffer and how is that ownership transferred?
- What happens when malloc or a database operation fails?
- Why did you choose the data structure used for the main operation?
- Which database constraint protects the key invariant?
- How did you test concurrent requests?
- What evidence shows the memory bug is fixed?
- What is the most important limitation of your implementation?

### 6. Mastery evidence
Submit a tagged repository commit, build transcript, tests, schema, sanitizer reports, concurrency trace, performance note and defense recording or assessor notes. Do not fabricate benchmark or diagnostic output. Mark any extension that was not completed.

### 7. References
- Java Virtual Machine Specification: https://docs.oracle.com/javase/specs/jvms/se17/html/ — free specification.
- ISO C draft N1570: https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf — free committee draft.
- PostgreSQL 16 documentation: https://www.postgresql.org/docs/16/ — free official documentation.
- Valgrind manual: https://valgrind.org/docs/manual/ — free tool documentation.
- Git documentation: https://git-scm.com/doc — free official documentation.

