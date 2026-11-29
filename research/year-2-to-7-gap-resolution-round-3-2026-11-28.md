# Nova Knowledge Commons — Critical Gap Resolution Report
## Years 2–7 OER Catalogue, Research Round 3
### Current as of 28 November 2026

---

## Executive Summary

This report directly addresses the eight critical research gaps identified in the Round 2 Nova Knowledge Commons OER catalogue. Of the 24 primary sources retrieved, **21 yield substantive new evidence that partially or fully closes individual gaps**. However, the evidence brief confirms that **seven high- and medium-priority subquestions returned zero direct evidence**, requiring explicit gap acknowledgment and precise next-verification steps.

**Key decisions for the editorial board:**

| Gap | Status | Action Required |
|---|---|---|
| Cisco Packet Tracer access model | ❌ **Remains open** — zero primary evidence retrieved | Verify at netacad.com before publication |
| Neural IR / dense retrieval resources | ✅ **Partially closed** — Stavanger DAT640 course confirmed with neural IR topics; SBERT library confirmed | Stavanger assignments not public; gap in standalone OER textbook remains |
| Cloud VM layouts | ✅ **Substantially closed** — AWS Builder Center hypervisor article + cloud-init QEMU tutorial confirmed | No free AWS/GCP/Azure lab environment confirmed |
| Terraform / IaC tutorials | ✅ **Closed for official tutorials** — HashiCorp Developer free tutorials confirmed; OpenTofu gap remains | Verify OpenTofu at opentofu.org |
| NPTEL Compiler Design syllabus | ✅ **Closed** — 12-week weekly syllabus confirmed via Class Central secondary source | Session code noc26_cs56 not confirmed; verify at nptel.ac.in |
| Open-licensed C textbooks | ✅ **Closed** — Modern C (CC-licensed) + Illinois CS341 coursebook confirmed | Exact CC sub-license on Modern C needs one-click verification |
| REST API / microservices (Spring Boot, FastAPI, NestJS, OAuth2, Redis) | ✅ **Substantially closed** — Spring Boot quickstart, FastAPI tutorial, NestJS first-steps confirmed free; Redis University page failed to load | Redis University access model unverified; NestJS microservices chapter needs separate verification |
| Year 7 specialist track resources | ✅ **Substantially closed** — NCBI, EMBL-EBI, Nextflow, Snakemake, Biopython, Zephyr, ROS 2, Vulkan confirmed | WebGPU gap remains; free vs. paid infrastructure distinctions documented below |

**Three high-priority subquestions — University of Stavanger (iai-group) exact instructor/topics/license, Edinburgh TTDS exact schedule, and NPTEL noc26_cs56 exact weekly topics — have only partial evidence.** The Stavanger and Edinburgh findings are based on the GitHub repository and course schedule page retrieved; the NPTEL 12-week syllabus is based on a secondary source (Class Central). None should be published without the caveats documented below.

---

## Gap 1: Cisco Packet Tracer — Access Model and Free/Paid Status

### Finding: ❌ Gap Confirmed — Zero Primary Evidence Retrieved

No primary source for Cisco Networking Academy (netacad.com) or the Packet Tracer download page was retrieved in this research round. The evidence base contains **no verified claim** about whether Packet Tracer requires NetAcad registration, whether the software is free, or what the current official download URL is.

**What is known from prior rounds:** The earlier catalogue entry flagged this gap explicitly, noting that Cisco Networking Academy is the documented distribution channel. That flag stands.

**Precise next-verification step:** Navigate directly to `https://www.netacad.com/courses/packet-tracer` and `https://www.netacad.com/resources/lab-downloads`. Check whether (a) a free NetAcad account is required for download, (b) whether the companion introductory networking course is free-to-audit or requires payment, and (c) what the exact current URL for the installer download is. Record the page title, date accessed, and any stated license for the software and course materials.

**Catalogue instruction:** Mark Cisco Packet Tracer as **[ACCESS UNVERIFIED — do not publish until confirmed]** in the Year 3 resource table.

---

## Gap 2: Neural Information Retrieval and Ranking — Year 3

### Finding: ✅ Partially Closed — Two Confirmed Resources; Textbook Gap Remains

#### 2.1 University of Stavanger DAT640 — Information Retrieval and Text Mining (2024)

| Field | Detail |
|---|---|
| **Title** | DAT640: Information Retrieval and Text Mining (2024 Fall edition) |
| **Creator/Institution** | University of Stavanger (UiS), iai-group |
| **URL** | https://github.com/iai-group/ir-course-2024 |
| **Instructors** | Krisztian Balog (lecturer, course responsible), Petra Galuscakova (lecturer, project coordinator), Weronika Łajewska (TA) [8] |
| **Verified neural IR topics** | Module 6: Neural Networks for Language Processing; Module 7: Transformers; Module 8: Transformers in Information Retrieval [8] |
| **Other verified topics** | Intro to NLP (Module 5); Text Classification and Intent Recognition (Module 13); Feature extraction for learning to rank (Assignment A7); Learning to rank (Assignment A8); Subword tokenization (Assignment A10) [8] |
| **Access model — lectures** | GitHub repository contains lecture slides and exercises for all modules; publicly accessible [8] |
| **Access model — assignments** | **Assignments are NOT released publicly**, as they may be reused in future course editions [8] |
| **License** | No open license statement on the repository page [8] — lectures and exercises are free-to-read on GitHub but cannot be confirmed as OER |
| **Quality evidence** | Primary source: GitHub repository page retrieved 28 November 2026 [8] |
| **Curriculum mapping** | Year 3: neural IR, learning to rank, transformers in IR |

**Critical caveat for cataloguing:** The absence of assignments is a significant limitation for self-study learners. The lecture slides and exercises are publicly accessible on GitHub and constitute the most directly relevant neural IR teaching material found. However, the absence of an explicit open license means reuse/adaptation is not confirmed. The course should be catalogued as **free-to-read, not confirmed OER**.

**What the Stavanger course does NOT cover** (confirmed by absence from retrieved content): dense retrieval (bi-encoder/FAISS), learned sparse retrieval (SPLADE, BM25-neural hybrids), or cross-encoder/reranker architecture [8]. These topics are covered in research literature rather than structured course modules at this level.

---

#### 2.2 University of Edinburgh TTDS — Text Technologies for Data Science (2023–24)

| Field | Detail |
|---|---|
| **Title** | TTDS: Text Technologies for Data Science (2023–24) |
| **Creator/Institution** | University of Edinburgh, School of Informatics |
| **URL** | https://opencourse.inf.ed.ac.uk/archives/23-24/ttds/schedule.html |
| **Verified topic coverage** | Introduction, Preprocessing, Indexing, Ranked Retrieval (Okapi BM25, language modeling), Evaluation, Query Expansion, Web Search, Comparing Corpora, Text Classification (including Goldberg neural NLP primer), Learning to Rank (LambdaRank, LambdaMART, LETOR) [9] |
| **Neural/learning-to-rank specifics** | Learning to Rank lecture reads Burges (2010) "From RankNet to LambdaRank to LambdaMART"; Nallapati (2004) discriminative models for IR; Microsoft LETOR as test set; Text Classification readings include Goldberg neural network primer and HuggingFace pages [9] |
| **License** | **"All rights reserved, The University of Edinburgh"** — explicitly NOT open licensed [9] |
| **Access model** | Schedule page is publicly accessible on Edinburgh's Open Course Materials archive; whether lecture slides/recordings are accessible to non-enrolled users is not confirmed from this evidence [9] |
| **Quality evidence** | Primary source: schedule page retrieved 28 November 2026 [9] |
| **Curriculum mapping** | Year 3: ranked retrieval, learning to rank; covers BM25 and neural NLP but not deep dense retrieval |

**Critical caveat:** The Edinburgh TTDS course materials are **explicitly "All rights reserved"** [9]. They cannot be used as OER and should not be listed as open-licensed in the catalogue. The schedule page may be used as a **curriculum reference** (what topics a rigorous IR course covers) but the materials themselves are not reusable. The course does not appear to reach dense bi-encoder retrieval (DPR, Contriever) or learned sparse retrieval in its verified topic list.

---

#### 2.3 Sentence Transformers (SBERT) — Practical Dense and Reranker Implementation

| Field | Detail |
|---|---|
| **Title** | Sentence Transformers Documentation (v6.3) |
| **Creator/Institution** | UKP Lab (original creators); maintained by Hugging Face |
| **URL** | https://sbert.net/ |
| **Verified topics** | Embedding models (bi-encoders for dense retrieval); reranker models (cross-encoders); Sparse Encoder models (learned sparse retrieval); Multi-Vector Encoder models for ColBERT-style late-interaction retrieval; over 25,000 pre-trained models on Hugging Face (MTEB leaderboard) [17] |
| **New in v6.3** | Token-pooling-aware and Matryoshka training for multi-vector models; optional kernels for faster scoring; native AWS Neuron inference [17] |
| **Access model** | Documentation fully free; library is open source (Apache 2.0) [17] |
| **Quality evidence** | Primary source: official SBERT documentation page [17] |
| **Curriculum mapping** | Year 3: dense retrieval (bi-encoders), cross-encoders/rerankers, learned sparse retrieval |

**Assessment for Nova Knowledge Commons:** SBERT/Sentence Transformers is the most directly usable **practical resource** for neural IR in Year 3. It provides runnable Python code, pre-trained models, and covers all three retrieval paradigms (dense, sparse, reranker) identified in the gap specification. It is not a structured course but serves as a primary technical reference with working code.

---

#### 2.4 Remaining Neural IR Gaps

The following topics from the gap specification remain **unconfirmed** by primary evidence in this research round:

- **ACL Anthology papers with reproducible code**: The ACL Anthology (aclanthology.org) was not among the sources retrieved. Papers on dense retrieval (DPR, Contriever), SPLADE, and cross-encoders exist there, but their access model and license cannot be stated from current evidence.
- **Standalone open-licensed neural IR textbook**: No textbook covering dense/sparse/reranker neural IR was retrieved. The Manning et al. IIR textbook (2008) confirmed in Round 2 predates this material.
- **Open university course modules with explicit OER license**: Neither the Stavanger nor Edinburgh course has a confirmed open license.

**Precise next-verification steps:**
1. Check `https://aclanthology.org` — ACL Anthology papers are generally CC BY 4.0 since 2020; verify this claim on the About page.
2. Check `https://github.com/texttron/tevatron` and `https://github.com/castorini/pyserini` for reproducible dense/sparse retrieval code with confirmed open licenses.
3. Check the Hugging Face `learn` section at `huggingface.co/learn` for a semantic search or information retrieval course module.

---

## Gap 3: Cloud Virtual Machine Layouts — Year 3

### Finding: ✅ Substantially Closed — Two Complementary Resources Confirmed

#### 3.1 AWS Builder Center — Hypervisors and VM Concepts (Free Article)

| Field | Detail |
|---|---|
| **Title** | "From Physical Servers to Cloud VMs: Understanding Hypervisors and AWS Nitro" |
| **Creator/Institution** | AWS Builder Center |
| **URL** | https://builder.aws.com/content/3JwzZBz5bUbeuQASZAsuMYcHXYA/from-physical-servers-to-cloud-vms-understanding-hypervisors-and-aws-nitro |
| **Verified topic coverage** | Type 1 hypervisors (bare-metal, runs directly on hardware): VMware ESXi, Microsoft Hyper-V, KVM — common in data centers and cloud infrastructure [10]; Type 2 hypervisors (hosted, runs on OS): VirtualBox on Windows/Ubuntu — suitable for desktop development and learning [10]; vCPU abstraction: hypervisor presents virtual CPUs to guest OS without exposing physical CPU arrangement [10]; Resource allocation and VM isolation: illustrative example of 32-core/128 GB server split across VMs [10]; Amazon EC2 instance virtualization via Nitro [10] |
| **Access model** | Freely accessible online; no registration required confirmed from URL retrieval [10] |
| **License** | AWS content; no reuse license stated [10] |
| **Quality evidence** | Primary source: AWS Builder Center article retrieved 28 November 2026 [10] |
| **Curriculum mapping** | Year 3: cloud VM layouts, hypervisor types, CPU virtualization, VM isolation |

**What this covers vs. what it does not:** This article substantively addresses CPU virtualization (vCPUs), memory allocation, VM isolation, and both Type 1 and Type 2 hypervisor taxonomy [10]. It does **not** cover storage virtualization details, network virtualization (VPC, overlay networks), cloud-init user-data, instance family naming conventions, or free-tier restrictions. Those topics require the cloud-init QEMU tutorial below and official cloud provider documentation.

---

#### 3.2 Cloud-Init QEMU Tutorial — Locally Runnable VM Setup (No Cloud Account Required)

| Field | Detail |
|---|---|
| **Title** | "New user tutorial with QEMU" — cloud-init 26.2 documentation |
| **Creator/Institution** | cloud-init project (Canonical-led, open source) |
| **URL** | https://docs.cloud-init.io/en/latest/tutorial/qemu.html |
| **Verified topic coverage** | QEMU as a cross-platform emulator for running VMs locally [11]; cloud images with cloud-init pre-installed [11]; Instance Metadata Service (IMDS): how cloud providers expose configuration to VM instances [11]; cloud-init configuration data types: **user-data** (user-provided), **vendor-data** (cloud provider), **meta-data** (platform data: machine ID, hostname) [11]; NoCloud datasource: pointing cloud-init to a local URL via SMBIOS serial number (ds=nocloud) to source user-data without a cloud account [11]; early boot network setup and IMDS query workflow [11]; emulating IMDS with a simple Python webserver locally [11] |
| **Local hardware requirement** | QEMU installed locally (Ubuntu: `apt install qemu-system-x86`); no cloud account required [11] |
| **Performance note** | On non-x86 hosts, emulated CPU instructions may make the VM slow [11] |
| **Access model** | Fully free; cloud-init is open source [11] |
| **Quality evidence** | Primary source: official cloud-init documentation, version 26.2, retrieved 28 November 2026 [11] |
| **Curriculum mapping** | Year 3: cloud VM layouts, cloud-init, locally runnable VM alternative; Year 7: cloud engineering |

**Pedagogical value for Nova Knowledge Commons:** This tutorial is the **best confirmed locally runnable alternative** to cloud provider labs for teaching VM initialization workflows. Students can run a full cloud-init lifecycle on their own laptop using QEMU and a Python webserver to simulate IMDS — no AWS/GCP/Azure account or billing required [11]. This directly closes the gap specification requirement for "locally runnable alternatives."

---

#### 3.3 Remaining Cloud VM Gaps

**Free-tier AWS/GCP/Azure official labs:** No primary evidence was retrieved for AWS Skill Builder, GCP Cloud Skills Boost, or Microsoft Learn lab environments in this research round. The gap specification asked for cost/free-tier restrictions. These remain unverified by primary evidence here.

**Precise next-verification steps:**
1. `https://aws.amazon.com/training/digital/` — verify free tier of AWS Skill Builder and whether EC2 instance family lab content is available without payment.
2. `https://cloudskillsboost.google/` — verify whether the "Google Cloud Essentials" quest covering VM creation is free.
3. `https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/` — verify whether AZ-900 sandbox labs are free.
4. For instance family and storage virtualization: check `https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-types.html` for instance family taxonomy (compute-optimized, memory-optimized, storage-optimized, etc.).

---

## Gap 4: Terraform / IaC Structured Learning Sequence

### Finding: ✅ Official Free Tutorials Confirmed; OpenTofu Gap Remains

#### 4.1 HashiCorp Developer — Official Free Terraform Tutorials

| Field | Detail |
|---|---|
| **Title** | Terraform Tutorials |
| **Creator/Institution** | HashiCorp |
| **URL** | https://developer.hashicorp.com/terraform/tutorials |
| **Verified learning tracks** | **Get Started — AWS** (6 step-by-step CLI tutorials: Terraform basics, create/manage/destroy AWS infrastructure) [3]; **Get Started — Azure** (8 step-by-step CLI tutorials: build/change/destroy Azure infrastructure) [3]; **Get Started — GCP** (confirmed as a track; content not retrieved in full) [3]; **Get Started — Docker** (confirmed as a track) [3]; **Get Started — HCP Terraform** (6 tutorials on remote runs and state; HCP Terraform free signup) [3]; **Certification prep — Terraform Associate 004** (3 tutorials) [3]; **Certification prep — Authoring and Operations Advanced** (7 tutorials) [3] |
| **Access model** | Tutorials are free; HCP Terraform free tier requires signup [3] |
| **License** | No reuse license stated for tutorial content [3] |
| **Quality evidence** | Primary source: HashiCorp Developer tutorials page retrieved 28 November 2026 [3] |
| **Curriculum mapping** | Year 7: cloud engineering / IaC; Year 5: Docker infrastructure as code |

**Structured learning sequence recommendation** (based on confirmed tracks):
1. Get Started — Docker (local, no cloud account) [3]
2. Get Started — AWS or Azure (cloud provider of choice) [3]
3. HCP Terraform (remote state, team workflows) [3]
4. Certification prep tutorials as assessment preparation [3]

**Caveat on license:** The tutorial content has no stated open license [3]. It is free-to-access but should not be catalogued as OER for reuse/adaptation without further verification.

---

#### 4.2 OpenTofu — ❌ Gap Confirmed

No primary evidence for OpenTofu (the open-source Terraform fork under the Linux Foundation) was retrieved in this research round. Zero direct evidence was returned for the subquestion on OpenTofu license, URL, tutorials, or community.

**What is known from general knowledge (not from evidence — do not cite as confirmed):** OpenTofu was forked from Terraform after HashiCorp's BSL license change in 2023 and is maintained under the Linux Foundation. However, **this cannot be stated as confirmed evidence** in the Nova Knowledge Commons catalogue.

**Precise next-verification step:** Navigate to `https://opentofu.org` and `https://opentofu.org/docs/intro/`. Record: (a) stated license (expected: MPL 2.0 or BSL-free), (b) whether a tutorial library equivalent to HashiCorp Developer exists, (c) whether the Linux Foundation or CNCF formally sponsors it, (d) the current version and release date.

---

## Gap 5: NPTEL Compiler Design — Weekly Syllabus

### Finding: ✅ 12-Week Syllabus Confirmed via Secondary Source; Session Code Unverified

#### 5.1 NPTEL Compiler Design — IIT Kharagpur

| Field | Detail |
|---|---|
| **Title** | NOC: Compiler Design |
| **Creator/Institution** | IIT Kharagpur |
| **URL** | https://nptel.ac.in/courses/106105190 [1] |
| **Instructor** | Prof. Santanu Chattopadhyay [1][20] |
| **Target audience** | Undergraduate students of CSE, IT, B.Sc. (Computer Science), MCA, MS (Computer Science) [20] |
| **Prerequisites** | None listed [20] |
| **GATE alignment** | Course follows current GATE syllabus [20] |
| **Industry support** | "All software industries" [20] |

**Verified 12-Week Weekly Syllabus** (source: Class Central secondary page, citing NPTEL content [20]):

| Week | Topic |
|---|---|
| Week 1 | Introduction |
| Week 2 | Lexical Analysis |
| Weeks 3–5 | Parsing Part I, Part II, Part III |
| Week 6 | Syntax Directed Translation |
| Week 7 | Type Checking and Symbol Tables |
| Weeks 8–9 | Runtime Environment Management Part I, Part II |
| Weeks 10–12 | Intermediate Code Generation Part I, Part II, Part III |

**Access model:** The NPTEL primary page [1] lists navigation sections (About course, Downloads, TA list, Statistics, Toppers list, Certificate type, Syllabus) but the weekly syllabus content itself was not in the retrieved text [1]. The syllabus above comes from a **Class Central secondary source** [20] which is classified as secondary quality in the evidence brief. Treat this syllabus as **reported/likely accurate but not directly verified from NPTEL's own page**.

**Session code (noc26_cs56) status:** The NPTEL primary page [1] does not display a session code, term dates, or current run status in the retrieved content. The page notes that previous semester scores and certificates have migrated to a new website [1], suggesting recent administrative changes. The course ID 106105190 is confirmed [1].

**Precise next-verification step:** Navigate to `https://nptel.ac.in/courses/106105190` and check the "about course" and "Syllabus" tabs for the Jan–Apr 2026 session dates and session code. Also check `https://nptel.ac.in/noc/` for the current semester's course listings to confirm whether noc26_cs56 is the active session code.

**What this course covers vs. the gap specification:** The confirmed 12-week syllabus covers lexical analysis, parsing (3 weeks), syntax-directed translation, type checking, runtime environments, and intermediate code generation. It does **not** cover code optimization (local/global), register allocation, or garbage collection — topics present in Stanford CS143. For Nova Knowledge Commons Year 4 compiler construction, this course covers the front-end and middle-end of a compiler adequately but lacks back-end optimization depth. Supplement with Crafting Interpreters (confirmed in Round 1) for the implementation perspective.

---

## Gap 6: Open-Licensed C Programming Textbooks — Year 2

### Finding: ✅ Gap Closed — Two Confirmed Resources

#### 6.1 Modern C (C23 Edition) — Jens Gustedt

| Field | Detail |
|---|---|
| **Title** | Modern C (C23 edition) |
| **Creator/Institution** | Jens Gustedt (INRIA, France) |
| **URL** | https://gustedt.gitlabpages.inria.fr/modern-c |
| **Free version date** | October 15, 2024 (most recent free version) [2] |
| **C standard covered** | C23, including bit-precise integer types, `stdckdint.h`, `stdbit.h`, `nullptr`, attributes, `auto`/`typeof`, and `constexpr` [2] |
| **License — text** | CC licensed (exact CC sub-license — BY, BY-SA, BY-NC, etc. — not specified in the retrieved page text [2]; requires one-click verification at the URL) |
| **License — code examples** | MIT License; Copyright 2015–2024 Jens Gustedt [2] |
| **Paid edition** | Manning print and eBook (C23 version), available since September 1, 2025 — this is a paid edition separate from the free public version [2] |
| **Author's statement** | "I am not producing this book for a living" — the public version is free to use [2] |
| **Quality evidence** | Primary source: GitLab Pages site retrieved 28 November 2026 [2] |
| **Curriculum mapping** | Year 2: C programming (modern, standards-compliant) |

**Critical caveat:** The exact CC sub-license is confirmed as "CC" but the specific variant (BY, BY-SA, BY-NC, etc.) is not legible from the retrieved page text [2]. Before publishing in the Nova catalogue, **click through to the license link on the GitLab page** and record the exact SPDX identifier. This matters for whether the textbook can be adapted for Nova's own derivative materials.

**Pedagogical assessment:** This is a genuinely modern C textbook covering C23, making it more current than any other confirmed free C text. Its MIT-licensed code examples are directly usable in teaching without restriction. At Year 2 level, the C23 coverage is advanced but the book's structure follows a progressive introduction suitable for students transitioning from Java (CS61B).

---

#### 6.2 University of Illinois CS341 System Programming Coursebook

| Field | Detail |
|---|---|
| **Title** | CS341 System Programming Coursebook |
| **Creator/Institution** | University of Illinois (crowd-source wikibook experiment by Lawrence Angrave, now a `.tex`-based project built by students and faculty) |
| **URL** | https://cs341.cs.illinois.edu/coursebook/index.html |
| **GitHub source** | Linked from the page; PDF also available via GitHub [16] |
| **Verified topic coverage** | Introduction to programming in C; system programming: processes, threads, synchronization, networking [16] |
| **Prerequisites** | "Prior programming experience from an earlier computer science course" [16] |
| **Level** | Year 2–3 (sophomore/junior systems programming) |
| **Access model** | Fully free online; source code on GitHub [16] |
| **License** | No explicit license stated in the retrieved page content [16] — source on GitHub may carry a license; verify at the GitHub repository |
| **Quality evidence** | Primary source: Illinois coursebook page retrieved 28 November 2026 [16] |
| **Curriculum mapping** | Year 2: C programming, memory management; Year 3: POSIX processes/threads (complements Beej's Network Programming for sockets) |

**Coverage overlap analysis:**

| Topic | Modern C (Gustedt) | Illinois CS341 |
|---|---|---|
| C language fundamentals | ✅ Deep (C23) | ✅ Introductory |
| Memory management | ✅ (via C23 features) | ✅ Explicit coverage |
| POSIX processes | ❌ | ✅ |
| Threads and synchronization | ❌ | ✅ |
| Networking/sockets | ❌ | ✅ |
| System programming (Year 3) | ❌ | ✅ |

**Recommendation:** Use Modern C [2] as the primary C language textbook for Year 2, and Illinois CS341 [16] as the primary system programming reference bridging Year 2 (C) into Year 3 (POSIX sockets, processes). Together they substantially close the C/POSIX gap without requiring CSAPP (commercial) or Beej's alone.

---

## Gap 7: REST API / Microservices — Spring Boot, FastAPI, NestJS, OAuth 2.0/JWT, Redis

### Finding: ✅ Substantially Closed — Three Frameworks Confirmed Free; Redis Unverified

#### 7.1 Spring Boot — Official Quickstart

| Field | Detail |
|---|---|
| **Title** | Spring Boot Quickstart Guide |
| **Creator/Institution** | VMware (Spring team) / Spring.io |
| **URL** | https://spring.io/quickstart |
| **Verified topics** | Building a "Hello World" web endpoint with Spring Boot; Spring Initializr (start.spring.io) project generation with Spring Web dependency; BellSoft Liberica JDK (versions 17, 21, or 25 recommended); embedded Apache Tomcat server on port 8080; `/hello` endpoint [24] |
| **Further guides** | The page links to "thousands" of Spring guides on popular topics; not individually enumerated in the retrieved text [24] |
| **Access model** | Fully free [24] |
| **License** | No reuse license stated on the quickstart page [24] |
| **Quality evidence** | Primary source: spring.io/quickstart retrieved 28 November 2026 [24] |
| **Coverage gap** | Quickstart only covers "Hello World." OAuth 2.0/JWT and microservices topics require the Spring Security and Spring Cloud guides at spring.io/guides — not retrieved in this round. |
| **Precise next-verification step** | Navigate to `https://spring.io/guides` and verify: (a) "Building a RESTful Web Service" guide topic list; (b) "Securing a Web Application" guide for OAuth2/JWT; (c) "Building Microservices with Spring Boot" or equivalent; (d) license on each guide. |
| **Curriculum mapping** | Year 5: Backend engineering, Spring Boot REST APIs |

---

#### 7.2 FastAPI — Official Tutorial (User Guide)

| Field | Detail |
|---|---|
| **Title** | Tutorial — User Guide |
| **Creator/Institution** | FastAPI (Sebastián Ramírez / tiangolo) |
| **URL** | https://fastapi.tiangolo.com/tutorial |
| **Verified topic coverage** | Step-by-step tutorial covering "most of FastAPI's features"; runnable, copy-pasteable Python code blocks testable locally (save as `main.py`, run via `fastapi dev`); development server at `http://127.0.0.1:8000` with auto-generated docs at `/docs`; installation via `uv add "fastapi[standard]"` or pip [14] |
| **Installation toolchain** | uv (recommended): creates `.venv`, adds to `pyproject.toml`, generates `uv.lock`; pip alternative also shown [14] |
| **FastAPI Cloud** | `fastapi[standard]` includes `fastapi-cloud-cli` for deployment to FastAPI Cloud (optional; can be excluded) [14] |
| **AI coding agent integration** | Official skill bundled with the package, compatible with Codex, Claude Code, Cursor, GitHub Copilot, Gemini CLI [14] |
| **Advanced User Guide** | Separate guide intended to be read after the main tutorial; main tutorial alone is sufficient to build complete applications [14] |
| **License** | No license stated on the tutorial page [14] |
| **Access model** | Fully free [14] |
| **Quality evidence** | Primary source: FastAPI tutorial page retrieved 28 November 2026 [14] |
| **Curriculum mapping** | Year 5: REST APIs, Python backend engineering |

**Critical gap — OAuth 2.0/JWT and advanced topics:** The retrieved tutorial page confirms the tutorial covers "most of FastAPI's features" and that the Advanced User Guide exists for additional topics [14], but the specific topic list of the Advanced Guide (which is known to include OAuth2 with Password flow, JWT tokens, middleware, background tasks, WebSockets) was **not in the retrieved text**. This cannot be confirmed from the evidence.

**Precise next-verification step:** Navigate to `https://fastapi.tiangolo.com/advanced/` and record the full table of contents. Specifically verify: Security / OAuth2 with Password and Bearer, OAuth2 with scopes, HTTP Basic Auth, JWT token handling, Background Tasks, WebSockets, and Testing (all expected based on FastAPI's public documentation but not confirmed from retrieved evidence).

---

#### 7.3 NestJS — Official Documentation

| Field | Detail |
|---|---|
| **Title** | NestJS — First Steps (Official Docs) |
| **Creator/Institution** | NestJS (Kamil Myśliwiec, et al.) |
| **URL** | https://docs.nestjs.com/first-steps |
| **Verified topics from first-steps page** | TypeScript + Node.js framework; Node.js version requirements (v20.19+, v22.12+, or v26+) [15]; ESM/CommonJS choice; Vitest vs. Jest test runners [15]; Express (default), Fastify, or NodeAdapter HTTP platforms [15]; oxlint + Prettier preinstalled; NestJS CLI project creation [15]; optional NestJS Observe (free tier, no payment details required) [15] |
| **Access model** | Documentation fully free [15] |
| **License** | NestJS is MIT licensed; documentation license not stated on first-steps page [15] |
| **Quality evidence** | Primary source: docs.nestjs.com/first-steps retrieved 28 November 2026 [15] |
| **Curriculum mapping** | Year 5: NestJS REST APIs, TypeScript backend |

**Critical gap — microservices, guards, interceptors, pipes, database integration:** The retrieved page covers only the "First Steps" chapter. The gap specification asks for guards, interceptors, pipes, and database integration topics — these are covered in later chapters of the NestJS documentation but were **not in the retrieved evidence**. The NestJS documentation is known to contain dedicated chapters on these topics (Microservices, Guards, Interceptors, Pipes, TypeORM/Prisma integration), but this cannot be confirmed from the evidence retrieved.

**Precise next-verification step:** Navigate to:
- `https://docs.nestjs.com/microservices/basics` — verify microservices transport layers (TCP, Redis, NATS, Kafka)
- `https://docs.nestjs.com/guards` — verify guard implementation pattern
- `https://docs.nestjs.com/interceptors` — verify interceptor AOP pattern
- `https://docs.nestjs.com/pipes` — verify validation pipe and transformation
- `https://docs.nestjs.com/techniques/database` — verify TypeORM/Prisma integration
- `https://docs.nestjs.com/security/authentication` — verify JWT/Passport integration

---

#### 7.4 Redis University — ❌ Access Model Unverified (Page Load Error)

The Redis University page (`https://university.redis.io/`) failed to load during retrieval — a CSS chunk load error prevented any content extraction [19]. No course list, access model, pricing, or license information could be confirmed.

**What is known from the evidence:** The URL `https://university.redis.io/` exists and is the stated Redis University portal [19], but its contents are entirely unverified.

**Precise next-verification step:** Navigate to `https://university.redis.io/` in a browser (not a scraper) and record: (a) which courses are listed, (b) whether Redis for Developers or Redis Data Structures courses are free, (c) whether a Redis for Node.js or Redis for Python course is available, (d) any certification costs.

**Catalogue instruction:** Mark Redis University as **[ACCESS UNVERIFIED — page load error; verify before publication]**.

---

#### 7.5 OAuth 2.0 / JWT — Gap Assessment

No primary source directly covering an OAuth 2.0/JWT structured course was retrieved in this round. The FastAPI Advanced Guide is expected to cover OAuth2 flows and JWT [14] but its topic list was not confirmed. The NestJS security/authentication chapter is expected to cover this [15] but was not retrieved.

**Confirmed available (from prior rounds, not repeated as new evidence):** The official OAuth 2.0 specification (RFC 6749) is free at IETF; JWT specification (RFC 7519) similarly. These are reference documents, not teaching resources.

**Precise next-verification step:** Verify `https://oauth.net/2/` for free educational content, and `https://jwt.io/introduction` for a free JWT primer. These are primary sources not in the current evidence base but likely freely accessible.

---

## Gap 8: Year 7 Specialist Track Resources

### Finding: ✅ Substantially Closed for Bioinformatics, Zephyr, ROS 2, Vulkan; WebGPU Gap Remains

#### 8.1 NCBI Training and Tutorials

| Field | Detail |
|---|---|
| **Title** | Training & Tutorials — NCBI |
| **Creator/Institution** | National Center for Biotechnology Information (NCBI), US National Library of Medicine |
| **URL** | https://www.ncbi.nlm.nih.gov/guide/training-tutorials/ |
| **Verified free resources** | NCBI Handbook (online + PDF via Bookshelf; covers NCBI databases and software for novice users) [13]; NCBI Help Manual (PubMed, PubMed Central, Entrez, Gene, SNP, LinkOut — all PDF downloadable) [13]; NCBI C++ Toolkit Manual (design documentation, library reference, software examples/demos, FAQs) [13]; NCBI Education Page (tutorials, PowerPoint slides, print handouts) [13]; PubMed Tutorials (web tutorials on searching, MyNCBI, MeSH) [13]; Coffee Break (biomedical discovery reports with interactive tool tutorials, via Bookshelf) [13]; Ebot (E-utility pipeline builder generating Perl scripts) [13] |
| **Access model** | All listed resources freely accessible [13] |
| **License** | No explicit license stated [13] |
| **Quality evidence** | Primary source: NCBI guide page retrieved 28 November 2026 [13] |
| **Curriculum mapping** | Year 7: bioinformatics track (database access, sequence retrieval, E-utilities for Biopython integration) |

**Free vs. paid infrastructure note:** NCBI databases (PubMed, GenBank, SRA, etc.) are **free to access**; the E-utilities API is free for programmatic access. No paid component was identified in the retrieved evidence. Large-scale compute workloads (e.g., BLAST on big datasets) may require local infrastructure or cloud resources, which carry standard cloud costs — but the NCBI tools themselves are free [13].

---

#### 8.2 EMBL-EBI Training

| Field | Detail |
|---|---|
| **Title** | EMBL-EBI Training |
| **Creator/Institution** | EMBL-EBI (European Bioinformatics Institute), part of ELIXIR infrastructure |
| **URL** | https://www.ebi.ac.uk/training/ |
| **Portal capabilities** | Searchable courses, webinars, and online tutorials [23]; ELIXIR Training Platform contributor [23] |
| **Verified specific module** | "Introductory bioinformatics" pathway — module "An Introduction to EMBL-EBI Resources": 52-minute webinar covering EMBL-EBI data resources, data submission, training, and getting help [12]; Q&A webinar with EMBL-EBI curators (2026) available as a recording [12] |
| **Access model** | Freely accessible online [12][23]; requires cookies/account for some features [23] |
| **License** | Not stated [23] |
| **Quality evidence** | Primary sources: ebi.ac.uk/training/ and the specific module page, both retrieved 28 November 2026 [12][23] |
| **Curriculum mapping** | Year 7: bioinformatics track (EBI resources, data submission, database navigation) |

**Free vs. paid infrastructure note:** EMBL-EBI data resources and training are free for academic use. Cloud or HPC compute for large bioinformatics jobs is a separate cost borne by the user.

---

#### 8.3 Nextflow Training

| Field | Detail |
|---|---|
| **Title** | Nextflow Training (training.nextflow.io) |
| **Creator/Institution** | Seqera / Nextflow community |
| **URL** | https://training.nextflow.io/ |
| **Verified courses** | "Nextflow Run" — fast-track intro to running Nextflow pipelines without requiring code understanding [4]; "Hello Nextflow" — core Nextflow language components, sufficient to develop simple but functional pipelines [4]; "Side Quests" — standalone mini-courses for developers (can be taken in any order; dependencies listed per mini-course) [4] |
| **Access model** | Self-paced; works in web-based environment or locally [4] |
| **License** | An open-source license and contribution policy exists on a separate training events page [4]; the specific license identifier is not on the main training page |
| **Quality evidence** | Primary source: training.nextflow.io retrieved 28 November 2026 [4] |
| **Curriculum mapping** | Year 7: bioinformatics track (workflow management, pipeline development) |

**Free vs. paid infrastructure note:** Nextflow itself is open source (Apache 2.0); the training is free [4]. The Seqera Platform (for launching and monitoring pipelines in the cloud) is a commercial product mentioned on the training page [4] — it is **not required** for learning Nextflow itself.

**Precise next-verification step for license:** Navigate to the training events page linked from training.nextflow.io and record the exact SPDX license identifier for the training materials.

---

#### 8.4 Snakemake Documentation Tutorial

| Field | Detail |
|---|---|
| **Title** | Snakemake Tutorial — Basics: An example workflow |
| **Creator/Institution** | Snakemake community (Johannes Köster, et al.) |
| **URL** | https://snakemake.readthedocs.io/en/stable/tutorial/basics.html |
| **Version** | 9.27.2 [7] |
| **Verified topic coverage** | Defining rules in a Snakefile; specifying input/output file dependencies [7]; automatic dependency resolution by filename matching [7]; Python-extended language syntax for rule definitions [7]; wildcard generalization for scaling to multiple samples [7]; `expand()` helper for aggregating inputs [7]; genomics example: mapping sequencing reads to reference genome (bwa), variant calling (samtools/bcftools) [7]; custom scripts via `script` directive (Python/R) [7] |
| **Access model** | Fully free; Snakemake is open source (MIT license) [7] |
| **License on tutorial page** | Not stated explicitly [7]; software is MIT licensed |
| **Quality evidence** | Primary source: Snakemake Read the Docs page retrieved 28 November 2026 [7] |
| **Curriculum mapping** | Year 7: bioinformatics track (workflow management, reproducible genomics pipelines) |

---

#### 8.5 Biopython

| Field | Detail |
|---|---|
| **Title** | Biopython Tutorial and Cookbook (v1.88) |
| **Creator/Institution** | Biopython community (volunteers worldwide, since 2000) |
| **URL** | https://biopython.org/docs/latest/Tutorial/chapter_introduction.html |
| **Verified topic coverage** | Parsers for bioinformatics file formats (BLAST, ClustalW, FASTA, GenBank, etc.); access to online services (NCBI, ExPASy); standard sequence class; sequence alignment and motif analysis; clustering algorithms; structural biology module; phylogenetics analysis module [22] |
| **Installation** | `pip install biopython` [22] |
| **Python version** | Python 3 only (since Biopython 1.77) [22] |
| **License** | Biopython License Agreement; since v1.69, some files dual-licensed under Biopython License Agreement or BSD 3-Clause License [22] |
| **Access model** | Fully free; open source [22] |
| **Quality evidence** | Primary source: Biopython documentation page retrieved 28 November 2026 [22] |
| **Curriculum mapping** | Year 7: bioinformatics track (sequence analysis, GenBank access, BLAST integration) |

**Relationship to NCBI:** Biopython's `Bio.Entrez` module provides programmatic access to NCBI databases (confirmed by topic list [22]), directly connecting the Biopython and NCBI resources catalogued above.

---

#### 8.6 Zephyr RTOS

| Field | Detail |
|---|---|
| **Title** | Zephyr Project Documentation — Introduction |
| **Creator/Institution** | Zephyr Project (Linux Foundation) |
| **URL** | https://docs.zephyrproject.org/latest/introduction |
| **Verified topic coverage** | Open source RTOS for embedded devices; scales from small MCUs to multicore 64-bit processors [6]; 1,200+ supported boards (ARM Cortex-M/A/R, RISC-V, Intel x86, Xtensa) [6]; Kernel features: threads, interrupt handling, semaphores, mutexes, message queues, pipes, timers, memory allocation [6]; POSIX and CMSIS-RTOS APIs for porting existing code [6]; Priority-based scheduling [6]; Native simulator (`native_sim` board): **runs Zephyr as a Linux executable — no hardware required** [6] |
| **License** | Apache 2.0 [6] |
| **Access model** | Fully free; open source [6]; community via Discord and mailing lists [6] |
| **Getting started path** | Getting Started Guide → board catalog → samples [6] |
| **Quality evidence** | Primary source: Zephyr documentation retrieved 28 November 2026 [6] |
| **Curriculum mapping** | Year 7: embedded systems track (RTOS, MCU programming, hardware abstraction) |

**Free vs. paid infrastructure note:** Zephyr itself is Apache 2.0 — entirely free. Hardware boards are needed for real deployment but the `native_sim` board allows development and testing without physical hardware [6], analogous to the cloud-init QEMU approach for VM learning.

---

#### 8.7 ROS 2

| Field | Detail |
|---|---|
| **Title** | ROS 2 Documentation (Humble / Lyrical) |
| **Creator/Institution** | Open Robotics / ROS 2 community |
| **URL (Humble)** | https://docs.ros.org/en/humble/index.html |
| **Current version note** | Humble is an older but still supported version; the **latest version is Lyrical** (URL: docs.ros.org/en/lyrical/) [5] |
| **Verified documentation structure** | Installation instructions; Tutorials ("best place to start for new users — hands-on sample projects building a progression of necessary skills"); How-to Guides; Concepts ("high-level explanations of core ROS 2 concepts") [5] |
| **What ROS 2 covers** | Software libraries and tools for building robot applications: drivers, algorithms, developer tools [5] |
| **License** | No license stated in the retrieved documentation page [5] |
| **Access model** | Fully free [5] |
| **Quality evidence** | Primary source: ROS 2 Humble docs page retrieved 28 November 2026 [5] |
| **Curriculum mapping** | Year 7: embedded systems / robotics track |

**Recommendation:** For Nova Knowledge Commons, link to the **Lyrical** (latest) version rather than Humble, as Humble is flagged as an older version [5]. Verify the Lyrical URL at `https://docs.ros.org/en/lyrical/`.

---

#### 8.8 Vulkan — Interactive Graphics Track

The evidence base contains **two complementary confirmed sources** for Vulkan:

**Source A: vulkan-tutorial.com (now deprecated for primary use)**

| Field | Detail |
|---|---|
| **URL** | https://vulkan-tutorial.com |
| **Author** | Alexander Overvoorde (Copyright 2015–2023) [18] |
| **Status** | Author explicitly states this tutorial "no longer reflects the best way to use Vulkan today" and **recommends vulkan.org/learn instead** [18] |
| **License** | Tutorial content: **CC BY-SA 4.0**; code listings: **CC0 1.0 Universal** [18] |
| **Prerequisites** | C++ (RAII, initializer lists); C++17 compiler (VS 2017+, GCC 7+, Clang 5+); Vulkan-compatible GPU and driver [18] |
| **Also available** | EPUB and PDF e-book download [18]; Rust versions via Vulkano and Vulkanalia [18] |
| **Decision** | Do not list as the primary Vulkan resource; use as a **supplementary open-licensed text** (CC BY-SA 4.0 is confirmed) while pointing learners primarily to vulkan.org/learn |

**Source B: vulkan.org/learn (current recommended entry point)**

| Field | Detail |
|---|---|
| **URL** | https://vulkan.org/learn |
| **Creator/Institution** | Khronos Group |
| **Verified resources listed** | Khronos Vulkan Samples (unified environment for testing Vulkan features/extensions) [21]; Khronos Vulkan Tutorial (based on Overvoorde tutorial, CC BY-SA 4.0) [21]; Vulkan Guide ("light read" leading to useful links for all developer levels) [21]; Sascha Willems single-page minimalist rasterization tutorial (completable in one day, 2026) [21]; Sascha Willems C++ Vulkan examples (open source, triangles through pipelines, descriptor sets, render passes) [21]; OGLDEV Vulkan playlist (instance/surface creation through dynamic rendering, cubemaps, Assimp, ImGUI; cross-platform Windows/Linux) [21]; AMD GPUOpen Vulkan resources (developer case studies, porting guides) [21]; Brendan Galea video tutorials (window opening through Fragment Interpolation, Pipeline Setup, Swap Chains, Push Constants) [21]; Vulkan Lecture Series by Johannes Unterguggenberger [21] |
| **Access model** | vulkan.org/learn is freely accessible; individual resource licenses vary [21] |
| **Quality evidence** | Primary source: vulkan.org/learn retrieved 28 November 2026 [21] |
| **Curriculum mapping** | Year 7: interactive graphics / Vulkan track |

**Free vs. paid infrastructure note:** All Vulkan learning resources identified above are free-to-access. A Vulkan-compatible GPU is required for running code (NVIDIA, AMD, Intel integrated graphics all support Vulkan on most systems). No paid platform subscription is required for learning.

---

#### 8.9 WebGPU — ❌ Gap Confirmed

No primary source for WebGPU was retrieved in this research round. The gap specification asked for official WebGPU resources for Year 7 interactive graphics.

**Precise next-verification step:** Navigate to:
1. `https://gpuweb.github.io/gpuweb/` — W3C WebGPU specification (likely CC BY 4.0 as a W3C document)
2. `https://developer.chrome.com/docs/web-platform/webgpu` — Google's WebGPU getting-started guide
3. `https://surma.dev/things/webgpu/` — widely cited WebGPU tutorial
4. `https://webgpufundamentals.org/` — WebGPU Fundamentals (analogous to WebGL Fundamentals)

Verify for each: creator, topic coverage, access model, license, and hardware/browser requirements.

---

## Consolidated Coverage Matrix and Gap Status

### Full Gap Resolution Status Table

| Gap # | Topic | Prior Status | Current Status | Evidence Quality | Action Required |
|---|---|---|---|---|---|
| 1 | Cisco Packet Tracer | ❌ Open | ❌ **Still Open** | No evidence | Verify netacad.com before publication |
| 2a | Neural IR — Stavanger DAT640 | ❌ Open | ✅ **Partially Closed** — lectures public, neural IR confirmed | Primary [8] | Note: no OER license; assignments not public |
| 2b | Neural IR — Edinburgh TTDS | ❌ Open | ✅ **Partially Closed** — L2R and neural NLP confirmed | Primary [9] | Note: **All rights reserved** — not OER |
| 2c | Neural IR — SBERT/dense retrieval code | ❌ Open | ✅ **Closed** — bi-encoders, rerankers, sparse encoders confirmed | Primary [17] | Catalogue as free-to-use library reference |
| 2d | ACL Anthology papers | ❌ Open | ❌ **Still Open** | No evidence | Verify aclanthology.org CC BY 4.0 claim |
| 3a | Hypervisor taxonomy | ❌ Open | ✅ **Closed** — Type 1/2, vCPU, isolation confirmed | Primary [10] | Catalogue as free article (no reuse license) |
| 3b | Cloud-init QEMU locally runnable | ❌ Open | ✅ **Closed** — full tutorial confirmed, no cloud account needed | Primary [11] | Catalogue; note x86 host recommended |
| 3c | AWS/GCP/Azure free lab costs | ❌ Open | ❌ **Still Open** | No evidence | Verify provider training portals |
| 4a | Terraform official tutorials | ❌ Open | ✅ **Closed** — 6 AWS + 8 Azure + GCP + Docker tracks confirmed | Primary [3] | Note: no reuse license |
| 4b | OpenTofu | ❌ Open | ❌ **Still Open** | No evidence | Verify opentofu.org |
| 5 | NPTEL Compiler Design syllabus | Partial | ✅ **Closed (secondary evidence)** — 12-week syllabus confirmed | Secondary [20] + Primary [1] | Verify session noc26_cs56 dates at NPTEL |
| 6a | Modern C (Gustedt) | ❌ Open | ✅ **Closed** — CC-licensed text + MIT-licensed code confirmed | Primary [2] | Verify exact CC sub-license |
| 6b | Illinois CS341 System Programming | ❌ Open | ✅ **Closed** — C + processes/threads/networking confirmed | Primary [16] | Verify GitHub license |
| 7a | Spring Boot Quickstart | ❌ Open | ✅ **Partially Closed** — Hello World confirmed; OAuth2/microservices not retrieved | Primary [24] | Verify spring.io/guides topic list |
| 7b | FastAPI tutorial | ❌ Open | ✅ **Partially Closed** — core tutorial confirmed; Advanced (OAuth2/JWT) not retrieved | Primary [14] | Verify fastapi.tiangolo.com/advanced/ |
| 7c | NestJS first steps | ❌ Open | ✅ **Partially Closed** — framework confirmed free; guards/interceptors/microservices not retrieved | Primary [15] | Verify docs.nestjs.com chapter list |
| 7d | Redis University | ❌ Open | ❌ **Still Open** — page load error | Primary [19] (failed) | Retry in browser |
| 7e | OAuth 2.0/JWT structured course | ❌ Open | ❌ **Still Open** | No evidence | Verify oauth.net/2/ and jwt.io |
| 8a | NCBI training | ❌ Open | ✅ **Closed** — Handbook, PubMed tutorials, C++ Toolkit, Coffee Break confirmed | Primary [13] | Note: no license stated |
| 8b | EMBL-EBI training | ❌ Open | ✅ **Closed** — portal + 52-min EBI resources webinar confirmed | Primary [12][23] | Note: no license stated |
| 8c | Nextflow training | ❌ Open | ✅ **Substantially Closed** — 3 course types confirmed free | Primary [4] | Verify exact license identifier |
| 8d | Snakemake tutorial | ❌ Open | ✅ **Closed** — genomics workflow tutorial with wildcards/scripts confirmed | Primary [7] | Note: tutorial page has no license statement |
| 8e | Biopython | ❌ Open | ✅ **Closed** — Biopython License + BSD 3-Clause dual license confirmed | Primary [22] | Note: confirms NCBI/ExPASy access |
| 8f | Zephyr RTOS | ❌ Open | ✅ **Closed** — Apache 2.0, 1200+ boards, native_sim confirmed | Primary [6] | Confirm native_sim works without hardware |
| 8g | ROS 2 | ❌ Open | ✅ **Substantially Closed** — tutorials confirmed; Lyrical is current version | Primary [5] | Link to Lyrical, not Humble |
| 8h | Vulkan | ❌ Open | ✅ **Closed** — vulkan.org/learn + CC BY-SA 4.0 Khronos tutorial confirmed | Primary [18][21] | Use vulkan.org/learn as primary entry |
| 8i | WebGPU | ❌ Open | ❌ **Still Open** | No evidence | Verify webgpufundamentals.org and W3C spec |

---

## Prioritized Action Plan for the Editorial Board

### Immediate (before next publication cycle)

1. **Cisco Packet Tracer [Gap 1]:** Assign a researcher to visit netacad.com and record access model. This is a Year 3 prerequisite gap with no workaround identified.

2. **Redis University [Gap 7d]:** Retry in a standard browser (the scraper returned a CSS load error [19]). The page may be accessible but requires JavaScript rendering.

3. **Modern C exact CC sub-license [Gap 6a]:** Click through on `https://gustedt.gitlabpages.inria.fr/modern-c` to the license link and record exact SPDX identifier. This determines whether Nova can adapt the text [2].

4. **FastAPI Advanced Guide [Gap 7b]:** Navigate to `https://fastapi.tiangolo.com/advanced/` and record the OAuth2/JWT, background tasks, and WebSocket topic list. This likely closes the OAuth2 component for FastAPI [14].

5. **NestJS Microservices/Guards/Interceptors chapters [Gap 7c]:** Navigate to docs.nestjs.com and record whether microservices, guards, interceptors, and pipes chapters are confirmed free and their topic lists [15].

### Short-term (within 30 days)

6. **WebGPU [Gap 8i]:** Verify `https://webgpufundamentals.org/` and the W3C WebGPU spec for access model and license.

7. **OpenTofu [Gap 4b]:** Verify `https://opentofu.org` for license, tutorial availability, and community governance.

8. **ACL Anthology [Gap 2d]:** Verify that ACL Anthology papers post-2020 carry CC BY 4.0, and identify specific papers on DPR, SPLADE, and cross-encoders with linked GitHub code.

9. **Cloud provider free labs [Gap 3c]:** Verify AWS Skill Builder, GCP Cloud Skills Boost, and Microsoft Learn sandbox availability and cost for EC2/GCE/Azure VM labs.

10. **NPTEL session noc26_cs56 [Gap 5]:** Navigate to nptel.ac.in/courses/106105190 and verify the Jan–Apr 2026 session code and dates directly from the Syllabus tab [1].

### Medium-term (before Year 3 and Year 7 module launch)

11. **Spring Boot OAuth2/microservices guides [Gap 7a]:** Catalogue specific spring.io/guides entries for security (Spring Security OAuth2) and microservices (Spring Cloud), with per-guide license verification [24].

12. **ROS 2 Lyrical version [Gap 8g]:** Update catalogue link from Humble to Lyrical and verify the tutorial list in the Lyrical version [5].

13. **Nextflow training license [Gap 8c]:** Confirm SPDX license identifier from the training events page linked at training.nextflow.io [4].

14. **Dense retrieval practical resources [Gap 2]:** Verify Pyserini (`https://github.com/castorini/pyserini`) and Tevatron (`https://github.com/texttron/tevatron`) for Apache 2.0 licensing and topic coverage (BM25, dense retrieval, SPLADE) to supplement SBERT [17] in the Year 3 neural IR module.

---

## Notes for Catalogue Editors

**On distinguishing "free-to-read" from "open-licensed":** Several high-quality resources confirmed in this round are free to access but carry no open reuse license: the Stavanger DAT640 GitHub repository [8], the AWS Builder Center hypervisor article [10], HashiCorp Developer tutorials [3], Spring Boot quickstart [24], FastAPI tutorial [14], NestJS documentation [15], NCBI tutorials [13], EMBL-EBI training [23], and Snakemake tutorial [7]. These should be catalogued as **"Free-to-access; reuse/adaptation not licensed"** — suitable for learner self-study references but not for Nova to incorporate directly into derivative OER materials without permission.

**On the Edinburgh TTDS "All rights reserved" finding:** The TTDS schedule page [9] explicitly carries "All rights reserved, The University of Edinburgh." This is a **stronger restriction than "no license stated"** — it means conventional copyright applies and no reuse is permitted. Do not include TTDS materials in any derivative Nova resource. The course may be referenced as a *curriculum benchmark* (what topics a rigorous IR course covers) but its materials are not available for reuse.

**On Zephyr's native_sim board:** The confirmed ability to run Zephyr as a Linux executable without hardware [6] is strategically valuable for Nova's Year 7 embedded systems track. Students in environments without embedded hardware access can still complete conceptual and software-focused coursework using `native_sim`, then apply to physical boards later. This should be prominently noted in the catalogue entry.

**On the Biopython / NCBI integration:** The Biopython documentation explicitly confirms `Bio.Entrez` access to NCBI databases [22], and NCBI's E-utilities are free for programmatic access [13]. These two resources together (confirmed in this round) form a complete, free, open-source pipeline for Year 7 bioinformatics database access — no paid subscription required. The Seqera Platform mentioned in the Nextflow training [4] is the only identified paid component in the Year 7 bioinformatics stack, and it is explicitly optional.