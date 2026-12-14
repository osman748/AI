# Year 6 — Systems, AI and Reliability Engineering

**Source document:** `CS_Curriculum_Year_6.pdf` (October 2026). Four quarters, ten weeks each; the source states an intensive technical-training workload.

## Quarter 1 — Systems Programming Languages (C++, Rust and Go in Depth) [T601]
- Week 1: C++17/20/23 RAII, smart-pointer internals, template metaprogramming, constexpr/consteval, concepts/ranges and memory consistency; lock-free concurrent ring-buffer lab with CMake/GoogleTest.
- Week 2: Rust affine ownership, move/copy, lifetimes, trait objects, dynamic dispatch and Tokio; multi-threaded HTTP/1.1 file-streaming server lab.
- Week 3: Go goroutine scheduler, channel internals, interfaces, escape analysis and pprof; concurrent web-crawler lab with channels/select/race detector.
- Weeks 4–10: Rust/C++ FFI, LSM-tree key-value engine and comparative performance benchmarks.

## Quarter 2 — ML and LLM Engineering (Data Curation, Fine-Tuning, RAG & Serving) [T602]
- Week 1: tensor memory layouts, custom reverse-mode autodiff, PyTorch graphs, CUDA streams, MinHash deduplication and custom MLP lab.
- Week 2: attention, LoRA, QLoRA, DPO/RLHF and PEFT/TRL fine-tuning lab.
- Week 3: RAG chunking, embeddings, cross-encoder reranking, HNSW/IVF-PQ, agentic tool loops, pgvector/FAISS and evaluation.
- Weeks 4–10: vLLM serving, continuous batching, PagedAttention, guardrails, red-teaming and semantic-drift tracking.

## Quarter 3 — Security Engineering and Site Reliability [T603]
- STRIDE threat modelling, Semgrep, SBOMs, binary signatures, Vault, SAST/DAST pipelines.
- cgroups/namespaces, AppArmor/Seccomp, Kubernetes RBAC/Pod Security, audit trails, network policy, mTLS and cryptography.
- SLIs/SLOs/error budgets, Prometheus, Grafana, OpenTelemetry, retries, circuit breakers, load shedding and chaos engineering.
- Weeks 4–10: post-mortems, distributed secrets and multi-region failover hardening.

## Quarter 4 — System Design and Architecture at Scale [T604]
- Capacity estimation, caching, database sharding, two-phase commit, Kafka partitioning and idempotent messages.
- Weeks 2–10: multi-region architecture case studies and ten formal system layouts with Architecture Decision Records.

## Publication status
Source scope transcribed. This is an advanced curriculum requiring careful hardware/cloud budget planning, isolated security labs, realistic dataset access and validated benchmark methodology. Do not promise the stated performance targets without reproducible test conditions.

## Additional faculty specialisation pathways

The eight non-CS Year 6 courses now have dedicated 20-day specialist teaching programmes. Each programme includes learning outcomes, advanced conceptual study, worked analysis, guided and independent research tasks, formative checks with keyed answers, day-level references, evidence requirements and an integrated capstone.

| Faculty | Specialist teaching programme | Review record |
|---|---|---|
| Mathematics | [20-day expansion](../../lessons/mathematics/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/mathematics/year-6/REVIEW-LOG.md) |
| Physics | [20-day expansion](../../lessons/physics/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/physics/year-6/REVIEW-LOG.md) |
| Engineering | [20-day expansion](../../lessons/engineering/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/engineering/year-6/REVIEW-LOG.md) |
| Chemistry | [20-day expansion](../../lessons/chemistry/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/chemistry/year-6/REVIEW-LOG.md) |
| Biology | [20-day expansion](../../lessons/biology/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/biology/year-6/REVIEW-LOG.md) |
| Arts & Humanities | [20-day expansion](../../lessons/arts-humanities/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/arts-humanities/year-6/REVIEW-LOG.md) |
| Social Sciences | [20-day expansion](../../lessons/social-sciences/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/social-sciences/year-6/REVIEW-LOG.md) |
| Business & Management | [20-day expansion](../../lessons/business-management/year-6/TEACHING-EXPANSION.md) | [Two-pass review](../../lessons/business-management/year-6/REVIEW-LOG.md) |

**Release boundary:** These materials require qualified lecturer verification of technical claims, derivations, exact source editions, assessment, accessibility, workload, local legal requirements and practical safety before formal adoption. AI-assisted review is not external peer review or accreditation.
