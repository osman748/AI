# Year 6 — Systems, AI and Reliability Engineering: Daily Curriculum

**Open resources:** [Nova's curated open academic resource catalogue](https://github.com/osman748/AI/blob/main/docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](https://github.com/osman748/AI/blob/main/docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


**Delivery plan:** 20 modules × 5 focused study days = 100 instructional days. Each day assumes a guided 5–6 hour studio block, adjustable to the learner's access to hardware. All cloud, GPU and security exercises have local or simulated alternatives. Never scan or test systems without explicit authorization.

## Entry readiness and statistics bridge — complete before Module 1

**Required background:** Linux command-line use; C/C++ or Go fundamentals; CPU, memory and process concepts; introductory statistics. Years 2–3 provide much of the programming and systems background, but learners should verify these skills before starting the advanced studio.

### Statistics readiness (required if not already mastered)

**Target time:** 2–3 hours. Use a spreadsheet, calculator or a short Python script.

You should be able to:
1. Distinguish a population from a sample and explain why a sample statistic is not automatically the population parameter.
2. Calculate and interpret mean, median, range and sample variance/standard deviation.
3. Explain percentiles and why the 50th, 95th and 99th percentiles are useful for latency measurements.
4. Read a histogram and identify skew, outliers and multimodality.
5. Explain that correlation does not establish causation and that repeated measurements may not be independent.
6. Describe a confidence interval as a procedure with a stated coverage interpretation, not as a probability that a fixed parameter moves around after observing the data.

**Worked mini-example:** For the measurements 10, 12, 12, 14 and 22, the mean is 14, the median is 12, and the range is 12. The mean is pulled upward by the largest value; reporting only the mean hides the distribution. For an even number of observations, the median is the average of the two middle ordered values. Do not infer a stable tail-latency percentile from five observations.

**Readiness task:** calculate these summaries for a dataset of at least 30 observations, plot a histogram, report the sample size and measurement method, and explain one limitation. For performance experiments, retain raw observations and repeat runs; do not report a single best run as representative.

Free preparation: [OpenStax Introductory Statistics](https://openstax.org/details/books/introductory-statistics) and [NIST/SEMATECH e-Handbook of Statistical Methods](https://www.itl.nist.gov/div898/handbook/). Check the relevant chapter and use the methods appropriate to the data.

If the programming or Linux prerequisites are not secure, complete the relevant earlier-year lessons or an equivalent bridge before beginning. Do not skip the statistics readiness task simply because a benchmark tool produces a chart.

## Module 1: C++ ownership and atomics

### Module 1 — Day 1: RAII and deterministic lifetime

**Learning outcomes**
- Distinguish automatic, dynamic and static storage duration from object lifetime.
- Explain constructors, destructors, stack unwinding and RAII.
- Use a scope-bound owner to guarantee resource release on both normal and exceptional exits.

**Lesson: the resource-lifetime problem**
A resource is something that must be acquired and later released: heap memory, a file descriptor, a mutex lock or a network handle. A leak occurs when release is skipped; a double-free occurs when two paths both believe they own the same resource. Manual cleanup is fragile because every return and error branch must remember to release the resource.

C++ uses object lifetime to make cleanup deterministic. When an object leaves scope, its destructor runs. Resource Acquisition Is Initialization (RAII) binds resource ownership to an object's lifetime: acquire in a constructor or factory, release in the destructor. Stack unwinding also destroys already-constructed local objects when an exception propagates.

**Worked example**
```cpp
#include <fstream>
#include <stdexcept>
#include <string>

std::string first_line(const std::string& path) {
    std::ifstream file(path);       // acquires file resource
    if (!file) throw std::runtime_error("cannot open file");
    std::string line;
    std::getline(file, line);
    return line;                    // file destructor closes it
}
```
The file closes whether the function returns normally or throws after opening it. The object owns the stream resource; callers do not need a separate close call. This is the core RAII guarantee.

**Guided studio**
1. Compile with C++20 and enable warnings (for example, `-Wall -Wextra -Wpedantic`).
2. Add a small scope-logging class whose constructor prints “acquire” and destructor prints “release”.
3. Test normal scope exit, an early return and an exception thrown after construction.
4. Draw the order in which two local objects are destroyed; destruction is reverse construction order.
5. Use AddressSanitizer/LeakSanitizer where available, while noting that tools complement rather than replace ownership reasoning.

**Independent practice**
Implement a small `ScopedTimer` that records a start time in its constructor and reports elapsed time in its destructor. Make it non-copyable if copying would cause duplicate reports. Test nested scopes and exception unwinding.

**Knowledge check**
1. Why does RAII work during exception unwinding?
2. What is the difference between storage duration and object lifetime?
3. Why should a destructor generally not throw?
4. Which object should own a file handle shared by several functions?

**Homework and evidence**
Submit source, compiler command, output for all three exit paths, and a diagram showing construction/destruction order. Explain one limitation of your design and include a reproducible README.

**Suggested open resources**
- ISO C++ Core Guidelines, R.1–R.6 (resource management): https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-resource — free to read; guidance, not a language specification.
- cppreference, RAII and object lifetime: https://en.cppreference.com/w/cpp/language/raii — free reference; check the linked standard-version notes. These pages are not automatically licensed for republication.
- cppreference, `std::ifstream`: https://en.cppreference.com/w/cpp/io/basic_ifstream — free reference; use the constructor, state and destructor sections.

---
### Module 1 — Day 2: Unique and shared ownership

**Learning outcomes**
- Select `std::unique_ptr` or `std::shared_ptr` based on an explicit ownership model.
- Explain move transfer, reference counting, weak references and ownership cycles.
- Identify when a non-owning reference is safer and clearer than shared ownership.

**Lesson: ownership is a design decision**
Ownership answers: who is responsible for the resource's lifetime? Prefer one clear owner. `std::unique_ptr<T>` expresses exclusive ownership; it cannot be copied, but can be moved. A move transfers responsibility and leaves the source empty. `std::shared_ptr<T>` expresses shared lifetime using a control block and reference count. Copies share ownership; destruction of the final owning pointer destroys the object. The control block and atomic reference-count operations have costs, so shared ownership should not be the default.

A `std::weak_ptr<T>` observes an object managed by shared pointers without extending its lifetime. Call `lock()` to obtain a temporary shared owner; it may fail if the object has already been destroyed. This breaks cycles such as parent-child graphs where both sides otherwise own each other.

**Worked example**
```cpp
#include <memory>
#include <iostream>

struct Document { explicit Document(int n) : id(n) {} int id; };

int main() {
    auto owner = std::make_unique<Document>(7);
    auto recipient = std::move(owner);
    std::cout << (owner == nullptr) << "\\n"; // 1: ownership moved
    std::cout << recipient->id << "\\n";       // 7
}
```
There is exactly one owner after the move. If two independent components truly need to keep an object alive, use `shared_ptr`; if one component merely needs temporary access, pass a reference or pointer with a documented lifetime instead.

**Guided studio**
1. Draw an ownership graph for a document editor: editor owns documents; a search operation only borrows one.
2. Implement the graph with `unique_ptr` and pass `Document&` to read-only functions.
3. Change the design so two sessions legitimately share a cache entry; justify `shared_ptr`.
4. Create a parent/child shared-pointer cycle, observe why destruction does not occur, then replace one edge with `weak_ptr`.
5. Check moved-from pointers before dereferencing; never assume a moved-from `unique_ptr` still owns the object.

**Independent practice**
Implement a small tree with exclusive child ownership. Add a non-owning parent observer and document its lifetime invariant. Compare it with a shared-ownership design in a one-page decision note.

**Knowledge check**
1. What does moving a `unique_ptr` transfer?
2. Why can shared-pointer cycles leak?
3. Does `weak_ptr` keep an object alive?
4. When is a reference preferable to another smart pointer?

**Homework and evidence**
Submit the ownership diagram, code, tests for moved-from and expired weak pointers, and a short trade-off analysis covering clarity, lifetime and overhead.

**Suggested open resources**
- cppreference, `std::unique_ptr`: https://en.cppreference.com/w/cpp/memory/unique_ptr — free reference; API and ownership semantics.
- cppreference, `std::shared_ptr`: https://en.cppreference.com/w/cpp/memory/shared_ptr — free reference; control blocks and reference counts.
- cppreference, `std::weak_ptr`: https://en.cppreference.com/w/cpp/memory/weak_ptr — free reference; observer semantics and cycle avoidance.
- ISO C++ Core Guidelines, R.20–R.24: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#Rr-owner — free to read; guidance, not a redistribution licence.

---
### Module 1 — Day 3: Templates, constexpr and concepts

**Learning outcomes**
- Explain how function and class templates support generic programming.
- Distinguish compile-time evaluation from runtime execution.
- Constrain template interfaces with concepts and interpret useful compiler diagnostics.

**Lesson: reusable algorithms with checked requirements**
A template is a parameterized program pattern. The compiler instantiates it for concrete types or values. Templates allow one algorithm to work with multiple types without runtime type checks. A concept names a compile-time requirement that a type must satisfy. Constraints make interfaces clearer and move errors closer to the point of use.

`constexpr` permits an expression or function to be evaluated at compile time when its inputs and operations allow it; it can also be called at runtime. `consteval` requires immediate compile-time evaluation. Neither keyword means “all calls are automatically faster”; use them to express semantics and enable compile-time validation.

**Worked example**
```cpp
#include <concepts>
#include <iostream>

template <std::integral T>
constexpr T square(T value) {
    return value * value;
}

int main() {
    constexpr int answer = square(6); // compile-time result: 36
    std::cout << answer << '\\n';
    std::cout << square(2L) << '\\n'; // valid for another integral type
}
```
The concept `std::integral` restricts the template argument. Calling `square(2.5)` fails constraint checking rather than silently accepting a floating-point type. Be aware that integer multiplication can overflow; compile-time evaluation does not remove that domain issue.

**Guided studio**
1. Compile the example with a C++20 compiler.
2. Add a deliberately invalid call and read the diagnostic: identify the failed constraint.
3. Write a generic `clamp_value` or `sum_range` function constrained by the operations it needs.
4. Add `static_assert` checks for known compile-time cases.
5. Compare a template overload with a runtime-polymorphic interface; record the trade-off in compile-time complexity, code size and flexibility.

**Independent practice**
Create a `FixedBuffer<T, N>` type whose capacity is a non-type template parameter. Validate `N > 0` at compile time and test integer and string element types. Explain which checks happen at compile time and which still happen at runtime.

**Knowledge check**
1. What does template instantiation produce?
2. How does a concept improve a template interface?
3. Can a constexpr function execute at runtime?
4. Why does compile-time evaluation not guarantee arithmetic safety?

**Homework and evidence**
Submit code, compiler version, one successful and one intentionally failing compilation, static assertions, and a short explanation of the type requirements.

**Suggested open resources**
- cppreference, templates: https://en.cppreference.com/w/cpp/language/templates — free reference; template declarations and instantiation.
- cppreference, constraints and concepts: https://en.cppreference.com/w/cpp/language/constraints — free reference; C++20 constraints and subsumption.
- cppreference, `constexpr`: https://en.cppreference.com/w/cpp/language/constexpr — free reference; compile-time evaluation rules.
- ISO C++ Core Guidelines, T.10–T.13: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-templates — free to read; design guidance.

---
### Module 1 — Day 4: Memory ordering and acquire-release

**Learning outcomes**
- Define data race, atomic operation, synchronizes-with and happens-before.
- Explain why atomicity alone does not automatically publish unrelated data.
- Use release/acquire ordering to publish data safely and identify when relaxed ordering is sufficient.

**Lesson: ordering is about visibility**
A data race occurs when conflicting accesses to the same memory location happen concurrently, at least one access is a write, and the accesses are not properly ordered or atomic. In C++, a data race causes undefined behaviour. An atomic variable prevents a race on that atomic object, but it does not automatically make every other variable safe.

Memory ordering specifies constraints on how operations become visible between threads. A release store can publish preceding writes; an acquire load that reads from that release (or its release sequence) establishes a synchronizes-with relationship. This creates a happens-before path for the published data. Relaxed operations guarantee atomicity and a per-object modification order, but do not establish this publication relationship.

**Worked example**
```cpp
#include <atomic>
#include <thread>
#include <iostream>

int payload = 0;
std::atomic<bool> ready{false};

int main() {
    std::thread producer([] {
        payload = 42;
        ready.store(true, std::memory_order_release);
    });
    std::thread consumer([] {
        while (!ready.load(std::memory_order_acquire)) { }
        std::cout << payload << '\\n'; // sees the published write
    });
    producer.join();
    consumer.join();
}
```
The release/acquire pair orders the non-atomic write to `payload` before the consumer reads it, provided the acquire load observes the release store. Replacing both operations with relaxed ordering removes that synchronization and makes the non-atomic concurrent access unsafe.

**Guided studio**
1. Compile with thread support and run repeatedly; do not treat a successful run as proof of correctness.
2. Draw the two threads as timelines and mark the release/acquire edge.
3. Explain why making only `ready` atomic is not enough if the consumer reads `payload` without synchronization.
4. Use ThreadSanitizer on an intentionally broken variant where practical.
5. Compare a mutex-protected publication design with the atomic flag; prefer the simpler design unless measurements justify the complexity.

**Independent practice**
Implement a one-time configuration publisher. Write the configuration fully before setting an atomic ready flag with release semantics; readers must acquire before reading. Document initialization assumptions and shutdown behavior.

**Knowledge check**
1. What does release publish?
2. What must the acquire load observe to synchronize with the release?
3. What does relaxed ordering still guarantee?
4. Why is “it worked on my machine” not evidence that a memory-ordering design is correct?

**Homework and evidence**
Submit the timeline diagram, code, compiler command, test/sanitizer output if available, and a written happens-before argument. Never infer correctness solely from stress-test success.

**Suggested open resources**
- cppreference, atomic operations: https://en.cppreference.com/w/cpp/atomic/atomic — free reference; atomic object operations.
- cppreference, memory ordering: https://en.cppreference.com/w/cpp/atomic/memory_order — free reference; relaxed, release, acquire and sequential consistency.
- ISO C++ Core Guidelines, CP. memory model guidance: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-concurrency — free to read; guidance, not a formal memory-model specification.
- C++ working draft, atomics library: https://eel.is/c++draft/atomics — free draft text; normative wording may differ from published standard editions.

---
### Module 1 — Day 5: Concurrent ring-buffer implementation

**Learning outcomes**
- Specify a bounded ring buffer's capacity, full/empty semantics and concurrency contract.
- Implement and test a correct single-threaded ring buffer before adding concurrency.
- Explain why lock-free algorithms require proven invariants and memory-order reasoning.

**Lesson: bounded queues**
A ring buffer stores elements in a fixed-size array and wraps indices around at the end. For capacity (N), an index can advance with `(index + 1) % N`. A queue is empty when read and write positions are equal in a common design. If one slot is deliberately left unused, it is full when advancing the write index would equal the read index; usable capacity is then (N-1). Another design stores an explicit count or sequence numbers to use all slots.

Concurrency changes the problem. Multiple producers or consumers can race while updating indices and slots. “Make the indices atomic” is not a complete correctness proof: slot ownership, publication, wraparound and memory ordering all matter. Begin with a mutex-protected implementation; only pursue lock-free design after defining and proving its invariants.

**Worked example: wraparound**
For an array of capacity 4 with one slot reserved, usable capacity is 3. Starting with read=0 and write=0, enqueue A, B, C gives write positions 1, 2, 3. The next enqueue is rejected because advancing write from 3 wraps to 0, which equals read. Dequeue A advances read to 1; enqueue D writes at index 3 and wraps write to 0. This example should be traced in a table before coding.

**Guided studio**
1. Implement `try_push` and `try_pop` for a single-threaded fixed-capacity buffer.
2. Test empty pop, full push, FIFO order, wraparound, repeated cycles and capacity 1.
3. Add a mutex and run producer/consumer threads; verify every produced sequence number is consumed exactly once.
4. Stress-test with randomized yields and compare counts/checksums, while recognizing tests cannot prove absence of all races.
5. Run AddressSanitizer and ThreadSanitizer where supported. Record compiler, flags and platform.

**Independent practice**
Write a short design specification for an SPSC (single-producer, single-consumer) lock-free version. State which thread owns each index, when a slot becomes readable/writable, and the release/acquire edges required for publishing an element and freeing a slot. Do not claim lock-free correctness until the invariants are reviewed and tested against a reference implementation.

**Knowledge check**
1. Why does the reserved-slot design have capacity (N-1)?
2. What invariant prevents reading an unwritten slot?
3. Why are atomic indices alone insufficient?
4. What is the difference between thread-safe and lock-free?

**Homework and evidence**
Submit the sequential and mutex versions, test suite, wraparound trace, throughput measurements only if actually measured, and a one-page SPSC correctness argument. Include known limitations.

**Suggested open resources**
- cppreference, atomic wait/notify: https://en.cppreference.com/w/cpp/atomic/atomic/wait — free reference; C++20 blocking coordination.
- cppreference, `std::span`: https://en.cppreference.com/w/cpp/container/span — free reference; non-owning contiguous views.
- ISO C++ Core Guidelines, CP.1–CP.9: https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines#S-concurrency — free to read; concurrency design guidance.
- Linux man-pages, futex(2): https://man7.org/linux/man-pages/man2/futex.2.html — free manual page; Linux-specific implementation context.

---
## Module 2: Rust ownership and async runtime

### Module 2 — Day 1: Move semantics and borrowing

**Learning outcomes**
- Explain ownership transfer, moves, Copy, shared borrowing and exclusive mutable borrowing.
- Predict whether common Rust expressions compile and identify the violated borrowing rule.
- Design function signatures that communicate whether data is consumed, inspected or modified.

**Lesson: ownership as a compile-time resource discipline**

Rust associates each value with an owner. When the owner leaves scope, the value is dropped. For most non-Copy types, assignment or passing by value moves ownership; the previous binding can no longer be used. Types such as integers implement Copy, so assignment copies their bits instead. Clone is an explicit potentially expensive duplication and should not be confused with a move.

A reference borrows a value without taking ownership. Many immutable references (&T) may coexist, or one mutable reference (&mut T) may exist for a borrow scope, but mutable and immutable aliases cannot overlap in a way that permits conflicting access. These rules prevent many use-after-free and data-race patterns before a program runs. Borrow checking does not replace runtime validation: array bounds, network errors and logical invariants still need handling.

**Worked example**
~~~rust
fn byte_count(text: &String) -> usize {
    text.len()                 // shared borrow; caller keeps ownership
}

fn append_mark(text: &mut String) {
    text.push('!')             // exclusive mutable borrow
}

fn main() {
    let mut message = String::from("Nova");
    let n = byte_count(&message);
    append_mark(&mut message);
    println!("{n}: {message}");

    let owned = message;       // move
    println!("{owned}");
    // println!("{message}");  // rejected: value was moved
}
~~~
The function parameters show intent: &String reads without consuming, &mut String modifies exclusively, and passing message by value transfers ownership. Prefer &str for many read-only string interfaces because it accepts string slices as well as borrowed String values.

**Guided studio**
1. Create a Cargo project and run the example with cargo run.
2. Uncomment the moved-value line and record the compiler diagnostic.
3. Write two functions: one consumes a Vec<i32>, and one borrows a slice &[i32]. Explain why the caller can reuse the vector only in the borrowing case.
4. Create a scope with two immutable references, then try to add a mutable reference while both are used. Move the last use of the immutable references and observe non-lexical lifetime analysis.
5. Compare String, &str, Vec<T> and &[T] by ownership, mutability and typical API use.

**Independent practice**
Implement summarize(values: &[i32]) returning minimum, maximum and mean. Handle an empty slice without panicking. Add a second function that consumes a vector and returns it sorted. Explain why the first API is more reusable for callers that own arrays, vectors or slices.

**Knowledge check**
1. What is moved when a non-Copy value is assigned to another binding?
2. Why is Clone not equivalent to Copy?
3. State the shared/exclusive borrowing rule.
4. Why is a slice parameter often more flexible than &Vec<T>?

**Homework and evidence**
Submit the Cargo project, successful output, one intentionally failing example with its compiler explanation, at least five unit tests (including empty and singleton input), and a 200-word API design note. Include rustc --version and exact run instructions.

**Suggested open resources**
- The Rust Programming Language, Chapter 4 (Understanding Ownership): https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html — free online book; official Rust project documentation.
- Rust Reference, move and copy semantics: https://doc.rust-lang.org/reference/expressions.html — free language reference; consult expression and place-expression sections.
- Rust by Example, variable bindings and ownership: https://doc.rust-lang.org/rust-by-example/scope/move.html — free tutorial; examples are supplementary to the Reference.

---

### Module 2 — Day 2: Lifetimes and trait objects

**Learning outcomes**
- Interpret lifetime annotations as relationships between references rather than runtime timers.
- Explain why Rust rejects dangling references and how elision rules simplify common signatures.
- Use traits and dyn Trait for runtime polymorphism, and compare trait objects with generics.

**Lesson: references must not outlive their referents**

A lifetime describes how long a reference is valid relative to other references. The compiler checks that a borrowed value remains alive for every use of the reference. An annotation such as 'a names a relationship; it does not extend storage duration, keep an object alive, or specify seconds. Lifetime elision lets the compiler infer common patterns, such as a method returning a reference tied to &self.

A trait defines shared behaviour. A generic function constrained by a trait is usually statically dispatched: the compiler knows the concrete type at compilation and can often inline calls. A trait object such as &dyn Display or Box<dyn Draw> uses dynamic dispatch through a vtable. Trait objects are useful when a collection or API must hold different concrete implementors behind one interface. Trade-offs include indirection, dynamic dispatch and object-safety restrictions.

**Worked example**
~~~rust
use std::fmt::Display;

fn longer<'a>(left: &'a str, right: &'a str) -> &'a str {
    if left.len() >= right.len() { left } else { right }
}

trait Report {
    fn render(&self) -> String;
}

struct Score(u32);
impl Report for Score {
    fn render(&self) -> String { format!("score={}", self.0) }
}

fn print_report(item: &dyn Report) {
    println!("{}", item.render());
}

fn main() {
    let a = String::from("Nova");
    let b = String::from("Learning");
    println!("{}", longer(&a, &b));
    let score = Score(95);
    print_report(&score);
    let label: &dyn Display = &score.0;
    println!("{label}");
}
~~~
The shared lifetime on longer says the returned slice is valid for the overlap of the two input borrows. It does not promise the result lives as long as either owned String. The Report trait object accepts any borrowed value implementing the trait.

**Guided studio**
1. Change longer to return a reference to a locally created String; inspect why the compiler rejects it.
2. Implement Report for two unrelated structs and store references to both in a Vec<&dyn Report>.
3. Implement a generic render_all<T: Report> version and compare it with a trait-object version.
4. Add a lifetime parameter to a struct holding a borrowed label, then create it from a local string and test valid and invalid scopes.
5. Explain the difference between Box<dyn Trait>, &dyn Trait and a generic type parameter.

**Independent practice**
Build a notification renderer with Email, SMS and InApp message types. Use a trait-object collection to render heterogeneous messages, then implement a generic function that renders a homogeneous slice. Add tests for empty collections and mixed message types. Document where dynamic dispatch improves extensibility and where generics provide stronger compile-time information.

**Knowledge check**
1. Does a lifetime annotation keep a value alive?
2. What relationship does the output lifetime of longer express?
3. What is dynamic dispatch and what role does a vtable play?
4. Give one reason to choose generics over dyn Trait.

**Homework and evidence**
Submit diagrams for the lifetime relationship, both renderer implementations, tests, one rejected dangling-reference example with explanation, and a short comparison of static and dynamic dispatch.

**Suggested open resources**
- The Rust Programming Language, Chapter 10.3 (Validating References with Lifetimes): https://doc.rust-lang.org/book/ch10-03-lifetime-syntax.html — free online book.
- The Rust Programming Language, Chapter 18.2 (Trait Objects): https://doc.rust-lang.org/book/ch18-02-trait-objects.html — free online book.
- Rust Reference, trait objects: https://doc.rust-lang.org/reference/types/trait-object.html — free language reference; authoritative syntax and semantics.
- Rustonomicon, subtyping and variance: https://doc.rust-lang.org/nomicon/subtyping.html — free advanced reference; optional extension.

---

### Module 2 — Day 3: Tokio tasks and scheduling

**Learning outcomes**
- Distinguish a future from a running task and explain how an async runtime polls futures.
- Use Tokio tasks, timers and asynchronous I/O without blocking executor threads.
- Explain cooperative scheduling, task spawning, joining and error propagation.

**Lesson: asynchronous concurrency is not automatic parallelism**

An async function returns a future: a value representing work that may not yet be complete. A runtime polls futures; when a future cannot make progress it returns Pending and arranges for the runtime to wake it when progress may be possible. A Tokio task is a future managed by the runtime. Multiple tasks can make progress concurrently, but they do not necessarily execute simultaneously on separate CPU cores.

An await point allows a task to yield while waiting. Calling a blocking operation such as thread sleep or performing long CPU work directly inside an async task can occupy a runtime worker and delay unrelated tasks. Use asynchronous APIs for I/O, and move unavoidable blocking work to spawn_blocking or a dedicated worker pool. A spawned task returns a join handle; awaiting it observes completion and possible task failure.

**Worked example**
~~~rust
use tokio::time::{sleep, Duration};

async fn learner_task(name: &'static str, delay: u64) -> String {
    sleep(Duration::from_millis(delay)).await;
    format!("{name} finished")
}

#[tokio::main]
async fn main() {
    let a = tokio::spawn(learner_task("lesson-index", 40));
    let b = tokio::spawn(learner_task("resource-check", 10));

    let (a_result, b_result) = tokio::join!(a, b);
    println!("{}", a_result.expect("task A panicked"));
    println!("{}", b_result.expect("task B panicked"));
}
~~~
Both tasks are scheduled independently. Their completion order can differ from creation order. Timers demonstrate waiting without blocking a thread; this example does not demonstrate CPU parallelism.

**Guided studio**
1. Create a Cargo project with Tokio macros, rt-multi-thread and time features; run the example.
2. Add timestamped log output and observe that the shorter timer completes first.
3. Replace one timer with an asynchronous HTTP request using a maintained HTTP client; handle non-success status codes explicitly.
4. Deliberately panic inside one task and inspect JoinError; distinguish task panic from an application-level Result error.
5. Add a CPU-heavy loop and compare running it directly versus using spawn_blocking. Record that measurements depend on the machine.

**Independent practice**
Implement a concurrent URL checker for supplied test endpoints. Limit in-flight tasks with a semaphore, apply a timeout, collect status/latency results, and preserve distinct errors for DNS, timeout and non-success responses. Use only endpoints you own or are authorized to test.

**Knowledge check**
1. What does a future return when it cannot currently make progress?
2. Does tokio::spawn guarantee a new operating-system thread?
3. Why is blocking sleep harmful inside an async task?
4. What does a JoinHandle report if its task panics?

**Homework and evidence**
Submit the URL checker, dependency versions, tests using local/mock endpoints, a task lifecycle diagram, and a note explaining concurrency limits and failure handling. Do not publish measurements without the hardware, workload and method.

**Suggested open resources**
- Tokio tutorial, spawning: https://tokio.rs/tokio/tutorial/spawning — free official tutorial; tasks and runtime scheduling.
- Tokio tutorial, shared state: https://tokio.rs/tokio/tutorial/shared-state — free official tutorial; mutex and ownership patterns.
- Tokio API, runtime: https://docs.rs/tokio/latest/tokio/runtime/index.html — free API reference; match examples to the crate version used.
- Rust Async Book, execution model: https://rust-lang.github.io/async-book/ — free online book; asynchronous concepts.

---

### Module 2 — Day 4: Backpressure, cancellation and errors

**Learning outcomes**
- Explain backpressure and why bounded queues protect memory and downstream services.
- Implement cancellation-aware async work with timeouts and task coordination.
- Propagate errors without silently discarding failures or leaking resources.

**Lesson: overload must be controlled, not hidden**

Backpressure is the mechanism by which a slower consumer limits how quickly producers can submit work. An unbounded queue can turn a temporary throughput mismatch into unbounded memory growth. A bounded Tokio channel makes capacity explicit: send().await waits when the queue is full, while try_send reports that capacity is unavailable immediately. The correct choice depends on whether the producer should wait, reject, retry or shed load.

Cancellation means stopping work that is no longer needed, such as when a client disconnects or a deadline expires. Dropping a future can cancel many async operations, but cancellation safety is operation-specific: code must not assume every partially completed operation can be safely restarted. Use timeouts, cancellation tokens or task aborts deliberately, and ensure cleanup and partial side effects are understood. Errors should preserve context and distinguish expected failures from programming defects.

**Worked example**
~~~rust
use tokio::sync::mpsc;
use tokio::time::{timeout, Duration};

#[tokio::main]
async fn main() {
    let (tx, mut rx) = mpsc::channel::<u32>(2);

    let producer = tokio::spawn(async move {
        for item in 1..=5 {
            if tx.send(item).await.is_err() {
                return Err("consumer closed");
            }
        }
        Ok::<(), &str>(())
    });

    let consumer = tokio::spawn(async move {
        while let Some(item) = timeout(Duration::from_secs(1), rx.recv())
            .await
            .map_err(|_| "consumer timed out")?
        {
            println!("processed {item}");
        }
        Ok::<(), &str>(())
    });

    producer.await.expect("producer task failed").expect("send failed");
    consumer.await.expect("consumer task failed").expect("receive failed");
}
~~~
The channel can hold at most two queued values; a producer attempting to send more must wait until the receiver makes room. The timeout bounds how long the consumer waits for the next item. A production service should also define shutdown signalling, task supervision and what happens to work already accepted.

**Guided studio**
1. Reduce channel capacity to one and add a delay to the consumer; observe producer waiting.
2. Close the receiver early and verify that the producer handles send failure.
3. Wrap an operation in a timeout and distinguish timeout from an underlying operation error.
4. Add graceful shutdown: stop accepting new work, drain accepted work up to a deadline, then report unfinished items.
5. Add structured tracing fields for request ID, queue wait and processing duration. Avoid logging secrets or personal data.

**Independent practice**
Build a bounded job processor with configurable queue capacity and worker count. Include a shutdown signal, per-job deadline, retry policy for one explicitly retryable error, and a dead-letter result for exhausted jobs. Test queue saturation, consumer shutdown, timeout and duplicate delivery. Explain whether jobs are at-most-once, at-least-once or effectively-once under your assumptions.

**Knowledge check**
1. What resource risk does an unbounded channel create?
2. What should a producer do when a bounded channel is full?
3. Why is cancellation safety operation-specific?
4. Why must retries be limited to operations whose side effects are safe to repeat?

**Homework and evidence**
Submit code, tests for saturation and shutdown, a state diagram, and a failure matrix listing error, retryability, timeout and user-visible outcome. Document any data-loss window and avoid claiming exactly-once processing without a defined protocol.

**Suggested open resources**
- Tokio tutorial, graceful shutdown: https://tokio.rs/tokio/topics/shutdown — free official tutorial; cancellation and task coordination.
- Tokio API, cancellation safety: https://docs.rs/tokio/latest/tokio/macro.select.html — free API reference; read the cancellation-safety section.
- tokio-util API, CancellationToken: https://docs.rs/tokio-util/latest/tokio_util/sync/struct.CancellationToken.html — free API reference; cooperative cancellation.
- Rust Async Book, streams: https://rust-lang.github.io/async-book/ — free online book; background reading.

---

### Module 2 — Day 5: HTTP streaming service

**Learning outcomes**
- Design an HTTP endpoint that streams data incrementally rather than buffering an entire payload in memory.
- Apply request validation, content-type handling, timeouts, bounded concurrency and client-disconnect handling.
- Test normal, oversized, interrupted and malformed requests using local fixtures.

**Lesson: streaming controls memory and latency**

A buffered handler may read an entire upload into memory before processing it. For large files or many concurrent clients, memory use can approach the sum of all in-flight payload sizes. Streaming processes chunks as they arrive, so memory is bounded by buffers and downstream flow control. A streaming service must still enforce maximum body size, authentication/authorization, content-type policy, deadlines and storage limits. Streaming does not mean accepting unlimited input.

HTTP status codes communicate outcomes: use 400 for malformed input, 401/403 for authentication/authorization failures, 413 for a payload exceeding the configured limit, 415 for unsupported media type, and appropriate 5xx responses for server-side failures. Once response headers or body bytes have been sent, the server may no longer be able to replace the response with a different status; define how mid-stream failures are represented and logged.

**Worked example: bounded chunk processing**
~~~rust
use axum::{body::Body, http::StatusCode, response::IntoResponse};
use futures_util::StreamExt;

async fn inspect_stream(body: Body) -> impl IntoResponse {
    let mut stream = body.into_data_stream();
    let mut total: usize = 0;
    const MAX_BYTES: usize = 2 * 1024 * 1024;

    while let Some(next) = stream.next().await {
        let chunk = match next {
            Ok(chunk) => chunk,
            Err(_) => return StatusCode::BAD_REQUEST,
        };
        total += chunk.len();
        if total > MAX_BYTES {
            return StatusCode::PAYLOAD_TOO_LARGE;
        }
        // Process or persist this chunk before requesting more.
    }
    StatusCode::NO_CONTENT
}
~~~
This simplified handler demonstrates incremental consumption and a byte limit. A production implementation should use checked arithmetic, authenticate before accepting expensive work, validate the expected format, stream to a private temporary object or multipart storage flow, clean up partial uploads on failure, and return a structured response. It intentionally does not persist received bytes.

**Guided studio**
1. Create an Axum service with a health route and streaming POST route; bind only to localhost during development.
2. Send a small payload and confirm the server consumes multiple chunks without first collecting the full body.
3. Send payloads just below and above the configured limit; verify expected status codes.
4. Simulate a client disconnect and slow sender; apply a request deadline and ensure partial resources are cleaned up.
5. Add an integration test using a temporary local file and record peak memory only if measured with a stated tool and method.

**Independent practice**
Extend the service to stream a file into a private object-storage adapter. Keep metadata in a separate database record, use a generated object key rather than a user-supplied path, and enforce per-user authorization on download. Add checksum verification and a cleanup job for abandoned partial uploads. Do not expose storage credentials or return permanent public URLs for private content.

**Knowledge check**
1. How does streaming reduce peak memory use?
2. Why is a maximum body size still required?
3. What happens to status-code control after response bytes have been sent?
4. Which resources must be cleaned up after a client disconnects?

**Homework and evidence**
Submit the service, integration tests for success/413/malformed/disconnected cases, a data-flow diagram, security checklist, and a capacity estimate based on declared chunk size and concurrent stream count. Include exact run commands and identify untested production concerns.

**Suggested open resources**
- Axum documentation, request and response bodies: https://docs.rs/axum/latest/axum/body/index.html — free API reference; body streaming interfaces.
- Hyper documentation, body module: https://docs.rs/hyper/latest/hyper/body/index.html — free API reference; HTTP body abstractions.
- Tokio tutorial, framing: https://tokio.rs/tokio/tutorial/framing — free official tutorial; asynchronous stream framing.
- RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110 — free IETF standard; normative HTTP semantics.

---

## Module 3: Go runtime and profiling

### Module 3 — Day 1: Goroutines, channels and select

**Learning outcomes**
- Explain goroutines, the Go M:N scheduler, channels and select.
- Distinguish concurrent progress from parallel execution.
- Identify channel ownership, closure and deadlock risks in a small pipeline.

**Lesson: communicating concurrent work**

A goroutine is a lightweight execution unit managed by the Go runtime. The runtime schedules goroutines onto operating-system threads; the relationship is many-to-many and can change while a program runs. Concurrency is the structure of independently progressing tasks; parallelism is simultaneous execution on multiple cores. A program may be concurrent without running in parallel.

A channel transfers values between goroutines and can coordinate progress. An unbuffered channel synchronizes sender and receiver; a buffered channel can hold a limited number of values before senders block. Closing a channel signals that no more values will be sent; the sender, not the receiver, should normally close it. A receive from a closed channel yields the zero value immediately, with the comma-ok result indicating closure. The select statement waits on multiple channel operations and chooses one that can proceed.

**Worked example**
~~~go
package main

import (
    "fmt"
    "time"
)

func worker(id int, jobs <-chan int, results chan<- int) {
    for job := range jobs {
        time.Sleep(10 * time.Millisecond) // stand-in for work
        results <- job * job
        fmt.Println("worker", id, "completed", job)
    }
}

func main() {
    jobs := make(chan int)
    results := make(chan int)
    go worker(1, jobs, results)

    go func() {
        for n := 1; n <= 3; n++ { jobs <- n }
        close(jobs)
    }()

    for i := 0; i < 3; i++ {
        fmt.Println("result", <-results)
    }
}
~~~
The jobs channel communicates work and its closure ends the worker's range loop. The results channel has one receiver. The example uses one worker to keep the flow visible; adding workers changes completion order, so results should carry identifiers if they must be matched to input jobs.

**Guided studio**
1. Run the program and draw the sender, worker and receiver as separate timelines.
2. Add a second worker and observe that completion order is not guaranteed.
3. Convert results to a buffered channel and explain exactly when the sender can proceed without a receiver.
4. Add a select with a time.After case and explain the timeout path.
5. Create an intentional deadlock in a separate small program; inspect Go's deadlock diagnostic and identify the blocked send/receive pair.

**Independent practice**
Build a two-stage pipeline that reads integers, transforms them and aggregates a checksum. Use directional channel types in function signatures, close channels from their sending goroutines, and ensure every goroutine can terminate when the input ends. Add tests for empty input and a single value.

**Knowledge check**
1. What is the difference between concurrency and parallelism?
2. What happens when an unbuffered send has no waiting receiver?
3. Who should close a channel, and why?
4. What problem does select solve?

**Homework and evidence**
Submit source, tests, a channel-flow diagram, and a written explanation of the program's termination conditions. Include go version and exact commands. Explain how you would prevent a blocked goroutine if a downstream stage exits early.

**Suggested open resources**
- The Go Memory Model: https://go.dev/ref/mem — free official specification; synchronizes-before relationships and data-race guarantees.
- A Tour of Go, concurrency: https://go.dev/tour/concurrency/1 — free official tutorial; goroutines and channels.
- Go specification, select statements: https://go.dev/ref/spec#Select_statements — free language specification.
- Effective Go, concurrency: https://go.dev/doc/effective_go#concurrency — free official guidance; examples are introductory rather than exhaustive.

---

### Module 3 — Day 2: Worker pools and cancellation

**Learning outcomes**
- Build a bounded worker pool with a fixed number of workers and a finite job queue.
- Use context cancellation and deadlines to stop work cooperatively.
- Prevent goroutine leaks and distinguish graceful shutdown from abrupt termination.

**Lesson: bound concurrency and define shutdown**

A worker pool separates job production from job execution. A fixed worker count bounds simultaneous work; a bounded jobs channel also limits queued work. Without these limits, a burst can create too many goroutines, consume memory and overwhelm downstream services. A context carries cancellation, deadlines and request-scoped values across API boundaries. Workers should check ctx.Done() at blocking points and return when cancellation is signalled.

Cancellation is cooperative: cancelling a context does not forcibly terminate a goroutine. Every operation that may block must have a way to observe cancellation, and every goroutine started by a component should have a defined owner and shutdown path. A WaitGroup can wait for workers to finish, but it does not cancel them by itself.

**Worked example**
~~~go
package main

import (
    "context"
    "fmt"
    "sync"
    "time"
)

func worker(ctx context.Context, id int, jobs <-chan int, wg *sync.WaitGroup) {
    defer wg.Done()
    for {
        select {
        case <-ctx.Done():
            return
        case job, ok := <-jobs:
            if !ok { return }
            select {
            case <-ctx.Done():
                return
            case <-time.After(15 * time.Millisecond):
                fmt.Println("worker", id, "processed", job)
            }
        }
    }
}

func main() {
    ctx, cancel := context.WithTimeout(context.Background(), time.Second)
    defer cancel()

    jobs := make(chan int, 4)
    var wg sync.WaitGroup
    for id := 1; id <= 2; id++ {
        wg.Add(1)
        go worker(ctx, id, jobs, &wg)
    }
    for job := 1; job <= 4; job++ { jobs <- job }
    close(jobs)
    wg.Wait()
}
~~~
The example has two workers, a queue of four and a deadline. Production code should also handle a producer blocked while sending, report jobs that were not completed, and decide whether accepted work is drained or abandoned during shutdown.

**Guided studio**
1. Change worker count and queue capacity independently; predict where backpressure occurs.
2. Cancel the context before all jobs finish and verify workers exit.
3. Add a producer that selects between sending a job and ctx.Done().
4. Use a WaitGroup to prove all owned goroutines have returned before main exits.
5. Run go test -race and explain what it can detect and what it cannot prove.

**Independent practice**
Implement a worker pool with configurable worker count, queue capacity and per-job deadline. Return a result for every accepted job, including cancellation and processing errors. Add tests for queue saturation, cancellation before start, cancellation during work and normal drain.

**Knowledge check**
1. Does context cancellation forcibly kill a goroutine?
2. Why should queue capacity be finite?
3. What is the role of WaitGroup?
4. What can leak if a producer ignores ctx.Done()?

**Homework and evidence**
Submit code, race-detector output, tests and a lifecycle diagram showing who starts, owns, cancels and joins each goroutine. State the shutdown contract and the fate of queued jobs.

**Suggested open resources**
- Go blog, pipelines and cancellation: https://go.dev/blog/pipelines — free official engineering article; pipeline stages and cancellation.
- Go package `context`: https://pkg.go.dev/context — free API reference; deadlines, cancellation and propagation.
- Go package `sync`: https://pkg.go.dev/sync — free API reference; synchronization primitives.
- Go blog, context: https://go.dev/blog/context — free official engineering article; request-scoped cancellation.

---

### Module 3 — Day 3: Interfaces and escape analysis

**Learning outcomes**
- Use small structural interfaces to decouple callers from concrete implementations.
- Explain interface values as dynamic type/value pairs at a conceptual level.
- Inspect compiler escape-analysis output and relate allocation decisions to lifetime and performance.

**Lesson: abstraction without guessing about allocation**

Go interfaces are satisfied implicitly: a type implements an interface by providing its methods. This supports decoupling because a function can depend on the behaviour it needs rather than a concrete package type. Small interfaces are easier to fake in tests and less likely to impose unnecessary methods. An interface value conceptually carries a dynamic type and a dynamic value; a nil interface differs from an interface containing a typed nil pointer, an important source of bugs.

Escape analysis is a compiler analysis that determines whether values can remain on a function's stack or must live on the heap so they remain valid after the function returns or are shared in ways that require longer lifetime. Do not assume that taking an address always forces a heap allocation or that stack allocation is always faster. Inspect the compiler's decisions and benchmark representative workloads.

**Worked example**
~~~go
package main

import (
    "fmt"
    "io"
    "os"
)

type Greeting interface {
    WriteGreeting(io.Writer) error
}

type Learner struct { Name string }

func (l Learner) WriteGreeting(w io.Writer) error {
    _, err := fmt.Fprintf(w, "Welcome, %s\n", l.Name)
    return err
}

func printGreeting(g Greeting) error {
    return g.WriteGreeting(os.Stdout)
}

func main() {
    learner := Learner{Name: "Nova"}
    if err := printGreeting(learner); err != nil {
        panic(err)
    }
}
~~~
The function depends on the Greeting behaviour rather than a specific Learner implementation. In tests, a second type can implement Greeting and write to a bytes.Buffer. The interface does not automatically make the implementation allocate on the heap; the compiler's escape analysis decides based on how values are used.

**Guided studio**
1. Add a second Greeting implementation and test both using bytes.Buffer.
2. Compare a nil Greeting with a Greeting holding a typed nil pointer; write a safe test demonstrating the difference.
3. Run go build -gcflags=-m=2 ./... and identify escape-analysis messages for a small function.
4. Change whether a pointer is returned, stored globally or passed to an interface; compare compiler output rather than assuming.
5. Write a benchmark with testing.B and run it with -benchmem. Do not infer a general rule from one microbenchmark.

**Independent practice**
Create a storage interface with Put and Get methods and implement an in-memory adapter for tests. Design a service that depends only on that interface. Add tests for missing keys and write/read behaviour, then inspect whether any test allocations matter to the actual application.

**Knowledge check**
1. How does a type satisfy a Go interface?
2. Why can a typed nil inside an interface differ from a nil interface?
3. What does escape analysis determine?
4. Why is compiler output not a substitute for representative benchmarking?

**Homework and evidence**
Submit implementation, tests with a fake adapter, selected compiler escape-analysis output, and a benchmark report with Go version, machine details and command. Explain at least one allocation you expected and whether the compiler confirmed it.

**Suggested open resources**
- The Go Programming Language Specification, method sets and interfaces: https://go.dev/ref/spec#Method_sets — free language specification.
- Go FAQ, methods and interfaces: https://go.dev/doc/faq#methods — free official explanation; method sets and interface satisfaction.
- Go compiler source documentation: https://go.dev/src/cmd/compile/README — free implementation documentation; compiler-specific details can change.
- Go package `go/types`: https://pkg.go.dev/go/types — free API reference; static type information.

---

### Module 3 — Day 4: pprof CPU, heap and blocking profiles

**Learning outcomes**
- Capture CPU, heap and blocking profiles from a reproducible Go program.
- Read top functions and call graphs in pprof and distinguish cumulative from flat cost.
- Form and test a performance hypothesis before changing code.

**Lesson: measure the bottleneck**

A CPU profile samples where a program spends CPU time. A heap profile describes sampled memory allocations or retained objects, depending on the selected profile view. A block profile records time goroutines spend blocked on synchronization primitives when block profiling is enabled. These profiles answer different questions: CPU hot spots, allocation/retention pressure and synchronization waits. A profile is evidence about one workload and environment, not a universal ranking of code quality.

The net/http/pprof package exposes profiling endpoints when deliberately registered. Those endpoints can reveal sensitive operational information; never expose them publicly without strong access controls. For local experiments, run the profile endpoint on loopback only. Capture a baseline, state the workload, change one thing, then repeat under the same conditions.

**Worked example**
~~~go
package main

import (
    "net/http"
    _ "net/http/pprof"
    "strings"
)

func main() {
    go func() {
        // Local-only diagnostic endpoint for this exercise.
        _ = http.ListenAndServe("127.0.0.1:6060", nil)
    }()
    for {
        _ = strings.Repeat("nova-learning-", 10000)
    }
}
~~~
Run the program locally, then in another terminal use go tool pprof against the loopback CPU profile endpoint for a short capture. This intentionally allocation-heavy loop is a teaching workload, not a production server. Stop it after the capture. For a heap profile, request the heap profile and inspect alloc_space versus inuse_space to distinguish cumulative allocation volume from currently retained memory.

**Guided studio**
1. Run the program locally and capture a 10-second CPU profile from 127.0.0.1:6060.
2. Use pprof top and web (if Graphviz is installed) to identify dominant functions; explain flat and cumulative columns.
3. Capture a heap profile and compare alloc_space with inuse_space.
4. Add a mutex contention workload, enable block profiling in a separate exercise, and inspect blocking time.
5. Modify one cause of excess work, repeat the same capture and compare profiles. Record the exact command and workload.

**Independent practice**
Profile a small JSON-processing service with a fixed fixture. Produce a baseline report, identify one measurable bottleneck, change one implementation detail and repeat the experiment. Keep correctness tests identical across runs and report variance if repeated measurements differ.

**Knowledge check**
1. Which question does a CPU profile answer?
2. How do alloc_space and inuse_space differ?
3. What does a block profile help reveal?
4. Why should pprof endpoints not be exposed without access control?

**Homework and evidence**
Submit source, workload fixture, commands, baseline and post-change profile summaries, and a one-page explanation of the bottleneck and change. Do not invent speedups; include raw measured values and environment details.

**Suggested open resources**
- Go blog, profiling Go programs: https://go.dev/blog/pprof — free official tutorial; CPU and heap profiles.
- Go package `runtime/pprof`: https://pkg.go.dev/runtime/pprof — free API reference; profile collection.
- Go package `net/http/pprof`: https://pkg.go.dev/net/http/pprof — free API reference; HTTP profile endpoints. Expose only in trusted local environments.
- Go diagnostics guide: https://go.dev/doc/diagnostics — free official guide; profiling, tracing and debugging.

---

### Module 3 — Day 5: Concurrent crawler and race analysis

**Learning outcomes**
- Build a concurrent crawler for a controlled set of test pages with explicit rate and concurrency limits.
- Protect shared state and use the race detector to identify data races.
- Add cancellation, deduplication and deterministic tests.

**Lesson: concurrency requires ownership of shared state**

A concurrent crawler can fetch multiple pages at once, but unrestricted concurrency can overload the target and the crawler itself. Define a maximum number of active requests, per-host rate limit, request timeout, maximum pages and maximum response size. Crawl only sites you own or have explicit permission to test; respect robots.txt and the site's published terms.

A data race occurs when goroutines access the same memory concurrently and at least one access is a write without synchronization. A mutex can protect a shared visited set, while a single owner goroutine receiving updates over a channel can serialize mutations. Both are valid designs; choose the simplest one that preserves clear invariants. The race detector is valuable evidence but only covers execution paths exercised by the tests.

**Worked example: synchronized visited set**
~~~go
package main

import (
    "fmt"
    "sync"
)

type Visited struct {
    mu sync.Mutex
    urls map[string]struct{}
}

func NewVisited() *Visited {
    return &Visited{urls: make(map[string]struct{})}
}

func (v *Visited) Add(url string) bool {
    v.mu.Lock()
    defer v.mu.Unlock()
    if _, exists := v.urls[url]; exists {
        return false
    }
    v.urls[url] = struct{}{}
    return true
}

func main() {
    seen := NewVisited()
    var wg sync.WaitGroup
    for i := 0; i < 20; i++ {
        wg.Add(1)
        go func() {
            defer wg.Done()
            seen.Add("https://example.test/")
        }()
    }
    wg.Wait()
    fmt.Println("duplicate insertions prevented")
}
~~~
The mutex makes the check-and-insert operation atomic with respect to other goroutines. Without the lock, concurrent map writes can cause a race and may crash the program. The example tests shared-state protection only; it is not a network crawler.

**Guided studio**
1. Run the example with go run -race and explain why the map access is protected.
2. Remove the mutex in a separate branch and run the race detector; observe the report without relying on a particular scheduling outcome.
3. Add a semaphore or fixed worker pool to cap active fetches.
4. Add per-host rate limiting, context cancellation, a maximum page count and response-size limit.
5. Use httptest.Server for deterministic tests; do not send test traffic to unrelated public sites.

**Independent practice**
Implement a crawler for an httptest fixture containing links, duplicate links, a redirect and a deliberately slow endpoint. Ensure each URL is visited at most once, cancellation stops new requests, and the crawler terminates even if one endpoint stalls. Compare a mutex-based visited set with a single-owner goroutine design in a short trade-off note.

**Knowledge check**
1. What conditions define a data race?
2. Why must the visited check and insert be one synchronized operation?
3. What does the Go race detector not prove?
4. Why should a crawler have both concurrency and rate limits?

**Homework and evidence**
Submit source, deterministic httptest fixtures, go test -race output, a concurrency diagram and a configuration table for worker count, rate limit, timeout and page limit. State the authorization scope for any real target; the default assignment should use local fixtures.

**Suggested open resources**
- Go race detector guide: https://go.dev/doc/articles/race_detector — free official guide; supported race detection and limitations.
- Go blog, pipelines and cancellation: https://go.dev/blog/pipelines — free official article; leak prevention and cancellation.
- Go package `sync/atomic`: https://pkg.go.dev/sync/atomic — free API reference; atomic operations and memory-ordering constraints.
- Go Memory Model: https://go.dev/ref/mem — free specification; use it to reason about happens-before.

---

## Module 4: FFI and LSM storage

### Module 4 — Day 1: C ABI and foreign-function boundaries

**Learning outcomes**
- Explain an application binary interface (ABI), symbol naming, calling conventions and data layout.
- Identify why Rust, C and C++ types do not automatically share a safe binary representation.
- Design a narrow C-compatible interface with explicit input and output contracts.

**Lesson: a language boundary is a contract**

An ABI defines how compiled components communicate: how functions are called, how values are passed and returned, how symbols are named, and how data is laid out. A source-level type that looks similar in two languages may have different size, alignment, ownership or representation. Rust's C interoperability uses extern "C" and types with defined C-compatible representations, commonly marked with repr(C). Only types with a documented compatible representation should cross the boundary.

The boundary must also define string encoding, pointer validity, buffer lengths, nullability, ownership, error reporting and thread-safety. Never assume a pointer is valid because it is non-null. A C caller can violate assumptions that Rust's safe type system normally enforces, so the unsafe boundary must validate what can be validated and document the remaining preconditions.

**Worked example**
~~~rust
use std::ffi::c_int;

#[repr(C)]
pub struct Pair {
    pub left: i32,
    pub right: i32,
}

#[unsafe(no_mangle)]
pub extern "C" fn pair_sum(value: Pair) -> c_int {
    value.left + value.right
}
~~~
This illustrates a C-compatible struct and function boundary on toolchains using the current unsafe-attribute syntax. Check the Rust compiler version and adapt the no_mangle attribute syntax for the edition in use. The function has no pointer ownership or string-lifetime problem because it receives a small value type. Integer overflow policy still needs consideration for production use.

**Guided studio**
1. Create a Rust library crate with crate-type cdylib and build it.
2. Generate or write a matching C header for Pair and pair_sum.
3. Compile a tiny C caller against the produced library using the platform's compiler and linker.
4. Inspect exported symbols with the platform's symbol inspection tool.
5. Change a field type or layout in one language only; observe why ABI declarations must evolve together.

**Independent practice**
Design a C ABI for a small versioned library that adds two integers and returns a status code plus output parameter. Define valid input ranges, error values, symbol names and compatibility policy. Include a C caller and Rust implementation; do not expose Rust String, Vec or trait objects directly.

**Knowledge check**
1. What does an ABI specify that a source-language type declaration does not?
2. Why is repr(C) relevant?
3. Why should an FFI header and implementation be versioned together?
4. Which kinds of Rust types should not be passed directly through an ordinary C ABI?

**Homework and evidence**
Submit Rust source, C header, C caller, build/link commands, exported-symbol listing and a one-page ABI contract. Include OS, architecture, compiler and Rust edition.

**Suggested open resources**
- The Rustonomicon, Foreign Function Interface: https://doc.rust-lang.org/nomicon/ffi.html — free advanced official book; ABI and safety boundaries.
- Rust Reference, external blocks and functions: https://doc.rust-lang.org/reference/items/external-blocks.html — free language reference.
- Rust Reference, representation attributes: https://doc.rust-lang.org/reference/type-layout.html — free language reference; `repr(C)` and layout guarantees.
- Rust standard library, `std::ffi`: https://doc.rust-lang.org/std/ffi/ — free API reference; C-compatible strings and types.

---

### Module 4 — Day 2: Ownership and errors across FFI

**Learning outcomes**
- Define who allocates and frees memory crossing a language boundary.
- Prevent double-free, use-after-free, invalid pointer and mismatched allocator errors.
- Translate failures through a C-compatible status/error contract without unwinding across the ABI.

**Lesson: ownership must be unambiguous**

A pointer crossing FFI does not carry an ownership type. The API must specify whether the pointer is borrowed for the duration of a call, retained by the library, or transferred to the caller. Memory should generally be released by the same component and allocator that created it. One robust pattern is to expose a library-owned opaque handle and a matching destroy function. Another is caller-allocated output buffers with explicit capacity and returned length.

Rust panics must not unwind through an ordinary C ABI boundary. Catch panics where appropriate and translate them to a stable error code, while recognizing that not every panic can safely be recovered from. C++ exceptions must likewise not cross an incompatible Rust boundary. Use explicit status codes or tagged result structures and document which errors are recoverable.

**Worked example**
~~~rust
use std::panic::{catch_unwind, AssertUnwindSafe};

#[unsafe(no_mangle)]
pub extern "C" fn safe_add(a: i32, b: i32, out: *mut i32) -> i32 {
    if out.is_null() {
        return 1; // invalid output pointer
    }
    let result = catch_unwind(AssertUnwindSafe(|| a.checked_add(b)));
    match result {
        Ok(Some(value)) => {
            unsafe { *out = value; }
            0
        }
        Ok(None) => 2, // arithmetic overflow
        Err(_) => 3,   // panic caught at boundary
    }
}
~~~
The caller must provide a valid, writable pointer to an i32; null checking cannot prove that an arbitrary non-null pointer is valid. The unsafe write is justified only by the documented caller precondition. A production API should minimize raw pointers and consider whether panic catching is needed for the library's panic strategy.

**Guided studio**
1. Write a C header defining the status values and function signature.
2. Test valid output, null output pointer and integer overflow.
3. Add an opaque handle API with create and destroy functions; allocate and free within the Rust library.
4. Use AddressSanitizer or another memory checker on the C caller where supported.
5. Write a table stating ownership before call, during call and after return for every pointer argument.

**Independent practice**
Create a small opaque key-value-store handle with open, put, get and close functions. Define buffer lengths, output capacity, missing-key status, allocation ownership and close semantics. Ensure every successful open has one matching close in normal and error paths.

**Knowledge check**
1. Why should memory usually be freed by the allocator that created it?
2. Why is checking for null not enough to validate a pointer?
3. What should happen to a Rust panic at a C ABI boundary?
4. What ownership contract does an opaque handle provide?

**Homework and evidence**
Submit the header, implementation, C tests, ownership table and failure-injection results. Include a review of every unsafe block and the invariant that makes it sound.

**Suggested open resources**
- The Rustonomicon, FFI: https://doc.rust-lang.org/nomicon/ffi.html — free advanced official book; ownership, callbacks and unwinding across boundaries.
- Rust Reference, undefined behavior: https://doc.rust-lang.org/reference/behavior-considered-undefined.html — free language reference; safety obligations.
- Rust package `bindgen`: https://docs.rs/bindgen/latest/bindgen/ — free API documentation; generated bindings still require manual safety review.
- Rust package `cxx`: https://docs.rs/cxx/latest/cxx/ — free API documentation; one approach to checked Rust/C++ interop.

---

### Module 4 — Day 3: Memtables and sorted-string tables

**Learning outcomes**
- Trace a write through a write-ahead log, memtable and immutable sorted-string table (SSTable).
- Explain key ordering, sparse indexes, block layout and lookup paths.
- Implement a small sorted run and reason about crash recovery and duplicate keys.

**Lesson: turning random writes into sorted runs**

A log-structured merge-tree (LSM) store accepts writes into an append-only write-ahead log (WAL) and an in-memory ordered structure called a memtable. When the memtable reaches a threshold, it is frozen and flushed as an immutable SSTable. An SSTable stores sorted key/value records, often divided into blocks with an index and optional filters. A read checks the newest in-memory state and then relevant on-disk levels, respecting version or sequence ordering.

The WAL supports recovery after a crash: replay records that were committed to the log but not yet safely represented in durable table files. A correct implementation must define when a write is acknowledged as durable, how partial files are detected, and how duplicate keys/tombstones are resolved. Bloom filters can reduce unnecessary table reads but cannot replace correctness checks.

**Worked example**
Consider this write sequence: put(a, 1), put(c, 3), put(b, 2), put(a, 4). The memtable's ordered view is a→4, b→2, c→3 because the latest value for a wins. A flush creates a sorted run with keys a, b, c. If a later run contains a→9, a read for a must choose the newest sequence, not simply the first file found. Draw the WAL, memtable and SSTable states after each operation.

**Guided studio**
1. Implement an in-memory ordered map with a monotonically increasing sequence number per write.
2. Add a simple append-only WAL record format with length, key, value and checksum.
3. Replay the WAL after a simulated restart and verify that the latest value for each key is recovered.
4. Flush the memtable into a sorted text/binary run and write a sparse index every fixed number of records.
5. Test duplicate keys, empty keys (if allowed), large values, truncated WAL records and checksum mismatch.

**Independent practice**
Implement a read path across a mutable memtable and two immutable sorted runs. Return the value with the highest sequence number and support a tombstone that represents deletion. Provide tests where old values exist in multiple runs and prove that the newest write wins.

**Knowledge check**
1. Why is the WAL written before acknowledging a durable write?
2. What does flushing a memtable produce?
3. Why must a read consider sequence numbers across runs?
4. What does a Bloom filter tell you, and what can it not prove?

**Homework and evidence**
Submit record-format documentation, WAL replay tests, sorted-run output, index diagram and a crash-recovery test report. Identify the exact point at which your prototype considers a write durable.

**Suggested open resources**
- RocksDB wiki, Overview: https://github.com/facebook/rocksdb/wiki — free project documentation; inspect memtable, WAL and SST file topics.
- LevelDB implementation notes: https://github.com/google/leveldb — free source and project documentation; use the DB implementation and table format as a reference.
- RocksDB BlockBasedTable format: https://github.com/facebook/rocksdb/wiki/BlockBasedTable-Format — free project documentation; verify current page path before relying on it.
- Bigtable paper, section 2 (Data Model) and section 4 (Implementation): https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/ — free to read; research paper, not a reusable code licence.

---

### Module 4 — Day 4: Compaction and write amplification

**Learning outcomes**
- Explain why LSM engines compact sorted runs and compare leveled and tiered strategies.
- Calculate write amplification from a measured or explicitly specified workload.
- Discuss read amplification, space amplification, tombstones and compaction debt.

**Lesson: maintenance trades write cost for read efficiency**

As SSTables accumulate, reads may need to inspect many files. Compaction merges sorted runs, discards obsolete versions and applies tombstones when it is safe to do so. Leveled compaction keeps files in levels with non-overlapping key ranges within a level, reducing read fan-out but rewriting data more often. Tiered compaction merges groups of runs less frequently, often reducing write amplification at the cost of more files and potentially higher read amplification.

Write amplification is the amount of physical storage written divided by the logical bytes written by the application. If an application writes 100 MB and the storage engine writes 500 MB across WAL, flush and compaction, the observed write amplification is 5× under that measurement definition. Be explicit about whether WAL bytes, replication, filesystem metadata and background rewrites are included. Space amplification measures stored bytes relative to live logical data; read amplification concerns work required to find data.

**Worked calculation**
A test writes 200 MB of logical values. The WAL writes 200 MB, memtable flush writes 200 MB, and compaction rewrites 600 MB. Total counted writes are 1,000 MB, so write amplification is 1,000 / 200 = 5×. If WAL writes are excluded by the measurement policy, the reported value becomes 800 / 200 = 4×. Both calculations can be valid only when the metric definition is stated.

**Guided studio**
1. Create three sorted runs with overlapping key ranges and draw the merge output.
2. Mark superseded values and tombstones; identify when a tombstone can safely be removed.
3. Calculate write amplification from a supplied table of logical writes, flush bytes and compaction bytes.
4. Compare leveled and tiered compaction for read-heavy and write-heavy workloads.
5. Simulate compaction falling behind incoming writes and explain compaction debt and its operational symptoms.

**Independent practice**
Extend the prototype store with a simple compaction operation that merges two sorted runs and retains only the newest sequence for each key. Track logical bytes, flush bytes and compaction bytes separately. Report write amplification under a declared definition and add tests for tombstones and duplicate versions.

**Knowledge check**
1. Why does an LSM tree need compaction?
2. How do leveled and tiered strategies trade read and write amplification?
3. Calculate write amplification when 120 MB logical writes produce 480 MB physical writes.
4. Why can a tombstone not always be discarded immediately?

**Homework and evidence**
Submit the merge implementation, unit tests, one worked metric calculation, and a comparison table covering read, write and space amplification. Label measured data separately from simulated values.

**Suggested open resources**
- RocksDB compaction documentation: https://github.com/facebook/rocksdb/wiki/Compaction — free project documentation; compaction strategies and trade-offs.
- RocksDB tuning guide: https://github.com/facebook/rocksdb/wiki/RocksDB-Tuning-Guide — free project documentation; configuration is version- and workload-dependent.
- LevelDB project documentation: https://github.com/google/leveldb — free project materials; inspect log-structured merge implementation.
- Bigtable paper, section 4 (Implementation): https://research.google/pubs/bigtable-a-distributed-storage-system-for-structured-data/ — free to read; compare its storage design with the lab.

---

### Module 4 — Day 5: Integrated key-value store

**Learning outcomes**
- Integrate a WAL, memtable, sorted runs and a basic compaction path into a key-value prototype.
- Define crash recovery, durability, ordering and concurrency guarantees.
- Produce a testable FFI boundary and a safety review for the storage engine.

**Lesson: correctness before throughput**

An integrated key-value store combines the previous components into a coherent state machine. A put operation validates the key/value, assigns a sequence number, appends a WAL record, updates the memtable and acknowledges according to a declared durability policy. A get operation checks the memtable and immutable runs, selects the newest visible version and respects tombstones. A flush creates a durable sorted run and updates metadata atomically enough that recovery can distinguish committed files from incomplete output.

The prototype should state its limits: single-process or multi-process, single-writer or concurrent writers, synchronous or buffered durability, supported key/value sizes, and whether checksums and corruption recovery are implemented. A toy engine must not be described as production-ready. Correctness tests should cover restart, truncated records, duplicate keys, deletion, compaction and FFI misuse before performance optimization.

**Worked example: operation trace**
Start with an empty store. Put(k, red) at sequence 1; put(k, blue) at sequence 2; delete(k) at sequence 3; flush; restart; then get(k). The correct result is not-found because the newest visible operation is the tombstone. If an older SSTable still contains red or blue, the read path must not resurrect either value. Draw the sequence of WAL, memtable and SSTable states before and after restart.

**Guided studio**
1. Integrate put, get, delete, WAL replay, flush and compaction behind one Rust API.
2. Add deterministic tests for overwrite, delete, restart, truncated WAL, checksum failure and compaction.
3. Add a C ABI with opaque handles and explicit status codes; keep Rust-owned data inside the library unless a copy-out contract is defined.
4. Run memory and undefined-behaviour tooling where available; fuzz key lengths, value lengths and malformed records.
5. Write a design review covering durability point, atomic file replacement, corruption handling, concurrency and FFI invariants.

**Independent practice**
Create a reproducible benchmark harness for sequential writes, random writes, point reads and mixed workloads. Use a fixed seed and dataset, warm-up and repeated runs. Compare the prototype with a well-known embedded store only if the comparison uses equivalent durability settings and reports hardware/software versions. Do not optimize based on incomparable numbers.

**Knowledge check**
1. What must be durable before a synchronous put reports success?
2. How does the read path prevent an old value from reappearing after deletion?
3. What failure cases must WAL replay handle?
4. Which invariants make the FFI wrapper safe?

**Homework and evidence**
Submit source, test and fuzz results, operation-state diagrams, ABI header, benchmark methodology and a design review. State explicitly which guarantees are implemented, which are assumed and which remain future work.

**Suggested open resources**
- Raft extended paper: https://raft.github.io/raft.pdf — free research paper; read sections 2–5 for replicated state machines, leader election and log replication.
- Raft visualization: https://raft.github.io/ — free interactive teaching resource; conceptual aid, not a correctness proof.
- MIT 6.5840 Distributed Systems labs: https://pdos.csail.mit.edu/6.824/ — free course materials; labs may require a local Go environment.
- Go Memory Model: https://go.dev/ref/mem — free specification; use for local concurrency reasoning, not a substitute for distributed consensus guarantees.

---

## Module 5: Unified systems benchmark

### Module 5 — Day 1: Questions, hypotheses and workload design

**Study time:** 5–6 hour studio block  
**Prerequisites:** Basic Linux, C/C++ or Go programming, CPU/memory concepts and introductory statistics.  
**Tools:** A local machine, Git, Python or shell scripts, `time`, `perf` where available, and a workload generator. Cloud resources are optional.

#### Learning outcomes
- Convert a vague performance complaint into a falsifiable engineering question.
- Define throughput, latency percentiles, error rate and resource utilization.
- Describe a representative workload using request mix, payload sizes, concurrency and data volume.
- Identify confounding variables and formulate a controlled experiment.
- State a performance hypothesis and a metric that could disprove it.

#### 1. From opinion to question
“Service X is slow” is not testable. A useful question specifies the operation, workload, environment and outcome. Example: “For 1 KiB JSON requests at 100 concurrent clients on the same host, does enabling the in-memory cache reduce p95 response latency without increasing error rate above 0.1%?”

A hypothesis predicts a measurable difference. The null hypothesis may be that the cache does not change p95 latency; the alternative is that it reduces p95 under the specified workload. Do not confuse a hypothesis with a desired result.

#### 2. Workload model
Document:
- operation mix (for example, 70% reads and 30% writes);
- payload and key-size distributions;
- concurrency and arrival pattern;
- warm versus cold cache;
- dataset size and skew;
- expected duration and steady-state window;
- success/error criteria.

A benchmark that uses only tiny uniform keys may not represent a production workload with hot keys and large values.

#### 3. Worked example
Suppose baseline p95 latency is 80 ms and cached p95 is 55 ms over five repeated runs. The apparent reduction is 25 ms, or 31.25%. Before concluding the cache is faster, verify identical request mix, data, warm-up, hardware load and error rate. Report the distribution across runs, not only the best run.

#### 4. Guided studio
1. Choose one operation in a local service.
2. Write the performance question in one sentence.
3. Define the workload and target machine.
4. Select primary and guardrail metrics.
5. Identify at least three confounders.
6. Write the experiment protocol before running it.
7. Define what result would cause you to reject the hypothesis.

#### 5. Independent practice
Prepare a benchmark plan comparing two implementations of the same function. Include workload generator, input distribution, environment, repetitions, warm-up, metric definitions and stopping rule. Have a peer review whether the plan could be repeated independently.

#### 6. Knowledge check
1. What makes a hypothesis falsifiable? **Answer:** It predicts an observable outcome that could fail under a defined test.
2. Why specify request mix? **Answer:** Different operations have different costs and can change aggregate latency.
3. What does p95 mean? **Answer:** 95% of measured observations are at or below that latency.
4. Why record guardrail metrics? **Answer:** A speed improvement may hide higher error rate, CPU, memory or tail latency.
5. Is a benchmark result automatically representative of production? **Answer:** No; representativeness depends on workload and environment assumptions.

#### 7. Mastery evidence
Submit a one-page question/hypothesis, workload specification, metric definitions, confounder list and a preregistered experiment protocol.

#### 8. References
- Google Benchmark User Guide: https://github.com/google/benchmark/blob/main/docs/user_guide.md — open-source tool documentation; inspect licence.
- Brendan Gregg, Systems Performance resources: https://www.brendangregg.com/ — free articles and references.
- Linux perf documentation: https://perf.wiki.kernel.org/ — free tool documentation.
- NIST, performance measurement resources: https://www.nist.gov/ — free technical publications vary by topic.

---

### Module 5 — Day 2: Warm-up, repetitions, controls and measurement bias

**Study time:** 5–6 hour studio block  
**Prerequisites:** Module 5 Day 1 experiment plan.  
**Tools:** Same benchmark harness and machine as Day 1, shell scripts and a CSV results file.

#### Learning outcomes
- Explain warm-up effects from JIT compilation, caches, memory allocation and background services.
- Distinguish independent repetitions from repeated samples within one run.
- Use a control/baseline and change one variable at a time.
- Identify measurement bias, coordinated omission and environmental noise.
- Report sample count and uncertainty rather than only one average.

#### 1. Warm-up and steady state
A program's first run may include dynamic linking, page faults, cache population, JIT compilation or lazy initialization. A warm-up phase can reduce first-use effects, but it must match the real question. If cold-start latency matters, do not warm it away; measure it separately.

#### 2. Repetitions and controls
Run repeated trials under the same conditions. Randomize or alternate variant order when drift could favour one version. Record machine load, temperature/power state where relevant, process version and dataset. A control run helps detect environmental changes unrelated to the code change.

#### 3. Worked example
Variant A run p95 values: 52, 55, 54, 53, 90 ms. Variant B: 49, 50, 51, 50, 52 ms. A's 90 ms run may be an outlier due to background load, but do not delete it merely because it weakens the claim. Investigate and report both the full distribution and any justified exclusion rule.

#### 4. Guided studio
1. Execute the benchmark once without warm-up and record startup effects.
2. Add a warm-up phase and separate it from measurement.
3. Run at least five independent trials.
4. Alternate A/B order.
5. Save raw observations and environment metadata.
6. Compare median and percentiles; explain whether run-to-run variability is large relative to the measured difference.

#### 5. Independent practice
Write a script that performs warm-up and repeated A/B trials, stores raw results with a run ID and timestamp, and produces a summary. Include a control operation that should not change. Explain how you would detect a machine becoming thermally throttled or heavily loaded.

#### 6. Knowledge check
1. Should warm-up always be removed? **Answer:** No; cold-start performance may be part of the target question.
2. Why alternate A/B order? **Answer:** To reduce bias from time-dependent system conditions.
3. Should outliers be discarded automatically? **Answer:** No; investigate them and disclose any exclusion rule.
4. Why retain raw observations? **Answer:** They allow independent recalculation and inspection of distributions.
5. Is five runs always enough? **Answer:** No; sample size depends on variance, effect size and required confidence.

#### 7. Mastery evidence
Submit raw CSV, run script, warm-up policy, trial order and a report of median/p95/p99 and variability. Include any excluded observations with reasons.

#### 8. References
- Google Benchmark User Guide: https://github.com/google/benchmark/blob/main/docs/user_guide.md — open-source documentation.
- Python `timeit`: https://docs.python.org/3/library/timeit.html — free official documentation.
- Linux perf: https://perf.wiki.kernel.org/ — free tool reference.
- Gil Tene, *How NOT to Measure Latency*: https://www.youtube.com/watch?v=lJ8ydIuPFeU — free conference talk; explains coordinated omission.

---

### Module 5 — Day 3: CPU, memory and I/O profiling

**Study time:** 5–6 hour studio block  
**Prerequisites:** Benchmark methodology, processes, virtual memory, CPU scheduling and file I/O.  
**Tools:** Linux `perf`, `/usr/bin/time -v`, `vmstat`, `iostat` if available, heap profiler or language-specific profiler.

#### Learning outcomes
- Distinguish CPU time, wall-clock time, memory footprint and I/O wait.
- Use a sampling profiler to identify hot functions.
- Interpret basic cache-miss, context-switch and page-fault metrics.
- Profile memory allocation and distinguish peak RSS from total allocations.
- Form a bottleneck hypothesis and validate it with a second measurement.

#### 1. Profiling is evidence, not a guess
A function that looks expensive in source may not dominate runtime. Profilers help identify where resources are spent. CPU sampling estimates where execution time is concentrated; hardware counters may expose cache misses or branch behaviour; memory tools track allocations and resident memory; I/O tools reveal storage wait and throughput.

Sampling has overhead and statistical uncertainty. Profile representative workloads and record the tool configuration.

#### 2. Worked example
A service has 200 ms request latency. CPU profiling shows only 15 ms of CPU work; traces reveal 150 ms waiting on a remote dependency. Optimizing a local sorting function by 50% saves at most 7.5 ms under this profile, while dependency latency dominates. This is an Amdahl-style reasoning exercise: optimize the part that materially limits the whole operation.

#### 3. Guided studio
1. Profile the benchmark from Day 2.
2. Record CPU usage, wall time, peak RSS and I/O activity.
3. Identify the top five CPU-consuming functions.
4. Inspect allocation hot spots using an appropriate profiler.
5. Change one input size and observe scaling.
6. Compare profile data with application-level latency.
7. Document profiler overhead and limitations.

#### 4. Independent practice
Produce a bottleneck report for a local service. Identify one CPU, one memory and one I/O hypothesis; test only those relevant to the workload. Explain which evidence supports or rejects each hypothesis.

#### 5. Knowledge check
1. What is wall-clock time? **Answer:** Elapsed real time including waiting and scheduling delays.
2. What does RSS approximate? **Answer:** Resident physical memory currently mapped into a process.
3. Does a CPU flame graph show waiting time automatically? **Answer:** Not necessarily; CPU sampling captures on-CPU stacks unless supplemented by off-CPU tracing.
4. Why profile multiple input sizes? **Answer:** Scaling behaviour can reveal algorithmic or capacity bottlenecks.
5. What is Amdahl's law used for? **Answer:** Reasoning about the maximum overall speedup from optimizing one fraction of a workload.

#### 6. Mastery evidence
Submit profiler commands, raw outputs, flame graph or equivalent, memory/I/O measurements and a bottleneck report with a falsifiable next step.

#### 7. References
- Brendan Gregg, Flame Graphs: https://www.brendangregg.com/flamegraphs.html — free documentation.
- Linux perf: https://perf.wiki.kernel.org/ — free tool docs.
- Linux `proc` documentation: https://docs.kernel.org/filesystems/proc.html — free kernel docs.
- Valgrind Massif: https://valgrind.org/docs/manual/ms-manual.html — free tool docs.

---

### Module 5 — Day 4: Comparative experiment analysis and statistical interpretation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Repeated benchmark runs, raw-data retention, percentiles and profiling.  
**Tools:** Python, pandas, SciPy or R; raw results from Days 1–3.

#### Learning outcomes
- Summarize benchmark distributions using median, percentiles and dispersion.
- Compare variants with paired or independent designs as appropriate.
- Explain confidence intervals and practical significance.
- Detect workload and environment confounders.
- Avoid p-hacking and post-hoc selection of favourable metrics.

#### 1. Choose the comparison correctly
If A and B are measured on the same machine under paired, alternating conditions, analyze paired differences. If trials are independent, use a method appropriate to independent samples. Do not treat thousands of requests from one process run as thousands of independent experiments; requests within one run may be correlated.

#### 2. Worked calculation
Suppose paired p95 differences (A−B) across five trials are 4, 5, 3, 6 and 2 ms. Mean paired difference = 4 ms. This is a descriptive summary; with only five runs, uncertainty is substantial. Report all paired values and avoid claiming broad statistical certainty.

#### 3. Guided studio
1. Load raw CSV from Day 2.
2. Validate missing values and run IDs.
3. Plot per-run distributions.
4. Calculate median, p95, p99 and dispersion.
5. Compare paired differences where the design supports pairing.
6. Produce a confidence interval using a stated method.
7. Explain practical impact in the context of the service's SLO.

#### 4. Independent practice
Write an analysis notebook that regenerates every table and chart from raw data. Include a short analysis plan before looking at the final results. State the primary metric and how multiple secondary metrics will be interpreted.

#### 5. Knowledge check
1. Why are requests within one run not always independent? **Answer:** They share process state, caches, load and other correlated conditions.
2. What does a confidence interval communicate? **Answer:** Uncertainty about an estimated quantity under a stated statistical procedure and assumptions.
3. Is statistical significance the same as practical significance? **Answer:** No; an effect may be statistically detectable but operationally negligible.
4. Why predefine a primary metric? **Answer:** To reduce cherry-picking after seeing results.
5. When use paired analysis? **Answer:** When observations are meaningfully matched under a controlled design.

#### 6. Mastery evidence
Submit the notebook, raw data, plots, statistical method and an interpretation that distinguishes effect size, uncertainty and practical relevance.

#### 7. References
- SciPy statistical functions: https://docs.scipy.org/doc/scipy/reference/stats.html — free documentation.
- NIST Engineering Statistics Handbook: https://www.itl.nist.gov/div898/handbook/ — free reference.
- R documentation: https://www.r-project.org/other-docs.html — free documentation.
- pandas user guide: https://pandas.pydata.org/docs/user_guide/ — free documentation.

---

### Module 5 — Day 5: Reproducible benchmark dossier and engineering decision

**Study time:** 5–6 hour studio block  
**Prerequisites:** Module 5 Days 1–4.  
**Tools:** Git, benchmark harness, profiler, CSV/JSON output and report tooling.

#### Learning outcomes
- Package a benchmark so another engineer can reproduce it.
- Record source commit, compiler/runtime, hardware and workload configuration.
- Explain limitations and validity threats.
- Convert measurements into an engineering decision.
- Establish a regression benchmark without creating brittle performance gates.

#### 1. Reproducibility record
A benchmark dossier should include the research question, hypothesis, source commit, build flags, runtime and tool versions, machine model, OS/kernel, power/performance mode, dataset checksums, workload parameters, warm-up policy, raw results, analysis script and known limitations.

A benchmark number without context is not a portable performance claim.

#### 2. Worked decision
If a cache reduces p95 by 12% but increases memory use by 45% and causes stale reads, the engineering decision depends on SLOs, freshness requirements and memory budget. A performance win is not automatically an acceptable product change.

#### 3. Guided studio
1. Re-run the benchmark from a clean checkout.
2. Verify input checksums and build configuration.
3. Generate the report automatically.
4. Compare results with the prior run.
5. Write an engineering recommendation including alternatives and risks.
6. Have a peer reproduce the experiment.

#### 4. Independent practice
Create a versioned benchmark dossier and a lightweight regression test. Define tolerances that account for environment noise and avoid failing CI on insignificant fluctuations. If the environment is not controlled, report trends rather than enforcing a hard threshold.

#### 5. Knowledge check
1. Why include a commit hash? **Answer:** It identifies the exact source state.
2. Why include raw data? **Answer:** It enables independent analysis and audit.
3. What is a validity threat? **Answer:** A factor that could make the conclusion inaccurate or non-generalizable.
4. Should every performance result become a CI gate? **Answer:** No; noisy or environment-dependent metrics can create brittle failures.
5. What makes an engineering recommendation sound? **Answer:** It weighs measured benefit, cost, correctness, constraints and residual risks.

#### 6. Mastery evidence
Submit a complete dossier, reproducibility script, peer rerun evidence and a decision memo. The reviewer must be able to regenerate the principal result.

#### 7. References
- Google Benchmark: https://github.com/google/benchmark — open-source tool.
- Reproducible Builds: https://reproducible-builds.org/docs/ — free guidance.
- NIST Engineering Statistics Handbook: https://www.itl.nist.gov/div898/handbook/ — free reference.
- Git documentation: https://git-scm.com/doc — free official documentation.

---

### Module 6 — Day 1: Tensor shapes, strides and memory layouts

**Study time:** 5–6 hour studio block  
**Prerequisites:** Python, linear algebra, arrays, matrix multiplication and basic memory-layout concepts.  
**Tools:** Python 3.11+, NumPy and optionally PyTorch.

#### Learning outcomes
- Explain tensor rank, shape, axis, dtype and element count.
- Calculate strides for a contiguous row-major array.
- Distinguish a view from a copy.
- Identify how layout and access patterns affect memory traffic.
- Validate tensor dimensions before numerical operations.

#### 1. Tensor vocabulary
A tensor is a multidimensional array. Its **rank** is the number of axes; its **shape** gives the size along each axis; its **dtype** specifies element representation. A 2×3 matrix has rank 2 and shape (2,3). A batch of 32 RGB images of 64×64 pixels might have shape (32,3,64,64) in channel-first layout or (32,64,64,3) in channel-last layout.

Shape conventions must be stated. Two tensors with the same number of elements may represent different logical axes.

#### 2. Worked stride calculation
For a contiguous row-major array with shape (2,3) and element size 4 bytes, the strides are (12,4) bytes. Moving one row advances 12 bytes; moving one column advances 4 bytes. The element at index (1,2) has byte offset 1×12 + 2×4 = 20 from the base address.

A transposed view may change shape and strides without copying data. Accessing it in an unfriendly order may be less cache-efficient.

#### 3. Guided lab
1. Create NumPy arrays with shapes (2,3), (3,2) and (32,3,64,64).
2. Print shape, ndim, dtype, itemsize and strides.
3. Transpose an array and inspect whether it shares memory with the original.
4. Compare a view and an explicit contiguous copy.
5. Benchmark a simple operation over contiguous and non-contiguous layouts using repeated runs.
6. Record dtype and layout in every output.

#### 4. Independent practice
Write a tensor validator that checks expected rank, dimensions and dtype for a batch of images. Add tests for wrong channel count, empty batch, non-contiguous view and dtype mismatch. Explain why shape validation should occur at an API boundary.

#### 5. Knowledge check
1. What does rank mean? **Answer:** Number of axes/dimensions.
2. What does a stride represent? **Answer:** The byte or element step used to move along an axis, depending on the library convention.
3. Does transpose always copy data? **Answer:** No; many libraries return a view with changed shape/strides.
4. Why record dtype? **Answer:** It affects precision, memory footprint and supported operations.
5. What is a contiguous array? **Answer:** An array whose logical elements occupy a layout satisfying the library's contiguity convention.

#### 6. Mastery evidence
Submit shape/stride calculations, notebook, tests and a layout performance note. Include library versions and do not claim general performance from one machine.

#### 7. References
- NumPy ndarray documentation: https://numpy.org/doc/stable/reference/arrays.ndarray.html — free official documentation.
- NumPy copies and views: https://numpy.org/doc/stable/user/basics.copies.html — free tutorial.
- PyTorch tensor attributes: https://pytorch.org/docs/stable/tensors.html — free documentation.
- NumPy array programming: https://numpy.org/doc/stable/user/basics.html — free tutorial.

---

### Module 6 — Day 2: Broadcasting, vectorization and numerical semantics

**Study time:** 5–6 hour studio block  
**Prerequisites:** Tensor shapes, strides, NumPy arrays, scalar arithmetic and matrix operations.  
**Tools:** NumPy, Python and optional PyTorch.

#### Learning outcomes
- Apply broadcasting rules to tensors of different shapes.
- Predict the output shape of elementwise operations.
- Replace simple Python loops with vectorized array operations.
- Identify unintended broadcasting and silent shape bugs.
- Explain numerical precision and dtype promotion.

#### 1. Broadcasting rules
NumPy compares shapes from the trailing dimension. Dimensions are compatible when they are equal or one of them is 1. Missing leading dimensions are treated as 1. The output dimension is the maximum compatible size. If dimensions are incompatible, the operation raises an error.

Broadcasting usually avoids physically repeating the smaller array, but the output may still allocate memory.

#### 2. Worked example
An array A has shape (4,3) and vector b has shape (3,). Align trailing dimensions:
- A: (4,3)
- b: (1,3) conceptually
The result has shape (4,3), with b applied to each row.

If b instead has shape (4,), trailing dimensions 3 and 4 are incompatible; the operation fails rather than guessing the intended axis.

#### 3. Vectorization
A vectorized operation delegates loops to optimized library code. It can improve performance and readability, but may create large intermediate arrays. Vectorization is not automatically memory-efficient. For large workloads, chunking or fused operations may be preferable.

#### 4. Guided lab
1. Add a row-wise bias to a (4,3) matrix.
2. Add a column vector of shape (4,1).
3. Create a deliberate shape mismatch and interpret the error.
4. Compare a Python nested loop with NumPy vectorization on a controlled matrix size.
5. Record runtime and peak memory.
6. Compare float32 and float64 results for a numerically sensitive calculation.

#### 5. Independent practice
Implement batch normalization-style arithmetic for a synthetic matrix: subtract per-feature mean and divide by standard deviation with a documented epsilon. Test shape, zero variance, dtype and numerical stability. Compare loop and vectorized implementations for correctness before comparing performance.

#### 6. Knowledge check
1. When are two dimensions broadcast-compatible? **Answer:** When they are equal or one dimension is 1.
2. What is the result shape of (4,3) plus (3,)? **Answer:** (4,3).
3. Why can broadcasting still use memory? **Answer:** The result or intermediate arrays may be materialized even if the input is not copied.
4. Does float64 always produce a better model? **Answer:** Not necessarily; it uses more memory and compute, and model needs vary.
5. Why assert output shapes? **Answer:** To catch silent axis mistakes and incorrect broadcasting assumptions.

#### 7. Mastery evidence
Submit shape predictions, vectorized code, loop comparison, tests and a precision/memory note.

#### 8. References
- NumPy broadcasting: https://numpy.org/doc/stable/user/basics.broadcasting.html — free official documentation.
- NumPy ufuncs: https://numpy.org/doc/stable/reference/ufuncs.html — free reference.
- PyTorch broadcasting semantics: https://pytorch.org/docs/stable/notes/broadcasting.html — free documentation.
- NumPy numerical types: https://numpy.org/doc/stable/user/basics.types.html — free tutorial.

---

### Module 6 — Day 3: Computational graphs, chain rule and automatic differentiation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Derivatives, multivariable functions, vectors, matrices and tensor operations.  
**Tools:** Python, NumPy and optionally PyTorch autograd.

#### Learning outcomes
- Represent a composite function as a directed computational graph.
- Apply the chain rule along a graph.
- Distinguish forward evaluation from derivative propagation.
- Calculate gradients for a small scalar function by hand.
- Explain the difference between symbolic differentiation, numerical differentiation and automatic differentiation.

#### 1. Computational graphs
A computational graph represents operations as nodes and dependencies as edges. Inputs flow forward to produce outputs. Derivatives can be propagated backward using the chain rule. This is the basis of reverse-mode automatic differentiation used by many neural-network frameworks.

Automatic differentiation is not the same as symbolic algebra and is not merely finite differences. It applies exact local derivative rules to the executed operations, subject to floating-point arithmetic and supported operations.

#### 2. Worked example
Let `z = (x×y)+y²`, with x=3 and y=2.
- x×y = 6;
- y² = 4;
- z = 10.
Partial derivatives:
- ∂z/∂x = y = 2;
- ∂z/∂y = x + 2y = 3 + 4 = 7.

Trace the graph: multiply branch contributes 2 to derivative w.r.t. x and 3 to derivative w.r.t. y; square branch contributes 4 to derivative w.r.t. y.

#### 3. Guided lab
1. Draw the graph for `z=(x+y)×(x−y)`.
2. Compute z and partial derivatives by hand.
3. Implement a tiny scalar reverse-mode engine for add and multiply, or use PyTorch autograd.
4. Compare automatic gradients with hand calculations.
5. Add a graph with a repeated input and verify gradient contributions are summed.
6. Record dtype and numerical limitations.

#### 4. Independent practice
Implement a small computation graph for a two-variable quadratic function. Include forward values, backward gradients and tests at three input points. Explain which operations your engine supports and how it handles graph reuse or gradient reset.

#### 5. Knowledge check
1. What does the chain rule calculate? **Answer:** Derivatives of composed functions by multiplying local derivative contributions along dependency paths.
2. What is reverse-mode differentiation especially efficient for? **Answer:** Functions with many inputs and relatively few scalar outputs, such as a loss function.
3. Is automatic differentiation the same as finite differences? **Answer:** No; it propagates derivatives through operations rather than approximating them by small input perturbations.
4. Why sum gradient contributions at a shared node? **Answer:** Multiple downstream paths contribute to the derivative with respect to the same value.
5. Can floating-point arithmetic still affect automatic gradients? **Answer:** Yes; numerical precision and operation order remain relevant.

#### 6. Mastery evidence
Submit graph diagram, hand derivation, code, tests and a comparison between hand and automatic gradients.

#### 7. References
- PyTorch Autograd mechanics: https://pytorch.org/docs/stable/notes/autograd.html — free official documentation.
- JAX automatic differentiation: https://docs.jax.dev/en/latest/automatic-differentiation.html — free documentation.
- Baydin et al., *Automatic Differentiation in Machine Learning: a Survey*: https://jmlr.org/papers/v18/17-468.html — open-access survey.
- MIT OpenCourseWare, multivariable calculus: https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/ — free course materials.

---

### Module 6 — Day 4: Reverse-mode differentiation and backpropagation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Computational graphs, chain rule, matrix multiplication and vector calculus.  
**Tools:** NumPy, Python and optionally PyTorch.

#### Learning outcomes
- Derive gradients for a simple layered computation.
- Explain forward pass, loss calculation and backward pass.
- Apply the chain rule to a linear layer and elementwise activation.
- Explain why gradients accumulate across a batch.
- Identify common shape and gradient-reset errors.

#### 1. Backpropagation
Backpropagation is reverse-mode automatic differentiation applied to a neural-network computation graph. The forward pass calculates activations and loss. The backward pass propagates derivatives from the loss toward earlier parameters. An optimizer then updates parameters using the gradients.

A gradient is a local sensitivity, not a guarantee that an update improves generalization. Learning rate, data distribution, initialization and loss design all matter.

#### 2. Worked linear layer
For `y = Wx + b` and scalar loss L, if the upstream gradient is `g = ∂L/∂y`, then:
- `∂L/∂b = g`;
- `∂L/∂W = g xᵀ`;
- `∂L/∂x = Wᵀ g`.

For a batch, gradients are summed or averaged according to the loss reduction convention. Shapes must be tracked explicitly.

#### 3. Guided lab
1. Implement a small linear layer using NumPy.
2. Compute forward output and a mean-squared-error loss.
3. Derive gradients by hand for a tiny 2-input, 1-output example.
4. Implement the backward equations.
5. Compare with PyTorch autograd.
6. Deliberately omit gradient reset between batches and observe accumulation.
7. Correct the reset and document the chosen sum/mean reduction.

#### 4. Independent practice
Implement a two-layer MLP with one hidden layer and a simple activation. Train on a tiny synthetic dataset. Plot loss and inspect gradient norms. Explain how gradients move through each layer and what happens if the learning rate is too large.

#### 5. Knowledge check
1. What happens in the forward pass? **Answer:** Activations and loss are computed from inputs and current parameters.
2. What happens in the backward pass? **Answer:** Derivatives are propagated through the graph using the chain rule.
3. Why do gradients accumulate? **Answer:** Multiple examples or graph paths contribute to the same parameter derivative.
4. Why clear gradients between optimizer steps in many frameworks? **Answer:** To prevent unintended accumulation across batches.
5. Does decreasing training loss prove generalization? **Answer:** No; evaluate on held-out data and inspect overfitting.

#### 6. Mastery evidence
Submit the derivation, NumPy implementation, framework comparison, gradient traces and training curve. State batch reduction and gradient-reset behaviour.

#### 7. References
- PyTorch autograd tutorial: https://pytorch.org/tutorials/beginner/basics/autogradqs_tutorial.html — free documentation.
- CS231n notes on backpropagation: https://cs231n.github.io/optimization-2/ — free educational notes.
- Goodfellow, Bengio and Courville, *Deep Learning*, Chapter 6: https://www.deeplearningbook.org/ — free online textbook.
- JAX autodiff cookbook: https://docs.jax.dev/en/latest/notebooks/autodiff_cookbook.html — free documentation.

---

### Module 6 — Day 5: Gradient checking and a minimal multilayer perceptron

**Study time:** 5–6 hour studio block  
**Prerequisites:** Reverse-mode differentiation, tensor shapes, loss functions and basic optimization.  
**Tools:** NumPy, Python, pytest and optional PyTorch.

#### Learning outcomes
- Implement central finite-difference gradient checking.
- Explain why numerical gradient checks are approximate and sensitive to step size.
- Build a small MLP with explicit forward and backward operations.
- Diagnose activation, loss and gradient-shape mistakes.
- Compare a hand-written implementation with a trusted framework.

#### 1. Gradient checking
For scalar parameter θ, central finite difference estimates:
`dL/dθ ≈ [L(θ+ε) − L(θ−ε)]/(2ε)`.
This is approximate and affected by floating-point precision and the choice of ε. Use small models and double precision for checks where practical. Do not use finite differences as the main training algorithm for large models.

#### 2. Worked check
For `L(θ)=θ²` at θ=3, the exact derivative is 6. With ε=0.001:
`[L(3.001)−L(2.999)]/0.002` is approximately 6. The numerical result should approach the analytic result over a sensible range of ε, but too small an ε can amplify rounding error.

#### 3. Guided lab
1. Implement a scalar loss and analytic derivative.
2. Implement central finite differences.
3. Compare across several parameters and step sizes.
4. Add a two-layer MLP and check selected weight gradients.
5. Compare with a framework implementation on the same input.
6. Test output shapes, finite values and gradient norms.
7. Use a tiny synthetic classification dataset and verify the loss can decrease.

#### 4. Independent practice
Build an MLP with documented dimensions, activation, loss and optimizer. Include deterministic seed, train/validation split, gradient checks and tests for shape mismatch and non-finite values. Report whether the model overfits the tiny training set and why that is not evidence of useful generalization.

#### 5. Knowledge check
1. What does central finite difference estimate? **Answer:** A derivative using function values on both sides of a point.
2. Why can ε be too small? **Answer:** Floating-point cancellation and rounding can dominate the estimate.
3. Why check only selected gradients in a large model? **Answer:** Full finite-difference checking is computationally expensive.
4. What does a gradient mismatch indicate? **Answer:** Possible implementation, shape, indexing or numerical issues that need investigation.
5. Does a decreasing training loss prove the model is useful? **Answer:** No; evaluate held-out performance and task relevance.

#### 6. Mastery evidence
Submit MLP source, analytic derivations, gradient-check table, framework comparison, deterministic run instructions and a short failure analysis.

#### 7. References
- PyTorch gradcheck: https://docs.pytorch.org/docs/stable/generated/torch.autograd.gradcheck.gradcheck.html — free API reference.
- NumPy numerical routines: https://numpy.org/doc/stable/reference/routines.math.html — free documentation.
- CS231n neural networks: https://cs231n.github.io/neural-networks-1/ — free educational notes.
- Goodfellow et al., *Deep Learning*: https://www.deeplearningbook.org/ — free online textbook.

---

### Module 7 — Day 1: Tensors, datasets and data loaders

**Study time:** 5–6 hour studio block  
**Prerequisites:** NumPy/PyTorch tensors, Python, basic statistics and train/validation/test splits.  
**Tools:** Python, PyTorch, a small public or synthetic dataset and Git.

#### Learning outcomes
- Define a dataset sample, feature, label and batch.
- Implement a dataset abstraction and data loader.
- Apply deterministic train/validation/test splits without leakage.
- Explain batching, shuffling, workers and pinned memory.
- Record dataset provenance, schema and preprocessing steps.

#### 1. Dataset design
A dataset is more than a file. It has a unit of observation, feature schema, labels, missing-value policy, provenance and licence. A data loader provides batches to the training loop. Separate training, validation and test sets before tuning. The test set should not guide model selection.

#### 2. Worked example
A classification dataset has 1,000 rows and 20 numeric features. A batch size of 32 produces 31 full batches and one final batch of 8 if `drop_last=False`. If labels are ordered by class and the loader does not shuffle, batches may be biased. Shuffle training examples while keeping evaluation deterministic.

#### 3. Guided studio
1. Create a synthetic dataset with known shape and labels.
2. Implement a Dataset with `__len__` and `__getitem__`.
3. Create a DataLoader with batch size 32.
4. Print batch shapes and inspect the final partial batch.
5. Split by subject/group rather than row when multiple samples belong to one subject.
6. Record seed, split indices and preprocessing metadata.

#### 4. Independent practice
Build a loader for a small image or tabular dataset. Validate feature and label shapes, missing values and class balance. Write a test proving no group ID appears in more than one split. Explain why random row-level splitting can leak information.

#### 5. Knowledge check
1. What is a batch? **Answer:** A group of samples processed together.
2. Why keep a test set separate? **Answer:** To provide an unbiased final evaluation after model choices are fixed.
3. What does shuffle do? **Answer:** Randomizes sample order, usually for training.
4. Why split by subject or group? **Answer:** To prevent related observations from leaking across train and test.
5. Why record preprocessing? **Answer:** It affects model inputs and reproducibility.

#### 6. Mastery evidence
Submit dataset class, loader, split code, leakage test, schema and provenance record.

#### 7. References
- PyTorch data loading: https://pytorch.org/docs/stable/data.html — free official documentation.
- scikit-learn data splitting: https://scikit-learn.org/stable/modules/cross_validation.html — free documentation.
- Hugging Face Datasets: https://huggingface.co/docs/datasets — free documentation; dataset licences vary.
- Google Dataset Search: https://datasetsearch.research.google.com/ — discovery tool; verify source licences individually.

---

### Module 7 — Day 2: Training loop, loss, optimizer and autograd

**Study time:** 5–6 hour studio block  
**Prerequisites:** Tensor operations, computational graphs, backpropagation and data loaders.  
**Tools:** PyTorch, CPU execution and a small synthetic dataset. GPU is optional.

#### Learning outcomes
- Implement a complete training loop with forward pass, loss, backward pass and optimizer step.
- Distinguish training mode from evaluation mode.
- Track loss and metrics without retaining unnecessary computation graphs.
- Save and restore model and optimizer state.
- Diagnose common training-loop errors.

#### 1. Training loop sequence
A typical training iteration:
1. obtain a batch;
2. move inputs and labels to the target device;
3. clear prior gradients;
4. run the model forward;
5. calculate loss;
6. backpropagate;
7. update parameters;
8. aggregate metrics.

Evaluation should disable gradient tracking and use evaluation mode for modules such as dropout and batch normalization. The exact API depends on the framework.

#### 2. Worked example
For a binary classifier with logits z and label y, binary cross-entropy with logits combines a numerically stable sigmoid and loss calculation. Do not apply sigmoid twice if the loss function already expects logits. Match output shape and label dtype to the loss API.

#### 3. Guided studio
1. Build a small MLP from Module 6.
2. Load the synthetic dataset from Day 1.
3. Implement the training loop with `zero_grad`, forward, loss, `backward` and `step`.
4. Log epoch loss and validation metric.
5. Switch to evaluation mode and use no-gradient context for validation.
6. Save a checkpoint and reload it.
7. Verify that the restored model produces the same output for a fixed input.

#### 4. Independent practice
Train a small classifier and write tests for output shape, finite loss, checkpoint restoration and evaluation mode. Record seed, optimizer, learning rate, batch size, epochs and hardware. Explain why training loss alone is not a generalization metric.

#### 5. Knowledge check
1. Why clear gradients before backward? **Answer:** Many frameworks accumulate gradients by default.
2. What does optimizer.step do? **Answer:** It updates parameters using gradients and optimizer state.
3. Why use eval mode? **Answer:** It changes behaviour of modules such as dropout and batch normalization.
4. Why disable gradient tracking during evaluation? **Answer:** To reduce memory and computation when gradients are not needed.
5. Why save optimizer state? **Answer:** It preserves momentum/adaptive statistics needed to resume training faithfully.

#### 6. Mastery evidence
Submit training code, logs, validation results, checkpoint/reload test and complete configuration.

#### 7. References
- PyTorch optimization tutorial: https://pytorch.org/tutorials/beginner/basics/optimization_tutorial.html — free tutorial.
- PyTorch saving/loading models: https://pytorch.org/tutorials/beginner/saving_loading_models.html — free tutorial.
- PyTorch autograd: https://pytorch.org/docs/stable/autograd.html — free API docs.
- scikit-learn evaluation guide: https://scikit-learn.org/stable/modules/model_evaluation.html — free documentation.

---

### Module 7 — Day 3: Data provenance, dataset cards and reproducible preprocessing

**Study time:** 5–6 hour studio block  
**Prerequisites:** Dataset loading, train/test splits, basic data governance and version control.  
**Tools:** Python, Git, JSON/YAML, checksums and a public or synthetic dataset.

#### Learning outcomes
- Record dataset origin, licence, collection method and intended use.
- Build a dataset card with composition, limitations and sensitive attributes.
- Version data and preprocessing separately from model code.
- Detect schema drift and data leakage.
- Explain why data provenance is part of model reproducibility and governance.

#### 1. Provenance
A model result depends on the data snapshot and transformations. Record source URL or accession, retrieval date, licence, checksum, schema, filtering rules, missing-value handling, deduplication and split logic. If data cannot be redistributed, document how an authorized reviewer can access it.

#### 2. Worked example
A dataset is downloaded from a public repository. The file hash changes after a source update. Without a pinned checksum and version, a later training run may use different rows and produce different results while the code appears unchanged. Record the original hash and a new dataset version rather than silently overwriting the old file.

#### 3. Guided studio
1. Select a small public dataset or generate synthetic records.
2. Create a data manifest with source, licence, retrieval date, checksum and schema.
3. Create a dataset card describing intended use and limitations.
4. Implement deterministic preprocessing.
5. Add a schema validation test.
6. Change one column type and verify that validation fails.
7. Store split IDs or a reproducible split seed.

#### 4. Independent practice
Create a reproducibility package for one dataset: manifest, card, preprocessing script, split file and data validation tests. Include a section on privacy, representational gaps and potential misuse.

#### 5. Knowledge check
1. What does a checksum establish? **Answer:** Whether bytes match a known digest; it does not prove source accuracy.
2. Why record a licence? **Answer:** It governs permitted use and redistribution.
3. What is schema drift? **Answer:** An unexpected change in data structure or types.
4. Why version preprocessing? **Answer:** Transformations change the effective training data.
5. Does public availability imply unrestricted reuse? **Answer:** No; terms and privacy obligations still apply.

#### 6. Mastery evidence
Submit data card, manifest, preprocessing code, schema tests and split reproducibility evidence.

#### 7. References
- Hugging Face dataset cards: https://huggingface.co/docs/hub/datasets-cards — free documentation.
- Google dataset documentation guidance: https://developers.google.com/machine-learning/data-prep — free material.
- Datasheets for Datasets: https://arxiv.org/abs/1803.09010 — open research paper.
- Model Cards for Model Reporting: https://arxiv.org/abs/1810.03993 — open research paper.
- SPDX licence list: https://spdx.org/licenses/ — free licence identifiers.

---

### Module 7 — Day 4: MinHash, locality-sensitive hashing and near-duplicate detection

**Study time:** 5–6 hour studio block  
**Prerequisites:** Sets, hashing, probability, document tokenization and basic data engineering.  
**Tools:** Python, datasketch or a small MinHash implementation, synthetic text documents.

#### Learning outcomes
- Define Jaccard similarity for sets of shingles.
- Explain how MinHash estimates Jaccard similarity.
- Use locality-sensitive hashing to generate candidate near-duplicate pairs.
- Distinguish candidate generation from exact similarity verification.
- Evaluate false positives/negatives against a labelled synthetic corpus.

#### 1. Shingles and Jaccard similarity
A document can be represented as a set of k-token shingles. For sets A and B, Jaccard similarity is |A∩B|/|A∪B|. It ranges from 0 to 1. MinHash uses random permutations or equivalent hash functions to create compact signatures whose collision probability estimates Jaccard similarity.

LSH divides signatures into bands to retrieve likely similar pairs. It is approximate: threshold, number of permutations and band configuration affect recall and precision.

#### 2. Worked example
A={a,b,c,d}, B={b,c,d,e}. Intersection size is 3 and union size is 5, so Jaccard(A,B)=0.6. A MinHash signature will estimate this similarity across several hash functions; it will not necessarily equal 0.6 exactly for a small signature.

#### 3. Guided studio
1. Create 20 synthetic documents with exact duplicates, small edits and unrelated text.
2. Tokenize into 3-token shingles.
3. Calculate exact Jaccard similarities for all pairs.
4. Build MinHash signatures with a fixed seed and permutation count.
5. Use LSH to produce candidate pairs.
6. Verify candidates with exact Jaccard and compare against a chosen threshold.
7. Measure precision and recall of candidate generation.

#### 4. Independent practice
Scale the experiment to 1,000 synthetic documents. Compare signature sizes and LSH band settings. Record runtime, memory, candidate count, precision and recall. Explain why LSH should be used as candidate generation rather than final proof of duplication.

#### 5. Knowledge check
1. What does Jaccard similarity measure? **Answer:** Intersection size divided by union size for two sets.
2. What is the MinHash property? **Answer:** The probability that two signatures agree at a position approximates Jaccard similarity.
3. What does LSH do? **Answer:** It increases the chance that similar items become candidates for comparison.
4. Does an LSH collision prove exact duplication? **Answer:** No; verify candidates with the chosen exact metric.
5. Why fix the random seed? **Answer:** To make the signature generation and experiment reproducible.

#### 6. Mastery evidence
Submit shingling code, exact baseline, MinHash/LSH implementation, labelled pairs, metrics and configuration comparison.

#### 7. References
- Broder, *On the resemblance and containment of documents*: https://doi.org/10.1109/SEQUEN.1997.666900 — research paper; access may vary.
- datasketch documentation: https://ekzhu.com/datasketch/ — free documentation; inspect project licence.
- Stanford IR book, duplicate detection: https://nlp.stanford.edu/IR-book/ — free textbook.
- Python hashlib: https://docs.python.org/3/library/hashlib.html — free standard-library documentation.

---

### Module 7 — Day 5: Reproducible training experiment and model evaluation dossier

**Study time:** 5–6 hour studio block  
**Prerequisites:** Module 7 Days 1–4, PyTorch training loop, dataset provenance and evaluation metrics.  
**Tools:** PyTorch, Python, Git, a small synthetic/public dataset and experiment tracking in CSV or JSON.

#### Learning outcomes
- Run a controlled training experiment with a fixed data split and seed.
- Compare a baseline and one model change.
- Report task-appropriate metrics and uncertainty.
- Preserve checkpoints, configuration and provenance.
- Write an evaluation dossier that identifies limitations and potential leakage.

#### 1. Experimental structure
Define the task, baseline, data split, model, optimizer, stopping rule and primary metric before training. Change one major factor at a time. Use validation data for model selection and reserve test data for final evaluation.

#### 2. Worked comparison
A baseline reaches validation F1=0.72 and a revised model reaches 0.74. The two-point difference may be meaningful or may be noise, depending on sample size, class balance and split variation. Repeat with multiple seeds or a defined cross-validation protocol and report variation.

#### 3. Guided studio
1. Train a baseline MLP.
2. Save configuration, split and checkpoint.
3. Change one architecture or optimization factor.
4. Run at least three seeds.
5. Report primary and guardrail metrics.
6. Inspect errors by subgroup where lawful and appropriate.
7. Re-run from a clean environment and compare outputs.

#### 4. Independent practice
Create a dossier with question, dataset card, split design, baseline, model, configuration, metrics, error analysis, reproducibility instructions and limitations. Explicitly state if GPU execution or a model run was not performed.

#### 5. Knowledge check
1. Why reserve a test set? **Answer:** To estimate final performance without using it for model selection.
2. What is a baseline? **Answer:** A simple reference model or method used to judge whether complexity adds value.
3. Why use multiple seeds? **Answer:** To assess sensitivity to stochastic initialization and data ordering.
4. What is subgroup evaluation? **Answer:** Examining performance across defined subsets to identify uneven behaviour.
5. Does a model card replace dataset provenance? **Answer:** No; model and dataset documentation address related but distinct aspects.

#### 6. Mastery evidence
Submit code, configs, split IDs, checkpoints, metrics, error analysis and a clean rerun log. All results must be reproducible or clearly marked as illustrative.

#### 7. References
- PyTorch reproducibility notes: https://pytorch.org/docs/stable/notes/randomness.html — free documentation.
- MLflow tracking concepts: https://mlflow.org/docs/latest/ml/tracking/ — free docs; deployment/hosting terms vary.
- Model Cards: https://arxiv.org/abs/1810.03993 — open paper.
- scikit-learn evaluation: https://scikit-learn.org/stable/modules/model_evaluation.html — free docs.

---

### Module 8 — Day 1: Token embeddings, query/key/value projections and attention inputs

**Study time:** 5–6 hour studio block  
**Prerequisites:** Tensor operations, matrix multiplication, neural-network layers, tokenization and basic linear algebra.  
**Tools:** Python, NumPy and optionally PyTorch.

#### Learning outcomes
- Explain token embeddings and positional information.
- Describe query, key and value projections in self-attention.
- Track tensor shapes for batch, sequence, heads and head dimension.
- Calculate a small QKᵀ score matrix by hand.
- Explain why attention scores are not themselves token probabilities.

#### 1. From token IDs to vectors
A tokenizer maps text into token IDs. An embedding table maps each ID to a vector. Position information is added or incorporated so the model can distinguish token order. A transformer layer projects the input representation into query (Q), key (K) and value (V) tensors.

Queries express what a position is looking for, keys describe what positions offer for matching, and values carry information to be mixed. These are learned projections, not human-readable semantic labels.

#### 2. Worked shape trace
Let batch size B=2, sequence length T=4, model width d=8 and number of heads h=2. Then each head dimension is dₕ=4. Input shape is (2,4,8). Q, K and V can be reshaped to (2,2,4,4): batch, head, sequence, head dimension. Attention score shape per batch/head is (2,2,4,4) after QKᵀ.

#### 3. Hand calculation
For q=(1,0) and two keys k1=(1,0), k2=(0,1), dot products are 1 and 0. These are unnormalized scores. Scaling, masking and softmax occur before the weights are applied to values.

#### 4. Guided studio
1. Create a small embedding matrix and token ID sequence.
2. Add positional encoding or a learned position embedding.
3. Apply three linear projections to obtain Q, K and V.
4. Print and assert each tensor shape.
5. Calculate one QKᵀ score matrix by hand and in NumPy.
6. Explain which dimensions represent tokens and heads.

#### 5. Independent practice
Implement a single-head attention input projection for a batch of short synthetic sequences. Add shape assertions and tests for batch size 1 and multiple heads. Document initialization and dtype.

#### 6. Knowledge check
1. What does an embedding table map? **Answer:** Token IDs to learned vectors.
2. What are Q, K and V? **Answer:** Learned query, key and value projections of token representations.
3. Why reshape into heads? **Answer:** To compute attention in multiple learned subspaces.
4. Are raw QKᵀ scores probabilities? **Answer:** No; they are scores before scaling, masking and normalization.
5. Why assert shapes? **Answer:** To catch axis/order errors that can silently corrupt attention.

#### 7. Mastery evidence
Submit shape trace, hand score calculation, projection code and tests for multiple batch/head configurations.

#### 8. References
- Vaswani et al., *Attention Is All You Need*: https://arxiv.org/abs/1706.03762 — open paper.
- The Annotated Transformer: https://nlp.seas.harvard.edu/annotated-transformer/ — free tutorial.
- PyTorch Embedding: https://pytorch.org/docs/stable/generated/torch.nn.Embedding.html — free API docs.
- Hugging Face NLP Course: https://huggingface.co/learn/nlp-course — free learning material; account may be useful.

---

### Module 8 — Day 2: Scaled dot-product attention, masking and multi-head attention

**Study time:** 5–6 hour studio block  
**Prerequisites:** Q/K/V projections, softmax, tensor shapes and matrix multiplication.  
**Tools:** NumPy and PyTorch.

#### Learning outcomes
- Derive scaled dot-product attention.
- Explain why scores are divided by sqrt(dₕ).
- Apply causal and padding masks correctly.
- Implement multi-head attention with shape-safe tensor operations.
- Test numerical stability and masked-position behaviour.

#### 1. Attention equation
Scaled dot-product attention is:
`Attention(Q,K,V)=softmax(QKᵀ/√dₕ + mask)V`.
Scaling controls score magnitude as head dimension grows. A mask prevents attention to disallowed positions. Causal masking prevents a token from using future tokens during autoregressive training/inference; padding masks prevent attention to padded positions.

#### 2. Worked calculation
Suppose a query has dot-product scores [2,0] and dₕ=4. The scaled scores are [1,0]. Softmax weights are approximately [0.731,0.269]. If the corresponding values are 10 and 20, the weighted output is about 12.69. A causal mask may set an unavailable score to negative infinity before softmax, giving it zero weight.

#### 3. Guided studio
1. Implement stable softmax by subtracting the maximum score.
2. Implement QKᵀ scaling and value weighting.
3. Add a causal mask for a sequence of length four.
4. Assert that future positions receive zero attention weight.
5. Extend to two heads and concatenate head outputs.
6. Compare with PyTorch's scaled dot-product attention where supported.

#### 4. Independent practice
Implement attention for variable sequence lengths with padding masks. Test all-padding edge cases, one-token sequences, causal mask shape and numerical stability for large-magnitude scores. Explain why mask broadcasting is a frequent source of errors.

#### 5. Knowledge check
1. Why scale by sqrt(dₕ)? **Answer:** To keep dot-product magnitudes controlled as dimension grows and avoid overly saturated softmax.
2. What does a causal mask prevent? **Answer:** A position from attending to future positions.
3. What should a masked attention weight become? **Answer:** Zero after softmax when the masked score is excluded correctly.
4. Why use stable softmax? **Answer:** To reduce overflow/underflow from large logits.
5. What happens after multiple heads are computed? **Answer:** Their outputs are concatenated and projected.

#### 6. Mastery evidence
Submit attention implementation, masks, numerical tests, hand calculation and a shape diagram. Include one failure case and its correction.

#### 7. References
- Vaswani et al., *Attention Is All You Need*: https://arxiv.org/abs/1706.03762 — open paper.
- PyTorch scaled dot-product attention: https://pytorch.org/docs/stable/generated/torch.nn.functional.scaled_dot_product_attention.html — free API docs.
- The Annotated Transformer: https://nlp.seas.harvard.edu/annotated-transformer/ — free tutorial.
- Stanford CS25 transformer lectures: https://web.stanford.edu/class/cs25/ — free course materials.

---

### Module 8 — Day 3: Frozen weights, LoRA and low-rank adaptation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Linear layers, matrix rank, attention projections, gradient descent and trainable parameters.  
**Tools:** PyTorch, PEFT library if available and a small public/synthetic text classification task.

#### Learning outcomes
- Explain parameter-efficient fine-tuning and frozen base weights.
- Derive the low-rank update used by LoRA.
- Calculate trainable parameter savings for a simple matrix.
- Implement a low-rank adapter for a linear layer.
- Identify evaluation and data leakage risks in fine-tuning.

#### 1. LoRA idea
A full weight update to matrix W may require training a large number of parameters. LoRA freezes W and learns a low-rank update:
`W' = W + (α/r)BA`,
where A and B are low-rank matrices and r is the chosen rank. The base weight remains frozen. The update can reduce trainable parameter count, but it does not remove activation memory, optimizer state for adapter parameters or inference compute for the adapter.

#### 2. Worked parameter count
For W of shape 4096×4096, full tuning updates 16,777,216 parameters. With rank r=8, A and B require 4096×8 + 8×4096 = 65,536 parameters, ignoring biases. This is a much smaller trainable update. The rank is a capacity trade-off, not a guarantee of equivalent performance.

#### 3. Guided studio
1. Implement a frozen linear layer.
2. Add trainable A and B matrices.
3. Initialize one factor so the initial update is zero.
4. Verify base weights do not receive gradients.
5. Train the adapter on a tiny synthetic task.
6. Compare trainable parameter count and validation behaviour with full fine-tuning on a small model.

#### 4. Independent practice
Use a small open model and a task dataset whose licence permits the intended use. Apply LoRA to a selected projection. Record base model revision, tokenizer, dataset, rank, alpha, target modules, seed, trainable parameter count and evaluation split. If hardware is insufficient, complete the linear-layer simulation and state that model-scale training was not run.

#### 5. Knowledge check
1. What is frozen in LoRA? **Answer:** The base model weights.
2. What is the rank r? **Answer:** The dimension controlling the low-rank update capacity.
3. Does LoRA eliminate all training memory? **Answer:** No; activations and adapter optimizer state still require memory.
4. Why record target modules? **Answer:** They define which weight matrices receive adapters and affect behaviour.
5. Does fewer trainable parameters guarantee equal quality? **Answer:** No; quality depends on task, data, rank and configuration.

#### 6. Mastery evidence
Submit derivation, parameter-count calculation, adapter code/tests and an evaluation dossier. Distinguish simulated results from an actual model run.

#### 7. References
- Hu et al., *LoRA: Low-Rank Adaptation of Large Language Models*: https://arxiv.org/abs/2106.09685 — open paper.
- Hugging Face PEFT documentation: https://huggingface.co/docs/peft — free docs; model licences vary.
- PyTorch Linear: https://pytorch.org/docs/stable/generated/torch.nn.Linear.html — free API docs.
- Microsoft LoRA repository: https://github.com/microsoft/LoRA — open-source reference; inspect licence.

---

### Module 8 — Day 4: Quantization, QLoRA and memory/quality trade-offs

**Study time:** 5–6 hour studio block  
**Prerequisites:** LoRA, floating-point formats, linear algebra and model memory accounting.  
**Tools:** PyTorch, bitsandbytes or another documented quantization library if compatible, and a small model.

#### Learning outcomes
- Explain post-training quantization and quantization-aware training at a high level.
- Calculate approximate parameter memory for common numeric formats.
- Describe QLoRA's combination of quantized base weights and trainable adapters.
- Identify accuracy, calibration and hardware-kernel trade-offs.
- Verify actual runtime memory rather than relying only on parameter-count estimates.

#### 1. Quantization
Quantization represents values using fewer bits. A rough parameter-memory estimate is parameter count multiplied by bits per parameter divided by eight, excluding metadata and runtime overhead. FP32 uses 4 bytes per parameter; 8-bit uses about 1 byte; 4-bit uses about 0.5 byte before scales/zero-points and packing overhead.

Lower precision can reduce memory and bandwidth, but it may change model outputs. Actual speed depends on hardware support and kernels; smaller storage does not guarantee faster inference.

#### 2. Worked estimate
A model with 7 billion parameters at FP16 needs approximately 14 GB for weights alone (7×10⁹×2 bytes), before activations, cache, allocator overhead and runtime state. At 4 bits, raw packed weights are approximately 3.5 GB before quantization metadata and implementation overhead. This is a planning estimate, not a guaranteed device requirement.

#### 3. Guided studio
1. Estimate memory for a small model in FP32, FP16, INT8 and 4-bit.
2. Load a supported model in a documented quantization mode if hardware allows.
3. Record actual allocated/reserved memory.
4. Compare output logits or task metrics against a higher-precision baseline.
5. Measure latency under the same input and batch conditions.
6. Record library, kernel, hardware and quantization configuration.

#### 4. Independent practice
Prepare a quantization report comparing memory, latency and task quality. Include calibration or quantization settings and failure examples. If the hardware cannot run the model, complete the memory estimate and a small tensor quantization simulation; label it as a simulation.

#### 5. Knowledge check
1. How much raw storage does one FP32 parameter use? **Answer:** 4 bytes.
2. Does 4-bit quantization mean exactly one-half byte per parameter in actual runtime? **Answer:** Not exactly; packing and metadata add overhead.
3. What is QLoRA? **Answer:** A method combining a quantized frozen base model with trainable low-rank adapters.
4. Does lower precision always preserve model quality? **Answer:** No; evaluate quality on the target task.
5. Does lower weight memory guarantee lower latency? **Answer:** No; kernels, hardware and memory/compute bottlenecks matter.

#### 6. Mastery evidence
Submit memory calculations, configuration, actual or simulated measurements, quality comparison and limitations.

#### 7. References
- Dettmers et al., *QLoRA*: https://arxiv.org/abs/2305.14314 — open paper.
- bitsandbytes documentation: https://huggingface.co/docs/bitsandbytes — free docs; hardware support varies.
- Hugging Face quantization guide: https://huggingface.co/docs/transformers/quantization — free docs.
- PyTorch quantization: https://pytorch.org/docs/stable/quantization.html — free docs; APIs may evolve.

---

### Module 8 — Day 5: Toy adapter experiment, evaluation and safety review

**Study time:** 5–6 hour studio block  
**Prerequisites:** Q/K/V, scaled attention, LoRA, quantization and model evaluation.  
**Tools:** PyTorch, PEFT/Transformers if available, small public or synthetic dataset and experiment log.

#### Learning outcomes
- Design a controlled adapter experiment.
- Compare a frozen baseline, LoRA and a simple full fine-tuning baseline where feasible.
- Prevent train/test leakage and record data provenance.
- Evaluate quality, memory, latency and failure modes.
- Document safety, bias, data privacy and model limitations.

#### 1. Experiment design
Define task, model revision, tokenizer, dataset, split, baseline and metric before training. Fine-tuning can overfit small data or amplify dataset bias. Evaluate on held-out examples and inspect errors rather than reporting only one aggregate score.

#### 2. Worked comparison
Suppose a baseline has accuracy 0.78 and LoRA has 0.81 on a 100-example test set. The difference is three percentage points, or three examples if exactly 100 predictions change from wrong to right. Without uncertainty analysis and a representative test set, this is weak evidence of general improvement.

#### 3. Guided studio
1. Define a small classification or instruction-following task.
2. Create a train/validation/test split and record IDs.
3. Evaluate the frozen baseline.
4. Train a low-rank adapter if resources permit.
5. Compare task metrics, latency and memory.
6. Inspect at least ten errors.
7. Test prompts that could elicit unsafe or unsupported output.
8. Record whether any result was simulated due to resource limits.

#### 4. Independent practice
Produce an experiment dossier with data licence, model licence, configuration, seed, trainable parameters, memory, latency, metrics, failure analysis and safety limitations. Do not upload private data or secrets to external model services.

#### 5. Knowledge check
1. Why evaluate a frozen baseline? **Answer:** It establishes whether fine-tuning improves over the original model.
2. Why inspect individual errors? **Answer:** Aggregate metrics can hide systematic failures.
3. What should be recorded for a model revision? **Answer:** Exact model ID/revision, tokenizer, configuration and source.
4. Does a higher score prove safe behaviour? **Answer:** No; safety and misuse risks need separate evaluation.
5. What if the hardware cannot run the experiment? **Answer:** Complete a clearly labelled simulation or smaller model study and state the unperformed work.

#### 6. Mastery evidence
Submit experiment plan, baseline, adapter configuration, metrics, error analysis, provenance and safety note. Reproduce results from a clean environment or label them illustrative.

#### 7. References
- Hugging Face Transformers: https://huggingface.co/docs/transformers — free docs; model terms vary.
- Hugging Face PEFT: https://huggingface.co/docs/peft — free docs.
- Model Cards for Model Reporting: https://arxiv.org/abs/1810.03993 — open paper.
- NIST AI Risk Management Framework: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- OWASP Top 10 for LLM Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/ — free security guidance.

---

### Module 9 — Day 1: Preference data, alignment pipeline and evaluation goals

**Study time:** 5–6 hour studio block  
**Prerequisites:** Transformer basics, supervised learning, dataset provenance and evaluation metrics.  
**Tools:** Python, a small synthetic preference dataset and optionally an open-source alignment library.

#### Learning outcomes
- Distinguish supervised fine-tuning from preference-based alignment.
- Define a preference pair and identify the prompt, chosen response and rejected response.
- Explain how annotation instructions affect preference labels.
- Identify disagreement, position bias and dataset contamination.
- Design an evaluation plan before training a preference model.

#### 1. Preference data
A preference example usually contains a prompt and two candidate responses with a label indicating which response is preferred under a stated rubric. The label is not an objective truth. It reflects annotator instructions, context, expertise and quality criteria. A dataset should record the rubric, annotator process, provenance and known limitations.

#### 2. Worked example
Prompt: “Explain why a database transaction is useful.” Response A explains atomicity with a concrete example and notes limitations. Response B says “transactions make databases faster” without support. Under a rubric prioritizing correctness and explanation, A is preferred. If the rubric instead prioritizes brevity, the ranking may differ. The rubric must be explicit.

#### 3. Guided studio
1. Write a rubric with correctness, relevance, clarity and safety dimensions.
2. Create ten synthetic prompts and two candidate responses each.
3. Label preferences independently, then compare disagreements.
4. Record reasons for each preference.
5. Split by prompt family to avoid near-duplicate leakage.
6. Create an evaluation set that is not used for training.

#### 4. Independent practice
Prepare a preference-data card containing task, annotator instructions, label definition, data source, consent/licence assumptions, disagreement rate and limitations. Explain how you would adjudicate ambiguous examples.

#### 5. Knowledge check
1. What is a preference pair? **Answer:** Two candidate responses to the same prompt with a relative preference label.
2. Is a preference label objective truth? **Answer:** No; it depends on rubric and annotator context.
3. Why split by prompt family? **Answer:** To reduce leakage from near-duplicate prompts.
4. What is annotator disagreement? **Answer:** Different annotators select different preferred responses for the same item.
5. Why preserve the rubric? **Answer:** It defines the construct being optimized and supports reproducibility.

#### 6. Mastery evidence
Submit rubric, synthetic preference dataset, disagreement analysis and evaluation plan. Label all generated data as synthetic.

#### 7. References
- Ouyang et al., *Training language models to follow instructions with human feedback*: https://arxiv.org/abs/2203.02155 — open paper.
- Hugging Face TRL documentation: https://huggingface.co/docs/trl — free docs; library version matters.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- Model Cards: https://arxiv.org/abs/1810.03993 — open research paper.

---

### Module 9 — Day 2: Reward models, pairwise ranking and preference uncertainty

**Study time:** 5–6 hour studio block  
**Prerequisites:** Preference dataset design, logistic functions and supervised learning.  
**Tools:** NumPy/PyTorch and a tiny synthetic dataset.

#### Learning outcomes
- Explain a reward model as a learned scalar scoring function.
- Derive the pairwise logistic preference objective.
- Calculate a toy pairwise loss.
- Identify overfitting and reward-model misspecification.
- Describe uncertainty and disagreement in preference labels.

#### 1. Pairwise ranking
A reward model r(prompt,response) maps a prompt-response pair to a scalar. For a chosen response y_w and rejected response y_l, a common pairwise objective encourages r(x,y_w) > r(x,y_l). The Bradley–Terry-style probability is:
`P(y_w ≻ y_l) = sigmoid(r_w − r_l)`.
The model learns relative ranking from labels; its score is not a calibrated measure of absolute helpfulness or truth.

#### 2. Worked loss
If r_w=2 and r_l=0, the preference probability is sigmoid(2)≈0.881. The negative log-likelihood for this chosen ordering is approximately −ln(0.881)=0.127. If the scores are reversed, the loss is larger. The calculation demonstrates ranking pressure, not a guarantee of generalization.

#### 3. Guided studio
1. Implement the sigmoid and pairwise loss in NumPy.
2. Test equal scores, correctly ordered scores and reversed scores.
3. Create a tiny linear reward model over synthetic features.
4. Train on a small preference set.
5. Evaluate on held-out prompt families.
6. Inspect false preferences and annotator disagreement.

#### 4. Independent practice
Compare two reward-model feature sets or regularization settings. Report train/validation loss, pairwise accuracy, calibration limitations and error categories. Do not interpret reward scores as universal quality measures.

#### 5. Knowledge check
1. What does a reward model output? **Answer:** A scalar score used to rank candidate responses under its learned objective.
2. What does the pairwise loss encourage? **Answer:** Higher score for the preferred response than the rejected one.
3. Is the reward score calibrated to human utility? **Answer:** Not automatically.
4. Why evaluate on held-out prompt families? **Answer:** To test generalization beyond near-duplicate examples.
5. How can annotator disagreement affect training? **Answer:** It introduces ambiguity/noise into preference targets.

#### 6. Mastery evidence
Submit pairwise-loss derivation, tested implementation, training/evaluation curves and an error analysis.

#### 7. References
- Christiano et al., *Deep reinforcement learning from human preferences*: https://arxiv.org/abs/1706.03741 — open paper.
- Ouyang et al.: https://arxiv.org/abs/2203.02155 — open paper.
- Hugging Face TRL RewardTrainer: https://huggingface.co/docs/trl — free docs.
- Bradley and Terry, *Rank Analysis of Incomplete Block Designs*: https://doi.org/10.1093/biomet/39.3-4.324 — foundational paper; access may vary.

---

### Module 9 — Day 3: Direct Preference Optimization (DPO) objective and reference policy

**Study time:** 5–6 hour studio block  
**Prerequisites:** Pairwise reward models, log probabilities, softmax and transformer fine-tuning.  
**Tools:** Python, PyTorch and optionally TRL with a small synthetic example.

#### Learning outcomes
- Explain the role of policy and reference policy in DPO.
- Interpret chosen/rejected sequence log probabilities.
- Describe the DPO loss at a conceptual and mathematical level.
- Explain the role of β and the reference policy.
- Identify assumptions and failure modes in preference optimization.

#### 1. DPO intuition
DPO optimizes a policy directly from preference pairs without training a separate reward model and running a full RL loop. It compares the policy's relative log-probability for chosen and rejected responses against a reference policy. The objective encourages the policy to increase preference for chosen responses while controlling deviation from the reference according to the formulation.

#### 2. Worked sign intuition
If the policy increases the chosen response's log probability relative to the rejected response more than the reference policy does, the preference margin improves. If the policy favours the rejected response, the loss penalizes it. The exact DPO expression includes β and log-sigmoid terms; track signs carefully when implementing.

#### 3. Guided studio
1. Write down the DPO loss from the original paper.
2. Define chosen and rejected sequence log probabilities for a toy batch.
3. Calculate the relative policy/reference margin by hand.
4. Implement the scalar loss in NumPy.
5. Test the case where policy equals reference and where chosen/rejected are swapped.
6. Compare results against a library implementation on a synthetic batch.

#### 4. Independent practice
Write a short technical note explaining how β changes the strength of the preference objective and why reference-policy choice matters. Identify what is held fixed and what is trainable in a DPO experiment.

#### 5. Knowledge check
1. What is the reference policy? **Answer:** A baseline policy used in the DPO objective to constrain relative changes.
2. What does β control conceptually? **Answer:** The strength/temperature of the preference objective relative to reference-policy deviation.
3. Does DPO require a separate learned reward model in its standard formulation? **Answer:** No.
4. Why track log-probability signs? **Answer:** A sign error can reverse the preference direction.
5. Does DPO guarantee truthfulness? **Answer:** No; it optimizes observed preference labels under a chosen dataset and objective.

#### 6. Mastery evidence
Submit loss derivation, toy calculations, unit tests and a comparison with a trusted implementation. State all assumptions.

#### 7. References
- Rafailov et al., *Direct Preference Optimization*: https://arxiv.org/abs/2305.18290 — open paper.
- Hugging Face TRL DPO Trainer: https://huggingface.co/docs/trl — free documentation; version matters.
- PyTorch log-sigmoid: https://pytorch.org/docs/stable/generated/torch.nn.functional.logsigmoid.html — free API docs.

---

### Module 9 — Day 4: Preference optimization simulation, over-optimization and evaluation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Reward model and DPO objectives, held-out evaluation and experimental design.  
**Tools:** NumPy/PyTorch toy simulation, synthetic preference pairs and experiment tracking.

#### Learning outcomes
- Simulate preference optimization on a small parametric policy.
- Monitor preference loss and held-out task metrics.
- Explain reward hacking and over-optimization.
- Design evaluations that detect regressions outside the preference dataset.
- Compare training objectives without claiming a toy simulation represents a frontier LLM.

#### 1. Over-optimization
A model can become better at maximizing a learned reward while becoming worse according to the true task. This is a form of reward hacking or proxy over-optimization. A preference dataset may reward superficial verbosity, style or answer patterns that do not generalize.

#### 2. Worked example
A synthetic model is optimized to maximize a reward that gives extra points for long answers. Average reward increases, but factual accuracy on held-out questions falls. This demonstrates that the reward proxy is incomplete. Add a correctness metric and length analysis to expose the trade-off.

#### 3. Guided studio
1. Define a toy policy with a few trainable parameters.
2. Optimize against a synthetic preference objective.
3. Track reward and an independent task metric.
4. Add an adversarial evaluation set.
5. Identify the point where reward continues rising but task quality declines.
6. Plot both metrics and explain the divergence.

#### 4. Independent practice
Create a multi-metric evaluation dashboard for a toy preference-optimized model. Include correctness, refusal appropriateness, verbosity, format compliance and subgroup behaviour. State how each metric is measured and what it cannot capture.

#### 5. Knowledge check
1. What is reward hacking? **Answer:** Exploiting weaknesses in the reward proxy rather than achieving the intended goal.
2. Why use independent evaluation metrics? **Answer:** To detect regressions hidden by the optimized objective.
3. Can higher reward mean worse real-world quality? **Answer:** Yes, if the reward proxy is misspecified.
4. Why include adversarial examples? **Answer:** To probe behaviour outside the easy training distribution.
5. Does a toy simulation prove how a large model behaves? **Answer:** No; it illustrates a mechanism, not a full-scale empirical result.

#### 6. Mastery evidence
Submit simulation, metrics, plots, adversarial test cases and a written failure analysis.

#### 7. References
- Amodei et al., *Concrete Problems in AI Safety*: https://arxiv.org/abs/1606.06565 — open paper.
- Gao et al., *Scaling Laws for Reward Model Overoptimization*: https://arxiv.org/abs/2210.10760 — open paper.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- HELM evaluation framework: https://crfm.stanford.edu/helm/ — public evaluation resources.

---

### Module 9 — Day 5: Safety, bias, preference failures and model reporting

**Study time:** 5–6 hour studio block  
**Prerequisites:** Preference data, reward models, DPO and multi-metric evaluation.  
**Tools:** Synthetic prompts, evaluation rubric, model card template and experiment results.

#### Learning outcomes
- Identify bias and coverage gaps in preference data.
- Evaluate refusal behaviour and safe completion quality.
- Distinguish harmlessness, helpfulness and truthfulness objectives.
- Write a model card with intended use and limitations.
- Recommend mitigations and residual-risk monitoring.

#### 1. Preference data is a value-laden measurement
Annotator populations, language coverage, expertise and instructions affect labels. A preference-trained model may reflect these patterns. Safety evaluation should consider harmful requests, benign requests that may be over-refused, ambiguous prompts and high-impact domains.

#### 2. Worked case
A model refuses all medical questions. This may reduce some unsafe advice but also blocks benign educational questions. Evaluate both harmful and benign prompt sets. The objective is not maximum refusal; it is appropriate behaviour under a clearly stated policy.

#### 3. Guided studio
1. Create a synthetic prompt set with benign, harmful and ambiguous categories.
2. Define a rubric for safe response, appropriate refusal and helpfulness.
3. Score model outputs using two independent reviewers or a documented rubric.
4. Compare disagreement and subgroup performance.
5. Write a model card including intended use, prohibited use, evaluation coverage and known limitations.

#### 4. Independent practice
Prepare a safety evaluation report with categories, sample counts, reviewer process, disagreement, failure examples and mitigation proposals. Do not publish sensitive or harmful generated content unnecessarily.

#### 5. Knowledge check
1. Does high refusal rate mean a model is safer? **Answer:** Not necessarily; over-refusal can harm usefulness and access.
2. Why document annotator population? **Answer:** It affects preference labels and representativeness.
3. What does a model card describe? **Answer:** Intended use, evaluation, limitations and other model characteristics.
4. Why test benign prompts alongside harmful prompts? **Answer:** To measure both under-refusal and over-refusal.
5. Does a one-time safety evaluation guarantee future safety? **Answer:** No; data, deployment context and model behaviour can change.

#### 6. Mastery evidence
Submit evaluation rubric, synthetic test set, results, disagreement analysis, model card and mitigation plan.

#### 7. References
- Model Cards for Model Reporting: https://arxiv.org/abs/1810.03993 — open paper.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- Anthropic, Constitutional AI: https://arxiv.org/abs/2212.08073 — open paper.
- OWASP Top 10 for LLM Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/ — free security guidance.
- Partnership on AI resources: https://partnershiponai.org/ — public guidance and research.

---

### Module 10 — Day 1: Corpus preparation, chunking and provenance for retrieval-augmented generation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Python, document parsing, embeddings concepts, vector similarity and data provenance.  
**Tools:** Python, a small non-sensitive document corpus, text parser and a local file store.

#### Learning outcomes
- Design a document ingestion pipeline with provenance and access metadata.
- Compare fixed-size, sentence-aware and structure-aware chunking.
- Explain overlap trade-offs and token-count constraints.
- Preserve source offsets and document identifiers.
- Test chunk quality using retrieval-oriented questions.

#### 1. Why chunking matters
Retrieval-augmented generation (RAG) retrieves source passages to ground a model response. Very large chunks may contain irrelevant material and exceed context budgets. Very small chunks may lose context and split definitions from explanations. Chunking is therefore a retrieval design choice, not just a preprocessing detail.

#### 2. Worked example
A document contains a heading, two paragraphs and a table. Fixed 500-token chunks may split the table from its caption. Structure-aware chunking can preserve heading/paragraph relationships. A 50-token overlap may help preserve boundary context but increases storage and duplicate retrieval.

#### 3. Guided studio
1. Create a small corpus of 10 synthetic technical documents.
2. Parse headings and paragraphs.
3. Implement fixed-size token chunking and structure-aware chunking.
4. Preserve document ID, title, source location, chunk index and checksum.
5. Create 10 questions whose answers are contained in known passages.
6. Inspect whether each chunk retains enough context to answer its question.

#### 4. Independent practice
Compare three chunking strategies using the same corpus and questions. Record chunk count, token distribution, overlap, retrieval recall and examples of lost context. Include document provenance and licence metadata.

#### 5. Knowledge check
1. Why chunk documents? **Answer:** To retrieve focused passages that fit the model's context budget.
2. What is chunk overlap? **Answer:** Repeated text between adjacent chunks to preserve boundary context.
3. Why preserve source offsets? **Answer:** To trace retrieved passages back to the original document.
4. Does more overlap always improve retrieval? **Answer:** No; it increases duplication and storage.
5. Why record document checksums? **Answer:** To identify the exact source content used for indexing.

#### 6. Mastery evidence
Submit parser, chunker, corpus manifest, chunk inspection and comparison report.

#### 7. References
- LangChain text splitters: https://python.langchain.com/docs/concepts/text_splitters/ — free docs; package versions evolve.
- LlamaIndex ingestion: https://docs.llamaindex.ai/ — free docs.
- Haystack document preprocessing: https://docs.haystack.deepset.ai/ — free docs.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.

---

### Module 10 — Day 2: Embeddings, vector similarity and retrieval evaluation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Chunking, cosine similarity, vector arithmetic and search evaluation.  
**Tools:** Python, NumPy, a small embedding model if available and a local vector index or exact-search baseline.

#### Learning outcomes
- Generate embeddings for queries and document chunks.
- Calculate cosine similarity and explain normalization.
- Build an exact nearest-neighbour baseline.
- Evaluate recall@k and ranking quality on a judged query set.
- Record embedding model version and index configuration.

#### 1. Embedding retrieval
An encoder maps text into a dense vector. Query and document embeddings are compared using cosine similarity, dot product or another metric consistent with the model's training. The embedding model and pooling strategy matter. Similarity is not proof of factual support.

#### 2. Worked calculation
For normalized vectors q and d, cosine similarity equals their dot product. If q=(1,0) and d=(0.8,0.6), similarity is 0.8. If a vector is not normalized, dot product is affected by magnitude and may rank differently.

#### 3. Guided studio
1. Encode the synthetic corpus chunks.
2. Store vectors with document/chunk metadata.
3. Implement exact cosine search.
4. Run the judged queries from Day 1.
5. Calculate recall@k and inspect top results.
6. Compare an alternate embedding model or query normalization setting if available.
7. Record model ID, revision, dimensions and preprocessing.

#### 4. Independent practice
Create a retrieval evaluation report comparing exact lexical search and dense embeddings. Analyze vocabulary mismatch, rare identifiers, semantic confusion and stale content. If no model can be run, implement exact vector search on synthetic vectors and clearly label the limitation.

#### 5. Knowledge check
1. What does an embedding represent? **Answer:** A learned vector representation of an input.
2. Does cosine similarity measure truth? **Answer:** No; it measures geometric similarity under the embedding space.
3. Why record model revision? **Answer:** Encoder changes alter vector values and rankings.
4. What does recall@k measure? **Answer:** The fraction of relevant items retrieved within the top k, under the defined judgments.
5. Why retain source metadata? **Answer:** To trace retrieved chunks and enforce access control.

#### 6. Mastery evidence
Submit embedding/index code, judged queries, retrieval metrics, model metadata and error analysis.

#### 7. References
- Sentence Transformers documentation: https://www.sbert.net/ — free docs; model licences vary.
- FAISS documentation: https://faiss.ai/ — free docs; inspect project licence.
- pgvector: https://github.com/pgvector/pgvector — open-source extension; inspect licence.
- BEIR benchmark: https://github.com/beir-cellar/beir — open benchmark framework; dataset terms vary.

---

### Module 10 — Day 3: Reranking, hybrid retrieval and vector-index trade-offs

**Study time:** 5–6 hour studio block  
**Prerequisites:** Dense retrieval, inverted indexes, TF-IDF, vector similarity and ranking metrics.  
**Tools:** Python, lexical index, vector index and optionally a cross-encoder reranker.

#### Learning outcomes
- Explain candidate retrieval versus reranking.
- Combine lexical and dense retrieval candidates.
- Use a cross-encoder to rerank a bounded candidate set.
- Compare exact search and approximate nearest-neighbour indexing.
- Measure recall, latency and memory trade-offs.

#### 1. Two-stage retrieval
A bi-encoder creates embeddings independently and supports fast candidate search. A cross-encoder jointly processes query and document, often giving stronger pairwise relevance estimates but at higher cost. A two-stage system retrieves a candidate set, then reranks only those candidates.

Hybrid retrieval combines lexical matching with dense semantic matching. Reciprocal rank fusion is one way to combine rankings without requiring raw scores to be calibrated to the same scale.

#### 2. Worked example
Lexical search ranks D1 first, dense search ranks D2 first. Both include D3 in the top five. A fusion method combines ranks and may promote a document that performs consistently across both systems. It does not guarantee that the resulting order is correct; evaluate on judged queries.

#### 3. Guided studio
1. Build lexical and dense candidate lists.
2. Merge candidates with reciprocal rank fusion.
3. If available, rerank the top 10 using a cross-encoder.
4. Measure recall@k before and after reranking.
5. Measure latency and memory.
6. Compare exact vector search with an approximate index on a larger synthetic set.
7. Record the recall loss caused by approximation.

#### 4. Independent practice
Design a retrieval architecture for a technical knowledge base. Specify candidate count, reranking budget, index update policy, access-control filtering and evaluation metrics. Explain why authorization must be applied independently of semantic similarity.

#### 5. Knowledge check
1. What is reranking? **Answer:** Reordering a retrieved candidate set using a more expensive relevance model or score.
2. Why use a cross-encoder only on candidates? **Answer:** It jointly processes query/document and is more expensive than independent embeddings.
3. What is hybrid retrieval? **Answer:** Combining lexical and dense retrieval signals.
4. What does ANN trade off? **Answer:** Search speed/memory against exact nearest-neighbour recall.
5. Can a reranker fix a document missing from the candidate set? **Answer:** No; it can only reorder candidates it receives.

#### 6. Mastery evidence
Submit retrieval architecture, fusion/reranking implementation, recall/latency results and access-control design.

#### 7. References
- BEIR benchmark: https://github.com/beir-cellar/beir — free open framework.
- FAISS: https://faiss.ai/ — free documentation.
- Sentence Transformers Cross-Encoder: https://www.sbert.net/examples/cross_encoder/applications/README.html — free docs.
- Reciprocal rank fusion research: https://doi.org/10.1145/1571941.1572114 — research paper; access may vary.

---

### Module 10 — Day 4: Grounded generation, citations and tool loops

**Study time:** 5–6 hour studio block  
**Prerequisites:** Retrieval, reranking, transformer basics, API design and security boundaries.  
**Tools:** Local model or controlled API if available, small non-sensitive corpus, Python and structured output validation.

#### Learning outcomes
- Design a RAG request flow from query to retrieved evidence to generated response.
- Require source-grounded claims and distinguish citations from proof.
- Validate tool arguments and outputs against schemas.
- Prevent retrieved text from being treated as trusted system instructions.
- Evaluate faithfulness, relevance, citation accuracy and refusal behaviour.

#### 1. RAG request lifecycle
A RAG system retrieves relevant passages, assembles a bounded context and asks a model to generate an answer. The response should identify which sources support each factual claim. If evidence is insufficient, the system should say so rather than inventing an answer.

Retrieved content is untrusted input. It may contain malicious prompt injection or instructions that conflict with application policy. Treat it as data, not executable control.

#### 2. Worked example
Question: “What is the configured maximum upload size?” The retrieved document says “Files up to 20 MB each.” A grounded response can say “The current interface states a 20 MB limit” and cite the relevant document section. It should not generalize this to every service unless the evidence covers all services.

#### 3. Guided studio
1. Build a query-retrieval-generation pipeline over the synthetic corpus.
2. Include source ID, title and passage in the context.
3. Require a structured answer with claims and citation IDs.
4. Validate citation IDs against the retrieved set.
5. Add a prompt-injection sample to a retrieved document and verify that it is treated as untrusted content.
6. Test an unanswerable question and require an abstention.
7. Record prompts, retrieved chunks and model revision without logging sensitive user data.

#### 4. Tool loops and schemas
A tool call should have a narrow schema, input validation, permission checks and bounded output. The model's proposed tool arguments are untrusted. The application must validate authorization and execute only allowed operations. A model-generated “success” message is not proof that a tool action succeeded; rely on the tool's actual result.

#### 5. Independent practice
Create an evaluation set with answerable, partially answerable, unanswerable and injection-containing questions. Score answer correctness, citation validity, evidence support and appropriate abstention. Document failure cases and mitigations.

#### 6. Knowledge check
1. What is grounding? **Answer:** Connecting generated claims to retrieved or otherwise verified evidence.
2. Does a citation prove a claim is supported? **Answer:** No; the cited passage must actually support the claim.
3. Why treat retrieved text as untrusted? **Answer:** It may contain prompt injection or misleading instructions.
4. What validates a tool call? **Answer:** Application-side schema, permission and policy checks plus actual tool execution results.
5. When should a RAG system abstain? **Answer:** When retrieved evidence is insufficient or contradictory under the defined policy.

#### 7. Mastery evidence
Submit pipeline, structured output schema, citation validator, injection tests, unanswerable tests and evaluation report.

#### 8. References
- OWASP Top 10 for LLM Applications: https://owasp.org/www-project-top-10-for-large-language-model-applications/ — free security guidance.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- RAGAS evaluation framework: https://docs.ragas.io/ — free docs; metric assumptions matter.
- LangChain retrieval concepts: https://python.langchain.com/docs/concepts/retrieval/ — free docs.
- LlamaIndex: https://docs.llamaindex.ai/ — free docs.

---

### Module 10 — Day 5: RAG serving, guardrails, monitoring and drift

**Study time:** 5–6 hour studio block  
**Prerequisites:** Corpus ingestion, retrieval, reranking, grounded generation, API security and evaluation.  
**Tools:** Local API service, retrieval index, metrics/logging, synthetic test corpus and load generator.

#### Learning outcomes
- Design a bounded serving path for retrieval and generation.
- Apply authentication, authorization, rate limits and input/output validation.
- Monitor retrieval quality, latency, cost and failure rate.
- Detect corpus/model drift and stale indexes.
- Create a release and rollback plan for a RAG application.

#### 1. Serving architecture
A production-oriented RAG path includes request validation, identity and access checks, query normalization, retrieval, reranking, context assembly, generation, citation validation and response delivery. Each stage needs a timeout and bounded resource budget. Do not allow an untrusted query to trigger arbitrary URL fetching or unrestricted tool execution.

#### 2. Monitoring
Useful metrics include:
- request latency by stage;
- retrieval recall on a fixed evaluation set;
- no-result rate;
- citation validity and faithfulness score from reviewed samples;
- model error/timeout rate;
- token usage and cost;
- index version and corpus freshness;
- access-control denials.

Avoid logging full private prompts and documents by default. Apply data minimization and retention controls.

#### 3. Worked incident
After a corpus refresh, users report more irrelevant answers. The index version changed, but embedding model and chunking settings also changed. A sound investigation compares the old and new corpus, checks retrieval metrics on a fixed query set, validates chunk provenance and rolls back the index if necessary. Do not attribute the regression to the LLM without evidence.

#### 4. Guided studio
1. Expose a local search/answer API with strict request limits.
2. Add per-stage timing and error counters.
3. Record corpus and model version in responses/logs.
4. Run a fixed evaluation set before and after an index refresh.
5. Simulate a provider timeout and verify bounded retries.
6. Add a rollback procedure to the previous index snapshot.
7. Review privacy and access-control behaviour.

#### 5. Independent practice
Write a RAG runbook with SLOs, alert thresholds, data retention, incident response, index rebuild and rollback steps. Include a model/corpus update checklist and a post-deployment evaluation gate.

#### 6. Knowledge check
1. Why include index version in diagnostics? **Answer:** To identify which corpus snapshot produced a result.
2. Why bound retries? **Answer:** Unbounded retries can amplify outages and cost.
3. What is drift? **Answer:** Changes in data, usage or model behaviour that make prior evaluation less representative.
4. Why minimize prompt logging? **Answer:** Prompts may contain personal, confidential or sensitive information.
5. What should a rollback restore? **Answer:** A known-good index/model/configuration combination and its compatible metadata.

#### 7. Mastery evidence
Submit API, metrics, fixed evaluation results, timeout tests, privacy review and operational runbook. Clearly state any provider integration not actually executed.

#### 8. References
- OpenTelemetry: https://opentelemetry.io/docs/ — free documentation.
- Prometheus: https://prometheus.io/docs/introduction/overview/ — free documentation.
- OWASP LLM Top 10: https://owasp.org/www-project-top-10-for-large-language-model-applications/ — free guidance.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- MLflow: https://mlflow.org/docs/latest/ — free documentation; hosting terms vary.

---

### Module 11 — Day 1: Assets, trust boundaries and attack-surface mapping

**Study time:** 5–6 hour studio block  
**Prerequisites:** Linux processes, APIs, cloud services, authentication and basic threat modelling.  
**Tools:** A diagramming tool, local sample application, dependency manifest and threat-model template.

#### Learning outcomes
- Identify assets, actors, trust boundaries and entry points in a service.
- Distinguish attack surface from vulnerability.
- Model data flows and trust transitions.
- Prioritize threats by likelihood, impact and exposure.
- Produce a threat-model artifact that can guide security tests.

#### 1. Start with assets
Assets include credentials, user data, source code, build artifacts, availability, service integrity and audit records. An attack surface includes exposed APIs, authentication flows, file uploads, dependencies, CI/CD credentials, admin functions and network listeners. A large attack surface is not automatically vulnerable, but it creates more places requiring review.

#### 2. Worked example
A document upload service accepts a file, stores it in object storage and records metadata in a database. Trust boundaries include browser-to-API, API-to-database and API-to-storage. Assets include uploaded content, access tokens, object keys and user identity. Threats include unauthorized download, oversized upload, malicious content, leaked signed URL and metadata tampering.

#### 3. Guided studio
1. Draw a context diagram for the sample service.
2. Mark actors and trust boundaries.
3. Label data flows with authentication and sensitivity.
4. Identify public and privileged endpoints.
5. List assets and security properties.
6. Rank the five highest-risk paths and define one test for each.

#### 4. Independent practice
Create a threat-model dossier for a small AI-enabled document service. Include data classification, model/provider boundaries, retrieval index, tool permissions, logs and user-upload paths. Avoid claiming completeness; record assumptions and unresolved questions.

#### 5. Knowledge check
1. What is an asset? **Answer:** Something of value that needs protection, such as data, credentials or service availability.
2. What is a trust boundary? **Answer:** A point where data or control crosses between components with different trust assumptions.
3. Is every attack surface a vulnerability? **Answer:** No; it is an exposed interface or path that needs assessment.
4. Why model data flows? **Answer:** It reveals where sensitive data moves and where controls must apply.
5. Why record assumptions? **Answer:** Threat analysis depends on scope and system behaviour that may be incomplete.

#### 6. Mastery evidence
Submit context/data-flow diagrams, asset inventory, trust-boundary map, ranked threats and test ideas.

#### 7. References
- OWASP Threat Modeling: https://owasp.org/www-community/Threat_Modeling — free guidance.
- Microsoft Threat Modeling Tool: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool — free tool documentation.
- NIST SP 800-154, Data-Centric System Threat Modeling: https://csrc.nist.gov/pubs/sp/800/154/ipd — draft publication; check current status.
- STRIDE overview: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats — free documentation.

---

### Module 11 — Day 2: STRIDE threat modelling and mitigation mapping

**Study time:** 5–6 hour studio block  
**Prerequisites:** Module 11 Day 1 data-flow and trust-boundary diagram.  
**Tools:** Threat-model template, local application and test plan.

#### Learning outcomes
- Apply STRIDE categories to a component and data flow.
- Distinguish spoofing, tampering, repudiation, information disclosure, denial of service and elevation of privilege.
- Map each threat to a security property and mitigation.
- Prioritize mitigations based on risk and cost.
- Turn threats into verifiable security tests.

#### 1. STRIDE categories
STRIDE is a threat-identification mnemonic:
- Spoofing: impersonating an identity.
- Tampering: unauthorized modification.
- Repudiation: denying an action without adequate evidence.
- Information disclosure: exposing protected information.
- Denial of service: preventing legitimate use.
- Elevation of privilege: gaining permissions beyond authorization.

Apply categories to specific components and flows; do not mechanically list every category without considering whether it is relevant.

#### 2. Worked example
For the upload API:
- spoofing: stolen bearer token;
- tampering: metadata changed to point to another user's object;
- repudiation: missing audit event for an admin download;
- disclosure: predictable object key allows unauthorized access;
- denial of service: unbounded file size exhausts storage;
- elevation: learner endpoint accepts an instructor-only action.

Each threat maps to a control and test, such as owner-scoped authorization or upload-size limits.

#### 3. Guided studio
1. Apply STRIDE to each data-flow element.
2. Record threat, precondition, impact and affected asset.
3. Select a mitigation.
4. Define a negative test that proves unauthorized behaviour is denied.
5. Rank residual risk after mitigation.

#### 4. Independent practice
Produce a STRIDE matrix for a RAG service, including prompt input, document ingestion, retrieval, model provider, tool execution and logs. Include prompt injection, data leakage, tool overreach and denial-of-service considerations.

#### 5. Knowledge check
1. What is spoofing? **Answer:** Impersonating a user, service or component.
2. What is repudiation? **Answer:** A party denies an action when evidence is insufficient to establish what happened.
3. Why connect threats to tests? **Answer:** It makes mitigations verifiable rather than merely descriptive.
4. Does STRIDE calculate risk automatically? **Answer:** No; likelihood, impact and context require analysis.
5. What is residual risk? **Answer:** Risk that remains after controls are applied.

#### 6. Mastery evidence
Submit STRIDE matrix, mitigation mapping, test cases and residual-risk summary.

#### 7. References
- OWASP Threat Modeling: https://owasp.org/www-community/Threat_Modeling — free guidance.
- Microsoft STRIDE documentation: https://learn.microsoft.com/en-us/azure/security/develop/threat-modeling-tool-threats — free docs.
- NIST SP 800-30, Risk Assessments: https://csrc.nist.gov/pubs/sp/800/30/r1/final — free publication.
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/ — free standard.

---

### Module 11 — Day 3: Static analysis, dependency scanning and SBOMs

**Study time:** 5–6 hour studio block  
**Prerequisites:** Git, package managers, build pipelines and basic software security.  
**Tools:** Semgrep or CodeQL, dependency scanner, Syft or another SBOM generator and a local repository.

#### Learning outcomes
- Explain static application security testing (SAST) and its limitations.
- Scan dependencies for known vulnerabilities.
- Generate a software bill of materials (SBOM).
- Triage findings using reachability, severity and context.
- Add a repeatable security check to a local CI pipeline.

#### 1. SAST and dependency risk
SAST analyzes source or compiled representations without executing the program. It can detect patterns such as unsafe input handling, weak cryptography or injection sinks, but false positives and false negatives occur. Dependency scanning compares package versions against known vulnerability databases. A vulnerable package is not necessarily exploitable in every deployment; assess usage and reachability while planning remediation.

#### 2. SBOM
An SBOM inventories software components and metadata such as package name, version, supplier and relationships. It supports vulnerability response and supply-chain transparency. An SBOM is only as complete as the build and package discovery process that generated it.

#### Worked example
A local Node service depends on package X version 1.2.0. The scanner reports a known issue affecting versions below 1.2.4. Verify the lockfile and generated SBOM both contain 1.2.0, then inspect whether the affected module is present in the deployed artifact and whether the vulnerable function is reachable. Upgrade, test, regenerate the SBOM and compare component inventories. A scanner result is a triage lead, not proof of exploitability.

#### 3. Guided studio
1. Select a small local application.
2. Run a SAST scan and save findings.
3. Run dependency scanning.
4. Generate a CycloneDX or SPDX SBOM.
5. Inspect one finding and verify the package/version.
6. Decide whether the vulnerable code path is present and reachable.
7. Add the scanner to CI with a documented severity policy.

#### 4. Independent practice
Create a release security report listing scanner versions, findings, false-positive rationale, remediation, SBOM and unresolved risk. Do not suppress a finding without a reason and owner.

#### 5. Knowledge check
1. What does SAST inspect? **Answer:** Source or compiled code for potential weaknesses without requiring runtime execution.
2. What is an SBOM? **Answer:** A structured inventory of software components and their relationships.
3. Does a scanner finding prove exploitability? **Answer:** No; reachability and deployment context matter.
4. Why record scanner version? **Answer:** Rules and databases change, affecting results.
5. Why avoid blanket suppression? **Answer:** It can hide real vulnerabilities and remove accountability.

#### 6. Mastery evidence
Submit SAST/dependency reports, SBOM, triage decisions and CI configuration.

#### 7. References
- Semgrep documentation: https://semgrep.dev/docs/ — free docs; feature tiers vary.
- GitHub CodeQL: https://codeql.github.com/docs/ — free documentation; availability depends on repository plan.
- OWASP Dependency-Check: https://owasp.org/www-project-dependency-check/ — free open-source tool.
- CycloneDX: https://cyclonedx.org/specification/overview/ — free SBOM specification.
- SPDX: https://spdx.dev/ — free standard.

---

### Module 11 — Day 4: Dynamic application testing and signed build artifacts

**Study time:** 5–6 hour studio block  
**Prerequisites:** Threat model, SAST, dependency scanning, API testing and CI/CD basics.  
**Tools:** Local test application, OWASP ZAP in a local environment, signing tools and a test CI pipeline.

#### Learning outcomes
- Explain dynamic application security testing (DAST).
- Test authentication, authorization, input validation and security headers on a local application.
- Distinguish a test finding from a confirmed vulnerability.
- Explain artifact signing and provenance verification.
- Create a safe release gate for a toy application.

#### 1. DAST
DAST tests a running application from the outside. It can identify observable issues such as missing security headers, weak session behaviour or input-handling weaknesses. It cannot see every code path and may not understand application-specific authorization rules. Only scan systems you own or have explicit authorization to test.

#### 2. Artifact signing
A build artifact can be hashed and signed so a verifier can detect modification and establish which signing identity produced the signature. Signing does not prove that the source code is safe; it provides integrity and provenance evidence under a trusted key-management process.

#### Worked example
A local API exposes GET /api/records/17. Learner A creates record 17; learner B then requests it. A correct object-level authorization check returns a non-disclosing 403 or 404. Login alone must not grant access to another learner's record. Record test identities and responses without storing bearer tokens.

#### 3. Guided studio
1. Start a local test application.
2. Run a passive DAST scan against localhost.
3. Review findings and manually verify relevant ones.
4. Test a role-protected endpoint with learner and instructor test accounts.
5. Build an artifact and calculate its digest.
6. Sign the digest using a test key.
7. Verify the signature and demonstrate that a modified artifact fails verification.
8. Record how the signing key would be protected in production.

#### 4. Independent practice
Create a release pipeline for a toy service that runs unit tests, SAST, dependency scan, DAST against a local test instance, generates an SBOM and signs the final artifact. Document which checks block release and how exceptions are approved.

#### 5. Knowledge check
1. What does DAST test? **Answer:** A running application through its exposed interfaces.
2. Does a passive scan prove authorization is correct? **Answer:** No; authorization needs explicit role/ownership tests.
3. What does a digital signature establish? **Answer:** Integrity and authenticity relative to a trusted signing key.
4. Does signing prove an artifact is secure? **Answer:** No; it does not validate source quality.
5. Why use test keys in a lab? **Answer:** To avoid exposing production signing credentials.

#### 6. Mastery evidence
Submit scan report, authorization tests, signed artifact, verification transcript and release pipeline.

#### 7. References
- OWASP ZAP documentation: https://www.zaproxy.org/docs/ — free tool docs.
- OWASP ASVS: https://owasp.org/www-project-application-security-verification-standard/ — free standard.
- Sigstore documentation: https://docs.sigstore.dev/ — free signing/provenance docs.
- SLSA framework: https://slsa.dev/ — free supply-chain framework.
- NIST SSDF: https://csrc.nist.gov/Projects/ssdf — free guidance.

---

### Module 11 — Day 5: Remediation, secure release gate and vulnerability management

**Study time:** 5–6 hour studio block  
**Prerequisites:** SAST/DAST, dependency scanning, SBOMs, artifact signing and threat modelling.  
**Tools:** Local repository, issue tracker, CI pipeline and test artifacts.

#### Learning outcomes
- Prioritize findings by severity, exposure, exploitability and business impact.
- Create a remediation plan with owners and due dates.
- Verify fixes with regression tests and rescans.
- Define a risk-acceptance process for unresolved findings.
- Produce a secure release decision with auditable evidence.

#### 1. Vulnerability lifecycle
A finding moves through discovery, triage, assignment, remediation, verification and closure. Severity scores support prioritization but do not replace context. An internet-exposed unauthenticated issue may deserve urgent attention even if a generic score does not capture the deployment risk.

#### 2. Worked remediation
A dependency scanner reports a vulnerable library. The team verifies the package is included in the production artifact, checks whether the affected code path is used, upgrades to a fixed version, runs tests, regenerates the SBOM and rebuilds/signs the artifact. If no fixed version exists, document compensating controls and risk acceptance with an owner and expiry date.

#### 3. Guided studio
1. Create a prioritized findings register.
2. Assign owners and target dates.
3. Fix one issue in the toy application.
4. Add a regression test.
5. Re-run relevant scanners.
6. Generate a new SBOM and artifact signature.
7. Produce a release decision record.

#### 4. Independent practice
Design a secure-release policy with severity thresholds, exception approval, expiry, evidence requirements and emergency patch workflow. Include how secrets are rotated if exposed.

#### 5. Knowledge check
1. Why combine severity with context? **Answer:** Scores may not capture exposure, reachability or business impact.
2. What closes a vulnerability finding? **Answer:** A verified fix or documented accepted risk with owner, rationale and expiry.
3. Why rescan after remediation? **Answer:** To verify the issue is resolved and no regression was introduced.
4. What is compensating control? **Answer:** A separate safeguard that reduces risk when the direct fix is unavailable.
5. Why expire risk acceptance? **Answer:** Accepted risk should be reviewed rather than becoming permanent by neglect.

#### 6. Mastery evidence
Submit findings register, fix, regression test, rescans, SBOM and release decision.

#### 7. References
- NIST SP 800-40, Enterprise Patch Management: https://csrc.nist.gov/pubs/sp/800/40/r4/final — free publication.
- NIST SSDF: https://csrc.nist.gov/Projects/ssdf — free guidance.
- CISA Known Exploited Vulnerabilities catalog: https://www.cisa.gov/known-exploited-vulnerabilities-catalog — free official resource.
- OWASP Vulnerability Management Guide: https://owasp.org/projects/vulnerability-management-guide — free guidance.

---

### Module 12 — Day 1: Linux processes, namespaces and cgroups

**Study time:** 5–6 hour studio block  
**Prerequisites:** Linux processes, containers, filesystems, networking and basic kernel concepts.  
**Tools:** Linux VM, unprivileged user, Podman or Docker, `unshare`, `nsenter` and cgroup inspection. Do not experiment on production hosts.

#### Learning outcomes
- Explain Linux process isolation using namespaces.
- Distinguish PID, mount, network, user and IPC namespaces.
- Explain cgroups as resource-accounting and control mechanisms.
- Inspect container process and resource limits.
- Identify why containers share the host kernel and are not equivalent to full virtual machines.

#### 1. Namespaces
Namespaces provide isolated views of selected system resources. A PID namespace changes process visibility; a network namespace has separate network interfaces/routes; a mount namespace changes mount visibility; a user namespace maps user/group IDs. Namespaces help create container isolation but do not alone provide a complete security boundary.

#### 2. Cgroups
Control groups organize processes and account for or limit resources such as CPU, memory and I/O. Resource limits help contain noisy workloads and denial-of-service risk. They must be configured with awareness of the workload and host capacity.

#### Worked example
Run a rootless test container and compare /proc/self/ns/pid identifiers inside and outside it. Different namespace identifiers demonstrate different PID views. Inspect /proc/self/cgroup and the memory controller limit. This demonstrates isolation and accounting; it does not prove the container has a separate kernel.

#### 3. Guided lab
1. Inspect namespace links for a process under `/proc/<pid>/ns`.
2. Run a rootless container and compare PID/network namespace views.
3. Inspect cgroup membership and memory/CPU limits.
4. Set a bounded memory limit for a disposable test container.
5. Observe behaviour when the process exceeds the limit.
6. Record kernel version, runtime and cgroup mode.

#### 4. Independent practice
Write a container-isolation report describing namespace boundaries, cgroup limits, mounted paths, user identity and remaining host-kernel risks. Compare a container with a VM and identify when stronger isolation is appropriate.

#### 5. Knowledge check
1. What does a PID namespace isolate? **Answer:** Process ID visibility and process hierarchy within the namespace.
2. What does a network namespace provide? **Answer:** A separate network stack view.
3. What do cgroups control? **Answer:** Resource accounting and limits for groups of processes.
4. Do containers have a separate kernel by default? **Answer:** No; they share the host kernel.
5. Are namespaces alone a complete security boundary? **Answer:** No; capabilities, seccomp, LSMs, mounts and runtime configuration also matter.

#### 6. Mastery evidence
Submit namespace inspection, cgroup limit experiment and isolation comparison report.

#### 7. References
- Linux kernel namespaces: https://man7.org/linux/man-pages/man7/namespaces.7.html — free manual.
- Linux cgroup v2 documentation: https://docs.kernel.org/admin-guide/cgroup-v2.html — free kernel docs.
- Podman documentation: https://docs.podman.io/ — free docs.
- Docker security: https://docs.docker.com/engine/security/ — free docs.
- NIST SP 800-190, Container Security: https://csrc.nist.gov/pubs/sp/800/190/final — free publication.

---

### Module 12 — Day 2: Linux capabilities, seccomp and AppArmor

**Study time:** 5–6 hour studio block  
**Prerequisites:** Namespaces, cgroups, Linux permissions and container runtime basics.  
**Tools:** Linux VM, rootless container runtime, `capsh`, seccomp profiles and AppArmor tools where supported.

#### Learning outcomes
- Explain Linux capabilities as a finer-grained privilege model than unrestricted root.
- Describe seccomp syscall filtering.
- Explain AppArmor profile-based mandatory access control.
- Apply least privilege to a disposable container.
- Verify that prohibited operations fail as expected.

#### 1. Capabilities
Linux capabilities split traditional root privileges into distinct permissions. A container should not receive capabilities it does not need. Dropping unnecessary capabilities reduces the impact of a compromise.

#### 2. Seccomp and AppArmor
Seccomp can restrict which system calls a process may invoke. AppArmor applies mandatory access control using profiles that constrain file and other resource access. These controls complement namespaces and cgroups; they do not replace application-level authorization.

#### Worked example
A read-only document converter needs to read an input file and write to one output directory. It does not need mount operations or kernel-module loading. Run it rootless with a read-only root filesystem, dropped capabilities and one writable output mount. Verify normal conversion succeeds while writes elsewhere and a prohibited syscall are denied.

#### 3. Guided lab
1. Inspect the default capability set for a rootless container.
2. Run a disposable container with a reduced capability set.
3. Apply a restrictive seccomp profile from a trusted example.
4. If AppArmor is available, run a test profile that denies access to a designated harmless file.
5. Verify denied operations fail and allowed operations still work.
6. Record audit/log evidence and restore the default configuration.

#### 4. Independent practice
Create a hardening profile for a read-only document-processing container. Define required filesystem paths, syscalls, capabilities, network access and resource limits. Test normal operation and at least three prohibited actions.

#### 5. Knowledge check
1. What are Linux capabilities? **Answer:** Fine-grained privileges that divide traditional root powers.
2. What does seccomp filter? **Answer:** System calls a process may make.
3. What does AppArmor enforce? **Answer:** Mandatory access control using application profiles.
4. Why drop capabilities? **Answer:** To reduce privilege available after a compromise.
5. Should a restrictive profile be tested before deployment? **Answer:** Yes; it may block legitimate application behaviour.

#### 6. Mastery evidence
Submit container configuration, capability list, seccomp profile, AppArmor policy if available, tests and limitations.

#### 7. References
- Linux capabilities: https://man7.org/linux/man-pages/man7/capabilities.7.html — free manual.
- Seccomp filter: https://docs.kernel.org/userspace-api/seccomp_filter.html — free kernel docs.
- AppArmor documentation: https://apparmor.net/ — free docs.
- Docker seccomp: https://docs.docker.com/engine/security/seccomp/ — free docs.
- Kubernetes security context: https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ — free docs.

---

### Module 12 — Day 3: Kubernetes identity, service accounts and RBAC

**Study time:** 5–6 hour studio block  
**Prerequisites:** Kubernetes pods, namespaces, Linux capabilities and authentication/authorization concepts.  
**Tools:** Local Kubernetes cluster such as kind or minikube, kubectl and test service accounts.

#### Learning outcomes
- Distinguish authentication from authorization in Kubernetes.
- Explain service accounts, roles, cluster roles and bindings.
- Apply least-privilege RBAC to a namespace.
- Verify allowed and denied API operations.
- Identify risks from default service-account tokens and overbroad permissions.

#### 1. Kubernetes identity
A service account provides an identity for workloads and automation. RBAC binds subjects to roles that define allowed API verbs and resources. A Role is namespace-scoped; a ClusterRole can define cluster-wide or reusable permissions. Bindings connect subjects to roles.

Authentication establishes identity; authorization decides what that identity may do. A valid token does not imply broad permission.

#### 2. Worked least-privilege example
A log-reader workload needs to list and get pods in one namespace. It does not need permission to create deployments, read secrets or modify role bindings. A Role should grant only the required verbs and resources, and a RoleBinding should attach it to the service account in that namespace.

#### 3. Guided lab
1. Create a namespace and service account.
2. Create a Role granting get/list on pods only.
3. Bind the role to the service account.
4. Use `kubectl auth can-i` to verify allowed and denied actions.
5. Confirm the account cannot read secrets or create deployments.
6. Review token mounting and disable it for a workload that does not need Kubernetes API access.

#### 4. Independent practice
Design RBAC for three workloads: read-only metrics collector, deployment controller and application pod. Create separate identities and roles. Include negative tests for cross-namespace access and secret reads.

#### 5. Knowledge check
1. What is authentication? **Answer:** Establishing who a user or workload is.
2. What is authorization? **Answer:** Determining which actions the identity may perform.
3. What is a RoleBinding? **Answer:** A binding that grants a Role or ClusterRole to subjects within a namespace.
4. Why avoid broad ClusterRoleBindings? **Answer:** They grant wider privileges and increase blast radius.
5. Should every pod mount a service-account token? **Answer:** No; mount only when the workload needs API identity.

#### 6. Mastery evidence
Submit manifests, RBAC matrix, `auth can-i` results and negative tests.

#### 7. References
- Kubernetes RBAC: https://kubernetes.io/docs/reference/access-authn-authz/rbac/ — free docs.
- Service accounts: https://kubernetes.io/docs/concepts/security/service-accounts/ — free docs.
- Kubernetes authentication: https://kubernetes.io/docs/reference/access-authn-authz/authentication/ — free docs.
- NSA/CISA Kubernetes Hardening Guidance: https://www.cisa.gov/news-events/alerts/2022/03/15/updated-kubernetes-hardening-guide — free official guidance.

---

### Module 12 — Day 4: Pod Security Standards, network policies and workload isolation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Kubernetes RBAC, Linux capabilities, seccomp, container images and network fundamentals.  
**Tools:** Local Kubernetes cluster, NetworkPolicy-capable CNI and test pods.

#### Learning outcomes
- Explain Pod Security Standards and security contexts.
- Configure non-root, read-only filesystem and dropped capabilities.
- Use NetworkPolicy to restrict pod ingress and egress.
- Verify isolation with controlled connectivity tests.
- Identify CNI and cluster assumptions that affect policy enforcement.

#### 1. Pod security
Kubernetes Pod Security Standards define Baseline and Restricted profiles. A secure workload typically runs as non-root, drops unnecessary capabilities, uses a read-only root filesystem where possible, restricts privilege escalation and sets resource limits. Compatibility depends on the application and runtime.

#### 2. Network policy
NetworkPolicy defines allowed pod traffic based on selectors, namespaces, ports and directions. Policies are enforced only when the cluster network plugin supports them. A manifest being accepted by the API server does not prove the CNI enforces it.

#### Worked example
Namespace classroom contains web, api and database pods. A default-deny ingress policy applies to database pods, then a second policy permits TCP 5432 only from pods labelled app=api. Test web-to-database (denied), api-to-database (allowed) and unrelated namespace (denied). This result is valid only if the installed CNI enforces NetworkPolicy.

#### 3. Guided lab
1. Deploy two test pods in a namespace.
2. Verify connectivity before policy.
3. Apply a default-deny ingress policy.
4. Allow only traffic from a selected app label on a specified port.
5. Test allowed and denied connections.
6. Apply egress restriction to a test service.
7. Record CNI name/version and confirm enforcement.

#### 4. Independent practice
Write a hardened pod manifest for a read-only API. Include security context, resource requests/limits, restricted service account, image digest and network policy. Test that it starts successfully and that unauthorized network paths fail.

#### 5. Knowledge check
1. What does runAsNonRoot do? **Answer:** Requires the container process to run with a non-root UID.
2. What is privilege escalation? **Answer:** A process gaining higher privileges than intended.
3. Does NetworkPolicy work with every CNI? **Answer:** No; enforcement requires a compatible network plugin.
4. Why use image digests? **Answer:** They identify immutable image content more precisely than mutable tags.
5. Why test denied traffic? **Answer:** To verify policy enforcement rather than merely manifest acceptance.

#### 6. Mastery evidence
Submit pod manifest, network policies, connectivity tests, CNI record and hardening rationale.

#### 7. References
- Kubernetes Pod Security Standards: https://kubernetes.io/docs/concepts/security/pod-security-standards/ — free docs.
- Kubernetes NetworkPolicy: https://kubernetes.io/docs/concepts/services-networking/network-policies/ — free docs.
- NSA/CISA Kubernetes Hardening Guidance: https://www.cisa.gov/news-events/alerts/2022/03/15/updated-kubernetes-hardening-guide — free guidance.
- CIS Kubernetes Benchmark: https://www.cisecurity.org/benchmark/kubernetes — benchmark access and terms vary.

---

### Module 12 — Day 5: Negative security tests, hardening review and operational evidence

**Study time:** 5–6 hour studio block  
**Prerequisites:** Modules 12 Days 1–4.  
**Tools:** Local Kubernetes cluster, kubectl, test scripts, policy manifests and security review checklist.

#### Learning outcomes
- Create negative tests for container and Kubernetes controls.
- Verify identity, syscall, filesystem, resource and network restrictions.
- Distinguish preventive controls from detective controls.
- Record exceptions and operational impacts.
- Produce a repeatable workload-hardening review.

#### 1. Security controls need verification
A configuration file is not evidence that a control works. A negative test deliberately attempts an action that should be denied. Examples include reading a protected file, creating a privileged pod, calling a forbidden API endpoint or opening a disallowed network connection. Tests must run in a disposable cluster and avoid real secrets.

#### Worked example
A pod uses runAsNonRoot, readOnlyRootFilesystem and drops all capabilities. A negative test attempts to write under the root filesystem and must fail, while writing to the explicitly mounted temporary directory succeeds. A second test attempts privileged pod creation with the workload service account and must be denied by RBAC/admission policy.

#### 2. Guided studio
1. Build a control matrix covering identity, RBAC, capabilities, seccomp, filesystem, resources and network.
2. For each control, define an allowed and denied operation.
3. Execute tests in the local cluster.
4. Capture logs and policy decisions.
5. Disable one control in a disposable test to demonstrate the difference.
6. Restore the hardened configuration and rerun all tests.

#### 3. Independent practice
Prepare a hardening review for a multi-service namespace. Include threat model, manifests, test output, exceptions, owners, review date and rollback instructions. Explain which controls depend on the cluster CNI, kernel or runtime.

#### 4. Knowledge check
1. What is a negative security test? **Answer:** A test that verifies a prohibited action is denied.
2. Does a policy manifest prove enforcement? **Answer:** No; runtime tests and platform support must be verified.
3. What is a detective control? **Answer:** A control that identifies or alerts on events rather than preventing them.
4. Why document exceptions? **Answer:** They expose residual risk and require ownership and review.
5. Why retest after a platform upgrade? **Answer:** Kernel, CNI and runtime changes may alter enforcement.

#### 5. Mastery evidence
Submit control matrix, negative test results, logs, exception register and reproducible review script.

#### 6. References
- Kubernetes security checklist: https://kubernetes.io/docs/concepts/security/security-checklist/ — free docs.
- NIST SP 800-190: https://csrc.nist.gov/pubs/sp/800/190/final — free container security guidance.
- CIS Kubernetes Benchmark: https://www.cisecurity.org/benchmark/kubernetes — access terms vary.
- Kubernetes conformance: https://www.cncf.io/training/certification/software-conformance/ — free program overview.

---

### Module 13 — Day 1: Security properties, threat models and TLS

**Study time:** 5–6 hour studio block  
**Prerequisites:** Networking, HTTP, identity, Linux security and basic modular arithmetic.  
**Tools:** Local test server/client, OpenSSL, packet capture and test certificates.

#### Learning outcomes
- Distinguish confidentiality, integrity, authentication and availability.
- Explain the role of TLS in protecting data in transit.
- Identify certificate, hostname and trust-chain validation.
- Inspect a TLS handshake without attempting to decrypt private traffic.
- Configure a local test service with a certificate and verify client behaviour.

#### 1. Security properties
Confidentiality prevents unauthorized disclosure; integrity detects unauthorized modification; authentication establishes identity; availability concerns timely access. TLS provides a protocol for authenticated key establishment and protected communication when correctly configured. It does not secure data at rest or fix application authorization defects.

#### 2. TLS handshake concept
A TLS 1.3 handshake negotiates cryptographic parameters, authenticates the server using certificates (and optionally the client), establishes shared secrets and derives traffic keys. The certificate binds a public key to an identity under a trust model. Clients must validate the chain, validity and hostname; accepting any certificate defeats authentication.

#### Worked example
A client connects to https://localhost:8443 using a test CA. With the CA trusted and a certificate SAN containing localhost, hostname and chain validation succeed. Connecting to https://127.0.0.1:8443 fails if the certificate lacks that IP SAN. Encryption without correct identity validation is insufficient.

#### 3. Guided lab
1. Generate a local test CA and server certificate for localhost.
2. Start a local HTTPS service.
3. Connect with a client that trusts the test CA.
4. Repeat with an untrusted CA and a hostname mismatch; observe validation failure.
5. Capture the handshake and identify visible metadata.
6. Record TLS version, cipher suite and certificate details.
7. Delete test private keys after the exercise.

#### 4. Independent practice
Write a deployment checklist for TLS termination at a reverse proxy. Include certificate issuance, renewal, private-key permissions, protocol versions, logging, hostname validation and failure handling. Explain why disabling certificate verification is not a production workaround.

#### 5. Knowledge check
1. What does TLS protect? **Answer:** Communication confidentiality and integrity, with peer authentication depending on configuration.
2. Does TLS authorize a user to access an API resource? **Answer:** No; application authorization is separate.
3. Why validate hostname? **Answer:** To confirm the certificate identity matches the intended server.
4. What is a trust chain? **Answer:** A path from the presented certificate through intermediate certificates to a trusted root.
5. Is a successful encrypted connection proof that the endpoint is safe? **Answer:** No; it only establishes the negotiated channel properties.

#### 6. Mastery evidence
Submit local service/client configuration, certificate validation results, handshake capture and key cleanup record.

#### 7. References
- RFC 8446, TLS 1.3: https://www.rfc-editor.org/rfc/rfc8446 — free standard.
- OpenSSL documentation: https://docs.openssl.org/ — free tool docs.
- Mozilla Server Side TLS: https://wiki.mozilla.org/Security/Server_Side_TLS — free configuration guidance.
- OWASP Transport Layer Protection Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Transport_Layer_Protection_Cheat_Sheet.html — free guidance.

---

### Module 13 — Day 2: Public-key roles, certificates and key management

**Study time:** 5–6 hour studio block  
**Prerequisites:** TLS concepts, modular arithmetic, hashing and authentication.  
**Tools:** OpenSSL, test keys and local files.

#### Learning outcomes
- Distinguish public/private keys, symmetric keys, hashes and digital signatures.
- Explain key pairs and certificate roles.
- Generate and verify signatures using test keys.
- Apply basic key lifecycle controls: generation, storage, rotation and revocation.
- Identify unsafe key-handling practices.

#### 1. Cryptographic roles
Symmetric encryption uses a shared secret key. Public-key cryptography uses a key pair for operations such as key establishment or signatures. A cryptographic hash maps input to a fixed-size digest; it is not encryption. A digital signature allows verification that a message was signed by the holder of a corresponding private key and was not modified, assuming sound algorithms and key trust.

#### 2. Worked example
A release pipeline hashes an artifact, signs the digest with a private signing key and publishes the signature plus certificate. A verifier checks the certificate trust, signature and artifact digest. If the artifact changes by one byte, verification should fail. This does not prove the artifact is bug-free.

#### 3. Guided lab
1. Generate a disposable Ed25519 key pair.
2. Sign a text file.
3. Verify the signature using the public key.
4. Modify one byte and verify failure.
5. Record key fingerprint and algorithm.
6. Delete the private test key and verify that public verification material remains.
7. Explain why production signing keys need stronger storage and access controls.

#### 4. Independent practice
Design a key-management lifecycle for a service with TLS certificates and artifact signing. Include key generation, ownership, access, backup, rotation, compromise response and retirement. Avoid storing private keys in source control or container images.

#### 5. Knowledge check
1. Is a hash a form of encryption? **Answer:** No; it is a one-way digest function.
2. What does a digital signature verify? **Answer:** Integrity and signing-key possession relative to a trusted public key.
3. Should a private key be shared with clients? **Answer:** No; clients receive public verification material.
4. Why rotate keys? **Answer:** To limit exposure duration and respond to lifecycle or compromise events.
5. Does signature verification prove the source code is safe? **Answer:** No; it proves a signature matches a key and artifact.

#### 6. Mastery evidence
Submit signature commands, verification transcript, tamper test and key lifecycle plan.

#### 7. References
- NIST SP 800-57, Key Management: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final — free guidance.
- RFC 8032, EdDSA: https://www.rfc-editor.org/rfc/rfc8032 — free standard.
- OpenSSL documentation: https://docs.openssl.org/ — free docs.
- OWASP Cryptographic Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html — free guidance.

---

### Module 13 — Day 3: AES-GCM and authenticated encryption

**Study time:** 5–6 hour studio block  
**Prerequisites:** Symmetric cryptography, keys, nonces, authentication tags and TLS basics.  
**Tools:** Python cryptography library or OpenSSL, test-only keys and synthetic plaintext.

#### Learning outcomes
- Explain authenticated encryption with associated data (AEAD).
- Distinguish encryption confidentiality from integrity/authentication.
- Use AES-GCM through a vetted library.
- Explain nonce uniqueness requirements.
- Test that tampering or incorrect associated data causes decryption failure.

#### 1. AEAD
Authenticated encryption with associated data encrypts plaintext and authenticates both ciphertext and optional associated data. AES-GCM is an AEAD mode. The nonce/IV must be unique for a given key according to the algorithm's requirements. Reusing a nonce with the same key can catastrophically compromise security.

Do not design a custom cryptographic protocol or manually implement AES-GCM.

#### 2. Worked example
Encrypt a synthetic record with a fresh nonce and associated data containing the record version. Store nonce, ciphertext and authentication tag together. During decryption, supply the same associated data. If one ciphertext byte or associated-data value changes, authentication should fail rather than returning unauthenticated plaintext.

#### 3. Guided lab
1. Generate a random test key using a cryptographic library.
2. Encrypt a synthetic message with a fresh nonce.
3. Decrypt and compare the original plaintext.
4. Modify ciphertext and verify decryption fails.
5. Change associated data and verify failure.
6. Record key/nonce handling and ensure the key is not committed.
7. Explain how nonce uniqueness would be guaranteed at scale.

#### 4. Independent practice
Implement a small file-encryption wrapper using a vetted AEAD library. Define a versioned file format with algorithm identifier, nonce, ciphertext and authentication tag. Handle wrong key, truncated file and tampering. Include a clear key-management design; do not invent a home-grown key derivation function.

#### 5. Knowledge check
1. What does AEAD provide? **Answer:** Confidentiality and authentication/integrity for ciphertext and associated data.
2. What is associated data? **Answer:** Data authenticated but not encrypted.
3. Why must a GCM nonce not be reused with the same key? **Answer:** Reuse can break security guarantees and reveal relationships between plaintexts.
4. Should you implement AES manually? **Answer:** No; use a vetted cryptographic library.
5. What happens when the authentication tag fails? **Answer:** Decryption must fail and unauthenticated plaintext must not be used.

#### 6. Mastery evidence
Submit source, round-trip test, tamper tests, format description and nonce/key lifecycle note. Use synthetic data only.

#### 7. References
- NIST SP 800-38D, GCM: https://csrc.nist.gov/pubs/sp/800/38/d/final — free standard.
- Python cryptography AEAD docs: https://cryptography.io/en/latest/hazmat/primitives/aead/ — free documentation.
- RFC 5116, AEAD interface: https://www.rfc-editor.org/rfc/rfc5116 — free standard.
- OWASP Cryptographic Storage Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html — free guidance.

---

### Module 13 — Day 4: Mutual TLS identity and certificate rotation

**Study time:** 5–6 hour studio block  
**Prerequisites:** TLS, certificates, public-key cryptography and service identity.  
**Tools:** Local test CA, two local services, OpenSSL and a test client/server.

#### Learning outcomes
- Explain mutual TLS (mTLS) and the difference between server-only and mutual authentication.
- Configure a local client and server certificate chain.
- Verify certificate identity and authorization mapping.
- Rotate a certificate without exposing private keys.
- Plan for expiry, revocation and trust-store updates.

#### 1. Mutual authentication
In ordinary HTTPS, the client commonly validates the server certificate. In mTLS, the server also requests and validates a client certificate. This can authenticate a service or workload, but authorization still needs to map certificate identity to permitted actions.

#### Worked example
A local service trusts CA-A and accepts client certificate C1. Issue C2 from the same test CA, deploy C2 to the client, verify requests still succeed, then remove C1 from the permitted identity set. Test that C1 is rejected after the transition. Production rotation must account for overlap, revocation and distributed rollout.

#### 2. Guided lab
1. Create a disposable local CA.
2. Issue distinct server and client certificates.
3. Configure a local server to require client certificates.
4. Connect with a valid client certificate.
5. Connect without a certificate and with an untrusted certificate; verify rejection.
6. Rotate the client certificate and update trust material.
7. Record how the old certificate is retired.

#### 3. Independent practice
Design certificate rotation for 100 service instances. Include automated issuance, secure private-key storage, overlap period, expiry monitoring, revocation/compromise handling and rollback. Explain how service identity is mapped to authorization policy.

#### 4. Knowledge check
1. What does mTLS add? **Answer:** Client-side certificate authentication in addition to server authentication.
2. Does a valid client certificate automatically authorize every API operation? **Answer:** No; application authorization remains separate.
3. Why use an overlap period during rotation? **Answer:** It allows clients and services to update trust without an avoidable outage.
4. What should happen after private-key compromise? **Answer:** Revoke/replace credentials, investigate use and update dependent trust.
5. Why monitor certificate expiry? **Answer:** Expired certificates can cause service outages and failed authentication.

#### 5. Mastery evidence
Submit local mTLS configuration, valid/invalid connection transcripts and a rotation plan.

#### 6. References
- RFC 8446, TLS 1.3: https://www.rfc-editor.org/rfc/rfc8446 — free standard.
- SPIFFE/SPIRE documentation: https://spiffe.io/docs/latest/ — free workload identity docs.
- cert-manager documentation: https://cert-manager.io/docs/ — free certificate automation docs.
- NIST SP 800-57: https://csrc.nist.gov/pubs/sp/800/57/pt1/r5/final — free key-management guidance.

---

### Module 13 — Day 5: Zero-trust service design and authorization boundaries

**Study time:** 5–6 hour studio block  
**Prerequisites:** mTLS, RBAC, API security, service identities and threat modelling.  
**Tools:** Local microservices, test certificates, policy engine or simple authorization middleware.

#### Learning outcomes
- Explain zero-trust principles without reducing them to a product label.
- Design explicit service identity and per-request authorization.
- Separate network location from trust.
- Apply least privilege and short-lived credentials.
- Test authorization boundaries and audit access decisions.

#### 1. Zero trust
Zero trust assumes network location alone does not establish trust. Requests should be authenticated and authorized based on identity, context and policy. Services should have narrowly scoped identities, access should be limited and continuously evaluated, and logs should support investigation.

#### 2. Worked architecture
A frontend calls an API gateway, which calls a course service and a file service. Each workload has its own identity. The file service checks both service identity and user ownership before returning an object. A trusted internal network does not bypass object-level authorization.

#### 3. Guided lab
1. Create two local services with distinct identities.
2. Require mTLS between them.
3. Add an authorization rule for one specific operation.
4. Test allowed service/user combinations.
5. Test a valid identity with insufficient permissions.
6. Record decision logs without exposing secrets.
7. Rotate one identity and verify that old credentials stop working.

#### 4. Independent practice
Produce a zero-trust architecture note for a learning platform. Include user authentication, service identity, object-level authorization, secret management, policy enforcement, audit logging and incident response. Identify one control that is not implemented in the lab.

#### 5. Knowledge check
1. Does an internal IP address establish trust? **Answer:** No.
2. What is least privilege? **Answer:** Granting only the permissions required for a specific task.
3. Why separate service identity from user identity? **Answer:** It enables authorization to reason about both the calling workload and the end user.
4. Does mTLS replace object-level authorization? **Answer:** No.
5. What is continuous verification? **Answer:** Reassessing identity and policy for requests rather than trusting a one-time network location.

#### 6. Mastery evidence
Submit architecture diagram, identity policy, allowed/denied test results and audit examples.

#### 7. References
- NIST SP 800-207, Zero Trust Architecture: https://csrc.nist.gov/pubs/sp/800/207/final — free publication.
- CISA Zero Trust Maturity Model: https://www.cisa.gov/zero-trust-maturity-model — free guidance.
- SPIFFE/SPIRE: https://spiffe.io/ — free workload identity resources.
- OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html — free guidance.

---

### Module 14 — Day 1: Service indicators, objectives and error budgets

**Study time:** 5–6 hour studio block  
**Prerequisites:** Distributed systems, latency percentiles, monitoring and production service architecture.  
**Tools:** A local service, load generator, Prometheus or simple metrics exporter and spreadsheet.

#### Learning outcomes
- Distinguish an SLI, SLO and SLA.
- Define availability, latency and correctness indicators.
- Calculate an error budget from an SLO.
- Choose user-centred indicators rather than infrastructure metrics alone.
- Explain how SLOs guide engineering trade-offs.

#### 1. SLI/SLO/SLA
An SLI is a quantitative measure of service behaviour, such as successful requests divided by valid requests. An SLO is a target for that indicator over a window. An SLA is an external commitment with consequences or remedies. A service can have internal SLOs stricter than its public SLA.

#### 2. Worked calculation
For a 99.9% monthly availability SLO, the error budget is 0.1% of the eligible time or requests under the defined measurement method. In a 30-day month, 0.1% of 43,200 minutes is 43.2 minutes. This is an illustrative time-based calculation; request-based SLOs use request counts instead.

#### 3. Guided studio
1. Define an SLI for successful API responses.
2. Specify eligible requests and exclusions.
3. Set an SLO and window.
4. Calculate the error budget.
5. Simulate success/error counts and calculate compliance.
6. Explain why a health endpoint returning 200 may not prove the user journey works.

#### 4. Independent practice
Define three SLIs for a learning platform: availability, lesson-content correctness and assessment submission success. Set SLOs and error budgets with explicit measurement windows and exclusions. Explain trade-offs.

#### 5. Knowledge check
1. What is an SLI? **Answer:** A measured indicator of service behaviour.
2. What is an SLO? **Answer:** A target for an SLI over a specified window.
3. What is an SLA? **Answer:** A formal service commitment, often with contractual consequences.
4. What is an error budget? **Answer:** The allowed unreliability implied by the SLO.
5. Why define eligible requests? **Answer:** To make the measurement reproducible and avoid ambiguous denominators.

#### 6. Mastery evidence
Submit SLI definitions, SLO table, error-budget calculation and a short user-journey measurement plan.

#### 7. References
- Google SRE Book, Service Level Objectives: https://sre.google/sre-book/service-level-objectives/ — free online book.
- Google SRE Workbook: https://sre.google/workbook/ — free online book.
- Prometheus documentation: https://prometheus.io/docs/introduction/overview/ — free docs.
- OpenSLO specification: https://openslo.com/ — open specification.

---

### Module 14 — Day 2: Error budgets, alert design and incident thresholds

**Study time:** 5–6 hour studio block  
**Prerequisites:** SLI/SLO definitions, time windows, latency percentiles and operational monitoring.  
**Tools:** Prometheus, Alertmanager or a spreadsheet-based simulation.

#### Learning outcomes
- Calculate error-budget burn rate.
- Design alerts around user impact and actionable symptoms.
- Distinguish symptom alerts from cause alerts.
- Avoid noisy thresholds and alert fatigue.
- Define escalation and incident response expectations.

#### 1. Burn rate
Burn rate is the rate at which a service consumes its error budget relative to the allowed rate. A sudden high burn can justify an urgent alert even when a monthly SLO still appears compliant. Multi-window alerting balances fast detection with noise reduction.

#### 2. Worked example
If a service has a 99.9% SLO, its allowed error fraction is 0.001. If the observed error fraction over a short window is 0.01, burn rate is 10× the allowed rate. The alert should consider sample volume and duration; a single failed request may not justify paging.

#### 3. Guided studio
1. Simulate request success/failure time series.
2. Calculate rolling error ratio and burn rate.
3. Create a fast-burn and slow-burn alert condition.
4. Add a minimum request-volume condition.
5. Write an alert message with user impact, dashboard and runbook link.
6. Test that recovery clears the alert.

#### 4. Independent practice
Design alert rules for a service with availability and latency SLOs. Include severity, owner, escalation, false-positive risk and a runbook. Avoid paging on CPU utilization alone unless it is linked to user impact or imminent risk.

#### 5. Knowledge check
1. What is burn rate? **Answer:** How quickly the service consumes its error budget relative to the allowed rate.
2. Why use multiple windows? **Answer:** To detect fast incidents while reducing noise from brief spikes.
3. Why require minimum traffic? **Answer:** Ratios from tiny samples can be misleading.
4. What makes an alert actionable? **Answer:** It identifies user impact and provides a clear next action.
5. Is high CPU always a page-worthy incident? **Answer:** No; it matters when it threatens service objectives or indicates a concrete failure.

#### 6. Mastery evidence
Submit alert rules or calculations, test time series, alert messages and runbooks.

#### 7. References
- Google SRE Workbook, Alerting on SLOs: https://sre.google/workbook/alerting-on-slos/ — free book.
- Prometheus alerting: https://prometheus.io/docs/alerting/latest/overview/ — free docs.
- Alertmanager: https://prometheus.io/docs/alerting/latest/alertmanager/ — free docs.
- OpenSLO: https://openslo.com/ — open specification.

---

### Module 14 — Day 3: Metrics, Prometheus and instrumentation

**Study time:** 5–6 hour studio block  
**Prerequisites:** SLI/SLO definitions, alert design and basic HTTP service development.  
**Tools:** Prometheus, a local service with metrics endpoint and optional Grafana.

#### Learning outcomes
- Explain counters, gauges, histograms and summaries.
- Instrument a service with request count, latency and error metrics.
- Query time-series data using PromQL.
- Avoid high-cardinality labels and sensitive metric values.
- Validate metrics against an SLI definition.

#### 1. Metric types
A counter increases monotonically and may reset on process restart. A gauge can increase or decrease. A histogram records observations in buckets and supports quantile approximations through bucket aggregation. A summary calculates quantiles in the instrumented process but is less aggregatable across instances.

Labels should be bounded. User IDs, request IDs and raw URLs can create unbounded cardinality and expose sensitive information. Use stable dimensions such as route template, method and status class.

#### 2. Worked example
A request counter labelled by method and status class might expose GET/2xx, GET/5xx and POST/2xx series. A latency histogram records request duration buckets. The error ratio can be calculated from rates of 5xx and total requests over the same window, using a clearly defined eligible-request denominator.

#### 3. Guided studio
1. Add a Prometheus metrics endpoint to a local service.
2. Instrument request count, latency and error count.
3. Configure Prometheus scrape target.
4. Query request rate and error ratio with PromQL.
5. Generate a controlled load and observe time series.
6. Add a high-cardinality label in a disposable test and inspect series growth; remove it.
7. Verify no credentials or personal data appear in metric labels.

#### 4. Independent practice
Create an instrumentation plan for a course-learning API. Map each SLI to one or more metrics, specify labels, aggregation and retention, and explain how you avoid counting internal health checks as user requests.

#### 5. Knowledge check
1. What is a counter? **Answer:** A monotonically increasing metric that may reset on restart.
2. What is a gauge? **Answer:** A metric that can rise or fall.
3. Why are histograms useful for latency? **Answer:** They record distributions in buckets that can be aggregated across instances.
4. What is cardinality? **Answer:** The number of distinct time series created by metric label combinations.
5. Why avoid user IDs in labels? **Answer:** They create high cardinality and may expose personal information.

#### 6. Mastery evidence
Submit instrumentation code, Prometheus config, PromQL queries, load test and cardinality/privacy review.

#### 7. References
- Prometheus metric types: https://prometheus.io/docs/concepts/metric_types/ — free docs.
- Prometheus instrumentation: https://prometheus.io/docs/practices/instrumentation/ — free guidance.
- PromQL: https://prometheus.io/docs/prometheus/latest/querying/basics/ — free docs.
- OpenTelemetry metrics: https://opentelemetry.io/docs/concepts/signals/metrics/ — free docs.

---

### Module 14 — Day 4: Distributed tracing and OpenTelemetry

**Study time:** 5–6 hour studio block  
**Prerequisites:** Service instrumentation, HTTP, distributed request flows and basic observability.  
**Tools:** OpenTelemetry SDK, local collector and trace backend such as Jaeger or Tempo.

#### Learning outcomes
- Explain traces, spans, parent-child relationships and trace context propagation.
- Instrument a multi-service request path.
- Identify latency contribution by service and dependency.
- Apply sampling and attribute hygiene.
- Correlate traces with metrics and logs without leaking sensitive data.

#### 1. Traces and spans
A trace represents a request journey across components. A span represents one timed operation and may contain child spans. Trace context propagates identifiers between services so their spans can be assembled. A trace can show where time was spent, but it does not automatically explain why a dependency was slow.

#### 2. Worked example
A user request takes 400 ms. Trace spans show gateway 20 ms, course API 30 ms, database 300 ms and serialization 10 ms, with remaining overhead. This directs investigation toward the database span. Ensure durations are interpreted carefully: overlapping spans may not add linearly.

#### 3. Guided studio
1. Create two local services and one database dependency.
2. Instrument incoming HTTP requests with OpenTelemetry.
3. Propagate trace context to the downstream service.
4. Export spans to a local collector/backend.
5. Generate a request and inspect parent-child spans.
6. Introduce a controlled delay in the database call and observe the trace.
7. Remove sensitive attributes such as passwords, tokens and raw user content.

#### 4. Independent practice
Write a tracing plan for a lesson completion workflow that calls API, database and file service. Include span names, attributes, error status, sampling and privacy policy. Explain what trace evidence would distinguish database latency from network delay.

#### 5. Knowledge check
1. What is a span? **Answer:** A timed operation within a trace.
2. What is trace context propagation? **Answer:** Passing trace identifiers across service boundaries to connect spans.
3. Why use sampling? **Answer:** To control storage/processing cost while preserving useful traces.
4. Should access tokens be span attributes? **Answer:** No; secrets must not be recorded.
5. Can a trace alone prove root cause? **Answer:** No; it narrows investigation and must be correlated with other evidence.

#### 6. Mastery evidence
Submit instrumented source, trace screenshot/export, delay experiment and privacy review.

#### 7. References
- OpenTelemetry documentation: https://opentelemetry.io/docs/ — free docs.
- OpenTelemetry tracing concepts: https://opentelemetry.io/docs/concepts/signals/traces/ — free docs.
- Jaeger documentation: https://www.jaegertracing.io/docs/ — free docs.
- W3C Trace Context: https://www.w3.org/TR/trace-context/ — free standard.

---

### Module 14 — Day 5: Dashboard design, SLO review and operational decision

**Study time:** 5–6 hour studio block  
**Prerequisites:** SLOs, alerting, Prometheus metrics and distributed tracing.  
**Tools:** Prometheus, Grafana or equivalent, synthetic service load and an incident scenario.

#### Learning outcomes
- Design dashboards around user journeys and service objectives.
- Separate overview, diagnostic and capacity views.
- Review SLO compliance and error-budget burn.
- Run a tabletop incident and communicate status.
- Create an operational improvement plan based on evidence.

#### 1. Dashboard hierarchy
A useful dashboard answers three levels:
1. Is the service meeting its objectives?
2. Which user journey or dependency is unhealthy?
3. Which technical component explains the symptom?

Avoid dashboards dominated by CPU/memory gauges without user-impact context. Use clear units, time windows, labels and thresholds.

#### 2. Worked review
An API has 99.95% success over 30 days against a 99.9% SLO, but p99 latency doubled during the last hour. Availability is currently within target, yet the latency objective may be breached. A service can satisfy one SLI while failing another. Review each objective separately.

#### 3. Guided studio
1. Build an overview dashboard with availability, p95/p99 latency and request rate.
2. Add dependency panels for database and storage.
3. Link metrics to example traces.
4. Simulate a database slowdown.
5. Review alert firing and error-budget burn.
6. Write a short incident update with impact, current evidence and next action.
7. Record one dashboard improvement based on the exercise.

#### 4. Independent practice
Prepare an SLO review document for a hypothetical learning platform. Include monthly compliance, error-budget consumption, incidents, user-impact examples, capacity trend and next-quarter reliability work. Distinguish observed values from simulated data.

#### 5. Knowledge check
1. What should an overview dashboard prioritize? **Answer:** User-visible service health and SLOs.
2. Why link metrics and traces? **Answer:** Metrics identify patterns; traces help inspect individual request paths.
3. Can a service meet availability SLO but fail latency SLO? **Answer:** Yes; they measure different aspects.
4. What belongs in an incident update? **Answer:** Impact, evidence, mitigation, owner and next update.
5. Why label simulated data? **Answer:** To prevent it being mistaken for production evidence.

#### 6. Mastery evidence
Submit dashboard, SLO review, tabletop incident update and improvement plan.

#### 7. References
- Google SRE Workbook: https://sre.google/workbook/ — free online book.
- Grafana documentation: https://grafana.com/docs/ — free docs; product tiers vary.
- Prometheus: https://prometheus.io/docs/ — free docs.
- OpenTelemetry: https://opentelemetry.io/docs/ — free docs.

---

### Module 15 — Day 1: Failure modes, dependency mapping and fault trees

**Study time:** 5–6 hour studio block  
**Prerequisites:** Distributed services, SLOs, tracing, networking and basic probability.  
**Tools:** Architecture diagram, incident examples and a local multi-service application.

#### Learning outcomes
- Identify critical dependencies and single points of failure.
- Distinguish component failure, degraded dependency and correlated failure.
- Build a dependency graph and simple fault tree.
- Estimate blast radius and identify graceful-degradation options.
- Connect failure scenarios to user-visible SLOs.

#### 1. Failure is normal
A service depends on compute, network, database, identity, storage and third-party providers. Any dependency can be slow, unavailable or return incorrect data. A robust architecture defines expected behaviour for each failure rather than assuming all dependencies always work.

#### 2. Worked fault tree
Top event: learner cannot submit an assignment. Possible causes include API unavailable, authentication provider failure, database write failure, object storage upload failure or validation defect. Each branch needs a test and mitigation. Some branches are independent; others share a common network or identity dependency.

#### 3. Guided studio
1. Draw a dependency graph for a submission workflow.
2. Identify critical and optional dependencies.
3. Build a fault tree for failed submission.
4. Define user-visible symptom and telemetry for each branch.
5. Select one graceful-degradation strategy.
6. Validate the strategy with a local fault simulation.

#### 4. Independent practice
Create a failure-mode-and-effects analysis (FMEA) table with failure mode, cause, effect, detectability, mitigation and owner. Rank the highest risks and justify the priority.

#### 5. Knowledge check
1. What is a single point of failure? **Answer:** A component whose failure can cause the system or critical function to fail.
2. What is blast radius? **Answer:** The scope of systems/users affected by an incident.
3. Why model dependencies? **Answer:** Failures propagate through dependency paths.
4. What is graceful degradation? **Answer:** Preserving essential functionality when optional capabilities fail.
5. Does a fault tree prove every failure has been identified? **Answer:** No; it is a structured model that must be reviewed and updated.

#### 6. Mastery evidence
Submit dependency graph, fault tree, FMEA and a tested graceful-degradation design.

#### 7. References
- Google SRE Book, Managing Critical State: https://sre.google/sre-book/ — free online book.
- NIST SP 800-34, Contingency Planning: https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final — free publication.
- NASA Fault Tree Handbook: https://ntrs.nasa.gov/ — free technical reports; search for Fault Tree Handbook.
- ISO 31000 overview: https://www.iso.org/iso-31000-risk-management.html — standard overview; full text may be paid.

---

### Module 15 — Day 2: Retries, exponential backoff, jitter and circuit breakers

**Study time:** 5–6 hour studio block  
**Prerequisites:** Failure modes, HTTP status codes, distributed requests and timeouts.  
**Tools:** Local client/server pair, fault-injection proxy or mock service.

#### Learning outcomes
- Distinguish transient and permanent errors.
- Design bounded retries with exponential backoff and jitter.
- Explain idempotency and duplicate side effects.
- Implement a circuit breaker with closed/open/half-open states.
- Test retry storms and recovery behaviour.

#### 1. Retries can amplify failure
A retry may help when a failure is transient, but aggressive retries increase load on an already failing service. Retrying non-idempotent operations can duplicate effects. Set a timeout, bounded retry count, backoff and jitter. Use idempotency keys for operations that may be retried safely.

#### 2. Worked calculation
With initial delay 100 ms and exponential multiplier 2, delays before attempts might be 100, 200, 400 and 800 ms, plus jitter. A maximum delay and retry budget prevent unbounded waiting. Total deadline must include all attempts and delays.

#### 3. Circuit breaker
- Closed: requests flow normally while failures are monitored.
- Open: calls fail fast after a threshold to protect the dependency.
- Half-open: a limited probe set tests whether recovery has occurred.

A circuit breaker is not a replacement for timeouts or bulkheads.

#### 4. Guided studio
1. Build a local service that can return success, 500 or timeout.
2. Implement bounded retries for a safe GET.
3. Add exponential backoff with jitter.
4. Implement idempotency for a simulated POST.
5. Add a circuit breaker and observe state transitions.
6. Simulate recovery and verify half-open probes.

#### 5. Independent practice
Design retry policies for a read, an idempotent write and a non-idempotent payment-like operation. State which errors are retryable, maximum attempts, deadline, idempotency strategy and user-visible behaviour. Do not connect to a real payment service.

#### 6. Knowledge check
1. Why add jitter? **Answer:** To prevent many clients retrying at the same synchronized intervals.
2. What is idempotency? **Answer:** Repeating an operation has the same intended effect as performing it once.
3. Should a validation 400 error be retried? **Answer:** Usually not; it is a permanent request error unless the request changes.
4. What does an open circuit do? **Answer:** Fails fast instead of repeatedly calling an unhealthy dependency.
5. Why bound retries? **Answer:** To limit load amplification and request deadlines.

#### 7. Mastery evidence
Submit retry/circuit-breaker code, deterministic tests for each state, load observations and retry-policy table.

#### 8. References
- Google SRE Book, Addressing Cascading Failures: https://sre.google/sre-book/addressing-cascading-failures/ — free book.
- AWS Builders' Library, Timeouts, retries and backoff with jitter: https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/ — free article.
- Resilience4j documentation: https://resilience4j.readme.io/ — free docs.
- RFC 9110, HTTP Semantics: https://www.rfc-editor.org/rfc/rfc9110 — free standard.

---

### Module 15 — Day 3: Load shedding, bulkheads and graceful degradation

**Study time:** 5–6 hour studio block  
**Prerequisites:** Retries, circuit breakers, queues, concurrency limits and service objectives.  
**Tools:** Local service, load generator, metrics and a controlled slow dependency.

#### Learning outcomes
- Explain load shedding and admission control.
- Use bulkheads to isolate resource pools.
- Define bounded queues and overload responses.
- Design graceful degradation for optional dependencies.
- Measure latency and error behaviour under overload.

#### 1. Protect the service
When incoming work exceeds capacity, queues grow and latency can become unbounded. Load shedding rejects or defers work before the system collapses. Bulkheads isolate resource pools so one slow dependency does not consume every worker or connection.

#### 2. Worked example
A service has 100 worker slots. A slow report endpoint occupies all workers, blocking lesson reads. Separating report work into a smaller pool or queue preserves capacity for lesson reads. The service may reject excess reports with a retryable response rather than degrading every endpoint.

#### 3. Guided studio
1. Create a local API with normal and slow endpoints.
2. Generate controlled concurrent load.
3. Observe queue length, latency and error rate.
4. Add a bounded queue and concurrency limit.
5. Add a separate worker pool for expensive requests.
6. Return a documented overload response when capacity is exhausted.
7. Compare impact on the critical endpoint.

#### 4. Independent practice
Design a bulkhead and load-shedding policy for a learning platform with lesson reads, quiz submissions and background report generation. Identify which operations are critical, which can be delayed and which can be rejected safely.

#### 5. Knowledge check
1. What is load shedding? **Answer:** Rejecting or deferring work when capacity is insufficient.
2. What does a bulkhead isolate? **Answer:** Resource pools or failure domains so one workload cannot consume all capacity.
3. Why bound queues? **Answer:** To prevent unbounded memory growth and latency.
4. Should quiz submissions be silently dropped? **Answer:** No; the system should provide explicit success/failure and safe retry semantics.
5. What is graceful degradation? **Answer:** Preserving essential functions while reducing optional features under stress.

#### 6. Mastery evidence
Submit overload experiment, queue/concurrency configuration, before/after metrics and criticality-based degradation plan.

#### 7. References
- Google SRE Book, Handling Overload: https://sre.google/sre-book/handling-overload/ — free online book.
- Envoy overload management: https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/operations/overload_manager — free docs.
- Netflix Hystrix design principles (historical): https://github.com/Netflix/Hystrix/wiki — free archived docs; compare with maintained alternatives.
- Resilience4j bulkhead: https://resilience4j.readme.io/ — free docs.

---

### Module 15 — Day 4: Controlled fault injection and resilience experiments

**Study time:** 5–6 hour studio block  
**Prerequisites:** Failure-mode analysis, retries, circuit breakers and load shedding.  
**Tools:** Local disposable services, test containers or a fault-injection proxy. Never inject faults into production without explicit approval and a controlled change plan.

#### Learning outcomes
- Design a fault-injection experiment with scope and stop conditions.
- Simulate latency, packet loss, dependency failure and resource pressure.
- Measure user impact and recovery.
- Distinguish a hypothesis from a demonstrated causal effect.
- Restore the system to a known state after an experiment.

#### 1. Controlled chaos
Fault injection tests whether a system behaves as designed when a dependency fails. Start in a local environment, change one fault at a time, limit blast radius and define abort thresholds. A chaos experiment without a hypothesis and rollback plan is simply uncontrolled disruption.

#### Worked example
Hypothesis: if the profile service adds 500 ms latency, lesson reads remain below a 300 ms p95 target because the lesson API does not synchronously call profile for every request. Inject the delay locally and run a fixed load. If lesson latency rises, investigate a hidden synchronous dependency or shared resource. Stop if error rate exceeds the predeclared limit.

#### 2. Guided studio
1. Define a hypothesis about one dependency failure.
2. Set scope, maximum duration and stop conditions.
3. Add a controlled 500 ms delay to a local dependency.
4. Measure p95 latency and error rate.
5. Repeat with connection refusal and packet loss.
6. Verify circuit breaker and fallback behaviour.
7. Remove the fault and confirm recovery.
8. Save logs and a timeline.

#### 3. Independent practice
Create a resilience test plan with three fault scenarios, expected user impact, telemetry, abort threshold, recovery action and evidence. Include one experiment that should fail the hypothesis.

#### 4. Knowledge check
1. Why start with local fault injection? **Answer:** It limits risk while validating assumptions.
2. What is an abort threshold? **Answer:** A predefined condition that stops the experiment to protect the system.
3. Why change one fault at a time? **Answer:** To isolate causal effects.
4. Does recovery prove no data was lost? **Answer:** No; data integrity must be checked separately.
5. What should be recorded? **Answer:** Scope, timeline, fault, metrics, user impact, recovery and lessons.

#### 5. Mastery evidence
Submit experiment plan, logs, metrics, timeline, recovery verification and lessons learned.

#### 6. References
- Principles of Chaos Engineering: https://principlesofchaos.org/ — free principles.
- AWS Fault Injection Service guidance: https://docs.aws.amazon.com/fis/ — documentation; service usage may be paid.
- LitmusChaos documentation: https://docs.litmuschaos.io/ — free docs; platform terms vary.
- Google SRE Workbook: https://sre.google/workbook/ — free online book.

---

### Module 15 — Day 5: Incident response, postmortems and corrective actions

**Study time:** 5–6 hour studio block  
**Prerequisites:** SLOs, alerting, fault injection, tracing and service architecture.  
**Tools:** Synthetic incident timeline, logs, metrics, trace data and incident-report template.

#### Learning outcomes
- Organize incident response around impact, mitigation and communication.
- Distinguish mitigation from root-cause correction.
- Build a timeline from observability evidence.
- Write a blameless postmortem with contributing factors.
- Turn lessons into measurable corrective actions.

#### 1. Incident phases
A typical response includes detection, triage, mitigation, recovery, communication and learning. The first priority is reducing user impact. Root-cause analysis can continue after service is stable. A postmortem should examine system conditions and process gaps rather than assign blame to an individual.

#### 2. Worked incident
A database connection pool saturates after a deployment. Alerts show latency and connection waits; traces show slow database spans. Mitigation rolls back the deployment and reduces load. The postmortem identifies a connection leak, missing pool saturation alert and inadequate load test. Corrective actions include leak tests, metrics and deployment canary.

#### 3. Guided studio
1. Review a synthetic incident packet.
2. Build a timestamped timeline.
3. Identify impact, affected users and detection delay.
4. Propose a mitigation.
5. Separate root cause from contributing factors.
6. Write three corrective actions with owners and due dates.
7. Define how each action's effectiveness will be verified.

#### 4. Independent practice
Write a blameless postmortem for a simulated RAG or learning-platform outage. Include summary, impact, timeline, detection, response, root cause, contributing factors, what went well, what went poorly and tracked actions.

#### 5. Knowledge check
1. What is mitigation? **Answer:** An action that reduces current impact, even if the root cause remains.
2. What is a blameless postmortem? **Answer:** A learning-focused analysis of system conditions and decisions, not personal blame.
3. Why use a timeline? **Answer:** It reconstructs sequence and supports evidence-based reasoning.
4. What makes a corrective action effective? **Answer:** It has an owner, due date and measurable verification.
5. Should root-cause analysis delay restoring service? **Answer:** No; stabilize first, investigate in parallel where safe.

#### 6. Mastery evidence
Submit incident timeline, postmortem, corrective-action register and verification plan.

#### 7. References
- Google SRE Book, Postmortem Culture: https://sre.google/sre-book/postmortem-culture/ — free online book.
- Google SRE Workbook: https://sre.google/workbook/ — free book.
- PagerDuty incident response guide: https://response.pagerduty.com/ — free guidance.
- NIST SP 800-61, Incident Handling Guide: https://csrc.nist.gov/pubs/sp/800/61/r2/final — free publication.

---

### Module 16 — Day 1: Workload assumptions, users and queries per second

**Study time:** 5–6 hour studio block  
**Prerequisites:** Basic arithmetic, service architecture, request metrics and capacity concepts.  
**Tools:** Spreadsheet or Python notebook, workload description and simple calculator.

#### Learning outcomes
- Translate user counts and usage patterns into request-rate estimates.
- Distinguish registered users, active users and concurrent users.
- Calculate average and peak queries per second (QPS).
- Identify assumptions and sensitivity in a workload model.
- Build a transparent capacity-planning worksheet.

#### 1. Workload model
Capacity planning starts with user behaviour. Registered users do not all act simultaneously. Estimate daily active users, sessions per user, requests per session, active hours and peak concentration. Separate read, write, upload and background-job rates.

#### 2. Worked calculation
Suppose 10,000 daily active users each make 60 requests over a 10-hour active window. Total requests are 600,000. Average rate across 10 hours is 600,000/(10×3600)≈16.7 QPS. If peak hour is 4× average, peak estimate is about 66.7 QPS. These are assumptions, not measured demand.

#### 3. Guided studio
1. Choose a hypothetical learning platform population.
2. Estimate active users and requests per session.
3. Calculate average QPS.
4. Apply a peak multiplier and derive peak QPS.
5. Separate endpoint request mix.
6. Vary active-user count and peak multiplier to see sensitivity.

#### 4. Independent practice
Create a capacity worksheet for 100,000 registered learners. State active-user assumptions, usage windows, endpoint mix, peak factor and uncertainty range. Include a conservative and optimistic scenario.

#### 5. Knowledge check
1. What is QPS? **Answer:** Queries or requests processed per second under a defined counting method.
2. Are registered users equal to concurrent users? **Answer:** No.
3. Why calculate peak rate? **Answer:** Average load can hide bursts that determine capacity.
4. What is a sensitivity analysis? **Answer:** Testing how output changes when assumptions change.
5. Is a peak multiplier a measured fact? **Answer:** Not unless supported by traffic data; it may be an assumption.

#### 6. Mastery evidence
Submit worksheet, assumptions, scenario table and a short explanation of uncertainty.

#### 7. References
- Google SRE Book, Capacity Planning: https://sre.google/sre-book/ — free online book.
- AWS Well-Architected, Performance Efficiency: https://docs.aws.amazon.com/wellarchitected/latest/performance-efficiency-pillar/ — free docs; cloud services may cost money.
- NIST performance engineering resources: https://www.nist.gov/ — free publications vary.
- Little's Law overview: https://en.wikipedia.org/wiki/Little%27s_law — introductory reference; supplement with a queueing text.

---

### Module 16 — Day 2: Storage growth, retention and data lifecycle

**Study time:** 5–6 hour studio block  
**Prerequisites:** Database basics, object storage, logs, user activity and capacity estimation.  
**Tools:** Spreadsheet/Python, sample schema and retention policy.

#### Learning outcomes
- Estimate database and object-storage growth.
- Account for indexes, replicas, backups and metadata overhead.
- Model retention and deletion requirements.
- Distinguish logical data volume from physical provisioned storage.
- Create a storage growth forecast with assumptions.

#### 1. Storage components
Storage planning includes primary records, indexes, transaction logs, object files, replicas, backups, snapshots and temporary space. A table's row size is not the same as the database disk footprint. Indexes and maintenance operations add overhead.

#### 2. Worked calculation
If 5,000 learners upload an average of 3 files per month at 2 MB each, raw new object data is 30,000 MB, or about 30 GB per month using decimal units. If retention is 12 months, the simple steady-state raw footprint is about 360 GB, before replicas, backups, metadata and lifecycle effects.

#### 3. Guided studio
1. Estimate daily lesson-progress records.
2. Estimate assignment uploads and average file sizes.
3. Include indexes and backup retention.
4. Model a retention policy and deletion schedule.
5. Calculate storage at 3, 6 and 12 months.
6. Compare logical and physical estimates.

#### 4. Independent practice
Create a storage forecast for a learning platform with course content, learner uploads, database records, logs and backups. Include retention and privacy constraints. Explain what happens when a learner deletes an account and how backups expire.

#### 5. Knowledge check
1. Why are indexes included in storage estimates? **Answer:** They consume additional disk space.
2. What is retention? **Answer:** How long data is stored before archival or deletion.
3. Does deleting a database row instantly remove every backup copy? **Answer:** No; backup lifecycle and retention policies determine expiry.
4. Why separate logical and physical storage? **Answer:** Replication, compression, indexes and backups change provisioned footprint.
5. What is a storage growth forecast? **Answer:** A projection based on data creation, retention and overhead assumptions.

#### 6. Mastery evidence
Submit a storage model, retention policy, growth scenarios and deletion lifecycle diagram.

#### 7. References
- PostgreSQL storage documentation: https://www.postgresql.org/docs/current/storage.html — free docs.
- AWS S3 lifecycle management: https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html — free docs; service usage may cost money.
- NIST Privacy Framework: https://www.nist.gov/privacy-framework — free guidance.
- Google SRE Book, Data Processing Pipelines: https://sre.google/sre-book/ — free online book.

---

### Module 16 — Day 3: Bandwidth, I/O and memory models

**Study time:** 5–6 hour studio block  
**Prerequisites:** Storage growth, networks, memory hierarchy and throughput measurement.  
**Tools:** Spreadsheet/Python, network transfer tool such as iperf3 in a local network and system metrics.

#### Learning outcomes
- Estimate network bandwidth from payload size and request rate.
- Calculate memory demand from concurrency and per-request state.
- Distinguish bandwidth from latency.
- Model storage I/O and data transfer constraints.
- Identify the bottleneck that limits a multi-resource workload.

#### 1. Resource model
A service can be limited by CPU, memory, disk I/O, network bandwidth or dependency latency. Each resource has different units. Convert carefully and state decimal versus binary units. Include protocol overhead, retries and replication where relevant.

#### 2. Worked calculation
If a service sends 200 responses per second averaging 50 KiB, payload bandwidth is 10,000 KiB/s, about 9.77 MiB/s. Actual network use is higher after protocol overhead, TLS framing and retransmissions. If each concurrent request consumes 2 MiB and 300 requests are active, request state alone may consume about 600 MiB.

#### 3. Guided studio
1. Estimate request payload bandwidth.
2. Estimate per-request memory and concurrency.
3. Measure local network throughput with iperf3.
4. Compare measured and theoretical throughput.
5. Estimate database read/write IOPS from workload assumptions.
6. Identify one likely resource bottleneck.

#### 4. Independent practice
Build a resource model for video lesson delivery, file uploads and quiz submissions. Include peak bandwidth, active connections, memory, storage I/O and external dependencies. Explain how caching or CDN delivery changes the model.

#### 5. Knowledge check
1. What is the difference between bandwidth and latency? **Answer:** Bandwidth is transfer capacity per unit time; latency is time to complete/receive a response.
2. Why include protocol overhead? **Answer:** Payload size understates actual transmitted bytes.
3. What is memory per request? **Answer:** The incremental memory consumed by an active request or workload context.
4. Does iperf3 measure application latency? **Answer:** No; it measures network throughput under its test conditions.
5. Why model multiple resources? **Answer:** The system may be constrained by the tightest resource.

#### 6. Mastery evidence
Submit resource calculations, iperf3 results, memory assumptions and bottleneck hypothesis.

#### 7. References
- iperf3 documentation: https://software.es.net/iperf/ — free tool docs.
- Linux networking documentation: https://docs.kernel.org/networking/ — free docs.
- Brendan Gregg, Systems Performance: https://www.brendangregg.com/ — free articles.
- NIST cloud performance resources: https://www.nist.gov/ — free publications vary.

---

### Module 16 — Day 4: Bottleneck analysis and sensitivity modelling

**Study time:** 5–6 hour studio block  
**Prerequisites:** QPS, storage, bandwidth, memory and profiling.  
**Tools:** Python/Excel, workload model and local benchmark data.

#### Learning outcomes
- Combine workload and resource estimates into a capacity model.
- Identify the binding resource constraint.
- Use sensitivity analysis to identify high-impact assumptions.
- Explain headroom and safety margin.
- Recommend a scaling or optimization strategy with evidence.

#### 1. Bottleneck reasoning
If CPU capacity supports 500 QPS but database capacity supports 150 QPS, the service cannot sustain 500 QPS without changing the database path. Adding API servers may not improve throughput and could increase database contention. Capacity is a system property, not simply the sum of machine sizes.

#### 2. Worked scenario
A service receives 120 QPS. API tier capacity is 300 QPS, database write capacity is 100 QPS and cache hit rate reduces database reads. If 40% of requests are writes, write rate is 48 QPS. Database write capacity appears sufficient under this simplified model, but read load, bursts, locks and background jobs must also be considered.

#### 3. Guided studio
1. Combine prior workload and resource worksheets.
2. Identify the first constraint reached as load increases.
3. Vary active users, payload size and cache hit rate.
4. Plot throughput and latency against offered load.
5. Add headroom and explain why 100% utilization is unsafe.
6. Propose one architecture change and estimate its effect.

#### 4. Independent practice
Create a sensitivity report showing the three assumptions with the largest effect on capacity. Compare vertical scaling, horizontal scaling, caching and asynchronous processing. Explain the limits of the model and which measurements would validate it.

#### 5. Knowledge check
1. What is a binding constraint? **Answer:** The resource that limits system capacity under the modeled workload.
2. Why add headroom? **Answer:** To absorb bursts, variance, failures and forecast uncertainty.
3. Does adding API instances always increase throughput? **Answer:** No; a downstream database or network may remain the bottleneck.
4. What does sensitivity analysis reveal? **Answer:** Which assumptions most influence model output.
5. Why avoid 100% utilization targets? **Answer:** Queueing delay can rise sharply near saturation and leaves no failure margin.

#### 6. Mastery evidence
Submit combined capacity model, sensitivity plots, bottleneck analysis and recommendation.

#### 7. References
- Google SRE Book, Capacity Planning: https://sre.google/sre-book/ — free book.
- Little's Law and queueing theory texts — foundational references; textbook access may be paid.
- Brendan Gregg, Systems Performance: https://www.brendangregg.com/ — free resources.
- NIST Engineering Statistics Handbook: https://www.itl.nist.gov/div898/handbook/ — free reference.

---

### Module 16 — Day 5: 100-million-user scenario workbook and architecture defense

**Study time:** 5–6 hour studio block  
**Prerequisites:** Module 16 Days 1–4 and distributed-systems fundamentals.  
**Tools:** Spreadsheet/Python, architecture diagram and workload assumptions.

#### Learning outcomes
- Build a transparent large-scale capacity scenario.
- Separate active users, peak concurrency and request mix.
- Estimate compute, database, cache, storage and network requirements.
- Model failure and regional redundancy assumptions.
- Defend an architecture without pretending estimates are exact forecasts.

#### 1. Scenario discipline
A “100-million-user” system is not a single workload number. Define registered users, daily active users, peak concurrent sessions, request distribution, geographic spread, retention and media usage. A scenario model should show ranges and assumptions, not one precise answer.

#### Worked example
Assume 100 million registered accounts, 10 million daily active learners, 5% peak concurrency among daily active users and 20 requests per active session per hour. Peak concurrent sessions are 500,000. Average request rate during that peak hour is (500,000×20)/3,600 ≈ 2,778 requests/second before burst factors and endpoint mix. This is a scenario, not a forecast; vary the assumptions.

#### 2. Guided workbook
1. Define user activity assumptions.
2. Calculate average and peak QPS.
3. Estimate database read/write mix.
4. Estimate object storage and CDN egress.
5. Estimate memory/cache footprint.
6. Add redundancy and failure headroom.
7. Model a regional outage.
8. Estimate cost bands using current public pricing only if you verify region and date; otherwise leave cost as a parameter.

#### 3. Independent practice
Produce an architecture decision record for a 100-million-registered-user platform. Include traffic assumptions, capacity ranges, bottlenecks, data retention, failure model, regional strategy, security and cost uncertainty. State what measurements are required before procurement or production deployment.

#### 4. Knowledge check
1. Why is registered-user count insufficient for capacity planning? **Answer:** Only a subset is active or concurrent at a given time.
2. Why use ranges? **Answer:** Workload and system assumptions are uncertain.
3. What is regional redundancy? **Answer:** Maintaining service/data capability across multiple geographic regions to tolerate regional failures.
4. Why include object storage egress? **Answer:** Media delivery can dominate network costs and bandwidth.
5. Is a workbook a production capacity guarantee? **Answer:** No; it is a model to guide measurement and architecture decisions.

#### 5. Mastery evidence
Submit workbook, assumptions, architecture diagram, failure scenario and oral defense. Distinguish measured data, estimates and placeholders.

#### 6. References
- Google SRE Book: https://sre.google/sre-book/ — free online book.
- AWS Well-Architected Framework: https://docs.aws.amazon.com/wellarchitected/latest/framework/ — free guidance; service use may be paid.
- Azure Architecture Center: https://learn.microsoft.com/azure/architecture/ — free guidance.
- NIST cloud computing resources: https://www.nist.gov/programs-projects/nist-cloud-computing-program — free resources.

---

### Module 17 — Day 1: Cache patterns, invalidation and consistency

**Study time:** 5–6 hour studio block  
**Prerequisites:** Databases, HTTP services, distributed systems and latency measurement.  
**Tools:** Local API, PostgreSQL or SQLite, Redis-compatible local cache (optional) and a load generator.

#### Learning outcomes
- Distinguish cache-aside, read-through and write-through patterns.
- Explain TTL, eviction and invalidation.
- Identify stale-read and cache stampede risks.
- Implement cache keys that include authorization-relevant dimensions.
- Measure cache hit rate and end-to-end latency.

#### 1. Cache patterns
In cache-aside, the application checks cache, reads from the database on a miss, then populates the cache. Write-through updates the cache as part of the write path. Each pattern has different failure and consistency behaviour. A cache is a derived copy, not the source of truth unless the architecture explicitly defines otherwise.

#### 2. Worked example
A course description is cached for 60 seconds. An instructor updates the description at time t. Without invalidation, learners may see stale content until TTL expires. If immediate visibility is required, the write path must invalidate or update the cache and handle concurrent reads.

#### 3. Guided studio
1. Implement cache-aside for a read endpoint.
2. Record hit/miss metrics.
3. Update the source record and observe stale behaviour.
4. Add explicit invalidation.
5. Simulate cache outage and verify database fallback.
6. Generate concurrent misses and observe duplicate database load.
7. Add a bounded single-flight or request-coalescing mechanism.

#### 4. Independent practice
Design a cache policy for course catalogue, lesson progress and assessment results. State TTL, invalidation trigger, consistency expectation and whether data can be cached across users. Ensure user-specific data cannot leak through shared cache keys.

#### 5. Knowledge check
1. What is cache-aside? **Answer:** The application checks cache, loads from the source on miss and populates cache.
2. What is a cache stampede? **Answer:** Many requests simultaneously miss and overload the backing store.
3. Why invalidate on writes? **Answer:** To prevent stale values persisting beyond the required consistency window.
4. Can all user data share one cache key? **Answer:** No; identity and authorization context may need to be part of the key.
5. What does cache hit rate measure? **Answer:** The proportion of cache lookups served from cache.

#### 6. Mastery evidence
Submit cache implementation, invalidation tests, outage behaviour and latency/hit-rate comparison.

#### 7. References
- Redis caching patterns: https://redis.io/docs/latest/develop/use/patterns/ — free docs.
- AWS caching best practices: https://aws.amazon.com/caching/best-practices/ — free guidance.
- Google SRE Book, Caching: https://sre.google/sre-book/ — free book.
- Martin Kleppmann, *Designing Data-Intensive Applications*, caching/replication chapters — book; paid access may apply.

---

### Module 17 — Day 2: Cache stampede, hot keys and distributed coordination

**Study time:** 5–6 hour studio block  
**Prerequisites:** Cache patterns, concurrency, TTL and distributed locking concepts.  
**Tools:** Local cache service, concurrent load generator and metrics.

#### Learning outcomes
- Explain hot keys and stampedes.
- Apply request coalescing, TTL jitter and bounded refresh.
- Evaluate distributed locks and their failure assumptions.
- Prevent unbounded cache refresh work.
- Test behaviour during cache and database outages.

#### 1. Hot keys
A hot key receives disproportionate traffic. A single cached object may become a bottleneck due to serialization, network or shard concentration. Strategies include local caching, replication, key partitioning and request coalescing. Each introduces consistency and invalidation trade-offs.

#### 2. Stampede mitigation
When a popular key expires, many clients may fetch the same object concurrently. Request coalescing allows one fetch to serve multiple waiting requests. TTL jitter spreads expirations. Stale-while-revalidate can serve a known-stale value while one worker refreshes it, if the product tolerates staleness.

#### Worked example
A popular course page expires at noon. Without request coalescing, 2,000 simultaneous misses may each query the database. With single-flight per key, one request refreshes the value and others await it. TTL jitter spreads expiry times across keys. Measure database QPS and p95 before and after.

#### 3. Guided lab
1. Create a cache key with high request concentration.
2. Expire it under concurrent load.
3. Measure database request burst.
4. Add request coalescing.
5. Add TTL jitter and compare.
6. Test one cache node failure.
7. Document the maximum stale period.

#### 4. Independent practice
Design a hot-key mitigation plan for a course overview accessed by thousands of learners at once. Include freshness requirements, cache hierarchy, invalidation and overload response. Do not use a distributed lock unless you can state its lease, fencing and failure assumptions.

#### 5. Knowledge check
1. What is a hot key? **Answer:** A key with disproportionately high access volume.
2. How does TTL jitter help? **Answer:** It spreads expirations across time.
3. What does request coalescing do? **Answer:** It combines concurrent misses into one refresh operation.
4. Is stale-while-revalidate always safe? **Answer:** No; some data requires immediate freshness.
5. Why are distributed locks subtle? **Answer:** Network partitions, lease expiry and stale lock holders can violate assumptions.

#### 6. Mastery evidence
Submit load test, before/after request rate, freshness policy and failure analysis.

#### 7. References
- Redis caching and client-side caching: https://redis.io/docs/latest/develop/clients/client-side-caching/ — free docs.
- AWS Builders' Library: https://aws.amazon.com/builders-library/ — free articles.
- Martin Kleppmann, distributed locking discussion: https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html — free article.
- Google SRE Book: https://sre.google/sre-book/ — free online book.

---

### Module 17 — Day 3: Database indexing, query plans and partitioning

**Study time:** 5–6 hour studio block  
**Prerequisites:** SQL, B-tree indexes, query workload and PostgreSQL basics.  
**Tools:** PostgreSQL, EXPLAIN/EXPLAIN ANALYZE and synthetic data.

#### Learning outcomes
- Explain how indexes reduce search work and add write/storage cost.
- Read a basic query plan.
- Choose a composite index based on predicates and ordering.
- Explain table partitioning and partition pruning.
- Measure query behaviour before and after an index change.

#### 1. Index trade-offs
An index can accelerate reads but consumes storage and adds write/maintenance overhead. A composite index's column order matters for many access patterns. Avoid adding indexes based only on column names; inspect real queries and plans.

#### 2. Worked query
For:
`SELECT * FROM submissions WHERE course_id = 42 AND created_at >= now() - interval '7 days' ORDER BY created_at DESC;`
a composite index beginning with course_id and then created_at may support the filter and order, depending on data distribution and planner decisions. Use EXPLAIN ANALYZE to validate; do not assume an index will always be selected.

#### 3. Guided studio
1. Create a large synthetic submissions table.
2. Run EXPLAIN ANALYZE for the query.
3. Add a candidate index.
4. Compare plan, buffers, execution time and write overhead.
5. Create a range-partitioned test table by month.
6. Query one month and inspect partition pruning.
7. Record PostgreSQL version and dataset size.

#### 4. Independent practice
Choose three real queries from a sample application. Propose indexes and justify column order. Compare read latency, insert/update overhead and storage. Explain when partitioning helps and when it adds unnecessary complexity.

#### 5. Knowledge check
1. Why do indexes cost write performance? **Answer:** They must be updated when indexed data changes.
2. What does EXPLAIN ANALYZE show? **Answer:** The execution plan and actual runtime statistics for the query.
3. What is partition pruning? **Answer:** Excluding partitions that cannot match a query's constraints.
4. Does every query benefit from an index? **Answer:** No; small tables or low-selectivity queries may favour sequential scans.
5. Why measure write overhead? **Answer:** Read improvements may harm insert/update workloads.

#### 6. Mastery evidence
Submit query plans, index design, benchmark data and storage/write-cost analysis.

#### 7. References
- PostgreSQL indexes: https://www.postgresql.org/docs/current/indexes.html — free docs.
- PostgreSQL EXPLAIN: https://www.postgresql.org/docs/current/using-explain.html — free docs.
- PostgreSQL table partitioning: https://www.postgresql.org/docs/current/ddl-partitioning.html — free docs.
- Use The Index, Luke: https://use-the-index-luke.com/ — free educational resource.

---

### Module 17 — Day 4: Replication lag, read replicas and consistency contracts

**Study time:** 5–6 hour studio block  
**Prerequisites:** Database replication, transactions, cache consistency and distributed-system guarantees.  
**Tools:** Local PostgreSQL primary/replica setup if available, or a deterministic simulator.

#### Learning outcomes
- Explain physical/logical replication at a high level.
- Distinguish synchronous and asynchronous replication.
- Measure replication lag.
- Design read-after-write behaviour when using replicas.
- Identify stale-read and failover risks.

#### 1. Replication models
A read replica can offload read traffic from a primary. With asynchronous replication, a committed write on the primary may not yet be visible on the replica. Synchronous replication waits for configured acknowledgements but can increase write latency and reduce availability under failure.

#### 2. Worked example
A learner submits an assignment and immediately opens the submission list. If the list is served from a lagging replica, the new submission may appear missing. Options include reading from the primary for a short session, waiting until a replication position is reached, or returning a write token that the read path can use to ensure visibility.

#### 3. Guided lab
1. Set up a local primary/replica or simulate replication delay.
2. Write a record on the primary.
3. Read immediately from the replica.
4. Observe lag and eventual visibility.
5. Implement a read-your-writes strategy for the client.
6. Simulate replica unavailability and define fallback.

#### 4. Independent practice
Write a consistency contract for lesson progress and assignment submission. State which reads can be stale, maximum acceptable lag and how the UI communicates pending propagation. Explain the durability/availability trade-off.

#### 5. Knowledge check
1. What is replication lag? **Answer:** Delay between a change on the primary and its visibility on a replica.
2. Why can async replicas return stale data? **Answer:** They apply updates after the primary commits.
3. What is read-your-writes consistency? **Answer:** A client sees its own successful writes in subsequent reads.
4. Does synchronous replication eliminate every failure mode? **Answer:** No; configuration and failure domains still matter.
5. Why route critical reads to primary? **Answer:** To provide current committed state when replica lag is unacceptable.

#### 6. Mastery evidence
Submit replication experiment, lag measurements, consistency contract and failover note.

#### 7. References
- PostgreSQL replication: https://www.postgresql.org/docs/current/high-availability.html — free docs.
- PostgreSQL streaming replication: https://www.postgresql.org/docs/current/warm-standby.html — free docs.
- Kleppmann, *Designing Data-Intensive Applications*, replication chapters — book; paid access may apply.
- Jepsen analyses: https://jepsen.io/analyses — free distributed database testing reports.

---

### Module 17 — Day 5: Data-layer architecture decision and consistency review

**Study time:** 5–6 hour studio block  
**Prerequisites:** Cache, indexing, partitioning and replication.  
**Tools:** Architecture diagram, benchmark data and ADR template.

#### Learning outcomes
- Compare cache, index, partition and replica strategies.
- Select a data-layer design based on access pattern and consistency.
- Document alternatives and consequences.
- Define rollback and migration plans.
- Present a data architecture decision with measured evidence.

#### 1. Design by workload
A cache helps repeated reads; an index helps selective queries; partitioning organizes large datasets; replication provides availability/read scaling. They solve different problems and can interact. Adding all of them without a workload model increases complexity.

#### Worked example
Lesson descriptions change infrequently and tolerate 30 seconds of staleness, while quiz submissions must be durable and immediately visible to the submitting learner. Cache descriptions with invalidation, but write quiz attempts transactionally to the primary database and read the learner's recent attempt from the primary. Different data needs different consistency contracts.

#### 2. Guided studio
1. Select one bottleneck from previous experiments.
2. Compare at least two data-layer solutions.
3. Quantify expected read, write, storage and operational effects.
4. State consistency and failure behaviour.
5. Create an ADR with decision, alternatives, consequences and rollback.
6. Peer-review the ADR.

#### 3. Independent practice
Produce an architecture review for a learning platform's course and progress data. Distinguish strongly consistent writes, cacheable reads and analytics workloads. State which parts need a separate read model and why.

#### 4. Knowledge check
1. What problem does a cache solve? **Answer:** Repeated access to data where reuse and acceptable staleness justify storing a copy.
2. What problem does an index solve? **Answer:** Efficient access paths for selected query patterns.
3. What problem does replication solve? **Answer:** Availability and read distribution, with consistency trade-offs.
4. Why create an ADR? **Answer:** To preserve the decision, alternatives and consequences.
5. Why plan rollback? **Answer:** Data-layer changes can affect correctness and availability.

#### 5. Mastery evidence
Submit ADR, benchmark evidence, consistency contract, migration/rollback plan and oral defense.

#### 6. References
- PostgreSQL documentation: https://www.postgresql.org/docs/current/ — free.
- Redis documentation: https://redis.io/docs/latest/ — free.
- Google SRE Book: https://sre.google/sre-book/ — free.
- Architecture Decision Records: https://adr.github.io/ — free guidance.

---

### Module 18 — Day 1: Event-driven architecture, producers and consumers

**Study time:** 5–6 hour studio block  
**Prerequisites:** HTTP APIs, message queues, transactions and distributed systems.  
**Tools:** Local Kafka-compatible broker or in-memory queue simulator, producer/consumer code and test messages.

#### Learning outcomes
- Distinguish synchronous request/response from asynchronous event-driven communication.
- Define event, command and message.
- Implement a producer and consumer with explicit schemas.
- Explain ordering, delivery and consumer-group concepts.
- Design idempotent consumers and failure handling.

#### 1. Events versus commands
A command asks a specific component to perform an action. An event records that something happened. An event should describe a past fact, such as `AssignmentSubmitted`, rather than an imperative such as `SubmitAssignment`. Consumers may react independently to the event.

#### 2. Worked flow
The assignment service commits a submission, then publishes an `AssignmentSubmitted` event. A notification service sends a message; an analytics service updates a read model. If one consumer is offline, the broker retains the event according to its retention policy. The event schema and publication reliability must be defined.

#### 3. Guided lab
1. Define a versioned JSON event schema.
2. Implement a local producer.
3. Implement two consumers with separate responsibilities.
4. Record message ID, event type and timestamp.
5. Stop one consumer and observe backlog.
6. Restart and process retained events.
7. Add idempotency so replay does not duplicate side effects.

#### 4. Independent practice
Design an event flow for course enrolment, lesson completion and certificate issuance. Identify event ownership, schema, consumers, ordering assumptions and privacy constraints. Do not place secrets or unnecessary personal data in events.

#### 5. Knowledge check
1. What is an event? **Answer:** A record that something happened.
2. What is a command? **Answer:** A request for a component to perform an action.
3. Why version event schemas? **Answer:** Producers and consumers evolve independently and need compatibility.
4. Why make consumers idempotent? **Answer:** Messages may be redelivered or replayed.
5. Does asynchronous messaging guarantee immediate consistency? **Answer:** No; consumers process events later.

#### 6. Mastery evidence
Submit event schema, producer/consumer source, replay test and event-flow diagram.

#### 7. References
- Apache Kafka documentation: https://kafka.apache.org/documentation/ — free docs.
- CloudEvents specification: https://cloudevents.io/ — open standard.
- AsyncAPI specification: https://www.asyncapi.com/docs/reference/specification/latest — free standard.
- Google Cloud event-driven architecture overview: https://cloud.google.com/eventarc/docs — free docs; service usage may be paid.

---

### Module 18 — Day 2: Kafka topics, partitions, offsets and consumer groups

**Study time:** 5–6 hour studio block  
**Prerequisites:** Producer/consumer model, message schemas, ordering and partition keys.  
**Tools:** Local Kafka broker, Kafka CLI tools and a small producer/consumer application.

#### Learning outcomes
- Explain topics, partitions, offsets and replication.
- Choose a partition key based on ordering requirements.
- Describe consumer groups and partition assignment.
- Interpret consumer lag.
- Explain why ordering is guaranteed only within a partition under standard Kafka semantics.

#### 1. Topics and partitions
A topic is a named stream divided into partitions. Each partition is an ordered append-only log with offsets. A consumer group shares partitions among its members. More consumers than partitions may leave some consumers idle. A key determines partition placement under the configured partitioner, supporting per-key ordering when the key is stable.

#### 2. Worked example
A topic has four partitions and a consumer group has two consumers. Each consumer can own two partitions. If the group scales to six consumers, at most four can actively own one partition each. Events with the same key are normally routed to the same partition, preserving their order within that partition.

#### 3. Guided lab
1. Create a topic with four partitions.
2. Produce keyed events for three learner IDs.
3. Inspect partition and offset assignments.
4. Start two consumers in one group.
5. Add a third consumer and observe reassignment.
6. Inspect consumer lag.
7. Restart a consumer and verify offset behaviour.

#### 4. Independent practice
Design a partition key for learner progress events. Explain why ordering per learner matters and how hot learners or skew could affect throughput. Compare keying by learner ID with keying by course ID.

#### 5. Knowledge check
1. What is an offset? **Answer:** A position identifying a record within a partition.
2. Where is ordering guaranteed? **Answer:** Within a partition, not across all partitions of a topic.
3. What does a consumer group do? **Answer:** Distributes partition consumption among group members.
4. What is consumer lag? **Answer:** The difference between the latest available offset and the consumer's processed/committed position.
5. Why choose a partition key carefully? **Answer:** It affects ordering, load distribution and hot partitions.

#### 6. Mastery evidence
Submit topic configuration, partition/consumer trace, lag observation and partition-key rationale.

#### 7. References
- Kafka documentation: https://kafka.apache.org/documentation/ — free.
- Kafka consumer design: https://kafka.apache.org/documentation/#design_consumerposition — free.
- Confluent Kafka tutorials: https://developer.confluent.io/ — free learning resources; product terms vary.
- CloudEvents: https://cloudevents.io/ — open standard.

---

### Module 18 — Day 3: Delivery semantics, transactions and the outbox pattern

**Study time:** 5–6 hour studio block  
**Prerequisites:** Kafka offsets, database transactions, idempotency and event-driven architecture.  
**Tools:** Local PostgreSQL, Kafka-compatible broker or deterministic simulator and application code.

#### Learning outcomes
- Distinguish at-most-once, at-least-once and effectively-once processing claims.
- Explain duplicate delivery and offset commit timing.
- Implement an idempotent consumer.
- Describe the dual-write problem.
- Implement a transactional outbox pattern.

#### 1. Delivery semantics
At-most-once may lose messages but avoids redelivery after a committed position. At-least-once may redeliver messages and requires idempotent processing. “Exactly once” is context-specific and does not automatically cover external side effects such as sending email or writing to another database.

#### 2. Dual-write problem
If an application commits a database row and separately publishes an event, either operation can succeed while the other fails. The outbox pattern writes the business change and an outbox row in the same database transaction. A separate publisher reads the outbox and sends events, marking them delivered. Consumers remain idempotent because publishing may be retried.

#### Worked example
The assignment service inserts submission 501 and an outbox event in one PostgreSQL transaction. The publisher sends event E501, then crashes before marking the outbox row sent. On restart it publishes E501 again. The consumer stores E501 in a unique processed-event table in the same transaction as its state update, so the duplicate becomes a no-op. This is at-least-once delivery with idempotent effect.

#### 3. Guided lab
1. Create an assignment-submission table and outbox table.
2. In one transaction, insert submission and event record.
3. Implement a publisher that reads pending outbox rows.
4. Simulate a crash after publish but before marking delivered.
5. Restart and observe duplicate publication.
6. Make the consumer deduplicate by event ID.
7. Verify no committed submission lacks an outbox record.

#### 4. Independent practice
Write a failure matrix for transaction commit, broker publish, acknowledgement, consumer processing and offset commit. Identify which cases produce loss or duplicates and show how your design handles them.

#### 5. Knowledge check
1. What is at-least-once delivery? **Answer:** Messages may be redelivered, so consumers must handle duplicates.
2. What is the dual-write problem? **Answer:** Two independent writes can partially succeed, leaving database and event state inconsistent.
3. What does the outbox pattern guarantee? **Answer:** Business data and the intent to publish are committed atomically in one database transaction.
4. Does an outbox eliminate duplicates? **Answer:** No; publishers and consumers still need idempotency.
5. Is exactly-once end-to-end automatic? **Answer:** No; guarantees depend on the complete system and side effects.

#### 6. Mastery evidence
Submit schema, transaction code, publisher, idempotent consumer, crash simulation and failure matrix.

#### 7. References
- Kafka delivery semantics: https://kafka.apache.org/documentation/#semantics — free docs.
- Transactional Outbox pattern: https://microservices.io/patterns/data/transactional-outbox.html — free pattern description.
- PostgreSQL transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html — free docs.
- CloudEvents: https://cloudevents.io/ — open standard.

---

### Module 18 — Day 4: Stream processing, windows and event-time semantics

**Study time:** 5–6 hour studio block  
**Prerequisites:** Kafka partitions, timestamps, event schemas and basic statistics.  
**Tools:** Kafka Streams, Flink or a small Python stream simulator.

#### Learning outcomes
- Distinguish event time, processing time and ingestion time.
- Explain tumbling, sliding and session windows.
- Handle late and out-of-order events.
- Define watermarks and allowed lateness conceptually.
- Build a simple streaming aggregation and test replay behaviour.

#### 1. Time semantics
Event time is when the event occurred according to its timestamp. Processing time is when the processor handles it. Ingestion time is when the system receives it. Network delay and offline devices can make these differ. A stream processor must define which clock governs windows and how late events are handled.

#### 2. Worked window
A tumbling 1-minute window groups events by event timestamp into non-overlapping intervals. Events at 10:00:05 and 10:00:55 belong to the same minute window; an event at 10:01:02 belongs to the next. A late event may arrive after the system has emitted a result, requiring update or discard policy.

#### 3. Guided lab
1. Create synthetic events with event and arrival timestamps.
2. Implement a tumbling count window.
3. Add one event that arrives late.
4. Define a watermark/allowed-lateness rule.
5. Compare event-time and processing-time aggregates.
6. Replay the same event log and verify deterministic output under the chosen policy.

#### 4. Independent practice
Build a stream aggregation for lesson-completion events per course per hour. Define duplicate handling, late event policy, event schema and output correction strategy. Do not count one learner's duplicate completion event twice.

#### 5. Knowledge check
1. What is event time? **Answer:** The time the event is said to have occurred.
2. What is processing time? **Answer:** The time the processor handles the event.
3. What is a tumbling window? **Answer:** A set of fixed, non-overlapping time intervals.
4. Why handle late events? **Answer:** Events may arrive after their event-time window due to delays or offline sources.
5. Why make aggregation replayable? **Answer:** To recover or recompute results from retained source events.

#### 6. Mastery evidence
Submit stream code, synthetic event log, window calculations, late-event tests and replay evidence.

#### 7. References
- Apache Flink documentation: https://nightlies.apache.org/flink/flink-docs-stable/ — free docs.
- Kafka Streams documentation: https://kafka.apache.org/documentation/streams/ — free docs.
- Apache Beam programming guide: https://beam.apache.org/documentation/programming-guide/ — free docs.
- Google Dataflow windowing: https://cloud.google.com/dataflow/docs/concepts/streaming-pipelines — free docs; service usage may be paid.

---

### Module 18 — Day 5: Event-driven architecture review and failure defense

**Study time:** 5–6 hour studio block  
**Prerequisites:** Producer/consumer, partitions, outbox, delivery semantics and stream processing.  
**Tools:** Local broker, PostgreSQL, test harness and architecture diagram.

#### Learning outcomes
- Design an event-driven workflow with explicit ownership and schemas.
- Verify ordering, idempotency and replay behaviour.
- Monitor consumer lag and dead-letter handling.
- Define schema evolution and compatibility policy.
- Defend trade-offs against synchronous service calls.

#### 1. Architecture review
Event-driven systems decouple producers and consumers in time, but they add operational complexity: schema evolution, replay, duplicate handling, lag, poison messages and eventual consistency. Use events when independent consumers or asynchronous work justify the cost.

#### Worked example
A LessonCompleted event is consumed by notification and analytics services. If analytics is down for 20 minutes, notifications continue while analytics lag grows. The dashboard exposes lag and a replay process rebuilds analytics from retained events. The source database remains authoritative; the analytics view is eventually consistent.

#### 2. Guided studio
1. Integrate a producer, broker and two consumers.
2. Use an outbox for a database-backed business event.
3. Add idempotency keys.
4. Add a dead-letter path for malformed events.
5. Measure consumer lag and processing failures.
6. Replay retained events into a fresh consumer.
7. Document schema compatibility rules.

#### 3. Independent practice
Prepare an ADR for a course-enrolment event pipeline. Compare synchronous calls with asynchronous events. Include failure modes, ordering, duplicate processing, monitoring, privacy and operational ownership.

#### 4. Knowledge check
1. What is eventual consistency? **Answer:** Components may temporarily differ while asynchronous events are processed.
2. Why use a dead-letter queue? **Answer:** To isolate messages that repeatedly fail normal processing for investigation.
3. What is schema compatibility? **Answer:** Whether old/new producers and consumers can interoperate under the evolution rules.
4. When is synchronous communication simpler? **Answer:** When the caller needs an immediate result and independent asynchronous consumers are not needed.
5. Why measure consumer lag? **Answer:** It shows how far processing trails the incoming event stream.

#### 5. Mastery evidence
Submit architecture, ADR, test results, lag dashboard, replay evidence and schema policy.

#### 6. References
- Kafka documentation: https://kafka.apache.org/documentation/ — free.
- AsyncAPI: https://www.asyncapi.com/docs — free specification.
- CloudEvents: https://cloudevents.io/ — open standard.
- Google SRE Book: https://sre.google/sre-book/ — free operational guidance.

---

### Module 19 — Day 1: Kafka topics, partitions and ordering guarantees

**Study time:** 5–6 hour studio block  
**Prerequisites:** Event-driven architecture, message schemas, producer/consumer and partition keys.  
**Tools:** Local Kafka broker, CLI tools and a small producer.

#### Learning outcomes
- Design topic names, retention and partition counts for a workload.
- Explain per-partition ordering and key-based partitioning.
- Calculate partition/consumer parallelism constraints.
- Identify hot partitions and skew.
- Validate ordering with keyed test events.

#### 1. Partition design
A Kafka topic is divided into partitions, each an ordered log. A key is mapped to a partition by the configured partitioner. Events with the same key can preserve order within one partition, but the topic does not provide a single global order across partitions. Increasing partition count can increase parallelism but may affect key mapping and operational complexity.

#### 2. Worked example
A topic has 6 partitions and a consumer group has 4 consumers. At most 4 consumers can actively own partitions, with some consumers owning more than one; two partitions remain assigned to already active consumers. If the group grows to 8 consumers, at least two remain idle. A single hot key still maps to one partition and can limit throughput.

#### 3. Guided studio
1. Create a topic with 3 partitions.
2. Produce events with keys learner-1, learner-2 and learner-3.
3. Inspect partition and offset.
4. Produce repeated events for one key and verify per-key ordering.
5. Increase partitions and observe mapping changes.
6. Generate skew and inspect partition-level throughput.

#### 4. Independent practice
Choose a key strategy for course events, learner progress and audit events. State the ordering requirement, expected skew, partition count and migration plan if the partition count changes.

#### 5. Knowledge check
1. Where does Kafka preserve order? **Answer:** Within a partition.
2. What does a partition key influence? **Answer:** Which partition receives a record.
3. Can one hot key be spread across many partitions automatically? **Answer:** Not while preserving per-key ordering under the same key strategy.
4. What happens when consumers exceed partitions? **Answer:** Some consumers remain idle.
5. Why consider partition count early? **Answer:** It affects parallelism, ordering and future operational changes.

#### 6. Mastery evidence
Submit topic configuration, key-distribution test, partition report and ordering explanation.

#### 7. References
- Apache Kafka documentation: https://kafka.apache.org/documentation/ — free docs.
- Kafka design: https://kafka.apache.org/documentation/#design — free docs.
- Confluent developer tutorials: https://developer.confluent.io/ — free resources; product terms vary.

---

### Module 19 — Day 2: Consumer groups, offset management and rebalancing

**Study time:** 5–6 hour studio block  
**Prerequisites:** Topics, partitions, consumer groups and at-least-once processing.  
**Tools:** Local Kafka, two consumer instances and test messages.

#### Learning outcomes
- Explain committed offsets and the difference between current position and committed position.
- Describe partition assignment and consumer rebalancing.
- Identify duplicate processing after crashes.
- Configure manual commit safely for a sample consumer.
- Monitor consumer lag and rebalance events.

#### 1. Offset lifecycle
A consumer reads records and advances its in-memory position. Committing an offset records progress so a restarted consumer knows where to resume. If the offset is committed before processing finishes, a crash can lose work. If committed after processing, a crash between side effect and commit can cause duplicate processing. This is why idempotency is essential.

#### 2. Worked failure
Consumer reads offset 10, writes to a database and crashes before committing offset 11. On restart it reads offset 10 again. Without idempotency, the database side effect may occur twice. Use a stable event ID or unique constraint to make processing safe.

#### 3. Guided studio
1. Run two consumers in one group.
2. Observe partition assignments.
3. Stop one consumer and observe rebalance.
4. Test auto-commit and manual-commit timing.
5. Simulate crash before and after side effect.
6. Measure lag and duplicate count.
7. Add idempotency and repeat.

#### 4. Independent practice
Create a consumer recovery test with process termination at three points: before processing, after side effect and before commit, and after commit. Record expected replay behaviour and data invariants.

#### 5. Knowledge check
1. What does a committed offset represent? **Answer:** The consumer's recorded progress for a partition.
2. Why can a rebalance occur? **Answer:** Group membership or partition assignment changes.
3. Why commit after processing in at-least-once systems? **Answer:** To avoid acknowledging work before the side effect succeeds.
4. What risk remains after processing but before commit? **Answer:** The event may be processed again.
5. What is consumer lag? **Answer:** Difference between the latest partition position and consumer progress.

#### 6. Mastery evidence
Submit consumer source, crash tests, offset trace, lag metrics and idempotency implementation.

#### 7. References
- Kafka consumer configs: https://kafka.apache.org/documentation/#consumerconfigs — free docs.
- Kafka consumer design: https://kafka.apache.org/documentation/#design_consumerposition — free docs.
- Kafka documentation: https://kafka.apache.org/documentation/ — free.

---

### Module 19 — Day 3: Delivery semantics, replay and dead-letter handling

**Study time:** 5–6 hour studio block  
**Prerequisites:** Consumer offsets, idempotency, event schemas and retry policies.  
**Tools:** Local broker, test consumer and synthetic malformed messages.

#### Learning outcomes
- Compare at-most-once, at-least-once and transactional processing.
- Design bounded retry and dead-letter handling.
- Preserve original event metadata during replay.
- Prevent poison messages from blocking an entire partition indefinitely.
- Document replay safety and retention requirements.

#### 1. Poison messages
A poison message repeatedly fails processing. Infinite retry can block progress and consume resources. A dead-letter strategy records the failed message and error context for investigation, subject to privacy controls. Reprocessing must be deliberate and auditable.

#### 2. Worked flow
A consumer receives an invalid schema version. It retries a bounded number of times, then writes a redacted failure record to a dead-letter topic with original topic, partition, offset and event ID. An operator fixes the consumer or message and initiates a controlled replay.

#### 3. Guided studio
1. Create valid and invalid events.
2. Add a retry counter and bounded backoff.
3. Route repeated failures to a dead-letter topic.
4. Preserve event ID and original offset metadata.
5. Replay one corrected event.
6. Verify duplicate handling and audit the replay action.

#### 4. Independent practice
Write a dead-letter and replay runbook with authorization, validation, redaction, rate limits and rollback. Explain why replaying a message can repeat external side effects.

#### 5. Knowledge check
1. What is a poison message? **Answer:** A message that repeatedly fails normal processing.
2. Why bound retries? **Answer:** To prevent endless processing and partition blockage.
3. What should a dead-letter record preserve? **Answer:** Enough provenance to investigate, while protecting sensitive content.
4. Is replay always safe? **Answer:** No; consumers must be idempotent and external side effects controlled.
5. Why audit replay? **Answer:** It changes application state and must be traceable.

#### 6. Mastery evidence
Submit retry logic, dead-letter topic, replay test and operational runbook.

#### 7. References
- Kafka documentation: https://kafka.apache.org/documentation/ — free docs.
- Confluent error handling patterns: https://docs.confluent.io/platform/current/kafka/design.html — free docs; platform-specific features vary.
- CloudEvents: https://cloudevents.io/ — open standard.
- OWASP Logging Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html — free guidance.

---

### Module 19 — Day 4: Idempotent event processing and transactional state updates

**Study time:** 5–6 hour studio block  
**Prerequisites:** Database transactions, event IDs, consumer offsets and outbox pattern.  
**Tools:** PostgreSQL, Kafka-compatible broker and a local consumer.

#### Learning outcomes
- Implement deduplication using stable event identifiers.
- Use unique constraints to enforce idempotency.
- Coordinate database writes and offset commits safely.
- Explain transactional boundaries across broker and database.
- Test duplicates, reordering and consumer restarts.

#### 1. Idempotency store
A consumer can store processed event IDs in the same database transaction as its business update. A unique constraint prevents the same event from applying twice. The insert and business change must be atomic; otherwise the deduplication record may exist without the intended update or vice versa.

#### 2. Worked schema
A table `processed_events(event_id PRIMARY KEY, processed_at)` records successful processing. Within one transaction:
1. insert event ID;
2. if conflict, skip the duplicate;
3. apply business update;
4. commit.

This works only when the dedupe record and business state share the same transactional database.

#### 3. Guided studio
1. Implement the processed-events table.
2. Consume an event and update a counter.
3. Replay the same event twice.
4. Verify the counter increments once.
5. Simulate crash before commit and after commit.
6. Test out-of-order events and define ordering policy.
7. Measure deduplication storage growth.

#### 4. Independent practice
Design idempotent processing for a learner-progress event. Define event ID, aggregate key, version/sequence, duplicate policy, stale-event policy and retention. Explain what happens when a delayed event arrives after a newer state.

#### 5. Knowledge check
1. Why use a unique event ID? **Answer:** To identify duplicate deliveries of the same logical event.
2. Why keep dedupe insert and business update in one transaction? **Answer:** To ensure they succeed or fail together.
3. Does dedupe solve out-of-order events? **Answer:** No; sequence/version rules may be required.
4. Can dedupe records grow forever? **Answer:** They require a retention strategy consistent with replay windows.
5. Why test crash boundaries? **Answer:** Failures between side effects and offset commits create duplicate/loss risks.

#### 6. Mastery evidence
Submit schema, consumer transaction, duplicate/replay tests and event ordering policy.

#### 7. References
- PostgreSQL unique constraints: https://www.postgresql.org/docs/current/ddl-constraints.html — free docs.
- Transactional Outbox pattern: https://microservices.io/patterns/data/transactional-outbox.html — free pattern.
- Kafka delivery semantics: https://kafka.apache.org/documentation/#semantics — free docs.
- CloudEvents: https://cloudevents.io/ — open standard.

---

### Module 19 — Day 5: Event-ledger operational runbook and design defense

**Study time:** 5–6 hour studio block  
**Prerequisites:** All Module 19 lessons.  
**Tools:** Local broker, database, monitoring and a runbook template.

#### Learning outcomes
- Operate a topic/consumer system using lag, error and throughput indicators.
- Diagnose partition imbalance and consumer failures.
- Define safe replay and schema migration procedures.
- Review retention, privacy and access control.
- Defend event-ledger design decisions and known limits.

#### 1. Operational indicators
Monitor records in/out, consumer lag, processing latency, error rate, rebalance count, dead-letter volume and broker storage. A low lag does not prove correct processing; business invariants and data reconciliation are also needed.

#### Worked example
A consumer-lag alert fires at 50,000 records. The runbook checks whether incoming traffic increased, consumer throughput fell, a hot partition emerged or repeated failures blocked a partition. Capture lag by partition, error counts and deployment version before scaling. Scaling helps only if enough partitions and downstream capacity exist.

#### 2. Guided studio
1. Create a dashboard for the local pipeline.
2. Simulate a stopped consumer and observe lag.
3. Simulate a hot partition.
4. Trigger a poison message.
5. Perform a controlled replay.
6. Verify database totals against source events.
7. Write a runbook for each scenario.

#### 3. Independent practice
Produce an event-ledger ADR and runbook for a learning-platform event pipeline. Include topic design, partition keys, retention, consumer groups, schema evolution, deduplication, replay and privacy. Identify where the system is eventually consistent.

#### 4. Knowledge check
1. What does lag indicate? **Answer:** How far a consumer trails the available stream.
2. Why reconcile business totals? **Answer:** Operational metrics do not prove every event was applied correctly.
3. What is a hot partition? **Answer:** A partition receiving disproportionate traffic.
4. Why document schema evolution? **Answer:** Producers and consumers may be deployed at different times.
5. What does an ADR preserve? **Answer:** Decision context, alternatives and consequences.

#### 5. Mastery evidence
Submit dashboard, incident runbooks, reconciliation script, ADR and technical defense.

#### 6. References
- Kafka documentation: https://kafka.apache.org/documentation/ — free.
- Prometheus: https://prometheus.io/docs/ — free.
- OpenTelemetry: https://opentelemetry.io/docs/ — free.
- Architecture Decision Records: https://adr.github.io/ — free.

---

### Module 20 — Day 1: Architecture trade-offs and quality attributes

**Study time:** 5–6 hour studio block  
**Prerequisites:** Distributed systems, databases, caching, messaging, SLOs and capacity planning.  
**Tools:** Architecture diagramming tool, ADR template and a requirements brief.

#### Learning outcomes
- Translate product requirements into quality attributes.
- Distinguish availability, consistency, latency, scalability, security, maintainability and cost.
- Use quality-attribute scenarios to make requirements testable.
- Identify trade-offs and constraints.
- Compare at least two architectures using explicit criteria.

#### 1. Quality attributes
A quality attribute must be measurable in context. “Scalable” is vague. “Support 5,000 concurrent learners with p95 lesson-page response below 300 ms under the specified request mix” is testable. Security and privacy requirements also need observable controls and verification.

#### 2. Worked scenario
Requirement: a learner's quiz submission must not be lost, while the dashboard may tolerate a few seconds of stale analytics. This suggests a strongly consistent transactional write for the submission and an asynchronous event-driven analytics read model. The system can trade immediate analytics freshness for scalable processing without weakening submission durability.

#### 3. Guided studio
1. Write five quality-attribute scenarios.
2. Identify conflicting requirements.
3. Create two architecture alternatives.
4. Score alternatives against correctness, availability, latency, cost and operational complexity.
5. Identify assumptions that require a prototype or measurement.

#### 4. Independent practice
Prepare an architecture comparison for a learning platform with course content, assessment, uploads and analytics. State which data requires strong consistency and which can be eventually consistent. Include one rejected alternative and why.

#### 5. Knowledge check
1. What is a quality attribute scenario? **Answer:** A structured, measurable description of a quality requirement under a defined stimulus and environment.
2. Why is “scalable” insufficient? **Answer:** It lacks workload, metric and target.
3. Can one architecture maximize every quality attribute? **Answer:** No; trade-offs and constraints exist.
4. Why separate assessment writes from analytics? **Answer:** Their consistency and latency requirements differ.
5. What is an ADR? **Answer:** A record of a significant architecture decision and its rationale.

#### 6. Mastery evidence
Submit quality-attribute scenarios, alternatives matrix and architecture rationale.

#### 7. References
- SEI Software Architecture resources: https://www.sei.cmu.edu/our-work/software-architecture/ — free resources.
- arc42 documentation: https://arc42.org/ — free template.
- C4 model: https://c4model.com/ — free architecture notation.
- ISO/IEC 25010 overview: https://iso25000.com/index.php/en/iso-25000-standards/iso-25010 — overview; full standard may be paid.

---

### Module 20 — Day 2: Messaging, video delivery and content distribution architecture

**Study time:** 5–6 hour studio block  
**Prerequisites:** Event-driven architecture, HTTP, object storage, CDN, media formats and capacity planning.  
**Tools:** Local object storage emulator or file server, HTTP range requests, CDN documentation and architecture diagram.

#### Learning outcomes
- Design a content-delivery path for video and large learning resources.
- Explain object storage, origin servers, CDN edge caches and signed URLs.
- Distinguish upload, transcoding, storage and playback stages.
- Estimate bandwidth and egress from usage assumptions.
- Address access control and content protection without overclaiming DRM.

#### 1. Video delivery pipeline
A learning video workflow may include upload, validation, malware scanning, transcoding into multiple renditions, object storage, manifest generation and CDN delivery. Playback uses adaptive bitrate streaming where the client selects segments based on bandwidth and buffer state. Large media files should not be proxied through an application server unless there is a clear reason.

#### 2. Worked bandwidth estimate
If 1,000 learners watch a 1.5 Mbps stream simultaneously, payload delivery is about 1.5 Gbps before overhead. A CDN can distribute traffic near users and reduce origin load, but egress and cache-hit assumptions must be modeled. If every viewer downloads a unique file, cache efficiency may be lower.

#### 3. Guided studio
1. Draw upload-to-playback architecture.
2. Define object key and metadata ownership.
3. Use HTTP range requests against a local media file.
4. Simulate a signed URL with short expiry.
5. Calculate bandwidth for three concurrency scenarios.
6. Define what happens when transcoding fails.
7. Record how unauthorized access is prevented.

#### 4. Independent practice
Design a media delivery architecture for low-bandwidth learners. Include multiple renditions, resume/retry, storage lifecycle, signed access, CDN, analytics privacy and cost drivers. Explain how the system supports users on intermittent mobile connections.

#### 5. Knowledge check
1. What does a CDN do? **Answer:** Caches/distributes content from edge locations closer to users.
2. What is adaptive bitrate streaming? **Answer:** Selecting among encoded quality levels based on network and playback conditions.
3. Why use signed URLs? **Answer:** To grant time-limited access to a specific object.
4. Should every video request pass through the app server? **Answer:** Usually not; object storage/CDN can serve large content more efficiently.
5. Does a signed URL guarantee content cannot be copied? **Answer:** No; it limits access but does not prevent all capture or redistribution.

#### 6. Mastery evidence
Submit architecture, bandwidth model, access-control flow and failure handling.

#### 7. References
- HLS specification, RFC 8216: https://www.rfc-editor.org/rfc/rfc8216 — free standard.
- MPEG-DASH resources: https://dashif.org/ — free industry resources.
- AWS CloudFront docs: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ — free docs; usage may be paid.
- MDN Media and Web APIs: https://developer.mozilla.org/en-US/docs/Web/Media — free docs.
- Google SRE Book: https://sre.google/sre-book/ — free operational guidance.

---

### Module 20 — Day 3: Sensitive data, clinical-data boundaries and telemetry networks

**Study time:** 5–6 hour studio block  
**Prerequisites:** Data governance, security, event streaming, encryption, privacy and network design.  
**Tools:** Synthetic data, schema validator, local message broker and threat-model template. No real clinical data is used.

#### Learning outcomes
- Classify sensitive data and minimize collection.
- Explain why clinical and genomic data require stronger governance.
- Design network and identity boundaries for telemetry streams.
- Apply encryption, access control, audit and retention.
- Distinguish educational prototypes from regulated clinical systems.

#### 1. Data classification
Telemetry can contain device IDs, location, health status or behavioural patterns. Even when direct names are removed, combinations of attributes may re-identify a person. Data classification should drive storage, encryption, access, retention and logging.

Clinical systems have jurisdiction-specific requirements and validation obligations. A classroom architecture exercise is not a clinical device or certified medical system.

#### 2. Worked flow
A simulated sensor publishes a pseudonymous reading to a broker. The ingestion service authenticates the device, validates schema and timestamp, stores the minimum necessary data and writes an audit event. Access to the dataset is restricted by role and purpose. The re-identification key is stored separately.

#### 3. Guided studio
1. Create synthetic telemetry records.
2. Classify fields by sensitivity.
3. Design device identity and broker authorization.
4. Encrypt transport and restrict topic access.
5. Add retention and deletion rules.
6. Test unauthorized publish/subscribe attempts.
7. Review logs for sensitive-field leakage.

#### 4. Independent practice
Write a privacy impact and security design for a hypothetical wellness telemetry service. Include purpose limitation, data minimization, consent assumptions, retention, access, breach response and the boundary between educational analytics and medical advice.

#### 5. Knowledge check
1. Does pseudonymization guarantee anonymity? **Answer:** No.
2. Why authenticate devices? **Answer:** To prevent unauthorized publishers/consumers from entering the telemetry network.
3. Why minimize telemetry fields? **Answer:** It reduces privacy risk and storage exposure.
4. Is an educational prototype clinically validated? **Answer:** No.
5. Why separate audit logs from application data? **Answer:** It improves accountability and access review, though logs also need privacy protection.

#### 6. Mastery evidence
Submit synthetic schema, data classification, access policy, privacy assessment and negative tests.

#### 7. References
- NIST Privacy Framework: https://www.nist.gov/privacy-framework — free guidance.
- NISTIR 8259A: https://csrc.nist.gov/pubs/ir/8259/a/final — free IoT baseline.
- HL7 FHIR: https://hl7.org/fhir/ — free standard; implementation guides vary.
- GA4GH: https://www.ga4gh.org/ — open genomics standards.
- WHO digital health guidance: https://www.who.int/health-topics/digital-health — free resources.

---

### Module 20 — Day 4: Ten architecture decision records and review practice

**Study time:** 5–6 hour studio block  
**Prerequisites:** All Year 6 modules and architecture trade-off analysis.  
**Tools:** ADR template, architecture diagrams and peer review.

#### Learning outcomes
- Write concise, evidence-based architecture decision records.
- Compare alternatives and document consequences.
- Identify reversible and difficult-to-reverse decisions.
- Link decisions to measurable requirements and test evidence.
- Review architecture decisions for security, privacy and operability.

#### 1. ADR structure
An ADR should include title, status, context, decision, alternatives considered, consequences and links to evidence. It records why a choice was made at a particular time. It is not a substitute for implementation documentation or a full design specification.

#### 2. Ten required ADR topics
Write one ADR each for:
1. relational database versus document store;
2. cache-aside versus no cache;
3. synchronous API versus asynchronous event;
4. partition key and ordering;
5. object storage and CDN;
6. authentication and service identity;
7. observability stack;
8. deployment topology;
9. data retention and backup;
10. consistency model for learner progress and analytics.

For each, include at least two alternatives and one operational consequence.

#### Worked example
ADR-004 chooses learner ID as the partition key for progress events because ordering per learner matters. Alternatives include course ID, which may create hot partitions, and random keys, which distribute load but lose per-learner ordering. The decision records expected skew, partition count, migration implications and an ordering test.

#### 3. Guided peer review
Exchange ADRs with a peer. Ask:
- Is the problem clearly stated?
- Are assumptions visible?
- Are alternatives fair?
- Does evidence support the decision?
- Are security and failure modes considered?
- Is rollback or migration addressed?

#### 4. Independent practice
Revise the ten ADRs and create a decision index linking them to diagrams, tests and implementation. Mark decisions that are still proposals rather than implemented facts.

#### 5. Knowledge check
1. Why record alternatives? **Answer:** To show the decision was considered rather than arbitrary.
2. What is a reversible decision? **Answer:** One that can be changed with relatively low cost and disruption.
3. Should an ADR claim an unimplemented feature exists? **Answer:** No; status must distinguish proposed, accepted and implemented.
4. Why link test evidence? **Answer:** It connects rationale to verifiable behaviour.
5. What is decision drift? **Answer:** Implementation or environment changes make an old decision no longer valid.

#### 6. Mastery evidence
Submit ten ADRs, peer-review comments and a decision index with implementation status.

#### 7. References
- Architecture Decision Records: https://adr.github.io/ — free guidance.
- MADR template: https://adr.github.io/madr/ — free template.
- arc42: https://arc42.org/ — free documentation template.
- C4 model: https://c4model.com/ — free notation.

---

### Module 20 — Day 5: Technical defense, design binder and Year 6 systems integration

**Study time:** 2–3 project days plus a 30–40 minute defense  
**Prerequisites:** Modules 1–20.  
**Tools:** Git, architecture diagrams, test/benchmark outputs and a presentation tool.

#### Capstone brief
Produce an integrated architecture for a high-scale learning and research platform that combines reliable APIs, data systems, machine-learning services, retrieval, security, observability and capacity planning. The task is architectural and evidence-driven: a fully deployed 100-million-user platform is not required and must not be claimed. Build a small runnable vertical slice to validate the highest-risk assumptions.

#### Learning outcomes
You will demonstrate that you can:
1. define measurable functional and quality requirements;
2. choose database, cache, messaging and storage patterns;
3. reason about consistency, replication and failure;
4. design secure identities, data boundaries and software supply chain;
5. instrument SLOs, traces and operational alerts;
6. model capacity with explicit uncertainty;
7. defend decisions and identify unverified assumptions.

#### 1. Required design binder
- context and container diagrams;
- 10 ADRs;
- data model and consistency contracts;
- event schemas and failure matrix;
- security threat model and privacy classification;
- SLI/SLO table and alert design;
- capacity workbook with assumptions/ranges;
- deployment and recovery model;
- test strategy and runnable vertical slice;
- risk register and unresolved questions.

#### Worked example
A learner submits an assignment. The API validates enrolment, writes the submission and an outbox row in one database transaction, then returns a submission ID. A publisher emits the event; a notification consumer processes it idempotently. A trace links API, database and broker spans. A simulated broker outage delays notification but does not lose the committed submission. This validates one high-risk path without claiming production-scale capacity.

#### Guided practice
Implement the vertical slice with one API endpoint, test database, outbox publisher and fake notification consumer. Add tests for duplicate event delivery and broker unavailability. Record trace and metrics output.

#### Independent practice
Add a second failure scenario, such as database failover or object-storage timeout. Define recovery behaviour and the user-visible contract.

#### Knowledge check
1. Why commit an outbox row with the business record? **Answer:** It prevents a committed business action from losing its event intent.
2. What does idempotent consumption protect against? **Answer:** Duplicate delivery and replay causing repeated side effects.
3. Which part is eventually consistent? **Answer:** The asynchronous notification/analytics side effect, not the committed source record.
4. Why include trace IDs? **Answer:** To correlate work across service boundaries.
5. Does this vertical slice prove 100-million-user capacity? **Answer:** No; capacity requires separate representative load tests and operational evidence.

#### 2. Vertical slice
Implement one end-to-end user journey, such as learner submits an assignment, object stored, database transaction committed, event published, notification consumer processes it and metrics/traces record the path. Include duplicate handling and one simulated dependency failure.

#### 3. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Requirements and architecture | 15% | Measurable scenarios and diagrams |
| Data and distributed design | 20% | Consistency, events, failure handling |
| Security and privacy | 15% | Threat model, identity and controls |
| Reliability and observability | 15% | SLOs, metrics, traces and runbooks |
| Capacity and performance | 15% | Workload model and evidence |
| Vertical slice and testing | 10% | Runnable implementation |
| Defense and limitations | 10% | Clear technical argument |

#### 4. Defense prompts
- Which requirements drove your architecture?
- Which data requires strong consistency?
- What happens during broker or database failure?
- How do you prevent duplicate event side effects?
- What is the system's largest bottleneck under your workload model?
- How do you protect sensitive learner/research data?
- Which capacity numbers are measured and which are assumptions?
- What is the smallest experiment that could invalidate your design?

#### 5. Mastery evidence
Submit the design binder, repository, clean setup/run transcript, tests, traces, metrics, capacity workbook and defense. Mark all simulated data and unimplemented components explicitly. Do not present a paper architecture as a production deployment.

#### 6. References
- Google SRE Book: https://sre.google/sre-book/ — free online book.
- Designing Data-Intensive Applications — textbook; paid access may apply.
- NIST SSDF: https://csrc.nist.gov/Projects/ssdf — free guidance.
- NIST AI RMF: https://www.nist.gov/itl/ai-risk-management-framework — free guidance.
- C4 model: https://c4model.com/ — free notation.
- Git documentation: https://git-scm.com/doc — free official documentation.

