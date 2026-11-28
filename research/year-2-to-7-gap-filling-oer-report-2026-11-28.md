# Nova Knowledge Commons — Gap-Filling OER Catalogue Report
## Undergraduate Computer Science, Years 2–7
### Research current as of 28 November 2026

---

## Executive Summary

This report is the second instalment of the Nova Knowledge Commons Computer Science OER catalogue, filling the gaps left by the initial edition. It covers Years 2–7 of a seven-year undergraduate curriculum, drawing on 59 verified primary sources retrieved on 28 November 2026. Every resource entry below has been checked against primary URLs; uncertain or unverifiable items are explicitly flagged.

**Critical findings for decision-makers:**

- **Stanford CS143 Compilers (Stanford Online) is a paid course at USD 6,300.** The free on-campus undergraduate version exists but its materials are not systematically published as OER. Use free alternatives (Crafting Interpreters + NPTEL) already catalogued in Edition 1 [27][28].
- **NVIDIA DLI instructor-led CUDA courses are not free** (observed price: USD 200 for a 6-session public workshop) [38]. However, free CUDA self-study resources from NVIDIA exist and are catalogued here [30][50][39].
- **Bioinformatics Algorithms (Cogniterra/Stepik interactive version) is not free** beyond a 7-day trial; the print textbook is commercial. Only Chapters 1–5 have free read links; programming exercises are free on Rosalind [33][48].
- **MIT 6.5840 (Distributed Systems) labs are publicly posted and freely accessible**, with Go as the implementation language and Raft as the core lab sequence [41][42][20][21]. Access model is free-to-read; no explicit open license is stated.
- **Beej's Guides** (Network Programming and Network Concepts) are freely available online under CC BY-NC-ND 3.0, with public-domain C source code [17][18][56]. They provide the best free POSIX sockets and TCP/IP self-study material available.
- **Introduction to Information Retrieval (Manning, Raghavan, Schütze)** is available chapter-by-chapter as free PDF and HTML from Stanford's NLP group website with no stated reuse license beyond online access [19]. It is free-to-read but not confirmed open-licensed.
- **CS 61B** (Berkeley, Data Structures) has publicly accessible course materials each semester including a Spring 2026 Gitbook textbook [49][57][31]. Access is free-to-read; no OER license confirmed.
- **CMU 15-213 (CSAPP)** is a rigorous systems course; labs are GitHub Education private repos deleted after each semester. The CS:APP textbook is a commercial Pearson publication [15][16][32]. Free access is **not available** for graded materials; the course description and syllabus are public.
- **PostgreSQL DBA resources**: Two strong free options are confirmed — Postgres Professional's DBA1 course (fully free downloads) [24] and Kolom.io's Database Administration with PostgreSQL course (free core content) [25].
- **Go concurrency**, **Raft consensus**, **React**, **Next.js**, **Docker**, **Kubernetes**, **Kafka**, **TypeScript**, **Wireshark**, **Node.js**, and **gRPC** all have high-quality, fully free official documentation and tutorials confirmed by primary sources.
- **Significant gaps** remain in: free open-licensed C programming textbooks (confirmed in Edition 1), free compiler construction coursework (Stanford CS143 is paid, NPTEL needs syllabus verification), Cisco Packet Tracer free access model (not covered in evidence), neural IR/ranking resources beyond the Manning textbook, cloud VM layout curricula, and Rust-to-CUDA bridge materials.

---

## Part I: Evidence-Based Corrections to Prior Catalogue Entries

The following entries from Edition 1 must be revised based on new evidence:

| Prior entry | Correction | Evidence |
|---|---|---|
| MIT 6.004 flagged "needs URL verification" | URL confirmed; full topic list now documented (see §II.A below) | [11][12] |
| Berkeley CS 61B: stable URL uncertain | Spring 2026 at sp26.datastructur.es confirmed; Gitbook textbook confirmed | [49][57] |
| Berkeley CS 186: "verify current semester" | No new evidence; gap remains |  |
| Stanford CS143: listed as potentially free | Confirmed **paid at $6,300**; free on-campus version not published as OER | [27][28] |
| NPTEL compiler design: "verify syllabus" | No new syllabus evidence; gap remains |  |

---

## Part II: Verified MIT OCW Course Coverage (Exact Topic Lists)

### A. MIT 6.004 Computation Structures (Spring 2017 OCW)

**URL:** https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/ [11][12]
**Access:** Free; CC BY-NC-SA (MIT OpenCourseWare standard license)
**Prerequisite:** 8.02 Physics II: Electricity and Magnetism [11]
**Level:** Y2 (sophomore/junior)

**Verified topic sequence (24 lectures, 21 units):** [12]

| Unit | Topic |
|---|---|
| 1 | Information basics: entropy, encodings, error correction |
| 2 | Digital abstraction |
| 3 | CMOS technology |
| 4–5 | Combinational and sequential logic |
| 6 | Finite-state machines (FSMs); asynchronous inputs and metastability |
| 7–8 | Additional FSM and logic topics |
| 9 | Von Neumann architectures; Beta instruction set |
| 10 | Assembly language |
| 11 | Compiling expressions and statements |
| 12 | Stacks and procedures |
| 13 | Beta implementation |
| 14 | Multilevel memories: locality, performance, caches |
| 15 | Pipelining the Beta: pipeline diagrams, data hazards, exceptions |
| 16 | Virtual memory: mapping, protection, contexts |
| 17 | Virtual machines: timesharing, OS kernels, supervisor calls |
| 18 | Devices and interrupts; real-time |
| 19 | Communicating processes: semaphores, synchronization, atomicity, deadlock |
| 20 | System-level communication |
| 21 | Parallel processing: performance limits, data- and thread-level parallelism |

**Assessment:** 7 labs + design project; 4 closed-book quizzes; no final exam [11].
**Caveat:** Hands-on labs are the Spring 2017 campus version; some lab infrastructure may not be available to OCW self-study users [11].

**Curriculum mapping:** Y2 Computer Architecture (primary); Y3 Systems (secondary via virtual memory, OS kernels, parallelism).

---

### B. MIT 6.033 Computer System Engineering (Spring 2018 OCW)

**URL:** https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/ [13]
**Access:** Free; CC BY-NC-SA. Note: Part II of the required textbook (Saltzer & Kaashoek, *Principles of Computer System Design*) is hosted on MIT OCW [13].
**Prerequisites:** MIT 6.004 + either 6.005 or 6.009 [13]
**Level:** Y3

**Verified topic coverage (from learning objectives):** [13]

- Abstraction and modularity as design patterns for limiting complexity
- Operating systems: virtualization and abstraction to enforce modularity
- Internet design: scaling through hierarchy and indirection
- Reliable distributed systems over unreliable networks
- Common computer security pitfalls and countermeasures

**Primary text:** Saltzer & Kaashoek, *Principles of Computer System Design* (Part I: Morgan Kaufmann 2009; **Part II: free on MIT OCW**) [13].

**Assessment:** 35% technical, 40% communication/system design (design project required to pass), 25% participation [13].

**Caveat:** Hands-on experiments are **not available** to OCW users [13]. This is a CI-M (communication-intensive) course; the design project component cannot be reproduced outside the enrolled context.

**Curriculum mapping:** Y3 Distributed Systems, Networking, OS (design layer); Y6 Distributed Systems (prerequisite context). The Spring 2026 MIT 6.5840 syllabus explicitly references 6.033 Chapter 9 as required reading [42].

---

### C. MIT 6.046J Design and Analysis of Algorithms (Spring 2015 OCW)

**URL:** https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/ [14]
**Access:** Free; CC BY-NC-SA
**Prerequisites:** MIT 6.006 (confirmed in prior catalogue)
**Level:** Y3 (header course for Theory of Computation concentration) [14]

**Verified topic coverage:** [14]

- Divide-and-conquer algorithms
- Dynamic programming
- Greedy paradigm
- Major graph algorithms
- Randomized algorithms
- Amortized running time analysis
- Competitive analysis
- Approximation algorithms (including PTAS and FPTAS)

**Primary text:** Cormen, Leiserson et al., *Introduction to Algorithms*, 3rd ed. (MIT Press, 2009) — **commercially published, not free** [14].

**Assessment:** Problem sets 30%; Quiz 1 20%; Quiz 2 20%; Final Exam 30%. Penalty: 9+ skipped questions = course failure [14].

**Curriculum mapping:** Y3 Algorithms (advanced); prerequisite for Y4 Theory of Computation depth.

---

## Part III: Year 2 — Java, C, OOP, Algorithms/Data Structures, Memory Management, Relational Databases/SQL

### Year 2 Resource Table

| Resource | Creator | URL | Topics Verified | Access Model | License | Level |
|---|---|---|---|---|---|---|
| CS 61B (Berkeley) | Berkeley EECS | sp26.datastructur.es [49] | Java fundamentals, linked lists, arrays, BSTs, B-trees, red-black trees, heaps, graph traversals, shortest paths, MSTs, hashing, tries, sorting, radix sorts, Git [31][49] | Free-to-read (materials posted each semester); no OER license | None stated | Y2 |
| CS61B Textbook Spring 2026 | Josh Hug et al. (Berkeley) | cs61b-2.gitbook.io/cs61b-textbook-spring-2026 [57] | Written lecture companion; covers same topics as 61B lectures | Free-to-read | None stated | Y2 |
| CMU 15-213 / CSAPP (description) | CMU CS+ECE | cs.cmu.edu/~213/ [16] | Machine-level code, optimizing compilers, computer arithmetic, memory management, networking, concurrent computation [15][16][32] | Course description free; labs are **private GitHub repos deleted after semester** [15] | Labs: restricted | Y2–Y3 |
| CS:APP3e (textbook) | Bryant & O'Hallaron | csapp.cs.cmu.edu/3e/ [32] | Same as 15-213 above | **Commercial** (VitalSource rental $64.99; purchase $94.99) [15] | Commercial | Y2–Y3 |
| Oracle JDK 21 Documentation | Oracle | docs.oracle.com/en/java/javase/21 [52] | Tools, language & libraries, specifications, security, HotSpot VM, troubleshooting | Freely accessible online | Oracle documentation license | Y2+ |
| MIT 6.004 OCW | MIT | ocw.mit.edu/courses/6-004-... [11][12] | Full topic list in §II.A above | Free; CC BY-NC-SA | CC BY-NC-SA | Y2 |
| MIT 6.046J OCW | MIT | ocw.mit.edu/courses/6-046j-... [14] | Topic list in §II.C above | Free; CC BY-NC-SA | CC BY-NC-SA | Y3 |

---

### 3.1 UC Berkeley CS 61B — Detailed Entry

| Field | Detail |
|---|---|
| **Title** | CS 61B: Data Structures (Spring 2026 / Fall 2025) |
| **Creator/Institution** | UC Berkeley EECS (Josh Hug, Kay Ousterhout — Spring 2026; Josh Hug, Peyrin Kao — Fall 2025) |
| **URLs** | Spring 2026: https://sp26.datastructur.es/ [49]; Fall 2025: https://fa25.datastructur.es/ [31]; EECS catalog: https://www2.eecs.berkeley.edu/Courses/CS61B/ [29] |
| **Official description** | "Fundamental dynamic data structures, including linear lists, queues, trees, and other linked structures; arrays, strings, hash tables. Storage management. Elementary principles of software engineering. Abstract data types. Algorithms for sorting and searching. Introduction to the Java programming language." [29] |
| **Verified syllabus topics** | Java fundamentals, instance variables, classes, linked lists, resizing arrays, inheritance, iterators, comparables/comparators, asymptotics, disjoint sets, BSTs, B-trees, red-black trees, heaps, graph traversals (BFS/DFS), shortest paths (Dijkstra), MSTs, DAGs, hashing, tries, sorting, radix sorts, compression (optional), Git version control [31][49] |
| **Projects** | LinkedListDeque, ArrayDeque, Percolation, NGrams, WordNet, Bring Your Own World (BYOW) in multiple parts [31] |
| **Companion textbook** | Spring 2026 Gitbook: cs61b-2.gitbook.io/cs61b-textbook-spring-2026 (described as "written accompaniment for lectures, not a full data structures textbook") [57]; recommended external texts: Sedgwick & Wayne *Algorithms* 4th ed., Roughgarden *Algorithms Illuminated*, Knuth *TAOCP Vol. 3* [57] |
| **Prerequisites** | COMPSCI 61A, COMPSCI 88, or ENGIN 7 [29] |
| **Level** | Y2 |
| **Access model** | Free-to-read (materials posted publicly each semester) |
| **License** | No OER license stated |
| **Schedule stability** | URL changes each semester (sp26, fa25, etc.); EECS catalog page [29] is the stable reference |
| **Quality evidence** | Core Berkeley undergraduate course; lectures recorded [29]; taught by Josh Hug (primary CS61B instructor for many years) |
| **Curriculum mapping** | Y2: Data Structures, Java, OOP, Software Engineering fundamentals |

---

### 3.2 CMU 15-213 / CSAPP — Detailed Entry (Free-Access Clarification)

The CMU 15-213 course is a critical systems course but its **free access is severely limited** for self-study learners:

- The **course description, syllabus, and topic list** are publicly available [15][16][32].
- The **CS:APP textbook** is commercially published (Pearson); institutional library reserve copies exist for enrolled CMU students [15]. No free PDF is confirmed by any primary source.
- **Labs (50% of grade)** are delivered through GitHub Education with **private repositories that are deleted at semester's end** [15]. They are not available to non-enrolled learners.
- Lab code may not be shared publicly [15].
- The companion CS:APP website (csapp.cs.cmu.edu) hosts errata, "Web asides," and reference material [15].

**Practical recommendation for Nova Knowledge Commons:** Catalogue CMU 15-213 as a *curriculum reference* (its topic list as a benchmark for systems course depth), not as a freely accessible OER. Pair with OSTEP (Year 2–3 OS, confirmed free in Edition 1) and Beej's Guides (Year 3 networking, below) to cover the same intellectual ground.

---

### 3.3 Oracle JDK 21 Documentation

| Field | Detail |
|---|---|
| **Title** | JDK 21 Documentation |
| **Creator/Institution** | Oracle Corporation |
| **URL** | https://docs.oracle.com/en/java/javase/21 [52] |
| **Topics verified** | Tools (JShell, JavaDoc), Language and Libraries specifications, Security guides, HotSpot VM, monitoring/management (JMX), troubleshooting guide, client technologies [52] |
| **Level** | Y2+ (reference documentation) |
| **Access model** | Freely accessible online |
| **License** | Oracle documentation license (not an open content license; reuse/adaptation restricted) |
| **Quality evidence** | Official Oracle documentation; JDK 21 is a Long-Term Support release |
| **Curriculum mapping** | Y2: Java programming reference; supplement to Java, Java, Java (Edition 1) |
| **Caveat** | This is reference documentation, not a teaching resource. Pair with CS61B lecture materials for pedagogical structure |

---

## Part IV: Year 3 — POSIX C Sockets, TCP/IP, Wireshark, Cisco Packet Tracer, Information Retrieval, Go Concurrency, Raft Consensus, Cloud VM Layouts

### 4.1 Beej's Guide to Network Programming (POSIX C Sockets, TCP/IP)

| Field | Detail |
|---|---|
| **Title** | Beej's Guide to Network Programming |
| **Creator/Institution** | Brian "Beej Jorgensen" Hall |
| **URL** | https://beej.us/guide/bgnet/html [18]; index: https://beej.us/guide [17] |
| **Verified topic coverage** | Socket programming with Internet sockets for C programmers; TCP (reliable, sequential, error-free stream sockets) and UDP (connectionless datagram sockets); Winsock setup; Windows Subsystem for Linux; Solaris build notes (relayed via email, not author-tested [18]) |
| **Level/Prerequisites** | Y3; C programming required; networking novice level |
| **Access model** | Fully free online (HTML) [17][18] |
| **License** | CC BY-NC-ND 3.0 for text; **C source code is public domain** [18] |
| **Quality evidence** | Long-established (described as having "earned a fair amount of praise" [17]); consistently recommended in systems programming curricula |
| **Curriculum mapping** | Y3: POSIX C sockets |
| **Caveats** | Tutorial-level (not a complete reference); best read by those "just starting out with socket programming" [18]. Does not cover Wireshark or Cisco Packet Tracer |

---

### 4.2 Beej's Guide to Network Concepts (TCP/IP Conceptual Layer)

| Field | Detail |
|---|---|
| **Title** | Beej's Guide to Network Concepts |
| **Creator/Institution** | Brian "Beej Jorgensen" Hall |
| **URL** | https://beej.us/guide/bgnet0/html [56] |
| **Version** | v1.11.6, Copyright © November 16, 2026 [56] |
| **Verified topic coverage** | Networking terminology and concepts using Python; TCP (reliable, in-order delivery) vs. UDP (lighter weight, no delivery/order guarantees); socket API workflow for TCP clients (create socket, DNS lookup, connect, send/receive, close) and servers (bind, listen, accept, send/receive); layered protocol stack and header encapsulation (TCP → IP → Ethernet); packet switching vs. circuit switching [56] |
| **Level/Prerequisites** | Y3; Python programming knowledge required [56] |
| **Access model** | Fully free online [56] |
| **License** | CC BY-NC-ND 3.0; source code public domain; translations permitted [56] |
| **Quality evidence** | Official Beej's guide; version date confirms active maintenance as of November 2026 [56] |
| **Curriculum mapping** | Y3: TCP/IP conceptual understanding; complements Beej's Network Programming (C implementation layer) |
| **Relationship** | "The C book is more about how C's (well, Unix's) network API works. And this book is more about the concepts underlying it, using Python as a vehicle." [56] |

---

### 4.3 Wireshark — Packet Analysis

| Field | Detail |
|---|---|
| **Title** | Wireshark User's Guide |
| **Creator/Institution** | Wireshark Foundation (501(c)(3) nonprofit, as of 2023) [55] |
| **URL** | https://www.wireshark.org/docs/wsug_html/ [55]; documentation index: https://wireshark.org/docs/ [51] |
| **Verified topic coverage** | Installing Wireshark; basic GUI elements (menu); capturing traffic from Ethernet, Wireless LAN, Bluetooth, USB; filtering and display; advanced features; common troubleshooting. The guide explicitly does **not** cover general network sniffing theory or specific protocol details [55] |
| **Formats** | Online (single page or multi-page), offline HTML, EPUB, PDF [51] |
| **Access model** | Fully free; Wireshark software licensed under GNU GPL [55] |
| **Quality evidence** | Official documentation; Wireshark Foundation; major version releases supported ≥18 months; new versions approximately every 6 weeks [55] |
| **Curriculum mapping** | Y3: Wireshark packet analysis |
| **Caveats** | For protocol-level theory (what packets mean), pair with Beej's Network Concepts [56] or Dordal's networking textbook (Edition 1). Wireshark's guide teaches the tool, not the theory |

**⚠️ Cisco Packet Tracer — GAP:** No primary evidence was retrieved for the Cisco Packet Tracer free access model. Cisco Networking Academy (netacad.com) is the documented distribution channel, but this was not among the 59 sources retrieved. **Recommendation:** Verify at https://www.netacad.com/courses/packet-tracer before publication. Flag as *unverified* in the catalogue.

---

### 4.4 Introduction to Information Retrieval (Manning, Raghavan, Schütze) — IR, Inverted Indexes, tf-idf

| Field | Detail |
|---|---|
| **Title** | Introduction to Information Retrieval |
| **Creator/Institution** | Christopher D. Manning, Prabhakar Raghavan, Hinrich Schütze; published by Cambridge University Press (2008) |
| **URL** | https://nlp.stanford.edu/IR-book [19] |
| **Verified topic coverage** | Boolean retrieval; inverted index construction; index compression; **scoring, term weighting, and the vector space model (tf-idf)**; evaluation; probabilistic IR; language models for IR; text classification; clustering; latent semantic indexing; web crawling; web search basics; link analysis [19] |
| **Level/Prerequisites** | Y3; assumes programming experience; Stanford/Stuttgart/Munich course level |
| **Access model** | Chapters available as free **PDF and HTML** from the companion website [19]. "Apart from small differences (mainly concerning copy editing and figures), the online editions should have the same content as the print edition." [19] |
| **Reuse license** | **Not stated** on the companion site [19]. The print edition is commercially published (ISBN 0521865719, Cambridge University Press). The online chapters are free-to-read but should not be assumed openly licensed. **Flag: free-to-read, not open-licensed** |
| **Quality evidence** | Authors are Stanford and Stuttgart/Munich faculty; course-tested at multiple leading institutions; widely cited as the standard IR textbook |
| **Curriculum mapping** | Y3: web crawling, inverted indexes, tf-idf |

**⚠️ Neural Information Retrieval — GAP:** The Manning et al. textbook (2008) predates neural IR [19]. No primary source in the evidence base covers neural ranking, dense retrieval, or learned sparse retrieval at the textbook level. The closest available resource in the evidence base is the D2L textbook (Edition 1) for neural network fundamentals, supplemented by Stanford CS229 for ML foundations. For neural IR specifically, instructors should consult:
- Hugging Face course components (catalogued in Edition 1 via LLM course)
- Research papers (ACL Anthology — verify open access model separately)
- **This remains a confirmed gap requiring a future commission or curation effort.**

---

### 4.5 Go Concurrency Resources

| Field | Detail |
|---|---|
| **A Tour of Go** | URL: https://go.dev/tour/concurrency/1 [3]. Covers goroutines (lightweight threads managed by Go runtime [3]), shared memory synchronization, the sync package, and channels. Interactive, runs in browser or locally via `go tool tour`. Fully free; BSD license (Go toolchain). |
| **Go Documentation Hub** | URL: https://go.dev/doc [4]. Includes: "Go Concurrency Patterns" talk; "Advanced Go Concurrency Patterns" talk; Go Memory Model specification; Data Race Detector manual; GDB debugging guide; Go Garbage Collector guide; RESTful API tutorial with Gin; Writing Web Applications guide; C? Go? Cgo! [4]. All free. |
| **Go Wiki: LearnConcurrency** | URL: https://go.dev/wiki/LearnConcurrency [22]. Curated learning path from beginner (Effective Go: Concurrency; Tour of Go; FAQ on CSP and goroutines) through intermediate (Go by Example; Share Memory By Communicating; Go Race Detector; Package sync) to advanced (Go Memory Model; Package atomic; Scheduler Saga; Understanding Channels) [22]. Fully free. |

**Access model (all Go resources):** Fully free; Go is open source (BSD license); documentation and wiki are free-to-read [4].

**6.5840 Go integration:** The MIT 6.5840 Spring 2026 schedule requires students to complete the online Go tutorial before Lecture 2 and includes a guest lecture by Russ Cox of Google/Go on Go patterns [42].

**Curriculum mapping:** Y3: Go concurrency primitives; Y5: backend engineering with Go; Y6: systems programming.

---

### 4.6 Raft Consensus Algorithm

| Field | Detail |
|---|---|
| **Raft Paper** | "In Search of an Understandable Consensus Algorithm (Extended Version)" by Diego Ongaro and John Ousterhout. URL: https://raft.github.io [10]. Available as free PDF. Best Paper Award at USENIX ATC 2014 [10]. |
| **Ongaro PhD Dissertation** | Expands on the Raft paper; includes simpler cluster membership change algorithm and formal TLA+ specification [10]. Available from Stanford library. |
| **RaftScope visualization** | Interactive browser visualization of a Raft cluster at raft.github.io [10]. "Still rough around the edges" per authors [10]. |
| **MIT 6.5840 Lab 3 (Raft)** | URL: https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html [20]. Free-to-read lab specification. Implements Raft in Go using labrpc package. Four parts: **3A** leader election and heartbeats; **3B** log replication; **3C** persistence; **3D** log compaction via InstallSnapshot RPC [20]. Follows extended Raft paper Figure 2 exactly [20]. Tests simulate delayed, reordered, discarded RPCs [20]. |
| **MIT 6.5840 Raft Lecture Notes** | URL: https://pdos.csail.mit.edu/6.824/notes/l-raft2.txt [21]. Covers replicated state machines; Raft in Etcd and Kubernetes; State Machine Safety; log divergence; RequestVote handler logic; persistence state (log[], currentTerm, votedFor); log compaction via snapshots; InstallSnapshot RPC [21]. Free-to-read. |

**Access model:** Lab specifications and lecture notes are **free-to-read** at the MIT PDOS website. No explicit open license is stated. Labs require Go and the labrpc package (from the course starter code) [20].

**Real-world context (from lecture notes):** Raft is used in Etcd (which underlies Kubernetes), CockroachDB, and other production systems [21].

**Curriculum mapping:** Y3: Raft consensus; Y6: Distributed systems.

---

### 4.7 MIT 6.5840 (formerly 6.824) Distributed Systems — Full Entry

| Field | Detail |
|---|---|
| **Title** | 6.5840 Distributed Systems (Spring 2026) |
| **Creator/Institution** | MIT CSAIL / PDOS group |
| **URL** | https://pdos.csail.mit.edu/6.824/ [41]; schedule: https://pdos.csail.mit.edu/6.824/schedule.html [42] |
| **Topics** | Fault tolerance, replication, consistency; case studies of real distributed systems [41]; lab sequence: MapReduce (Lab 1), Key/Value server (Lab 2), Raft (Lab 3, 4 parts), KV Raft (Lab 4), Sharded KV (Lab 5) [42] |
| **Prerequisites** | 6.1910 (=6.004) + one of 6.1800 (=6.033) or 6.1810; substantial Go experience helpful [41] |
| **Level** | Graduate (Y5–Y6 in nova-se framing) |
| **Access model** | Lab specs, lecture notes, and schedule freely available on course website. **No explicit open license stated** [41][42] |
| **Free access** | Free-to-read; not confirmed as OER |
| **Implementation language** | Go [20][42] |
| **Spring 2026 schedule context** | Lecture 5 is a guest lecture by Russ Cox (Google/Go) on Go patterns [42]; Lecture 11 on Distributed Transactions requires 6.033 Chapter 9 [42] |
| **Curriculum mapping** | Y3: Raft consensus introduction; Y5–Y6: Distributed systems depth |

**⚠️ Cloud VM Layouts — GAP:** No primary source in the evidence base directly covers cloud virtual-machine layout curricula (hypervisor types, instance sizing, VPC networking, etc.) at a textbook level. Google Cloud Skills Boost [58] and Microsoft Azure training [59] cover cloud engineering broadly (see Year 7 §IX) but do not constitute a VM-layout course. This is a confirmed gap.

---

## Part V: Year 4 — Theory of Computation, Compiler Construction, Rust, TypeScript, CUDA

### 5.1 Stanford CS143 Compilers — ⚠️ PAID; NOT FREE

| Field | Detail |
|---|---|
| **Stanford Online (CS143)** | URL: https://online.stanford.edu/courses/cs143-compilers [27]. **Tuition: USD 6,300.** 10-week, 4-unit graduate course, 15–25 hours/week [27]. |
| **Topics verified** | Lexical analysis, parsing theory, semantic analysis and type checking, code generation, local and global optimization, garbage collection and language security [27]. Four programming projects building a compiler for a miniature OO language [27]. |
| **Prerequisites** | Bachelor's degree (GPA ≥3.0); CS103 and CS107 or equivalents [27] |
| **Enrollment status (as of 28 Nov 2026)** | "This course is not open for enrollment at this time." Schedule lists March 30 – June 10, 2026, marked "May be offered" [27] |
| **On-campus version (CS143)** | 3–4 units, undergraduate in-person; topics identical (lexical analysis through basic optimization) [28]; "Typically Offered: Not Available" in bulletin [28] |
| **Free access** | **None confirmed.** The Stanford Online version is paid; the bulletin entry confirms in-person only. |
| **Recommendation** | Use Crafting Interpreters (Edition 1) + NPTEL Compiler Design (verify syllabus) + MIT 6.004's compiler unit (§II.A, Unit 11) for free coverage |

**Decision for Nova Knowledge Commons:** Do not list Stanford CS143 as a free resource. The on-campus course may post lecture slides informally, but no stable OER publication is confirmed.

---

### 5.2 TypeScript

| Field | Detail |
|---|---|
| **Title** | The TypeScript Handbook |
| **Creator/Institution** | Microsoft / TypeScript Team |
| **URL** | https://www.typescriptlang.org/docs/handbook/intro.html [2] |
| **Verified topics** | TypeScript as a static typechecker for JavaScript; type system behavior; reading common TypeScript syntax and patterns; effects of important compiler options; predicting type system behavior [2] |
| **Explicit scope** | Does not cover integration with webpack, rollup, parcel, React, Babel, Vue, Angular, Svelte, npm, etc. [2] |
| **Non-goals** | Not a complete language specification; not a JavaScript tutorial [2] |
| **Level/Prerequisites** | Y4; assumes JavaScript knowledge; recommends Mozilla Web Docs or Microsoft Learn JavaScript tutorial as prerequisite [2] |
| **Access model** | Fully free online [2] |
| **License** | Open source; accepts Pull Requests [2]. TypeScript compiler is Apache 2.0 licensed. |
| **Quality evidence** | Official Microsoft/TypeScript team documentation |
| **Curriculum mapping** | Y4: TypeScript; Y5: React/Next.js (TypeScript is a prerequisite for Vercel Academy course [26]) |

---

### 5.3 CUDA — Free vs. Paid Resources (Critical Distinction)

The evidence reveals an important split between genuinely free and paid NVIDIA CUDA resources:

#### Free CUDA resources (confirmed):

**Entry 5.3a: "An Even Easier Introduction to CUDA" (NVIDIA Technical Blog)**

| Field | Detail |
|---|---|
| **Title** | An Even Easier Introduction to CUDA (Updated) |
| **Creator/Institution** | NVIDIA Technical Blog |
| **URL** | https://developer.nvidia.com/blog/even-easier-introduction-cuda/ [50] |
| **Verified topics** | Writing CUDA kernels (`__global__`); Unified Memory with `cudaMallocManaged`; kernel launch syntax; thread and block indexing; grid-stride loops for large arrays; Unified Memory prefetching with `cudaMemPrefetchAsync`; example: adding two million-element arrays on GPU vs. CPU [50] |
| **Level** | Y4; requires C++ familiarity |
| **Hardware requirement** | CUDA-capable NVIDIA GPU or cloud GPU instance; free CUDA Toolkit required [50] |
| **Access model** | Fully free blog post [50] |
| **License** | NVIDIA Technical Blog (no reuse license stated) |
| **Quality evidence** | Official NVIDIA blog; practical hands-on walkthrough |
| **Curriculum mapping** | Y4: CUDA introduction |

**Entry 5.3b: NVIDIA CUDA Education Hub**

| Field | Detail |
|---|---|
| **Title** | NVIDIA CUDA Education Page |
| **Creator/Institution** | NVIDIA |
| **URL** | https://developer.nvidia.com/cuda-education [39] |
| **Verified free offerings** | Guided CUDA C++ notebooks (free); Guided CUDA Python notebooks (free); Accelerated Computing Hub with C++ and Python step-by-step tutorials and user guides [39] |
| **Also available** | CUDA Toolkit (free download); CUDA Programming Guide (official documentation) [39] |
| **Access model** | Hub tutorials are free; CUDA Toolkit is free [39] |
| **License** | Not stated [39] |

**Entry 5.3c: NVIDIA DLI Free Notebooks (Deep Learning Institute)**

| Field | Detail |
|---|---|
| **Title** | Free DLI Notebooks (Deep Learning, Accelerated Computing, Data Science) |
| **Creator/Institution** | NVIDIA Deep Learning Institute |
| **URL** | https://developer.nvidia.com/blog/get-free-training-in-deep-learning-accelerated-computing-and-data-science [30] |
| **Verified free content** | "An Even Easier Introduction to CUDA" (write parallel CUDA kernels, launch kernels, organize thread execution, manage CPU-GPU memory, profile code) [30]; RAPIDS cuDF notebook (GPU-accelerated DataFrame operations) [30]; "Building a Brain in 10 Minutes" (simple neural network) [30] |
| **Duration** | 10–60 minute notebooks [30] |
| **Access model** | "One-click notebooks" — free, no enrollment required for these specific notebooks [30] |

#### Paid CUDA resource (do NOT list as free):

**NVIDIA DLI Instructor-Led Workshop (Course ID: DLI+C-AC-01+V2)**
- Price: **USD 200** for 6-session public virtual workshop [38]
- Topics on course detail page were blank in extracted content [38]
- **Do not list as a free resource** [38]

#### Paid DLI courses referenced (not free):
- "Getting Started with Accelerated Computing in Modern CUDA C++" — described as "over 8 hours of material with a DLI Certificate of Competency" [50]; pricing not confirmed free from evidence
- "Fundamentals of Accelerated Computing with CUDA Python" — mentioned alongside paid DLI courses [50]

**Curriculum mapping:** Y4: CUDA (free: blog post + hub notebooks + free DLI notebooks); Y7: cloud engineering GPU workloads.

---

## Part VI: Year 5 — Backend Engineering, React, Next.js, Docker, Kubernetes, Kafka

### 6.1 React

| Field | Detail |
|---|---|
| **Title** | React Documentation — Quick Start |
| **Creator/Institution** | Meta Open Source / React Team |
| **URL** | https://react.dev/learn [5] |
| **Verified topics** | React components (JavaScript functions returning markup); JSX syntax; CSS integration pattern; `useState` Hook; Hooks rules (top-level only); interactive examples (browser-runnable); link to Tic-Tac-Toe tutorial [5] |
| **Claimed scope** | "About 80% of the React concepts you will use on a daily basis" [5] |
| **Level** | Y5; JavaScript prerequisite |
| **Access model** | Fully free [5] |
| **License** | React is MIT licensed; documentation license: CC BY 4.0 (standard for Meta OSS docs — verify at github.com/reactjs/react.dev) |
| **Quality evidence** | Official React team documentation |
| **Curriculum mapping** | Y5: React |

---

### 6.2 Next.js

#### Entry 6.2a: Learn Next.js (Official)

| Field | Detail |
|---|---|
| **Title** | Learn Next.js |
| **Creator/Institution** | Vercel / Next.js Team |
| **URL** | https://nextjs.org/learn [6] |
| **Verified topics** | Step-by-step build of a full-stack dashboard web application; covers latest Next.js features; beginner to expert progression [6]; additional free guides on Prisma/Postgres full-stack apps, multi-tenant apps, Contentful CMS, Shopify ecommerce, headless WordPress [6] |
| **Level** | Y5; React knowledge prerequisite |
| **Access model** | Fully free [6] |
| **Quality evidence** | Official Vercel/Next.js documentation |
| **Curriculum mapping** | Y5: Next.js |

#### Entry 6.2b: Vercel Academy — Build with Next.js

| Field | Detail |
|---|---|
| **Title** | Build with Next.js (Vercel Academy) |
| **Creator/Institution** | Vercel |
| **URL** | https://vercel.com/academy/nextjs-foundations [26] |
| **Target version** | Next.js 16.4 [26] |
| **Verified topics** | App Router conventions; React Server and Client Components; client-server boundaries; Server Actions; routing; data fetching; caching; forms; error handling; custom error boundaries; Instant Navigations with Partial Prefetching; Cache Components; root params; Turbopack workflow; deployment to Vercel [26] |
| **Structure** | 27 lessons in 4 sections: Foundation & Setup (7), Core Features (9), Advanced Patterns (6), Polish & Presentation (5) [26] |
| **Prerequisites** | JavaScript/TypeScript familiarity; React components, hooks, state; Git; Node.js 20.9.0+ and pnpm; Vercel account [26] |
| **Level** | Y5 (intermediate) |
| **Access model** | "Self-paced", free [26]; deploys to Vercel from lesson 1 (Vercel account required) |
| **Quality evidence** | Official Vercel course; production-grade curriculum |
| **Curriculum mapping** | Y5: Next.js (advanced); deployment and cloud integration |
| **Caveat** | Requires a Vercel account for deployment exercises; Vercel free tier is available but adds a registration dependency |

---

### 6.3 Docker

| Field | Detail |
|---|---|
| **Title** | Docker Learn (Guides) |
| **Creator/Institution** | Docker Inc. |
| **URL** | https://docs.docker.com/guides [8] |
| **Verified topics** | Containers and images; running an app; named volumes and bind mounts; Docker Compose; multi-container apps with MySQL; Docker Hub publishing; image layers and build cache; multi-stage builds for Node.js; securing software supply chain (trusted base images, vulnerability remediation, image signing) [8] |
| **Learning paths** | Beginner (containers, images, app run, data, Compose); Intermediate (Docker Sandbox kits); Advanced (supply chain security) [8] |
| **New content** | 6 guides published Oct 21, 2026 [8] |
| **Format** | Concept videos + hands-on browser-based terminals + project guides [8] |
| **Level** | Y5 (beginner to intermediate) |
| **Access model** | Fully free [8] |
| **License** | Docker documentation: Apache 2.0; Docker Engine: Apache 2.0 |
| **Quality evidence** | Official Docker documentation |
| **Curriculum mapping** | Y5: Docker; Y7: cloud engineering |

---

### 6.4 Kubernetes

| Field | Detail |
|---|---|
| **Title** | Kubernetes Documentation |
| **Creator/Institution** | Cloud Native Computing Foundation (CNCF) / Kubernetes community |
| **URL** | https://kubernetes.io/docs/home/ [9] |
| **Verified topics** | Container orchestration; deploying applications; cluster setup; task how-to guides; command line reference; API resource types; setup tool documentation; training and certification links [9] |
| **Hosting** | CNCF open source project [9] |
| **Documentation scope** | Current version + 4 previous versions [9] |
| **Level** | Y5 (intermediate); assumes Docker knowledge |
| **Access model** | Fully free [9] |
| **License** | CC BY 4.0 (Kubernetes documentation standard) |
| **Quality evidence** | Official CNCF/Kubernetes documentation |
| **Curriculum mapping** | Y5: Kubernetes; Y7: cloud engineering |

---

### 6.5 Apache Kafka

| Field | Detail |
|---|---|
| **Apache Kafka Official Documentation** | URL: https://kafka.apache.org/documentation/ [7]. Covers: Key Concepts, APIs, Configuration, Design, Implementation, Operations, Security, Clients, Kafka Connect, Kafka Streams [7]. Current release: 4.4 [7]. Fully free; Apache License 2.0. |
| **Confluent Developer Courses** | URL: https://developer.confluent.io/courses [37]. |

**Confluent course catalogue (verified):** [37]

| Course | Modules | Duration | Level |
|---|---|---|---|
| Apache Kafka 101 | 16 | 1 hr 16 min | Fundamentals |
| Apache Flink 101 (stream processing) | 21 | 3 hr 52 min | Fundamentals |
| Kafka Connect 101 | 15 | 1 hr 29 min | Intermediate |
| Apache Kafka Internal Architecture (by Jun Rao, original author) | 15 | 2 hr 31 min | Advanced |
| Designing Event-Driven Microservices | 25 | 2 hr 46 min | Intermediate |
| Practical Event Modeling | 12 | 1 hr | Intermediate |
| Kafka Security + Confluent Cloud Security | — | — | Intermediate |

**Access model:** Confluent developer courses are free-to-access on developer.confluent.io; no payment confirmed from primary source [37]. Certificates/credentials not investigated.

**⚠️ "Kafka: The Definitive Guide" ebook — GAP:** This O'Reilly ebook is frequently cited as freely available via Confluent's website. **No primary source in this evidence base confirms the current free access model for this specific ebook.** The page at developer.confluent.io/courses [37] does not mention the ebook. Flag as *unverified* and check at confluent.io/resources/kafka-the-definitive-guide/ before cataloguing.

**Curriculum mapping:** Y5: Kafka; Y6: Distributed systems; Y7: cloud data engineering.

---

### 6.6 Backend Engineering: Node.js and gRPC

#### Node.js

| Field | Detail |
|---|---|
| **Title** | Learn Node.js |
| **Creator/Institution** | Node.js Foundation (OpenJS Foundation) |
| **URL** | https://nodejs.org/learn [53] |
| **Verified topics** | Getting started, command line, HTTP, file system, asynchronous work, concurrency (child processes, worker threads, cluster), TypeScript integration, package management, diagnostics, testing (built-in test runner), security [53] |
| **Level** | Y5; JavaScript prerequisite |
| **Access model** | Fully free [53] |
| **License** | Node.js is MIT licensed; documentation: CC BY 4.0 |
| **Curriculum mapping** | Y5: Backend engineering |

#### Go Backend Resources (from §4.5)

The official Go documentation [4] also covers:
- RESTful API development with Go and Gin framework [4]
- Writing Web Applications guide [4]
- Accessing relational databases via `database/sql` with SQL injection guidance [4]

These are relevant to Y5 backend engineering.

#### gRPC

| Field | Detail |
|---|---|
| **Title** | gRPC Guides |
| **Creator/Institution** | gRPC project (CNCF) |
| **URL** | https://grpc.io/docs/guides [54] |
| **Verified topics** | Authentication, benchmarking, cancellation, compression, deadlines, error handling, flow control, health checking, interceptors, keepalive, metadata, OpenTelemetry metrics, performance best practices, reflection, request hedging, retry, service config, status codes, wait-for-ready [54] |
| **Level** | Y5–Y6; assumes distributed systems context |
| **Access model** | Fully free [54] |
| **License** | Apache 2.0 (gRPC); documentation license not stated |
| **Caveat** | Does not cover REST API design or microservices architecture — only gRPC-specific techniques [54] |
| **Curriculum mapping** | Y5–Y6: Backend engineering (gRPC) |

**⚠️ REST APIs and Microservices — GAP:** No primary source in the evidence base covers a free textbook or structured course on REST API design principles or microservices architecture specifically. The Go documentation [4] covers a RESTful API tutorial; the Kafka courses [37] cover event-driven microservices; Docker [8] and Kubernetes [9] cover deployment. For a structured microservices course, **this remains a gap** — recommend evaluating:
- Martin Fowler's microservices articles (martinfowler.com) — verify license
- Microsoft's microservices architecture guidance (docs.microsoft.com) — free but not OER

---

## Part VII: Year 6 — Systems Programming, Machine Learning, LLM Engineering, Cybersecurity, Distributed Systems

Year 6 resources largely draw on Edition 1 resources (OSTEP, D2L, fast.ai, CS229, Berkeley CS161, MIT 6.5840) supplemented by new evidence below.

### 7.1 Cybersecurity: Beyond Berkeley CS161

#### pwn.college (Arizona State University / CSE 365)

| Field | Detail |
|---|---|
| **Title** | pwn.college / CSE 365: Introduction to Cybersecurity |
| **Creator/Institution** | Arizona State University (via pwn.college platform) |
| **URL** | https://pwn.college [43] |
| **Verified syllabus (Summer 2026, 8 modules)** | Module 1: Linux Luminarium and Access Control; Module 2: Dealing with Data, Talking Web, SQL Playground; Module 3: Web Security; Module 4: Computing 101; Module 5: **Reverse Engineering**; Module 6: **Binary Exploitation**; Module 7: Intercepting Communications; Module 8: Cryptography [43] |
| **Coverage scope** | Full security stack from CPU → kernel → userspace → networking → cryptography → browser → HTTP server → web application [43] |
| **Access model** | "We run the pwn.college platform, and make all of the content publicly available to the world." [43] No enrollment required; challenges can be worked before or after the semester [43] |
| **Quality evidence** | ASU academic course (CSE 365); challenge-based learning on a research-backed platform |
| **Curriculum mapping** | Y6: Cybersecurity (reverse engineering, binary exploitation, web security) |
| **Caveats** | URL retrieved is the Summer 2026 syllabus page; check pwn.college for the always-available challenge archive |

#### OpenSecurityTraining2

| Field | Detail |
|---|---|
| **Title** | OpenSecurityTraining2 |
| **Creator/Institution** | OpenSecurityTraining2 (Xeno Kovah and others) |
| **URL** | https://ost2.fyi/ [44] |
| **Mission** | "Provide the world's deepest and best cybersecurity training" [44] |
| **Access model** | "Anyone can freely take our self-paced classes at any time. No waiting for class enrollments to open up." [44] |
| **License** | "Materials for all classes are freely available under open source licenses such as Creative Commons. That means other instructors can use and remix materials in their own classes." [44] |
| **Quality evidence** | Purpose-built for high-skill cybersecurity career pathways [44]; includes deep reverse engineering and exploit development content |
| **Curriculum mapping** | Y6–Y7: Security research, reverse engineering, exploit development |
| **Caveat** | Individual course syllabi not retrieved; verify specific course topics at ost2.fyi before cataloguing individual courses |

---

## Part VIII: Year 7 — Cloud Engineering, Bioinformatics, Enterprise DBA, Security Research, Embedded Systems, Interactive Graphics, Capstone

### 8.1 Cloud Engineering

#### Google Cloud Skills Boost

| Field | Detail |
|---|---|
| **Title** | Google Cloud Skills Boost |
| **Creator/Institution** | Google Cloud |
| **URL** | https://cloudskillsboost.google [58] |
| **Verified topics** | AI learning (Vertex AI, Gemini, AutoML, Prompt Design); certificate learning paths; skill badge courses [58] |
| **Access model** | GEAR program: 35 monthly credits for hands-on learning at **no cost** [58]; some content accessible without credits; certifications require paid proctored exam [58] |
| **Curriculum mapping** | Y7: Cloud engineering (GCP focus) |
| **Caveats** | Primarily GCP-focused; general cloud engineering curriculum requires supplementing with AWS/Azure resources; GEAR program eligibility not confirmed from evidence |

#### Microsoft Azure Training

| Field | Detail |
|---|---|
| **Title** | Microsoft Azure Training |
| **Creator/Institution** | Microsoft |
| **URL** | https://learn.microsoft.com/en-us/training/azure/ [59] |
| **Verified topics** | Self-paced learning paths and modules; Cloud Adoption Framework; Azure Well-Architected Framework; instructor-led virtual training days (free, multiple languages/time zones) [59] |
| **Access model** | Self-paced modules and Microsoft Virtual Training Days are **free** [59]; certification exams are paid [59] |
| **Quality evidence** | Official Microsoft documentation |
| **Curriculum mapping** | Y7: Cloud engineering (Azure focus) |

**⚠️ Terraform and CNCF Landscape — GAP:** No primary source in the evidence base covers Terraform (HashiCorp) or the CNCF Landscape guide specifically. For Terraform: developer.hashicorp.com/terraform/tutorials offers free tutorials (verify license separately — not in evidence). For CNCF Landscape: landscape.cncf.io is freely accessible. Both should be verified before cataloguing.

---

### 8.2 Bioinformatics

**⚠️ Critical Access Model Clarification:**

The Bioinformatics Algorithms interactive textbook is **not freely available** in its full interactive form:
- **Full interactive text**: USD 89.95 (one-time) or USD 49/month with 7-day free trial on Cogniterra [33][48]
- **Free chapters**: Only Chapters 1–5 have confirmed free "Read chapter" links; Chapters 6–11 show only FAQ links with no free read link [48]
- **Free programming exercises**: Available on **Rosalind** (rosalind.info) — "named in honor of Rosalind Franklin" [33]; exercises from the textbook are free on Rosalind [33]
- **Coursera Bioinformatics Specialization**: Yields a certificate; audit model should be verified before listing [33]

| Field | Detail |
|---|---|
| **Title** | Bioinformatics Algorithms (Chapters 1–5 free; Rosalind exercises free) |
| **Creator/Institution** | Phillip Compeau and Pavel Pevzner |
| **URL** | Read free chapters: https://www.bioinformaticsalgorithms.org/read-the-book [48]; exercises: rosalind.info |
| **Free content** | Chapters 1–5 (DNA replication origins, genome assembly, gene comparison, fragile genome regions — partial list [48]); programming exercises on Rosalind [33] |
| **Paid content** | Chapters 6–11 and full interactive version [48] |
| **Curriculum mapping** | Y7: Bioinformatics |
| **Recommendation** | Catalogue Rosalind (rosalind.info) as the primary free bioinformatics programming practice resource; use free chapters for conceptual coverage; flag interactive book as paid |

---

### 8.3 Enterprise Database Administration (PostgreSQL)

Two strong free resources are confirmed:

#### Postgres Professional DBA1 Course

| Field | Detail |
|---|---|
| **Title** | DBA1: Basic PostgreSQL 16 Administration |
| **Creator/Institution** | Postgres Professional (Russian PostgreSQL company) |
| **URL** | Announced at https://habr.com/en/companies/postgrespro/news/950772 [24]; materials at Postgres Professional community portal (exact URL not retrieved — verify at postgrespro.com) |
| **Verified topics** | PostgreSQL installation; psql; architecture (MVCC, vacuuming, buffer cache, WAL); data organization; monitoring; security and access control; backup and replication [24] |
| **Duration** | Recommended 3 days [24] |
| **Prerequisites** | Basic knowledge of databases, SQL, and Unix-like operating systems [24] |
| **Target audience** | Junior DBAs, application developers, system administrators, students [24] |
| **Access model** | "All course materials, including presentations and the student guide, can be downloaded for free from the Postgres Professional community portal." [24] Fully free downloads [24] |
| **License** | Not stated in evidence |
| **Quality evidence** | Official Postgres Professional release; covers PostgreSQL 16 [24] |
| **Curriculum mapping** | Y7: Enterprise database administration |
| **Caveat** | Exact download URL not retrieved; verify at postgrespro.com/education/dba1 before publication |

#### Kolom.io — Database Administration with PostgreSQL

| Field | Detail |
|---|---|
| **Title** | Database Administration with PostgreSQL |
| **Creator/Institution** | Kolom.io |
| **URL** | https://kolom.io/courses/database-administration [25] |
| **Verified topics** | PostgreSQL internals (processes, shared buffers, WAL, checkpoints, MVCC, vacuum); backups with PITR; streaming replication and failover; query tuning with pg_stat_statements; security (roles, row-level security); upgrades and on-call runbooks; contrasts with managed services (Amazon RDS, Google Cloud SQL, Azure Database for PostgreSQL) [25] |
| **Structure** | 6 lessons; ~4–5 hours reading + practice; 6 podcast episodes; 10 checked exercises; capstone project (800 GB production database, RPO 5 min, RTO 1 hour) [25] |
| **Prerequisites** | Comfortable SQL (joins, indexes, transactions); basic Linux CLI [25] |
| **Level** | Intermediate [25] |
| **Access model** | "Every lesson, podcast episode, exercise, quiz and final exam is free, so you can finish the course without paying." [25] Paid tier adds certificate, lab challenges, weekly extras, mentor [25] |
| **Quality evidence** | Auto-checked SQL exercises running on real PostgreSQL in-browser [25]; production-grade capstone scenario |
| **Curriculum mapping** | Y7: Enterprise database administration |
| **Caveats** | Minor inconsistency noted: final exam stated as "10 questions" in one place and "15 questions" in another on the same page [25]; verify before publication. No reuse license stated for course materials |

---

### 8.4 Embedded Systems

Two free textbook resources are confirmed:

#### Lee & Seshia — Introduction to Embedded Systems

| Field | Detail |
|---|---|
| **Title** | Introduction to Embedded Systems: A Cyber-Physical Systems Approach, 2nd Edition (v2.2) |
| **Creator/Institution** | Edward Ashford Lee and Sanjit Arunkumar Seshia, UC Berkeley |
| **URL** | PDF: https://ptolemy.berkeley.edu/books/leeseshia/releases/LeeSeshia_DigitalV2_2.pdf [40]; download page: https://leeseshia.org/download.html [46] |
| **Publisher** | MIT Press (ISBN 978-0-262-53381-2, 2017) [46] |
| **License** | **CC BY-NC-ND 4.0** — free to download and use; no derivatives [40] |
| **Verified topics** | Modeling dynamic behaviors: continuous dynamics, discrete dynamics, hybrid systems, state machine composition, concurrent models of computation; Design of embedded systems: sensors and actuators, embedded processors, memory architectures, I/O, multitasking, scheduling (rate monotonic, earliest deadline first); Analysis and verification: invariants and temporal logic, equivalence, security/privacy including cryptographic primitives [40] |
| **Prerequisites** | Machine structures, programming, discrete mathematics, algorithms, signals and systems [40] |
| **Level** | Advanced undergraduate / introductory graduate (Y7) |
| **Quality evidence** | MIT Press publication; Berkeley faculty authors; widely adopted in embedded systems courses |
| **Curriculum mapping** | Y7: Embedded systems |
| **Caveats** | Does not fully cover networking, fault tolerance, control theory, hardware/software codesign (noted by authors as future work) [40]. CC BY-NC-ND means **no derivatives** — cannot be adapted by instructors |

#### Valvano & Yerraballi — Embedded Software in C for ARM Cortex-M

| Field | Detail |
|---|---|
| **Title** | Embedded Software in C for an ARM Cortex M |
| **Creator/Institution** | Jonathan Valvano and Ramesh Yerraballi, UT Austin |
| **URL** | https://users.ece.utexas.edu/~valvano/embed/legal.htm [47]; course site: https://users.ece.utexas.edu/~valvano/Volume1/E-Book [34] |
| **Companion textbook** | *Embedded Systems: Introduction to ARM Cortex-M Microcontrollers* (2014, ISBN 978-1477508992) [34] |
| **edX course** | UTAustinX UT.6.02x (ran January 2015–December 2020) [34] |
| **Verified access** | Web content (videos on YouTube and Amazon S3, text material) freely available [34]; quizzes and graded labs required the edX platform (course no longer running since 2020) [34] |
| **Quality evidence** | UT Austin faculty; university-developed course; edX institutional partnership |
| **Curriculum mapping** | Y7: Embedded systems (ARM Cortex-M focus) |
| **Caveats** | edX course ended December 2020; graded materials unavailable. Web content described as pre-edX version and "may be more inaccurate" than edX version [34]. License of web materials not stated [47] |

---

### 8.5 Interactive Graphics

Three resources are confirmed with different coverage profiles:

#### Eck's Introduction to Computer Graphics (Primary Recommendation)

| Field | Detail |
|---|---|
| **Title** | Introduction to Computer Graphics, Version 1.3.1 (January 2021) |
| **Creator/Institution** | David J. Eck, Hobart and William Smith Colleges |
| **URL** | Title page (v1.3): https://math.hws.edu/eck/cs424/graphicsbook-1.3/ [45]; Preface (v1.2): https://math.hws.edu/eck/cs424/graphicsbook-1.2/preface.html [36] |
| **Download** | Web site download (24 MB zip); PDF versions (linked 456 pp; unlinked 463 pp) [45]; printed copy at lulu.com at cost [45] |
| **License** | **CC BY-NC-SA 4.0** [45] — free to redistribute and modify for non-commercial purposes with attribution |
| **Verified chapter coverage** | Ch. 1: Introduction; Ch. 2: 2D graphics (Java, JavaScript, SVG); Ch. 3–4: OpenGL 1.1 (geometry, light and material); Ch. 5: Three.js; Ch. 6–7: WebGL (introduction + 3D); Ch. 8: Beyond realtime graphics; Appendix B: Blender 3D modeling; Appendix C: Gimp and Inkscape [36][45] |
| **Code languages** | Java, C, and JavaScript [36] |
| **Level** | Third or fourth year undergraduate (Y7) [36] |
| **Quality evidence** | Author has taught computer graphics ~30 years [36]; Open Textbook Library listed (see Edition 1 catalogue [23]) |
| **Reviews** | Mixed: comprehensiveness rated 1/5 by one reviewer (Brian Barsky) for lacking concepts/mathematics/physics/algorithms found in standard graphics textbooks [23]; another reviewer flags OpenGL 1.1 as outdated [23] |
| **Curriculum mapping** | Y7: Interactive graphics |
| **Caveats** | OpenGL 1.1 is deprecated in modern OpenGL; GPU shader programming (GLSL, Vulkan) not covered. Version 1.4 with a WebGPU chapter was under construction as of Summer 2023 [45] — check math.hws.edu/graphicsbook for updates |

#### Learn Computer Graphics Using WebGL (Brown University)

| Field | Detail |
|---|---|
| **Title** | Learn Computer Graphics Using WebGL |
| **Creator/Institution** | C. Wayne Brown, Southern Utah University (built with Runestone) |
| **URL** | http://webgl.brown37.net/ [35] |
| **Verified access** | Open-source interactive textbook; build files freely available [35]; sequential lessons with self-assessment questions [35] |
| **Topics** | 3D computer graphics with WebGL (browser-based OpenGL) [35] |
| **Level** | Undergraduate |
| **Access model** | Fully free [35] |
| **License** | Open source (exact license not stated from evidence — verify at webgl.brown37.net) |
| **Curriculum mapping** | Y7: Interactive graphics (WebGL focus) |
| **Caveats** | Exact license not confirmed from evidence; verify before cataloguing as OER |

---

## Part IX: Topic-to-Resource Coverage Matrix

The following matrix maps the user's curriculum topics to the best verified free resource(s) for each. ✅ = strong free coverage confirmed; ⚠️ = partial/limited free coverage; ❌ = gap (no adequate free resource confirmed).

### Year 2

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| Java / OOP | CS 61B (Berkeley) + Oracle JDK 21 docs | Free-to-read / free | [29][31][49][52] |
| C programming | CS50x (Weeks 1–5) + Beej's Guide to C | Free | [17] + Edition 1 |
| Algorithms / Data Structures | CS 61B + MIT 6.006 OCW + Open Guide to DSA | Free | [31][49] + Edition 1 |
| Memory management | MIT 6.004 OCW (virtual memory unit) + OSTEP | Free; CC BY-NC-SA | [11][12] + Edition 1 |
| Relational databases / SQL | CS50 SQL + PostgreSQL docs | Free | Edition 1 |

### Year 3

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| POSIX C sockets | Beej's Guide to Network Programming | Free; CC BY-NC-ND 3.0 | [17][18] |
| TCP/IP concepts | Beej's Guide to Network Concepts + Dordal networking | Free; CC BY-NC-ND 3.0 | [56] + Edition 1 |
| Wireshark packet analysis | Wireshark User's Guide (official) | Free; GPL | [51][55] |
| Cisco Packet Tracer | ❌ **GAP** — not in evidence base | — | — |
| Web crawling | Manning et al. IR book Ch. 20 (free PDF) | Free-to-read (no OER license) | [19] |
| Inverted indexes | Manning et al. IR book Ch. 1–5 | Free-to-read | [19] |
| tf-idf / vector space | Manning et al. IR book Ch. 6 | Free-to-read | [19] |
| Neural IR / ranking | ❌ **GAP** — no adequate free textbook confirmed | — | — |
| Go concurrency | A Tour of Go + Go Wiki LearnConcurrency | Free | [3][4][22] |
| Raft consensus | Raft paper + MIT 6.5840 Lab 3 + lecture notes | Free-to-read | [10][20][21] |
| Cloud VM layouts | ⚠️ **GAP** — GCP/Azure training covers cloud broadly, not VM layouts specifically | — | [58][59] |

### Year 4

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| Theory of computation | Barak IntroTCS + MIT 6.046J OCW | Free | Edition 1 + [14] |
| Compiler construction | Crafting Interpreters + NPTEL (verify) | Free-to-read + free | Edition 1 |
| Stanford CS143 | ❌ **PAID** ($6,300) | Paid | [27][28] |
| Rust | The Rust Programming Language ("The Book") | Free | Edition 1 |
| TypeScript | TypeScript Handbook (official) | Free | [2] |
| CUDA (intro) | NVIDIA blog post + hub notebooks + free DLI notebooks | Free | [30][39][50] |
| CUDA (deep courses) | ⚠️ DLI instructor-led: **PAID** ($200+) | Paid | [38] |

### Year 5

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| Backend engineering | Node.js Learn + Go docs (REST/Gin) | Free | [4][53] |
| gRPC | gRPC official guides | Free | [54] |
| REST APIs / microservices | ⚠️ **Partial gap** — no structured free course | — | — |
| React | React docs (react.dev/learn) | Free | [5] |
| Next.js | Learn Next.js + Vercel Academy | Free | [6][26] |
| Docker | Docker Learn (official guides, Oct 2026) | Free | [8] |
| Kubernetes | Kubernetes docs (CNCF) | Free; CC BY 4.0 | [9] |
| Kafka | Apache Kafka docs + Confluent developer courses | Free | [7][37] |
| Kafka: Definitive Guide ebook | ⚠️ **UNVERIFIED** free access | — | — |

### Year 6

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| Systems programming | OSTEP + Rust Book + Go docs | Free | Edition 1 + [4] |
| Machine learning | D2L + ISLR + Stanford CS229 | Free | Edition 1 |
| LLM engineering | LLM Course (Labonne/HuggingFace) | Free | Edition 1 |
| Cybersecurity | Berkeley CS161 + pwn.college + OST2 | Free | Edition 1 + [43][44] |
| Reverse engineering / exploit dev | pwn.college (Modules 5–6) + OST2 | Free | [43][44] |
| Distributed systems | MIT 6.5840 (labs + notes) | Free-to-read | [41][42] |

### Year 7

| Topic | Best Free Resource(s) | Access | Evidence |
|---|---|---|---|
| Cloud engineering (GCP) | Google Cloud Skills Boost (GEAR program) | Free (with GEAR) | [58] |
| Cloud engineering (Azure) | Microsoft Azure Training (self-paced + virtual days) | Free | [59] |
| Cloud engineering (Terraform) | ❌ **GAP** — not in evidence | — | — |
| Cloud engineering (CNCF) | Kubernetes docs (CNCF) | Free | [9] |
| Bioinformatics | Rosalind (exercises) + IRA Chs. 1–5 | Free | [33][48] |
| Bioinformatics (full interactive) | ❌ **PAID** ($89.95) | Paid | [33][48] |
| Enterprise DBA (PostgreSQL) | Postgres Pro DBA1 + Kolom.io course | Free (download) / Free (core) | [24][25] |
| Security research | pwn.college + OpenSecurityTraining2 | Free | [43][44] |
| Embedded systems | Lee & Seshia (CC BY-NC-ND) + Valvano/Yerraballi web | Free PDF / Free-to-read | [40][46][47] |
| Interactive graphics | Eck CG textbook (CC BY-NC-SA) + WebGL Brown | Free | [23][36][45][35] |
| Capstone research | MIT 6.5840 project + CS50 final project pattern | Free | [41] + Edition 1 |

---

## Part X: Identified Gaps — Prioritized Publication Plan

### Tier 1 — Critical Gaps (Address Before Launch)

| Gap | Impact | Recommended Action |
|---|---|---|
| Cisco Packet Tracer free access | Y3: Networking lab tool widely used in education | Verify at netacad.com; catalogue if free registration model confirmed |
| Neural IR / ranking resources | Y3: Growing field; Manning 2008 predates neural methods | Commission a curated reading list from ACL Anthology (open access papers) + Hugging Face course modules; flag as "reading list" not "textbook" |
| "Kafka: The Definitive Guide" ebook | Y5: Commonly listed as free; unverified | Check confluent.io/resources/kafka-the-definitive-guide/ and confirm access model |
| Cloud VM layouts course | Y3: Specific topic not covered by any confirmed resource | Develop a module using GCP/AWS official documentation (free tier labs); commission from cloud partners |
| Free full bioinformatics textbook | Y7: Paid beyond Ch. 5 | Catalogue Rosalind + free chapters as primary; flag interactive version as paid; identify if Pevzner has lecture videos on UCSD extension |

### Tier 2 — Important Gaps (Address in First Update Cycle)

| Gap | Impact | Recommended Action |
|---|---|---|
| REST APIs / microservices structured course | Y5: Architecture knowledge gap | Evaluate Microsoft microservices docs + Fowler articles; verify licenses |
| Terraform / IaC | Y7: Industry-standard tool | Verify HashiCorp developer tutorials (developer.hashicorp.com) — not in evidence |
| NPTEL Compiler Design syllabus | Y4: Edition 1 flagged; still unverified | Manual verification of NPTEL course page required |
| Rust for systems programming (depth) | Y4/Y6: "The Book" covers language; lacks OS/kernel context | Evaluate Rust OS development resources (phil-opp.com "Writing an OS in Rust") — not in evidence |
| C programming open textbook | Y2: Flagged in Edition 1; remains a gap | Monitor Open Textbook Library; consider commissioning |

### Tier 3 — Enhancement Opportunities

| Gap | Impact | Recommended Action |
|---|---|---|
| Berkeley CS186 (Databases) current semester access | Y2–Y3 | Monitor cs186berkeley.com for stable hosting |
| WebGPU / modern graphics API | Y7: OpenGL 1.1 is deprecated | Await Eck v1.4 (WebGPU chapter in progress [45]); evaluate WebGPU official tutorials |
| Cisco Packet Tracer alternatives | Y3: If Packet Tracer remains gated | Evaluate GNS3 (open source network simulator) |
| Academic peer-reviewed IR papers | Y3: Neural IR | Establish ACL Anthology reading list with stable arXiv preprint links |

---

## Part XI: Recommended Curriculum Sequence (Nova Knowledge Commons)

The following sequence uses only the user's supplied curriculum wording, with resource assignments drawn from confirmed evidence:

### Year 2
1. **Java and OOP** → CS 61B (Berkeley) [49] + Oracle JDK 21 docs [52] + *Java, Java, Java* (Edition 1, CC BY)
2. **C programming** → CS50x C weeks (Edition 1) + Beej's Guide to C [17]
3. **Algorithms and data structures** → CS 61B + MIT 6.006 OCW (Edition 1) + Open Guide to DSA (Edition 1)
4. **Memory management** → MIT 6.004 OCW (virtual memory, Unit 16) [11][12] + OSTEP (Edition 1)
5. **Relational databases / SQL** → CS50 SQL + PostgreSQL docs (Edition 1)

### Year 3
6. **POSIX C sockets** → Beej's Guide to Network Programming [17][18]
7. **TCP/IP and Wireshark** → Beej's Guide to Network Concepts [56] + Wireshark User's Guide [55]
8. **Cisco Packet Tracer** → ⚠️ *Pending verification; catalogue when confirmed*
9. **Web crawling, inverted indexes, tf-idf** → Manning, Raghavan & Schütze *Introduction to Information Retrieval* (Chs. 1–6, 20) [19]
10. **Neural IR / ranking** → ❌ *Gap — to be addressed in Tier 1 plan*
11. **Go concurrency** → A Tour of Go [3] + Go Wiki LearnConcurrency [22] + Go docs [4]
12. **Raft consensus** → Raft paper [10] + MIT 6.5840 Lab 3 specification [20] + lecture notes [21]
13. **Cloud VM layouts** → ❌ *Gap — to be addressed in Tier 1 plan*
14. **Distributed systems (intro)** → MIT 6.5840 schedule + 6.033 Chapter 9 [42]

### Year 4
15. **Theory of computation** → Barak *Introduction to Theoretical Computer Science* (Edition 1) + MIT 6.046J OCW [14]
16. **Compiler construction** → *Crafting Interpreters* (Edition 1) + NPTEL (verify) + MIT 6.004 Unit 11 [12]
17. **Rust** → *The Rust Programming Language* ("The Book") (Edition 1)
18. **TypeScript** → TypeScript Handbook [2]
19. **CUDA** → NVIDIA blog intro [50] + CUDA hub notebooks [39] + free DLI notebooks [30]

### Year 5
20. **Backend engineering** → Node.js Learn [53] + Go backend docs [4] + gRPC guides [54]
21. **React** → React docs [5]
22. **Next.js** → Learn Next.js [6] + Vercel Academy [26]
23. **Docker** → Docker Learn [8]
24. **Kubernetes** → Kubernetes docs [9]
25. **Kafka** → Apache Kafka docs [7] + Confluent developer courses [37]

### Year 6
26. **Systems programming** → OSTEP (Edition 1) + Rust Book (Edition 1) + Go systems docs [4]
27. **Machine learning** → D2L + ISLR + Stanford CS229 (Edition 1)
28. **LLM engineering** → LLM Course (Labonne) (Edition 1)
29. **Cybersecurity** → Berkeley CS161 (Edition 1) + pwn.college [43] + OpenSecurityTraining2 [44]
30. **Distributed systems** → MIT 6.5840 (labs 1–5 full sequence) [41][42]

### Year 7
31. **Cloud engineering** → Google Cloud Skills Boost [58] + Azure Training [59]
32. **Bioinformatics** → Rosalind (exercises) [33] + Manning/Pevzner free chapters [48]
33. **Enterprise database administration** → Postgres Pro DBA1 [24] + Kolom.io [25]
34. **Security research** → pwn.college (reverse engineering, exploit dev) [43] + OpenSecurityTraining2 [44]
35. **Embedded systems** → Lee & Seshia *Introduction to Embedded Systems* [40][46] + Valvano web materials [47]
36. **Interactive graphics** → Eck *Introduction to Computer Graphics* [45][36]
37. **Capstone research** → MIT 6.5840 optional project [41] + CS50 final project model (Edition 1)

---

## Part XII: Access Model and License Quick-Reference

| Resource | Free-to-Learn | Open-Licensed | License | Paid Components |
|---|---|---|---|---|
| CS 61B (Berkeley) | ✅ | ❌ | None stated | None (self-study) |
| Oracle JDK 21 docs | ✅ | ❌ | Oracle doc license | None |
| CMU 15-213 description | ✅ | ❌ | None | Labs (semester-only), textbook |
| CS:APP3e textbook | ❌ | ❌ | Commercial | Full purchase required |
| MIT 6.004 OCW | ✅ | ✅ | CC BY-NC-SA | None |
| MIT 6.033 OCW | ✅ | ✅ | CC BY-NC-SA | Textbook Part I commercial |
| MIT 6.046J OCW | ✅ | ✅ | CC BY-NC-SA | CLRS textbook commercial |
| Beej's Network Programming | ✅ | ✅ (C code PD) | CC BY-NC-ND 3.0 / PD | None |
| Beej's Network Concepts | ✅ | ✅ (code PD) | CC BY-NC-ND 3.0 / PD | None |
| Wireshark + User's Guide | ✅ | ✅ | GPL (software) | None |
| Manning et al. IR book (online chs.) | ✅ | ❌ | Not stated | Print edition |
| A Tour of Go | ✅ | ✅ | BSD | None |
| Go documentation | ✅ | ✅ | BSD / CC BY | None |
| MIT 6.5840 labs/notes | ✅ | ❌ | Not stated | None (self-study) |
| Raft paper | ✅ | ❌ | Not stated | None |
| Stanford CS143 (Online) | ❌ | ❌ | Commercial | $6,300 tuition |
| TypeScript Handbook | ✅ | ✅ | Open source | None |
| NVIDIA CUDA blog post | ✅ | ❌ | Not stated | GPU hardware |
| NVIDIA CUDA hub notebooks | ✅ | ❌ | Not stated | GPU hardware |
| NVIDIA DLI instructor-led | ❌ | ❌ | Commercial | $200+ |
| React docs | ✅ | ✅ | MIT (code) / CC BY | None |
| Learn Next.js (official) | ✅ | ✅ | MIT | None |
| Vercel Academy | ✅ | ❌ | Not stated | Vercel account req. |
| Docker Learn | ✅ | ✅ | Apache 2.0 | None |
| Kubernetes docs | ✅ | ✅ | CC BY 4.0 | None |
| Apache Kafka docs | ✅ | ✅ | Apache 2.0 | None |
| Confluent developer courses | ✅ | ❌ | Not stated | None confirmed |
| Kafka: Definitive Guide ebook | ⚠️ | ❌ | Unverified | Unverified |
| Node.js Learn | ✅ | ✅ | MIT | None |
| gRPC guides | ✅ | ✅ | Apache 2.0 | None |
| pwn.college | ✅ | ❌ | Not stated | None |
| OpenSecurityTraining2 | ✅ | ✅ | CC (varies by course) | None |
| Postgres Pro DBA1 | ✅ | ❌ | Not stated | None |
| Kolom.io PostgreSQL DBA | ✅ | ❌ | Not stated | Certificate, mentoring |
| Lee & Seshia Embedded Systems | ✅ | ✅ | CC BY-NC-ND 4.0 | Print edition |
| Valvano/Yerraballi embedded | ✅ | ❌ | Not stated | edX course ended |
| Eck Introduction to CG | ✅ | ✅ | CC BY-NC-SA 4.0 | Print at cost |
| WebGL Brown textbook | ✅ | ⚠️ | Not confirmed | None |
| Bioinformatics Algorithms (Chs. 1–5) | ✅ | ❌ | Not stated | Full book paid |
| Bioinformatics Algorithms (full) | ❌ | ❌ | Commercial | $89.95 |
| Rosalind (exercises) | ✅ | ❌ | Not stated | None |
| Google Cloud Skills Boost | ✅ | ❌ | Not stated | Certification exams |
| Microsoft Azure Training | ✅ | ❌ | Not stated | Certification exams |

---

## Part XIII: Review Workflow Recommendations

Building on the Edition 1 governance taxonomy, the following additional workflow steps are recommended based on findings in this report:

1. **Annual URL audit**: Course sites with semester-specific URLs (CS 61B: sp26.datastructur.es, fa25.datastructur.es) must be re-verified each semester. The EECS catalog page [29] is the stable reference; link to it, not to semester instances.

2. **Paid/free boundary monitoring**: NVIDIA DLI [38], Cogniterra/Bioinformatics Algorithms [33][48], and Kafka: The Definitive Guide represent resources that are commonly misclassified as free. Assign a reviewer to check these annually.

3. **License-vs-access tagging**: Implement a two-field tag system in the catalogue: `access: free-to-read` vs. `licensed: open (CC/MIT/Apache)`. Resources like MIT 6.5840 and Manning et al. IR book are free-to-read but not open-licensed — these distinctions matter for nova-se's adaptation and redistribution rights.

4. **Gap tracker**: Maintain a live gap registry (Cisco Packet Tracer, neural IR, cloud VM layouts, Terraform, free C textbook, Kafka ebook verification) with assigned resolution owners and quarterly review dates.

5. **Evidence quality flag**: Items marked ⚠️ UNVERIFIED (Kafka ebook, Cisco Packet Tracer, NPTEL compiler syllabus, WebGL Brown license) must be verified by a human reviewer accessing the primary URL before publication in the student-facing catalogue.

---

*This report is based on 59 primary sources retrieved on 28 November 2026. All URLs should be verified immediately before publication as course sites, documentation versions, and access models change. Items marked ⚠️ or ❌ have not been confirmed by primary evidence and must not be published as free resources without additional verification.*

---

## Primary source URLs

1. https://cs143.stanford.edu
2. https://www.typescriptlang.org/docs/handbook/intro.html
3. https://go.dev/tour/concurrency/1
4. https://go.dev/doc
5. https://react.dev/learn
6. https://nextjs.org/learn
7. https://kafka.apache.org/documentation/
8. https://docs.docker.com/guides
9. https://kubernetes.io/docs/home/
10. https://raft.github.io
11. https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/syllabus
12. https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/pages/calendar
13. https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/pages/syllabus
14. https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/syllabus
15. https://cs.cmu.edu/~213/syllabus/syllabus.pdf
16. https://www.cs.cmu.edu/~213/
17. https://beej.us/guide
18. https://beej.us/guide/bgnet/html
19. https://nlp.stanford.edu/IR-book
20. https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html
21. https://pdos.csail.mit.edu/6.824/notes/l-raft2.txt
22. https://go.dev/wiki/LearnConcurrency
23. https://open.umn.edu/opentextbooks/textbooks/introduction-to-computer-graphics
24. https://habr.com/en/companies/postgrespro/news/950772
25. https://kolom.io/courses/database-administration
26. https://vercel.com/academy/nextjs-foundations
27. https://online.stanford.edu/courses/cs143-compilers
28. https://bulletin.stanford.edu/courses/1056721
29. https://www2.eecs.berkeley.edu/Courses/CS61B/
30. https://developer.nvidia.com/blog/get-free-training-in-deep-learning-accelerated-computing-and-data-science
31. https://fa25.datastructur.es/
32. https://csapp.cs.cmu.edu/3e/curriculum.html
33. https://www.bioinformaticsalgorithms.org/online-courses
34. https://users.ece.utexas.edu/~valvano/Volume1/E-Book
35. http://webgl.brown37.net/
36. https://math.hws.edu/eck/cs424/graphicsbook-1.2/preface.html
37. https://developer.confluent.io/courses
38. https://learn.nvidia.com/courses/course-detail?course_id=course-v1:DLI+C-AC-01+V2
39. https://developer.nvidia.com/cuda-education
40. https://ptolemy.berkeley.edu/books/leeseshia/releases/LeeSeshia_DigitalV2_2.pdf
41. https://pdos.csail.mit.edu/6.824/
42. https://pdos.csail.mit.edu/6.824/schedule.html
43. https://pwn.college/dojo/cse365-2026-summer/course/syllabus
44. https://ost2.fyi/
45. https://math.hws.edu/eck/cs424/graphicsbook-1.3/
46. https://leeseshia.org/download.html
47. https://users.ece.utexas.edu/~valvano/embed/legal.htm
48. https://www.bioinformaticsalgorithms.org/read-the-book
49. https://sp26.datastructur.es/
50. https://developer.nvidia.com/blog/even-easier-introduction-cuda/
51. https://wireshark.org/docs/
52. https://docs.oracle.com/en/java/javase/21
53. https://nodejs.org/learn
54. https://grpc.io/docs/guides
55. https://www.wireshark.org/docs/wsug_html/
56. https://beej.us/guide/bgnet0/html
57. https://cs61b-2.gitbook.io/cs61b-textbook-spring-2026
58. https://cloudskillsboost.google
59. https://learn.microsoft.com/en-us/training/azure/
