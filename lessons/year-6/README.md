# Year 6 — Systems, AI and Reliability Engineering

**Source structure:** four 10-week quarters, 30 hours/week reference workload. This learning plan condenses each quarter into five major instructional modules; each module should be expanded into the source's weekly/day workload during delivery. Hardware-heavy model training and cloud labs are optional until compute and costs are verified.

## Module 1: Quarter 1 · C++ ownership and atomics

**Concepts:** RAII, unique_ptr/shared_ptr, reference counting, templates, constexpr/consteval, concepts/ranges, memory ordering and acquire-release semantics.

**Practical:** Build a C++ ring buffer with CMake and GoogleTest. Treat lock-free claims as benchmark hypotheses; test correctness under concurrency.

**Evidence:** Code, tests, sanitizer output and benchmark method.

## Module 2: Quarter 1 · Rust ownership and async runtime

**Concepts:** Move/copy, affine ownership, lifetimes, trait objects, dynamic dispatch, Tokio scheduling and blocking hazards.

**Practical:** Implement a bounded HTTP file-streaming service with Tokio; test cancellation, backpressure and errors.

**Evidence:** Runnable server, integration tests and latency measurements.

## Module 3: Quarter 1 · Go runtime and profiling

**Concepts:** Goroutine M:N scheduler, channels, select, structural interfaces, escape analysis, pprof CPU/heap/block profiles and race detector.

**Practical:** Build concurrent crawler with bounded workers, cancellation and race checks.

**Evidence:** Crawler, profiles, race-detector output and design notes.

## Module 4: Quarter 1 · FFI and LSM storage

**Concepts:** C ABI boundaries, ownership across FFI, error handling, SSTables, memtables, compaction and write amplification.

**Practical:** Prototype shared key-value interface with a small LSM-backed store; compare Rust/C++/Go integration.

**Evidence:** FFI safety review, storage tests and benchmark report.

## Module 5: Quarter 1 · Unified systems benchmark

**Concepts:** Benchmark methodology: warm-up, repetitions, workload shape, CPU/memory profiles, IPC and memory pressure.

**Practical:** Produce comparative measurements for HTTP engine and storage engine; do not claim production readiness without evidence.

**Evidence:** Reproducible benchmark harness and limitations.

## Module 6: Quarter 2 · Tensor memory and autograd

**Concepts:** Tensor strides, contiguous/non-contiguous layouts, broadcasting, reverse-mode differentiation and gradient checking.

**Practical:** Implement a NumPy MLP with manual forward/backward passes; compare gradients with finite differences.

**Evidence:** Gradient-check report and tests.

## Module 7: Quarter 2 · PyTorch and data curation

**Concepts:** Dynamic computation graphs, backward passes, CUDA streams conceptually, MinHash and locality-sensitive hashing deduplication.

**Practical:** Implement corpus deduplication on a small dataset and a PyTorch training loop.

**Evidence:** Dataset provenance, deduplication metrics and training curves.

## Module 8: Quarter 2 · Attention and parameter-efficient tuning

**Concepts:** Q/K/V attention, scaled dot-product, frozen base weights, LoRA low-rank updates and QLoRA NF4/double quantization.

**Practical:** Use a small model or toy matrices to demonstrate LoRA; only attempt 7B fine-tuning with suitable GPU memory and approved budget.

**Evidence:** Training configuration, hardware profile and evaluation.

## Module 9: Quarter 2 · Preference optimization

**Concepts:** DPO objective intuition, preference pairs, reward margins and RLHF pipeline components; discuss safety and data quality.

**Practical:** Run a tiny preference-learning demonstration or mathematical simulation; do not imply equivalence to full-scale RLHF.

**Evidence:** Objective derivation, dataset card and failure analysis.

## Module 10: Quarter 2 · RAG and serving

**Concepts:** Chunking, embeddings, cross-encoder reranking, HNSW/IVF-PQ, pgvector/FAISS, tool loops, vLLM, continuous batching, PagedAttention, guardrails and drift.

**Practical:** Build evaluated local RAG prototype; compare retrieval metrics and response quality. Serving target depends on hardware.

**Evidence:** RAG system, evaluation set, red-team notes and latency profile.

## Module 11: Quarter 3 · Threat modeling and secure SDLC

**Concepts:** STRIDE, attack surfaces, Semgrep rules, SBOMs, binary signatures, Vault, secret rotation, SAST/DAST and CI integration.

**Practical:** Create threat model and CI pipeline using GitHub Actions, Trivy and OWASP ZAP in an authorized test project.

**Evidence:** Threat model, pipeline logs and remediation record.

## Module 12: Quarter 3 · Linux and Kubernetes hardening

**Concepts:** cgroups, namespaces, AppArmor/Seccomp, Kubernetes RBAC, Pod Security Standards, audit logs and network policies.

**Practical:** Harden local container/Kubernetes lab; test least-privilege service accounts and isolation.

**Evidence:** Policy manifests and negative security tests.

## Module 13: Quarter 3 · Cryptography and zero trust

**Concepts:** TLS/mTLS, public-key concepts, RSA/ECC roles, AES-GCM authenticated encryption and key management.

**Practical:** Configure mTLS in local service mesh/lab; use maintained libraries, never custom cryptographic primitives.

**Evidence:** Architecture diagram, certificate lifecycle and security tests.

## Module 14: Quarter 3 · SLI/SLO and observability

**Concepts:** SLIs, SLOs, error budgets, Prometheus metrics, Grafana dashboards and OpenTelemetry traces.

**Practical:** Instrument a demo service and define measurable SLOs.

**Evidence:** Dashboard, trace examples and SLO rationale.

## Module 15: Quarter 3 · Resilience and incident response

**Concepts:** Exponential backoff with jitter, circuit breakers, load shedding, chaos experiments, postmortems, distributed secrets and failover.

**Practical:** Run controlled failure injection in isolated local lab; document rollback and recovery.

**Evidence:** Game-day report, postmortem and resilience evidence.

## Module 16: Quarter 4 · Capacity estimation

**Concepts:** Workload assumptions, QPS, storage growth, bandwidth, disk I/O and RAM/VRAM sizing; estimates are models, not guarantees.

**Practical:** Estimate a 100M-DAU hypothetical service using explicit assumptions and sensitivity ranges.

**Evidence:** Capacity workbook and assumptions register.

## Module 17: Quarter 4 · Caching and hot-key mitigation

**Concepts:** Cache-aside/write-through/write-back, invalidation, TTL, thundering herd, consistent hashing and hot partitions.

**Practical:** Simulate cache stampede and compare mitigation approaches.

**Evidence:** Load-test results and invalidation policy.

## Module 18: Quarter 4 · Sharding and transactions

**Concepts:** Partition keys, rebalancing, hot shards, two-phase commit and distributed transaction failure modes.

**Practical:** Design sharded ledger and trace commit/abort under coordinator failure.

**Evidence:** Sequence diagrams, failure matrix and consistency analysis.

## Module 19: Quarter 4 · Kafka topology and idempotency

**Concepts:** Topics, partitions, consumer groups, offset commits, replay, ordering constraints and idempotent processing.

**Practical:** Prototype an event ledger and prove duplicate-safe consumer behavior.

**Evidence:** Kafka topology, tests and operational runbook.

## Module 20: Quarter 4 · Architecture catalog and ADR defense

**Concepts:** Analyze distributed messaging, video delivery, clinical-data networks and telemetry ledgers; write ADRs and state trade-offs.

**Practical:** Produce ten system layouts or scoped architecture case studies with assumptions, risks and decision records.

**Evidence:** Technical design binder, 10 ADR-backed designs and oral defense.


## Final assessment
Four portfolio submissions (T601–T604): systems benchmark and FFI/LSM store; evaluated RAG/fine-tuning pipeline; security and reliability dossier; hyperscale architecture binder with ADRs. Code must compile, tests must run, and benchmarks must state hardware/workload conditions. The source's sub-100ms TTFT and 99.99% availability targets are aspirational validation targets, not guaranteed outcomes.
