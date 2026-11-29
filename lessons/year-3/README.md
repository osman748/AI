# Year 3 — Operating Systems, Deep Networks & Distributed Fabrics

**20-day guided sequence.** This preserves the supplied semester structure. The lesson activities and assessments are instructional expansions. Verify tool access before requiring software; Packet Tracer access is not yet confirmed.

## Day 1: Kernel boundaries and system calls

**Lesson**  
Define user mode, kernel mode, privilege rings and system-call transitions. Ring 0 is x86 terminology; other architectures differ.

**Practical**  
Trace open/read/close through a system-call boundary.

**Evidence / check**  
Draw the transition and identify the trust boundary.

## Day 2: MMU and virtual memory

**Lesson**  
Explain virtual/physical addresses, page tables, TLBs, page faults and memory permissions.

**Practical**  
Translate addresses using a toy page table; inspect Linux /proc maps if available.

**Evidence / check**  
Annotate a page translation and page fault.

## Day 3: Threads and schedulers

**Lesson**  
Compare process/thread state, preemption, scheduling goals, starvation and context-switch costs.

**Practical**  
Simulate round-robin and priority scheduling.

**Evidence / check**  
Calculate waiting and turnaround times.

## Day 4: Synchronization

**Lesson**  
Explain race conditions, critical sections, mutexes, semaphores and condition variables.

**Practical**  
Fix a shared-counter race with a mutex.

**Evidence / check**  
State the invariant protected by the lock.

## Day 5: Deadlocks and Banker's Algorithm

**Lesson**  
Explain Coffman conditions, allocation graphs, safe states and the safety algorithm.

**Practical**  
Work through Available/Allocation/Need matrices.

**Evidence / check**  
Find a safe sequence or explain why none exists.

## Day 6: POSIX socket lifecycle

**Lesson**  
Explain stream/datagram sockets, bind/listen/accept/connect and TCP byte-stream semantics.

**Practical**  
Build or trace a TCP echo client/server.

**Evidence / check**  
Draw the client-server call sequence.

## Day 7: TCP reliability

**Lesson**  
Explain handshake, sequence/ack numbers, retransmission, flow control and teardown.

**Practical**  
Inspect a packet trace and label SYN/SYN-ACK/ACK.

**Evidence / check**  
Explain a retransmission and cumulative ACK.

## Day 8: Sliding windows

**Lesson**  
Distinguish receiver flow control from congestion control; introduce receive window, congestion window and slow start.

**Practical**  
Analyze a simplified cwnd timeline.

**Evidence / check**  
Explain why receive window is not congestion window.

## Day 9: Wireshark analysis

**Lesson**  
Capture only authorized lab traffic; use display filters, stream following and capture hygiene.

**Practical**  
Capture localhost traffic and filter by TCP port.

**Evidence / check**  
Submit sanitized capture with annotated packets.

## Day 10: Network fault diagnosis

**Lesson**  
Use layered fault isolation across link, IP, routing, transport and application.

**Practical**  
Simulate a small LAN; use ping/traceroute and packet inspection.

**Evidence / check**  
Provide an evidence-based fault log.

## Day 11: Crawler architecture

**Lesson**  
Model URL frontier, fetchers, parsing, deduplication, rate limiting, robots policy and failures.

**Practical**  
Build an allowlist-only low-rate crawler.

**Evidence / check**  
Show crawl graph and politeness controls.

## Day 12: Inverted indexes

**Lesson**  
Explain tokenization, normalization and postings lists.

**Practical**  
Index a small corpus into term-to-document lists.

**Evidence / check**  
Hand-build an index for five documents.

## Day 13: TF-IDF ranking

**Lesson**  
Define term frequency, inverse document frequency, vector scoring and limitations.

**Practical**  
Compute TF-IDF by hand then implement in Python.

**Evidence / check**  
Rank a toy corpus and explain scores.

## Day 14: Search evaluation

**Lesson**  
Define relevance judgments, precision, recall, MAP and nDCG.

**Practical**  
Evaluate a small ranked result list.

**Evidence / check**  
Calculate precision@k and discuss relevance.

## Day 15: Neural retrieval

**Lesson**  
Compare lexical retrieval, dense bi-encoders, sparse encoders and cross-encoder rerankers.

**Practical**  
Use a small Sentence Transformers example or inspect toy embeddings.

**Evidence / check**  
Explain accuracy/latency trade-offs.

## Day 16: Go concurrency

**Lesson**  
Explain goroutines, channels, select, cancellation and race conditions.

**Practical**  
Implement bounded worker pool with cancellation.

**Evidence / check**  
Run race detector if Go is available.

## Day 17: Distributed key-value systems

**Lesson**  
Explain partitioning, replication, leader/follower roles and consistency trade-offs.

**Practical**  
Design a toy replicated key-value store.

**Evidence / check**  
Create a failure matrix for node loss.

## Day 18: Raft consensus

**Lesson**  
Explain terms, elections, log replication, commit index and safety.

**Practical**  
Trace three-node election and replicated write.

**Evidence / check**  
Explain leader crash and partition cases.

## Day 19: Integrated retrieval service

**Lesson**  
Connect crawler, document store, inverted index, query endpoint and replicated metadata.

**Practical**  
Build a local search prototype or a simulated architecture.

**Evidence / check**  
Submit diagram, tests and retry/idempotency notes.

## Day 20: Capstone and defense

**Lesson**  
Evaluate OS, networking, retrieval, concurrency and consensus design with limitations stated.

**Practical**  
Submit source, traces, tests, report and oral explanation.

**Evidence / check**  
Rubric: correctness 30%, systems reasoning 20%, retrieval evaluation 20%, tests 15%, communication 15%.


## Assessment
Submit a reproducible repository, test results, sanitized packet evidence where relevant, retrieval evaluation, architecture diagrams, failure analysis and a short oral defense. Cite code and data. Do not capture traffic without authorization.
