# Year 6 — Systems, AI and Reliability Engineering: Daily Curriculum

**Delivery plan:** 20 modules × 5 focused study days = 100 instructional days. Each day assumes a guided 5–6 hour studio block, adjustable to the learner's access to hardware. All cloud, GPU and security exercises have local or simulated alternatives. Never scan or test systems without explicit authorization.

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
The C++ Core Guidelines sections on resource management; cppreference entries for object lifetime, constructors/destructors and `std::ifstream`. Verify current access and redistribution terms before reusing material.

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
cppreference: `unique_ptr`, `shared_ptr`, `weak_ptr`; C++ Core Guidelines ownership rules. Check the current standard/library version used by your compiler.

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
cppreference: templates, constraints/concepts, constexpr and static_assert; C++20 compiler documentation. Verify feature support in the compiler you use.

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
cppreference: atomic memory order and C++ multithreading; C++ Core Guidelines concurrency rules. Use the C++ standard/compiler documentation for precise guarantees.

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
C++ Core Guidelines concurrency guidance; cppreference atomics and containers; GoogleTest and sanitizer documentation. Treat performance claims as hypotheses until measured on a stated platform.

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
The Rust Book chapters on ownership and references/borrowing; Rust by Example ownership; standard library documentation for String, Vec and slices. Record the toolchain version.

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
The Rust Book chapters on references, lifetimes and trait objects; Rust Reference sections on trait objects and lifetime elision; standard library trait documentation.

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
Tokio tutorial and API documentation; Rust async book; Tokio guides on tasks, cooperative scheduling and spawn_blocking. Check the current Tokio version and feature flags.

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
Tokio synchronization, timeout, cancellation and graceful-shutdown guides; Rust error-handling documentation; tracing crate documentation.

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
Axum and Hyper documentation; Tokio async I/O and cancellation guides; HTTP Semantics (RFC 9110); OWASP File Upload Cheat Sheet. Check versions and security guidance before deployment.

---

## Module 3: Go runtime and profiling

### Module 3 — Day 1: Goroutines, channels and select

**Learning outcomes**
- Explain the central ideas in goroutines, channels and select and relate them to go runtime and profiling.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Goroutines, channels and select. Connect the result to the module's wider engineering objective: Explain goroutines, the M:N scheduler, channels and select using small runnable examples.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
A Tour of Go; Go memory model; Go diagnostics and pprof documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 3 — Day 2: Worker pools and cancellation

**Learning outcomes**
- Explain the central ideas in worker pools and cancellation and relate them to go runtime and profiling.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Worker pools and cancellation. Connect the result to the module's wider engineering objective: Build a bounded worker pool with context cancellation; prevent goroutine leaks and unbounded queues.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
A Tour of Go; Go memory model; Go diagnostics and pprof documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 3 — Day 3: Interfaces and escape analysis

**Learning outcomes**
- Explain the central ideas in interfaces and escape analysis and relate them to go runtime and profiling.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Interfaces and escape analysis. Connect the result to the module's wider engineering objective: Use structural interfaces and inspect escape-analysis output; relate allocation decisions to performance.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
A Tour of Go; Go memory model; Go diagnostics and pprof documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 3 — Day 4: pprof CPU, heap and blocking profiles

**Learning outcomes**
- Explain the central ideas in pprof cpu, heap and blocking profiles and relate them to go runtime and profiling.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: pprof CPU, heap and blocking profiles. Connect the result to the module's wider engineering objective: Capture and interpret CPU, heap and block profiles with pprof; distinguish measurement from speculation.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
A Tour of Go; Go memory model; Go diagnostics and pprof documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 3 — Day 5: Concurrent crawler and race analysis

**Learning outcomes**
- Explain the central ideas in concurrent crawler and race analysis and relate them to go runtime and profiling.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Concurrent crawler and race analysis. Connect the result to the module's wider engineering objective: Build a concurrent crawler with rate limits, cancellation, race-detector checks and a reproducible profile report.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
A Tour of Go; Go memory model; Go diagnostics and pprof documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 4: FFI and LSM storage

### Module 4 — Day 1: C ABI and foreign-function boundaries

**Learning outcomes**
- Explain the central ideas in c abi and foreign-function boundaries and relate them to ffi and lsm storage.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: C ABI and foreign-function boundaries. Connect the result to the module's wider engineering objective: Explain ABI, symbol naming, data layout and why language-level types do not automatically share a safe binary representation.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
SQLite architecture notes; RocksDB documentation; Rustonomicon FFI chapter; C language reference. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 4 — Day 2: Ownership and errors across FFI

**Learning outcomes**
- Explain the central ideas in ownership and errors across ffi and relate them to ffi and lsm storage.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Ownership and errors across FFI. Connect the result to the module's wider engineering objective: Design explicit ownership, lifetime and error contracts at a C ABI boundary; test invalid inputs and cleanup paths.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
SQLite architecture notes; RocksDB documentation; Rustonomicon FFI chapter; C language reference. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 4 — Day 3: Memtables and sorted-string tables

**Learning outcomes**
- Explain the central ideas in memtables and sorted-string tables and relate them to ffi and lsm storage.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Memtables and sorted-string tables. Connect the result to the module's wider engineering objective: Trace writes through a memtable and immutable SSTable; explain sorted keys, indexes and lookup paths.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
SQLite architecture notes; RocksDB documentation; Rustonomicon FFI chapter; C language reference. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 4 — Day 4: Compaction and write amplification

**Learning outcomes**
- Explain the central ideas in compaction and write amplification and relate them to ffi and lsm storage.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Compaction and write amplification. Connect the result to the module's wider engineering objective: Compare compaction strategies and calculate write amplification from a simple workload; identify read/write trade-offs.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
SQLite architecture notes; RocksDB documentation; Rustonomicon FFI chapter; C language reference. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 4 — Day 5: Integrated key-value store

**Learning outcomes**
- Explain the central ideas in integrated key-value store and relate them to ffi and lsm storage.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Integrated key-value store. Connect the result to the module's wider engineering objective: Prototype a key-value store with tests, a shared interface and a written FFI safety review.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
SQLite architecture notes; RocksDB documentation; Rustonomicon FFI chapter; C language reference. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 5: Unified systems benchmark

### Module 5 — Day 1: Questions, hypotheses and workload design

**Learning outcomes**
- Explain the central ideas in questions, hypotheses and workload design and relate them to unified systems benchmark.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Questions, hypotheses and workload design. Connect the result to the module's wider engineering objective: Turn a performance claim into a falsifiable question; define throughput, latency percentiles and resource metrics.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google Benchmark user guide; Linux perf documentation; Brendan Gregg performance methodology. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 5 — Day 2: Warm-up, repetitions and controls

**Learning outcomes**
- Explain the central ideas in warm-up, repetitions and controls and relate them to unified systems benchmark.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Warm-up, repetitions and controls. Connect the result to the module's wider engineering objective: Design warm-up, repeated trials, controlled environment and workload distributions; identify confounders.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google Benchmark user guide; Linux perf documentation; Brendan Gregg performance methodology. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 5 — Day 3: CPU, memory and I/O profiling

**Learning outcomes**
- Explain the central ideas in cpu, memory and i/o profiling and relate them to unified systems benchmark.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: CPU, memory and I/O profiling. Connect the result to the module's wider engineering objective: Collect CPU, heap, allocation, IPC and memory-pressure evidence; choose tools that match the question.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google Benchmark user guide; Linux perf documentation; Brendan Gregg performance methodology. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 5 — Day 4: Comparative experiment analysis

**Learning outcomes**
- Explain the central ideas in comparative experiment analysis and relate them to unified systems benchmark.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Comparative experiment analysis. Connect the result to the module's wider engineering objective: Compare distributions and effect sizes; explain variance, outliers and why one best run is not a conclusion.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google Benchmark user guide; Linux perf documentation; Brendan Gregg performance methodology. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 5 — Day 5: Reproducible benchmark dossier

**Learning outcomes**
- Explain the central ideas in reproducible benchmark dossier and relate them to unified systems benchmark.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Reproducible benchmark dossier. Connect the result to the module's wider engineering objective: Publish a reproducible benchmark harness, environment manifest, results and limitations.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google Benchmark user guide; Linux perf documentation; Brendan Gregg performance methodology. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 6: Tensor memory and autograd

### Module 6 — Day 1: Tensor shapes, strides and layouts

**Learning outcomes**
- Explain the central ideas in tensor shapes, strides and layouts and relate them to tensor memory and autograd.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Tensor shapes, strides and layouts. Connect the result to the module's wider engineering objective: Calculate tensor element counts, strides and offsets; distinguish logical shape from physical layout.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
NumPy documentation; Dive into Deep Learning; PyTorch autograd mechanics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 6 — Day 2: Broadcasting and vectorization

**Learning outcomes**
- Explain the central ideas in broadcasting and vectorization and relate them to tensor memory and autograd.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Broadcasting and vectorization. Connect the result to the module's wider engineering objective: Apply broadcasting rules and vectorized operations; predict valid and invalid shape combinations.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
NumPy documentation; Dive into Deep Learning; PyTorch autograd mechanics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 6 — Day 3: Computational graphs and chain rule

**Learning outcomes**
- Explain the central ideas in computational graphs and chain rule and relate them to tensor memory and autograd.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Computational graphs and chain rule. Connect the result to the module's wider engineering objective: Construct a computational graph and derive gradients for elementary operations using the chain rule.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
NumPy documentation; Dive into Deep Learning; PyTorch autograd mechanics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 6 — Day 4: Reverse-mode differentiation

**Learning outcomes**
- Explain the central ideas in reverse-mode differentiation and relate them to tensor memory and autograd.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Reverse-mode differentiation. Connect the result to the module's wider engineering objective: Implement reverse-mode gradient accumulation; explain why shared graph nodes accumulate contributions.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
NumPy documentation; Dive into Deep Learning; PyTorch autograd mechanics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 6 — Day 5: Gradient checking and MLP

**Learning outcomes**
- Explain the central ideas in gradient checking and mlp and relate them to tensor memory and autograd.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Gradient checking and MLP. Connect the result to the module's wider engineering objective: Implement a small NumPy MLP and compare analytical gradients against finite differences.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
NumPy documentation; Dive into Deep Learning; PyTorch autograd mechanics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 7: PyTorch and data curation

### Module 7 — Day 1: Tensors, datasets and data loaders

**Learning outcomes**
- Explain the central ideas in tensors, datasets and data loaders and relate them to pytorch and data curation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Tensors, datasets and data loaders. Connect the result to the module's wider engineering objective: Represent a dataset with tensors, Dataset and DataLoader; inspect batching, shuffling and splits.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PyTorch tutorials; Hugging Face dataset documentation; Google Research MinHash literature. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 7 — Day 2: Training loop and autograd

**Learning outcomes**
- Explain the central ideas in training loop and autograd and relate them to pytorch and data curation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Training loop and autograd. Connect the result to the module's wider engineering objective: Write a training loop with forward pass, loss, backward pass, optimizer step and validation.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PyTorch tutorials; Hugging Face dataset documentation; Google Research MinHash literature. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 7 — Day 3: Data provenance and dataset cards

**Learning outcomes**
- Explain the central ideas in data provenance and dataset cards and relate them to pytorch and data curation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Data provenance and dataset cards. Connect the result to the module's wider engineering objective: Record source, licence, collection date, personal-data risks and transformations in a dataset card.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PyTorch tutorials; Hugging Face dataset documentation; Google Research MinHash literature. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 7 — Day 4: MinHash and near-duplicate detection

**Learning outcomes**
- Explain the central ideas in minhash and near-duplicate detection and relate them to pytorch and data curation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: MinHash and near-duplicate detection. Connect the result to the module's wider engineering objective: Explain shingling, Jaccard similarity and MinHash; deduplicate a small corpus and measure false positives.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PyTorch tutorials; Hugging Face dataset documentation; Google Research MinHash literature. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 7 — Day 5: Reproducible training experiment

**Learning outcomes**
- Explain the central ideas in reproducible training experiment and relate them to pytorch and data curation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Reproducible training experiment. Connect the result to the module's wider engineering objective: Run a small PyTorch experiment with fixed seeds, validation metrics, provenance and training curves.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PyTorch tutorials; Hugging Face dataset documentation; Google Research MinHash literature. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 8: Attention and parameter-efficient tuning

### Module 8 — Day 1: Token embeddings and Q/K/V

**Learning outcomes**
- Explain the central ideas in token embeddings and q/k/v and relate them to attention and parameter-efficient tuning.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Token embeddings and Q/K/V. Connect the result to the module's wider engineering objective: Trace token IDs, embeddings and tensor dimensions through a transformer attention block.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
The Illustrated Transformer; original LoRA paper; Hugging Face PEFT and bitsandbytes docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 8 — Day 2: Scaled dot-product attention

**Learning outcomes**
- Explain the central ideas in scaled dot-product attention and relate them to attention and parameter-efficient tuning.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Scaled dot-product attention. Connect the result to the module's wider engineering objective: Calculate scaled dot-product attention on a tiny numeric example; explain masking and softmax.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
The Illustrated Transformer; original LoRA paper; Hugging Face PEFT and bitsandbytes docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 8 — Day 3: Frozen weights and LoRA

**Learning outcomes**
- Explain the central ideas in frozen weights and lora and relate them to attention and parameter-efficient tuning.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Frozen weights and LoRA. Connect the result to the module's wider engineering objective: Derive the low-rank update idea behind LoRA and compare frozen base weights with trainable adapters.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
The Illustrated Transformer; original LoRA paper; Hugging Face PEFT and bitsandbytes docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 8 — Day 4: Quantization and QLoRA constraints

**Learning outcomes**
- Explain the central ideas in quantization and qlora constraints and relate them to attention and parameter-efficient tuning.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Quantization and QLoRA constraints. Connect the result to the module's wider engineering objective: Explain quantization levels, NF4 and double quantization conceptually; estimate memory needs before selecting hardware.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
The Illustrated Transformer; original LoRA paper; Hugging Face PEFT and bitsandbytes docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 8 — Day 5: Toy adapter experiment

**Learning outcomes**
- Explain the central ideas in toy adapter experiment and relate them to attention and parameter-efficient tuning.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Toy adapter experiment. Connect the result to the module's wider engineering objective: Run a toy-matrix LoRA demonstration or small-model adapter experiment and document compute limits.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
The Illustrated Transformer; original LoRA paper; Hugging Face PEFT and bitsandbytes docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 9: Preference optimization

### Module 9 — Day 1: Preference data and alignment pipeline

**Learning outcomes**
- Explain the central ideas in preference data and alignment pipeline and relate them to preference optimization.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Preference data and alignment pipeline. Connect the result to the module's wider engineering objective: Map the supervised fine-tuning, reward modelling and preference-optimization stages; identify data dependencies.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Direct Preference Optimization paper; InstructGPT paper; Hugging Face TRL documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 9 — Day 2: Reward models and preference pairs

**Learning outcomes**
- Explain the central ideas in reward models and preference pairs and relate them to preference optimization.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Reward models and preference pairs. Connect the result to the module's wider engineering objective: Inspect chosen/rejected response pairs; assess ambiguity, annotator disagreement and reward hacking risks.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Direct Preference Optimization paper; InstructGPT paper; Hugging Face TRL documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 9 — Day 3: DPO objective intuition

**Learning outcomes**
- Explain the central ideas in dpo objective intuition and relate them to preference optimization.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: DPO objective intuition. Connect the result to the module's wider engineering objective: Derive the high-level DPO objective and explain the role of policy/reference log probabilities and preference margins.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Direct Preference Optimization paper; InstructGPT paper; Hugging Face TRL documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 9 — Day 4: Simulation and evaluation

**Learning outcomes**
- Explain the central ideas in simulation and evaluation and relate them to preference optimization.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Simulation and evaluation. Connect the result to the module's wider engineering objective: Implement a small mathematical simulation of preference updates; compare outcomes under controlled synthetic data.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Direct Preference Optimization paper; InstructGPT paper; Hugging Face TRL documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 9 — Day 5: Safety, bias and failure analysis

**Learning outcomes**
- Explain the central ideas in safety, bias and failure analysis and relate them to preference optimization.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Safety, bias and failure analysis. Connect the result to the module's wider engineering objective: Write a dataset card, evaluation plan and failure analysis covering bias, safety and over-optimization.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Direct Preference Optimization paper; InstructGPT paper; Hugging Face TRL documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 10: RAG and model serving

### Module 10 — Day 1: Corpus preparation and chunking

**Learning outcomes**
- Explain the central ideas in corpus preparation and chunking and relate them to rag and model serving.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Corpus preparation and chunking. Connect the result to the module's wider engineering objective: Design a document ingestion pipeline with provenance, chunk boundaries and metadata; compare chunk-size trade-offs.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Sentence Transformers documentation; pgvector or FAISS docs; vLLM documentation; OWASP LLM Top 10. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 10 — Day 2: Embeddings and retrieval evaluation

**Learning outcomes**
- Explain the central ideas in embeddings and retrieval evaluation and relate them to rag and model serving.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Embeddings and retrieval evaluation. Connect the result to the module's wider engineering objective: Generate embeddings and evaluate retrieval with recall@k, precision@k and a labelled query set.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Sentence Transformers documentation; pgvector or FAISS docs; vLLM documentation; OWASP LLM Top 10. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 10 — Day 3: Reranking and vector indexes

**Learning outcomes**
- Explain the central ideas in reranking and vector indexes and relate them to rag and model serving.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Reranking and vector indexes. Connect the result to the module's wider engineering objective: Compare cross-encoder reranking with vector retrieval; explain HNSW and IVF-PQ at a conceptual level.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Sentence Transformers documentation; pgvector or FAISS docs; vLLM documentation; OWASP LLM Top 10. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 10 — Day 4: Grounded generation and tool loops

**Learning outcomes**
- Explain the central ideas in grounded generation and tool loops and relate them to rag and model serving.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Grounded generation and tool loops. Connect the result to the module's wider engineering objective: Build a retrieval-augmented answer flow with source attribution, abstention and a controlled tool loop.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Sentence Transformers documentation; pgvector or FAISS docs; vLLM documentation; OWASP LLM Top 10. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 10 — Day 5: Serving, guardrails and drift

**Learning outcomes**
- Explain the central ideas in serving, guardrails and drift and relate them to rag and model serving.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Serving, guardrails and drift. Connect the result to the module's wider engineering objective: Profile latency and quality; document guardrails, prompt-injection risks, monitoring and model/data drift.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Sentence Transformers documentation; pgvector or FAISS docs; vLLM documentation; OWASP LLM Top 10. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 11: Threat modeling and secure SDLC

### Module 11 — Day 1: Assets, trust boundaries and attack surfaces

**Learning outcomes**
- Explain the central ideas in assets, trust boundaries and attack surfaces and relate them to threat modeling and secure sdlc.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Assets, trust boundaries and attack surfaces. Connect the result to the module's wider engineering objective: Inventory assets, actors, trust boundaries and entry points for a small web service.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP ASVS and SAMM; STRIDE references; Semgrep, Trivy and GitHub Actions documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 11 — Day 2: STRIDE threat modelling

**Learning outcomes**
- Explain the central ideas in stride threat modelling and relate them to threat modeling and secure sdlc.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: STRIDE threat modelling. Connect the result to the module's wider engineering objective: Apply STRIDE to identify spoofing, tampering, repudiation, information disclosure, denial of service and privilege escalation.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP ASVS and SAMM; STRIDE references; Semgrep, Trivy and GitHub Actions documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 11 — Day 3: SAST, dependency and SBOM checks

**Learning outcomes**
- Explain the central ideas in sast, dependency and sbom checks and relate them to threat modeling and secure sdlc.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: SAST, dependency and SBOM checks. Connect the result to the module's wider engineering objective: Add static analysis, dependency scanning and SBOM generation to a GitHub Actions pipeline.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP ASVS and SAMM; STRIDE references; Semgrep, Trivy and GitHub Actions documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 11 — Day 4: DAST and signed artefacts

**Learning outcomes**
- Explain the central ideas in dast and signed artefacts and relate them to threat modeling and secure sdlc.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: DAST and signed artefacts. Connect the result to the module's wider engineering objective: Run dynamic testing only against an owned lab; verify signatures and provenance of release artefacts.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP ASVS and SAMM; STRIDE references; Semgrep, Trivy and GitHub Actions documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 11 — Day 5: Remediation and secure release gate

**Learning outcomes**
- Explain the central ideas in remediation and secure release gate and relate them to threat modeling and secure sdlc.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Remediation and secure release gate. Connect the result to the module's wider engineering objective: Prioritise findings by exploitability and impact; produce remediation evidence and a release decision.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP ASVS and SAMM; STRIDE references; Semgrep, Trivy and GitHub Actions documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 12: Linux and Kubernetes hardening

### Module 12 — Day 1: Linux processes, namespaces and cgroups

**Learning outcomes**
- Explain the central ideas in linux processes, namespaces and cgroups and relate them to linux and kubernetes hardening.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Linux processes, namespaces and cgroups. Connect the result to the module's wider engineering objective: Explain process isolation, namespaces and cgroups; inspect resource limits in a local container.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Linux kernel docs; Kubernetes security concepts; Kubernetes RBAC and Pod Security documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 12 — Day 2: Capabilities, seccomp and AppArmor

**Learning outcomes**
- Explain the central ideas in capabilities, seccomp and apparmor and relate them to linux and kubernetes hardening.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Capabilities, seccomp and AppArmor. Connect the result to the module's wider engineering objective: Compare Linux capabilities, seccomp filters and AppArmor profiles; apply least privilege in a lab.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Linux kernel docs; Kubernetes security concepts; Kubernetes RBAC and Pod Security documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 12 — Day 3: Kubernetes identity and RBAC

**Learning outcomes**
- Explain the central ideas in kubernetes identity and rbac and relate them to linux and kubernetes hardening.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Kubernetes identity and RBAC. Connect the result to the module's wider engineering objective: Model Kubernetes service accounts, roles and role bindings; remove unnecessary permissions.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Linux kernel docs; Kubernetes security concepts; Kubernetes RBAC and Pod Security documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 12 — Day 4: Pod Security and network policy

**Learning outcomes**
- Explain the central ideas in pod security and network policy and relate them to linux and kubernetes hardening.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Pod Security and network policy. Connect the result to the module's wider engineering objective: Apply Pod Security Standards and network policies; reason about ingress, egress and default-deny posture.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Linux kernel docs; Kubernetes security concepts; Kubernetes RBAC and Pod Security documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 12 — Day 5: Negative tests and hardening review

**Learning outcomes**
- Explain the central ideas in negative tests and hardening review and relate them to linux and kubernetes hardening.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Negative tests and hardening review. Connect the result to the module's wider engineering objective: Run negative tests proving prohibited actions fail; record manifests, assumptions and rollback steps.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Linux kernel docs; Kubernetes security concepts; Kubernetes RBAC and Pod Security documentation. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 13: Cryptography and zero trust

### Module 13 — Day 1: Security properties and TLS

**Learning outcomes**
- Explain the central ideas in security properties and tls and relate them to cryptography and zero trust.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Security properties and TLS. Connect the result to the module's wider engineering objective: Distinguish confidentiality, integrity, authenticity and availability; map TLS to the threats it addresses.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP Cryptographic Storage Cheat Sheet; OpenSSL docs; NIST cryptographic guidance. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 13 — Day 2: Public-key roles and certificates

**Learning outcomes**
- Explain the central ideas in public-key roles and certificates and relate them to cryptography and zero trust.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Public-key roles and certificates. Connect the result to the module's wider engineering objective: Explain public/private key roles, certificate chains, signatures and certificate validation.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP Cryptographic Storage Cheat Sheet; OpenSSL docs; NIST cryptographic guidance. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 13 — Day 3: AES-GCM and authenticated encryption

**Learning outcomes**
- Explain the central ideas in aes-gcm and authenticated encryption and relate them to cryptography and zero trust.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: AES-GCM and authenticated encryption. Connect the result to the module's wider engineering objective: Use a maintained library for AES-GCM; understand nonce uniqueness, authentication tags and key handling.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP Cryptographic Storage Cheat Sheet; OpenSSL docs; NIST cryptographic guidance. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 13 — Day 4: mTLS identity and rotation

**Learning outcomes**
- Explain the central ideas in mtls identity and rotation and relate them to cryptography and zero trust.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: mTLS identity and rotation. Connect the result to the module's wider engineering objective: Configure mutual TLS in an isolated lab; rotate certificates and test expiry and trust failures.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP Cryptographic Storage Cheat Sheet; OpenSSL docs; NIST cryptographic guidance. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 13 — Day 5: Zero-trust service design

**Learning outcomes**
- Explain the central ideas in zero-trust service design and relate them to cryptography and zero trust.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Zero-trust service design. Connect the result to the module's wider engineering objective: Design identity-aware service access and document trust assumptions, lifecycle and security tests.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
OWASP Cryptographic Storage Cheat Sheet; OpenSSL docs; NIST cryptographic guidance. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 14: SLI, SLO and observability

### Module 14 — Day 1: Service indicators and objectives

**Learning outcomes**
- Explain the central ideas in service indicators and objectives and relate them to sli, slo and observability.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Service indicators and objectives. Connect the result to the module's wider engineering objective: Define user-centred SLIs for availability and latency; specify numerator, denominator and measurement window.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE Workbook; Prometheus documentation; OpenTelemetry docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 14 — Day 2: Error budgets and alert design

**Learning outcomes**
- Explain the central ideas in error budgets and alert design and relate them to sli, slo and observability.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Error budgets and alert design. Connect the result to the module's wider engineering objective: Calculate an error budget and design alerts that signal actionable user impact rather than noise.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE Workbook; Prometheus documentation; OpenTelemetry docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 14 — Day 3: Metrics and Prometheus

**Learning outcomes**
- Explain the central ideas in metrics and prometheus and relate them to sli, slo and observability.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Metrics and Prometheus. Connect the result to the module's wider engineering objective: Instrument a demo service with counters, gauges and histograms; query metrics in Prometheus.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE Workbook; Prometheus documentation; OpenTelemetry docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 14 — Day 4: Tracing and OpenTelemetry

**Learning outcomes**
- Explain the central ideas in tracing and opentelemetry and relate them to sli, slo and observability.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Tracing and OpenTelemetry. Connect the result to the module's wider engineering objective: Trace a request across services with OpenTelemetry; connect traces, logs and metrics using correlation context.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE Workbook; Prometheus documentation; OpenTelemetry docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 14 — Day 5: Dashboard and SLO review

**Learning outcomes**
- Explain the central ideas in dashboard and slo review and relate them to sli, slo and observability.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Dashboard and SLO review. Connect the result to the module's wider engineering objective: Build a dashboard, set an SLO and explain alert thresholds, data gaps and operational ownership.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE Workbook; Prometheus documentation; OpenTelemetry docs. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 15: Resilience and incident response

### Module 15 — Day 1: Failure modes and dependency mapping

**Learning outcomes**
- Explain the central ideas in failure modes and dependency mapping and relate them to resilience and incident response.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Failure modes and dependency mapping. Connect the result to the module's wider engineering objective: Map critical dependencies and failure domains; identify single points of failure and cascading risk.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE book; resilience engineering patterns; Chaos Engineering principles. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 15 — Day 2: Retries, jitter and circuit breakers

**Learning outcomes**
- Explain the central ideas in retries, jitter and circuit breakers and relate them to resilience and incident response.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Retries, jitter and circuit breakers. Connect the result to the module's wider engineering objective: Implement bounded retries with exponential backoff and jitter; explain retry storms and idempotency.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE book; resilience engineering patterns; Chaos Engineering principles. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 15 — Day 3: Load shedding and graceful degradation

**Learning outcomes**
- Explain the central ideas in load shedding and graceful degradation and relate them to resilience and incident response.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Load shedding and graceful degradation. Connect the result to the module's wider engineering objective: Apply timeouts, circuit breakers, bulkheads and load shedding; preserve core user journeys under stress.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE book; resilience engineering patterns; Chaos Engineering principles. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 15 — Day 4: Controlled fault injection

**Learning outcomes**
- Explain the central ideas in controlled fault injection and relate them to resilience and incident response.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Controlled fault injection. Connect the result to the module's wider engineering objective: Inject controlled faults in a local isolated environment; measure recovery and verify rollback procedures.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE book; resilience engineering patterns; Chaos Engineering principles. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 15 — Day 5: Incident response and postmortem

**Learning outcomes**
- Explain the central ideas in incident response and postmortem and relate them to resilience and incident response.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Incident response and postmortem. Connect the result to the module's wider engineering objective: Write an incident timeline and blameless postmortem with impact, root causes, actions and owners.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Google SRE book; resilience engineering patterns; Chaos Engineering principles. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 16: Capacity estimation

### Module 16 — Day 1: Workload assumptions and QPS

**Learning outcomes**
- Explain the central ideas in workload assumptions and qps and relate them to capacity estimation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Workload assumptions and QPS. Connect the result to the module's wider engineering objective: Convert user activity assumptions into average and peak requests per second; state concurrency and burst assumptions.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
AWS Well-Architected reliability/performance pillars; Google SRE capacity planning; cloud provider pricing calculators. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 16 — Day 2: Storage and retention growth

**Learning outcomes**
- Explain the central ideas in storage and retention growth and relate them to capacity estimation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Storage and retention growth. Connect the result to the module's wider engineering objective: Estimate data generated per user, indexes, replication overhead and retention growth.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
AWS Well-Architected reliability/performance pillars; Google SRE capacity planning; cloud provider pricing calculators. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 16 — Day 3: Bandwidth, I/O and memory models

**Learning outcomes**
- Explain the central ideas in bandwidth, i/o and memory models and relate them to capacity estimation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Bandwidth, I/O and memory models. Connect the result to the module's wider engineering objective: Estimate bandwidth, disk I/O, RAM and VRAM from explicit workloads; separate theoretical from measured capacity.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
AWS Well-Architected reliability/performance pillars; Google SRE capacity planning; cloud provider pricing calculators. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 16 — Day 4: Bottlenecks and sensitivity analysis

**Learning outcomes**
- Explain the central ideas in bottlenecks and sensitivity analysis and relate them to capacity estimation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Bottlenecks and sensitivity analysis. Connect the result to the module's wider engineering objective: Identify bottlenecks with sensitivity analysis; model uncertainty and headroom rather than a single magic number.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
AWS Well-Architected reliability/performance pillars; Google SRE capacity planning; cloud provider pricing calculators. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 16 — Day 5: 100M-user scenario workbook

**Learning outcomes**
- Explain the central ideas in 100m-user scenario workbook and relate them to capacity estimation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: 100M-user scenario workbook. Connect the result to the module's wider engineering objective: Build a capacity workbook for a hypothetical 100M-DAU service and defend assumptions and ranges.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
AWS Well-Architected reliability/performance pillars; Google SRE capacity planning; cloud provider pricing calculators. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 17: Caching and hot-key mitigation

### Module 17 — Day 1: Cache patterns and consistency

**Learning outcomes**
- Explain the central ideas in cache patterns and consistency and relate them to caching and hot-key mitigation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Cache patterns and consistency. Connect the result to the module's wider engineering objective: Compare cache-aside, read-through, write-through and write-back; define consistency expectations.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Redis documentation; caching design patterns; distributed systems texts. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 17 — Day 2: TTL and invalidation

**Learning outcomes**
- Explain the central ideas in ttl and invalidation and relate them to caching and hot-key mitigation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: TTL and invalidation. Connect the result to the module's wider engineering objective: Design TTL and invalidation rules; analyse stale reads and cache/database divergence.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Redis documentation; caching design patterns; distributed systems texts. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 17 — Day 3: Thundering herd and stampede control

**Learning outcomes**
- Explain the central ideas in thundering herd and stampede control and relate them to caching and hot-key mitigation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Thundering herd and stampede control. Connect the result to the module's wider engineering objective: Simulate a cache stampede and apply request coalescing, jittered expiry and stale-while-revalidate.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Redis documentation; caching design patterns; distributed systems texts. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 17 — Day 4: Consistent hashing and hot partitions

**Learning outcomes**
- Explain the central ideas in consistent hashing and hot partitions and relate them to caching and hot-key mitigation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Consistent hashing and hot partitions. Connect the result to the module's wider engineering objective: Explain consistent hashing, virtual nodes and hot-key detection; distinguish balanced nodes from balanced keys.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Redis documentation; caching design patterns; distributed systems texts. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 17 — Day 5: Load-test mitigation strategies

**Learning outcomes**
- Explain the central ideas in load-test mitigation strategies and relate them to caching and hot-key mitigation.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Load-test mitigation strategies. Connect the result to the module's wider engineering objective: Load-test alternative mitigations and report hit rate, tail latency, freshness and failure behaviour.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Redis documentation; caching design patterns; distributed systems texts. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 18: Sharding and transactions

### Module 18 — Day 1: Partition keys and data locality

**Learning outcomes**
- Explain the central ideas in partition keys and data locality and relate them to sharding and transactions.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Partition keys and data locality. Connect the result to the module's wider engineering objective: Choose partition keys from access patterns; compare range and hash partitioning and explain locality trade-offs.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PostgreSQL partitioning documentation; distributed transaction references; Jepsen analyses. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 18 — Day 2: Rebalancing and hot shards

**Learning outcomes**
- Explain the central ideas in rebalancing and hot shards and relate them to sharding and transactions.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Rebalancing and hot shards. Connect the result to the module's wider engineering objective: Model shard skew, hot partitions and rebalancing; estimate data movement and operational risk.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PostgreSQL partitioning documentation; distributed transaction references; Jepsen analyses. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 18 — Day 3: Two-phase commit

**Learning outcomes**
- Explain the central ideas in two-phase commit and relate them to sharding and transactions.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Two-phase commit. Connect the result to the module's wider engineering objective: Trace prepare and commit phases in two-phase commit; identify blocking and failure states.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PostgreSQL partitioning documentation; distributed transaction references; Jepsen analyses. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 18 — Day 4: Coordinator failure and recovery

**Learning outcomes**
- Explain the central ideas in coordinator failure and recovery and relate them to sharding and transactions.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Coordinator failure and recovery. Connect the result to the module's wider engineering objective: Analyse coordinator loss, participant timeouts and recovery logs; compare alternatives and consistency trade-offs.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PostgreSQL partitioning documentation; distributed transaction references; Jepsen analyses. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 18 — Day 5: Sharded ledger design

**Learning outcomes**
- Explain the central ideas in sharded ledger design and relate them to sharding and transactions.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Sharded ledger design. Connect the result to the module's wider engineering objective: Design a sharded ledger with sequence diagrams, invariants, failure matrix and consistency analysis.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
PostgreSQL partitioning documentation; distributed transaction references; Jepsen analyses. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 19: Kafka topology and idempotency

### Module 19 — Day 1: Topics, partitions and ordering

**Learning outcomes**
- Explain the central ideas in topics, partitions and ordering and relate them to kafka topology and idempotency.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Topics, partitions and ordering. Connect the result to the module's wider engineering objective: Design topics, partition keys and replication assumptions; explain ordering within a partition.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Apache Kafka documentation; Kafka design and delivery semantics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 19 — Day 2: Consumer groups and offsets

**Learning outcomes**
- Explain the central ideas in consumer groups and offsets and relate them to kafka topology and idempotency.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Consumer groups and offsets. Connect the result to the module's wider engineering objective: Trace consumer-group assignment, offset commits and rebalances; avoid committing before durable processing.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Apache Kafka documentation; Kafka design and delivery semantics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 19 — Day 3: Delivery semantics and replay

**Learning outcomes**
- Explain the central ideas in delivery semantics and replay and relate them to kafka topology and idempotency.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Delivery semantics and replay. Connect the result to the module's wider engineering objective: Compare at-most-once, at-least-once and exactly-once claims; understand replay and duplicate delivery.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Apache Kafka documentation; Kafka design and delivery semantics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 19 — Day 4: Idempotent event processing

**Learning outcomes**
- Explain the central ideas in idempotent event processing and relate them to kafka topology and idempotency.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Idempotent event processing. Connect the result to the module's wider engineering objective: Implement an idempotent consumer using event IDs and durable deduplication; test duplicate and out-of-order events.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Apache Kafka documentation; Kafka design and delivery semantics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 19 — Day 5: Event-ledger operational runbook

**Learning outcomes**
- Explain the central ideas in event-ledger operational runbook and relate them to kafka topology and idempotency.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Event-ledger operational runbook. Connect the result to the module's wider engineering objective: Document topology, retention, failure recovery, lag monitoring and operational procedures.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Apache Kafka documentation; Kafka design and delivery semantics. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Module 20: Architecture catalog and ADR defense

### Module 20 — Day 1: Architecture trade-offs and quality attributes

**Learning outcomes**
- Explain the central ideas in architecture trade-offs and quality attributes and relate them to architecture catalog and adr defense.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Architecture trade-offs and quality attributes. Connect the result to the module's wider engineering objective: Compare availability, consistency, latency, cost, security and operability; frame design decisions as trade-offs.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Architecture Decision Records; Google Cloud Architecture Framework; AWS Well-Architected Framework. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 20 — Day 2: Messaging and video delivery designs

**Learning outcomes**
- Explain the central ideas in messaging and video delivery designs and relate them to architecture catalog and adr defense.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Messaging and video delivery designs. Connect the result to the module's wider engineering objective: Design messaging and video delivery systems; estimate traffic, storage, caching and failure domains.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Architecture Decision Records; Google Cloud Architecture Framework; AWS Well-Architected Framework. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 20 — Day 3: Clinical-data and telemetry networks

**Learning outcomes**
- Explain the central ideas in clinical-data and telemetry networks and relate them to architecture catalog and adr defense.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Clinical-data and telemetry networks. Connect the result to the module's wider engineering objective: Design privacy-conscious clinical-data exchange and telemetry ingestion; address provenance, access and retention.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Architecture Decision Records; Google Cloud Architecture Framework; AWS Well-Architected Framework. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 20 — Day 4: Ten architecture decision records

**Learning outcomes**
- Explain the central ideas in ten architecture decision records and relate them to architecture catalog and adr defense.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Ten architecture decision records. Connect the result to the module's wider engineering objective: Write ten concise ADRs with context, options, decision, consequences, risks and validation evidence.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Architecture Decision Records; Google Cloud Architecture Framework; AWS Well-Architected Framework. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

### Module 20 — Day 5: Technical defense and design binder

**Learning outcomes**
- Explain the central ideas in technical defense and design binder and relate them to architecture catalog and adr defense.
- Apply the ideas to a small, observable engineering problem.
- Defend a design choice using tests, measurements or a reasoned written argument.

**Lesson and worked example**
Begin with the problem this topic solves. Define each important term before using it. Draw the data/control flow and identify assumptions, inputs, outputs and failure cases. Work through one small example by hand, then reproduce it in code or a diagram. For this day, focus specifically on: Technical defense and design binder. Connect the result to the module's wider engineering objective: Assemble architecture diagrams, threat models, capacity assumptions and a technical defense of design choices.

**Guided studio**
1. Create a minimal example that isolates the concept.
2. Run it with a normal input and at least two edge cases.
3. Observe behaviour with an appropriate test, debugger, profiler or trace.
4. Change one assumption and record how the result changes.
5. Explain one failure mode and how you would detect it.

**Independent practice**
- Complete one implementation or worked calculation without copying the guided example.
- Add at least three tests, including a boundary or failure case.
- Write a short comparison of two possible approaches, including their trade-offs.

**Knowledge check**
1. Define the principal concept in your own words.
2. What assumption would make the example fail?
3. Which test or measurement would provide the strongest evidence that your solution works?
4. What is one limitation that should be disclosed to a reviewer?

**Homework and evidence**
Submit the day's code/notebook/diagram, test output, a 150–250 word explanation, and a brief note on limitations. Use version control and include exact run instructions. Evidence must be reproducible; do not invent benchmark results or claim production readiness.

**Suggested open resources**
Architecture Decision Records; Google Cloud Architecture Framework; AWS Well-Architected Framework. Check the resource's current licence and access terms before redistribution; use official documentation where possible.

---

## Year 6 portfolio assessment

Submit four cumulative portfolios: (T601) C++/Rust/Go systems and storage benchmark; (T602) tensor, model-adaptation and evaluated RAG experiments; (T603) secure SDLC, hardening, cryptography and SRE dossier; (T604) capacity, caching, sharding, Kafka and architecture decision binder. Each portfolio must include source, reproducible steps, tests, results, assumptions, limitations and a short technical reflection. GPU-heavy training is optional and must not incur costs without approval.
