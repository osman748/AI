# Year 3 Classroom Workbook — Operating Systems, Deep Networks & Distributed Fabrics

**Source alignment:** Semester 5 covers kernel internals, scheduling, memory management, deadlocks, sockets, TCP and Wireshark. Semester 6 covers crawling, inverted indexes, TF-IDF, neural ranking, Go concurrency and Raft. This 20-day workbook expands those themes into teachable lessons; it does not imply every topic is taught in one day at mastery level.

**Suggested daily 75-minute class:** 10-minute retrieval quiz; 20-minute explanation; 15-minute worked example; 20-minute guided practical; 10-minute independent exit task. For the user's one-hour study schedule, split the practical over two days where necessary.

## Day 1: Kernel/user boundary and system calls

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Modern CPUs enforce privilege levels. User programs cannot directly execute privileged kernel operations; they request services through system calls. On x86, Ring 0 is the most privileged ring, but operating systems and architectures may use privilege mechanisms differently. A syscall changes execution context under hardware/OS control; it is not an ordinary function call.

### Worked example
A POSIX `read(fd, buf, n)` call asks the kernel to validate the descriptor and buffer, access the underlying object and return bytes or an error. The C library wrapper may arrange the architecture-specific syscall instruction.

### Guided classroom practical
Trace `open → read → write → close`. Mark which work occurs in user space and which requires kernel authority. On Linux, inspect `strace ./program` if available.

### Independent exercise
Why is a system call a security boundary? Name two validations the kernel must perform.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 2: Virtual memory, MMU and page tables

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A process uses virtual addresses. The MMU translates virtual pages to physical frames using page tables; a TLB caches recent translations. Page permissions control read/write/execute access. A page fault occurs when translation or permissions require OS handling; not every page fault is an error.

### Worked example
With 4 KiB pages, virtual address 0x12345 has page number 0x12 and offset 0x345. The page table maps page 0x12 to a physical frame; combine that frame base with offset 0x345.

### Guided classroom practical
Translate three addresses using a toy page table. Inspect `/proc/<pid>/maps` on Linux and identify executable, heap, stack and mapped regions.

### Independent exercise
Separate virtual page number, offset, physical frame and page-fault cause.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 3: Processes, threads and schedulers

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A process provides an address-space and resource container. Threads share much of a process's address space but have their own execution state and stacks. Schedulers trade off throughput, latency, fairness and responsiveness; context switching has overhead.

### Worked example
For round-robin with quantum 4 ms, jobs A=7 ms and B=5 ms: A runs 0–4, B 4–8, A 8–11, B 11–12. Completion times and waiting times follow from this schedule.

### Guided classroom practical
Simulate FCFS, shortest-job-first and round-robin on four jobs. Calculate waiting and turnaround time for each.

### Independent exercise
Which scheduler objective is improved or harmed by a shorter time quantum?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 4: Critical sections and synchronization

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A race condition occurs when outcome depends on interleaving. A critical section protects shared state. Mutexes provide mutual exclusion; semaphores manage permits/signals; condition variables allow waiting for predicates. Locks need clear ownership and lock-order rules.

### Worked example
A shared counter increment is read-modify-write: load, add, store. Two threads can both load 0 and both store 1, losing an increment. A mutex serializes the critical section.

### Guided classroom practical
Write pseudocode for a thread-safe counter. Add a producer-consumer queue using a mutex and condition variable or Go channel.

### Independent exercise
State the protected invariant and explain how the lock establishes it.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 5: Deadlocks and Banker's Algorithm

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Deadlock requires mutual exclusion, hold-and-wait, no preemption and circular wait. Prevention breaks at least one condition; avoidance checks whether a proposed allocation leaves a safe sequence. Banker's Algorithm compares Need = Max − Allocation with Available.

### Worked example
Available=(3,3,2). If process P1 needs (1,2,2), it can finish; release its allocation to Available and continue searching for a safe sequence. A safe sequence is a proof of a completion ordering, not a prediction of runtime.

### Guided classroom practical
Given Allocation, Max and Available matrices, compute Need and perform the safety algorithm. Try one unsafe request and explain why it is denied.

### Independent exercise
Distinguish deadlock, unsafe state and starvation.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 6: Socket API and TCP server lifecycle

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A stream socket provides a reliable ordered byte stream, not message boundaries. A server commonly creates a socket, binds an address, listens and accepts connections. A client creates a socket and connects. Reads may return fewer bytes than requested.

### Worked example
Server flow: `socket → bind → listen → accept → recv/send → close`. Client: `socket → connect → send/recv → close`. `accept` returns a new connected socket; the listening socket remains available.

### Guided classroom practical
Build or pseudocode a localhost TCP echo service. Add explicit framing (newline or length prefix) so messages are delimited.

### Independent exercise
Why can one `recv` call return only part of a logical message?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 7: TCP handshake, sequence numbers and reliability

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
TCP establishes a connection with SYN, SYN-ACK and ACK. Sequence numbers identify byte positions; acknowledgements confirm received byte ranges. Retransmission and checksums support reliable delivery. Connection teardown uses FIN/ACK exchanges; resets abort.

### Worked example
If a sender transmits bytes 1000–1499, the next expected byte is 1500; an ACK of 1500 cumulatively acknowledges all bytes before 1500.

### Guided classroom practical
Annotate a packet trace with flags, sequence and acknowledgement numbers. Identify retransmission and explain likely cause without overclaiming.

### Independent exercise
What does a cumulative ACK of 1500 mean?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 8: Flow control and congestion control

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Receiver flow control advertises receive window (rwnd) to prevent receiver-buffer overflow. Congestion control uses congestion window (cwnd) to manage network load. Sender flight size is constrained by both, approximately min(rwnd,cwnd), subject to protocol details. Slow start grows cwnd rapidly; congestion avoidance grows more cautiously.

### Worked example
If rwnd=64 KiB and cwnd=24 KiB, the sender's effective window is limited by 24 KiB. If network congestion reduces cwnd to 8 KiB, the receiver's larger buffer does not authorize sending 64 KiB in flight.

### Guided classroom practical
Plot a toy cwnd timeline through slow start and loss response. Compare rwnd and cwnd at each step.

### Independent exercise
Explain why receiver flow control and congestion control solve different problems.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 9: Wireshark capture and stream analysis

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A packet capture records traffic visible at a capture point. Display filters select packets; following a TCP stream reconstructs the byte stream view. Captures can contain credentials or personal data, so capture only traffic you own or are authorized to inspect and sanitize before sharing.

### Worked example
Filters such as `tcp.port == 8080` or `dns` narrow a trace. `tcp.analysis.retransmission` can highlight suspected retransmissions; it is an analysis heuristic, not proof of root cause.

### Guided classroom practical
Capture localhost echo traffic, filter by port, inspect handshake and follow the stream. Remove sensitive payloads before submission.

### Independent exercise
What can a packet capture prove, and what can it not prove about application behavior?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 10: Layered troubleshooting and Packet Tracer

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Layered diagnosis tests progressively: link/interface, IP addressing, routing, transport reachability and application protocol. Packet Tracer can model network devices and packet flow; availability and licensing should be checked before making it a required lab.

### Worked example
If ping to gateway succeeds but DNS names fail, IP connectivity may be present while name resolution is broken. Test IP address, resolver configuration and DNS query separately.

### Guided classroom practical
Build a two-LAN topology in a simulator or draw it. Diagnose a deliberately wrong default gateway and a DNS failure.

### Independent exercise
Give the evidence for locating a fault at the network versus application layer.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 11: Crawler design and politeness

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A crawler maintains a URL frontier, fetches pages, parses links, canonicalizes URLs, deduplicates content and handles failures. It should respect robots directives, site terms, rate limits and crawl scope. Avoid overloading sites or accessing private/authenticated content.

### Worked example
A frontier queue holds normalized URLs. A visited set prevents repeat fetches. A per-host scheduler enforces a delay; retries use bounded exponential backoff.

### Guided classroom practical
Build an allowlist-only crawler for a local fixture site. Add host delay, maximum pages, robots handling and deduplication.

### Independent exercise
Why is per-host politeness necessary even if total request rate is low?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 12: Inverted indexes and tokenization

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
An inverted index maps each term to postings (document IDs, often with frequency and positions). Tokenization, case folding, punctuation handling and stop-word policy affect retrieval. Index compression reduces storage but adds decode cost.

### Worked example
Documents D1='red blue red', D2='blue green'. postings: red→(D1,2), blue→(D1,1),(D2,1), green→(D2,1).

### Guided classroom practical
Index five short documents. Support term lookup and AND query by intersecting sorted postings lists.

### Independent exercise
Explain how tokenization choices can change search results.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 13: TF-IDF and vector ranking

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
TF-IDF weights terms by within-document frequency and inverse corpus frequency. A common IDF form is log(N/df); smoothing variants differ. Cosine similarity normalizes vector length. TF-IDF is interpretable but does not understand semantic similarity.

### Worked example
With N=10 documents and df(term)=2, unsmoothed IDF=ln(10/2)=ln(5). A term appearing in many documents receives lower IDF than a rare term.

### Guided classroom practical
Compute TF-IDF for a tiny corpus by hand, then implement cosine ranking in Python. State the exact TF and IDF conventions used.

### Independent exercise
Why should an implementation document its IDF formula and smoothing?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 14: Search evaluation: precision, recall and ranking

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Precision measures the fraction of retrieved results that are relevant; recall measures the fraction of all relevant items retrieved. Precision@k evaluates top-k; MAP and nDCG assess ranked lists with different assumptions.

### Worked example
If 5 results are retrieved and 3 are relevant, precision=3/5. If 6 relevant documents exist in total, recall=3/6. nDCG rewards relevant items appearing earlier, with graded relevance possible.

### Guided classroom practical
Create a relevance-judgment set for ten queries and compute P@5, recall and a simple nDCG. Record limitations of a small test set.

### Independent exercise
How can a search engine improve precision while reducing recall?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 15: Neural retrieval and reranking

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Dense bi-encoders map queries and documents into embedding vectors for approximate nearest-neighbor search. Cross-encoders jointly score query-document pairs and can rerank candidates more accurately but cost more per pair. Hybrid retrieval combines lexical and semantic signals.

### Worked example
Retrieve top 100 candidates with BM25 or a bi-encoder, then rerank top 20 with a cross-encoder. The reranker cannot recover a relevant document missing from the candidate set.

### Guided classroom practical
Compare lexical baseline with embedding retrieval on a small labeled set. Report recall@k, MRR/nDCG and latency; do not claim general superiority from a tiny corpus.

### Independent exercise
Why is candidate recall a ceiling on reranker effectiveness?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 16: Go concurrency: goroutines, channels and cancellation

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Goroutines are lightweight concurrent execution units. Channels communicate values and can coordinate work; select handles multiple channel operations. Context cancellation propagates shutdown. Shared memory still requires synchronization; concurrency does not guarantee parallel speedup.

### Worked example
A worker pool reads jobs from a channel, processes them and sends results. Closing the jobs channel signals no more jobs; context cancellation lets workers stop early.

### Guided classroom practical
Implement a bounded worker pool with a context timeout and error handling. Run `go test -race` if Go is installed.

### Independent exercise
Identify who closes each channel and how goroutines exit without leaking.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 17: Distributed key-value architecture

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A distributed key-value store partitions keys and replicates data. Leaders may sequence writes; followers replicate state. Consistency models describe what reads may observe. Network partitions force trade-offs among availability and consistency guarantees.

### Worked example
Three replicas A/B/C: if A is leader and replicates a write to B before acknowledging, C may lag. Define whether reads from C may be stale and what the API promises.

### Guided classroom practical
Design a three-node key-value service: partition key choice, replica placement, write acknowledgement and read policy.

### Independent exercise
State the consistency guarantee in a way a client can test.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 18: Raft leader election and log replication

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
Raft uses terms, randomized election timeouts, RequestVote, AppendEntries and replicated logs. A leader is elected by a majority. Entries become committed when replicated to a majority under Raft's rules; log matching and leader completeness support safety.

### Worked example
In a 3-node cluster, node A can become leader with A+B votes. A write appended on A and replicated to B has a majority and may commit; C can catch up later.

### Guided classroom practical
Trace a leader election, one replicated write, leader crash and a network partition. Mark term, index, matchIndex and commitIndex.

### Independent exercise
Why can a minority partition not safely elect a competing committed leader?

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 19: Integrated search service and failure handling

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
A practical retrieval system combines crawler, parser, indexer, storage, query API and evaluation. Distributed metadata requires explicit consistency and idempotency. Retries must not create duplicate documents or silently corrupt index state.

### Worked example
A stable document ID derived from canonical URL plus content/version metadata can make ingestion idempotent. A query endpoint retrieves postings, scores candidates and returns ranked snippets.

### Guided classroom practical
Build a local search prototype over a small permitted corpus. Add tests for duplicate fetches, malformed pages, retry and index rebuild.

### Independent exercise
Show how you detect stale index data and recover after partial failure.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.

## Day 20: Capstone design, test and defense

### Learning objectives
Explain the key mechanisms, distinguish related concepts and apply the model to a small system or example.

### Lesson notes
The final project integrates OS and networking understanding, retrieval quality, concurrent execution and distributed-state reasoning. A good submission separates measured facts, assumptions and limitations.

### Worked example
Example capstone: crawl a small local documentation site, build an inverted index, expose a search endpoint, add a Go worker pool and document a Raft-based metadata design (simulation acceptable).

### Guided classroom practical
Submit source, architecture diagrams, unit/integration tests, sanitized packet trace, search evaluation, failure matrix, run instructions and a short presentation.

### Independent exercise
Defend one correctness invariant, one performance trade-off and one failure-recovery strategy.

### Exit ticket
1. State the main invariant or guarantee.
2. Name one failure mode or limitation.
3. Describe the evidence you would collect to test your explanation.


## Assessment plan
- **Formative quizzes:** Days 1–5, 6–10, 11–15 and 16–20; 20%.
- **Systems practical portfolio:** memory/scheduler exercises, socket code, sanitized Wireshark evidence and fault diagnosis; 25%.
- **Information retrieval portfolio:** crawler, inverted index, TF-IDF, labeled evaluation set and neural reranking comparison; 25%.
- **Distributed systems capstone:** Go worker pool, Raft trace/design, tests, failure analysis and defense; 30%.

## Submission standards and safety
Record OS, compiler, Go and Wireshark versions. Include build/run steps, tests, expected outputs, diagrams and citations. Capture only traffic you own or are authorized to inspect; sanitize captures. Crawl only permitted targets, obey robots directives and rate limits. A Raft simulation/design is not proof of a production consensus implementation. Mark hardware-dependent or unavailable tools as alternatives rather than mandatory requirements.

## Instructor review notes
The source bibliography names *Operating System Fundamentals* [Khokhar & Tran] and *Principles of OS Design* [Maltare et al.]. These bibliographic records have not been verified; do not cite them as established textbooks until title, authors, publisher and edition are confirmed. Prefer verified primary sources and official documentation in the resource catalogue.
