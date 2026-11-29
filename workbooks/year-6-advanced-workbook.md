# Year 6 Advanced Systems, AI and Security Workbook

**Curriculum:** Systems Programming, Machine Learning, LLM Engineering, Cybersecurity and Distributed Systems  
**Structure:** Four quarters; 20 advanced sessions, five per quarter. Each quarter ends with an assessed project or review.

## Position in the seven-year pathway
Year 6 assumes substantial prior programming, algorithms, databases, operating systems, networking and software engineering experience. It is intentionally structured as an advanced quarter-based programme rather than a beginner day-by-day course. The 20 sessions are anchor workshops; instructors should add reading, labs, research seminars and project time between them.

## Learning outcomes
- Build and profile concurrent systems software with careful memory and I/O handling.
- Train and evaluate ML models using reproducible data and experiment workflows.
- Develop grounded LLM applications using retrieval, tool controls and systematic evaluation.
- Threat-model applications and explain distributed consistency, failure and operational resilience.

## Quarter 1 — Systems Programming and Low-Level Runtime Engineering

### Session 1: Processes, threads and execution model

**Learning objectives:** Explain process isolation, threads, context switches, scheduling and concurrency hazards.

**Worked concept:** A process has its own virtual address space; threads within a process share that address space but have independent execution state.

**Guided lab:** Use OS tools to inspect process/thread state; write a small concurrent program and capture timing and resource observations.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What assumption is most important to this design?

### Session 2: Memory layout, virtual memory and allocators

**Learning objectives:** Trace stack, heap, static data, virtual address translation, paging and allocation behavior.

**Worked concept:** A page table maps virtual pages to physical frames; a cache or TLB can change observed performance without changing program semantics.

**Guided lab:** Use a debugger and memory profiler to inspect allocations, leaks and lifetime errors in a controlled program.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** Which measurement or test would falsify your current conclusion?

### Session 3: Systems interfaces, files and network I/O

**Learning objectives:** Use file descriptors, system calls, buffered I/O, sockets and error codes correctly.

**Worked concept:** A robust I/O loop checks partial reads/writes and error returns rather than assuming one call completes the whole transfer.

**Guided lab:** Build a command-line log processor that streams large files and reports I/O errors safely.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What happens when a dependency fails or the input is adversarial?

### Session 4: Concurrency control and performance

**Learning objectives:** Compare mutexes, atomics, channels, condition variables and lock-free trade-offs.

**Worked concept:** A mutex protects a critical section, but lock ordering and ownership discipline are required to avoid deadlocks.

**Guided lab:** Implement a bounded producer-consumer queue; test race conditions and benchmark under multiple workloads.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What evidence supports the performance, safety or accuracy claim?

### Session 5: Systems project and performance review

**Learning objectives:** Apply profiling, testing, fault handling and reproducible build practices.

**Worked concept:** A benchmark is meaningful only when workload, environment, warm-up and measurement method are recorded.

**Guided lab:** Deliver a concurrent systems utility with profiling evidence, threat assumptions, tests and a design review.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What assumption is most important to this design?

## Quarter 2 — Machine Learning and Deep Learning

### Session 6: Statistical learning workflow and data quality

**Learning objectives:** Define prediction target, leakage, train/validation/test splits, baselines and evaluation metrics.

**Worked concept:** A test set must be isolated before model selection; repeatedly tuning against the test set leaks evaluation information.

**Guided lab:** Build a reproducible tabular ML pipeline; document provenance, missing values and leakage controls.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** Which measurement or test would falsify your current conclusion?

### Session 7: Classical models and model selection

**Learning objectives:** Compare linear/logistic regression, trees, ensembles, regularization and cross-validation.

**Worked concept:** Regularization trades fit against complexity; cross-validation estimates generalization across data partitions.

**Guided lab:** Train baseline and candidate models; compare metrics and error slices rather than accuracy alone.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What happens when a dependency fails or the input is adversarial?

### Session 8: Neural networks and optimization

**Learning objectives:** Explain tensors, layers, activations, loss, backpropagation, gradient descent and regularization.

**Worked concept:** Backpropagation applies the chain rule to compute parameter gradients from a loss function.

**Guided lab:** Train a small neural network; plot learning curves and diagnose underfitting/overfitting.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What evidence supports the performance, safety or accuracy claim?

### Session 9: Deep learning architectures and evaluation

**Learning objectives:** Compare CNNs, sequence models and attention at an introductory implementation level.

**Worked concept:** A confusion matrix exposes class-specific errors hidden by a single aggregate accuracy score.

**Guided lab:** Fine-tune or train a modest model on a documented dataset; evaluate robustness and class-level performance.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What assumption is most important to this design?

### Session 10: ML project, reproducibility and responsible use

**Learning objectives:** Track experiments, seeds, model artifacts, limitations, fairness and deployment assumptions.

**Worked concept:** A model card records intended use, evaluation, limitations and ethical considerations.

**Guided lab:** Deliver a model card, reproducible pipeline, evaluation report and error analysis.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** Which measurement or test would falsify your current conclusion?

## Quarter 3 — LLM Engineering and Retrieval-Augmented Systems

### Session 11: Transformer and LLM foundations

**Learning objectives:** Explain tokenization, embeddings, attention, positional information, pretraining and inference.

**Worked concept:** Tokenization converts text to token IDs; token boundaries are not necessarily word boundaries.

**Guided lab:** Inspect tokenizer outputs and trace a simplified attention calculation with small matrices.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What happens when a dependency fails or the input is adversarial?

### Session 12: Prompting, structured outputs and evaluation

**Learning objectives:** Design prompts as interfaces; validate structured outputs and build task-specific evaluation sets.

**Worked concept:** Structured generation still needs schema validation because model output can be malformed or incomplete.

**Guided lab:** Create a constrained extraction workflow with schema validation and a test set of normal/adversarial inputs.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What evidence supports the performance, safety or accuracy claim?

### Session 13: Embeddings, vector search and RAG

**Learning objectives:** Explain chunking, embedding spaces, retrieval, reranking, grounding and citation traceability.

**Worked concept:** RAG separates evidence retrieval from answer generation; retrieved passages should be traceable to source documents.

**Guided lab:** Build a small RAG prototype over permitted documents and measure retrieval precision/recall on hand-labelled queries.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What assumption is most important to this design?

### Session 14: Tool use, agents and orchestration

**Learning objectives:** Model tool calls as controlled state transitions with permissions, budgets and error handling.

**Worked concept:** A tool call should be validated against a schema and authorization policy before execution.

**Guided lab:** Build a limited tool-using workflow with an allowlist, typed arguments, audit logs and human approval for consequential actions.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** Which measurement or test would falsify your current conclusion?

### Session 15: LLM application capstone and evaluation

**Learning objectives:** Evaluate factuality, relevance, latency, cost, privacy, prompt injection and failure recovery.

**Worked concept:** An LLM evaluation set should include ordinary, edge, adversarial and unanswerable cases.

**Guided lab:** Deliver an evaluated RAG or workflow application with red-team tests, model/data documentation and cost/latency measurements.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What happens when a dependency fails or the input is adversarial?

## Quarter 4 — Cybersecurity, Distributed Systems and Reliability

### Session 16: Threat modelling and secure design

**Learning objectives:** Identify assets, trust boundaries, adversaries, attack surfaces and mitigations.

**Worked concept:** A threat model maps assets, trust boundaries, attack paths and mitigations.

**Guided lab:** Threat-model a service using data-flow diagrams; prioritize risks and map controls to test cases.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What evidence supports the performance, safety or accuracy claim?

### Session 17: Application security and vulnerability testing

**Learning objectives:** Apply input validation, access control, secure sessions, dependency hygiene and safe testing practices.

**Worked concept:** Authorization must be checked at the resource boundary, not inferred from a hidden UI control.

**Guided lab:** Test a deliberately vulnerable local application; document findings, severity, reproduction and remediation.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What assumption is most important to this design?

### Session 18: Distributed systems fundamentals and consistency

**Learning objectives:** Explain partial failure, replication, consistency models, leader election, quorum and consensus.

**Worked concept:** A network partition can prevent replicas from communicating; availability and consistency trade-offs depend on the system model.

**Guided lab:** Simulate replicated key-value operations and reason about stale reads, partitions and quorum behavior.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** Which measurement or test would falsify your current conclusion?

### Session 19: Observability, SRE and incident response

**Learning objectives:** Use service-level indicators/objectives, error budgets, traces, metrics, logs and incident retrospectives.

**Worked concept:** An SLO defines a target for user-visible reliability, measured through explicit indicators.

**Guided lab:** Run a controlled failure exercise; detect, diagnose, mitigate and write a blameless incident report.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What happens when a dependency fails or the input is adversarial?

### Session 20: Integrated security and distributed systems capstone

**Learning objectives:** Combine secure service design, distributed data, operational resilience and evidence-led technical writing.

**Worked concept:** A resilient design documents degraded modes and recovery behavior, not just the happy path.

**Guided lab:** Deliver an architecture, working prototype or simulation, threat model, failure tests, runbook and oral defence.

**Independent work:** Submit a reproducible implementation or experiment, tests or analysis evidence, a short design rationale, limitations and a reference list. Include toolchain, dataset or environment details where relevant.

**Exit discussion:** What evidence supports the performance, safety or accuracy claim?

## Assessment model

| Assessment | Weight | Required evidence |
|---|---:|---|
| Quarter 1 systems project | 25% | Concurrent utility, profiling evidence, memory/I/O safety and tests |
| Quarter 2 ML project | 25% | Reproducible pipeline, model comparison, error analysis and model card |
| Quarter 3 LLM project | 25% | Grounded application, retrieval evaluation, safety tests and cost/latency report |
| Quarter 4 security/distributed capstone | 25% | Threat model, distributed failure tests, SLO/runbook and technical defence |

## Cross-quarter capstone standards

- Reproducibility: document versions, data sources, configuration, environment and steps to reproduce.
- Correctness: include automated tests, edge cases and failure-path evidence.
- Security and privacy: minimize sensitive data, define trust boundaries and avoid unauthorized testing.
- Evaluation integrity: separate training, validation and test data; report uncertainty and limitations.
- Technical communication: provide architecture diagrams, a concise report, references and a defence of design decisions.

## Safety and responsible engineering

Use only systems and networks for which you have explicit authorization. Security exercises must use intentionally vulnerable local targets or approved labs. Do not collect real personal data without a lawful basis and appropriate safeguards. Treat prompts, retrieved documents and model outputs as untrusted input. Restrict tool permissions and require human review for consequential actions. For ML, document dataset provenance, consent/licensing constraints, leakage risks, subgroup performance and limitations. Avoid presenting a model score as proof of real-world safety.

## Open technical references

- [OSTEP — Operating Systems: Three Easy Pieces](https://ostep.org/) — free online text.
- [Linux man-pages project](https://man7.org/linux/man-pages/) — system interface reference.
- [The Linux Kernel documentation](https://docs.kernel.org/) — kernel internals and development.
- [Dive into Deep Learning](https://d2l.ai/) — open interactive deep learning textbook.
- [scikit-learn User Guide](https://scikit-learn.org/stable/user_guide.html) — ML methods and evaluation.
- [PyTorch Tutorials](https://pytorch.org/tutorials/) — deep learning implementation.
- [Hugging Face Course](https://huggingface.co/learn) — NLP and transformer learning materials.
- [Full Stack Deep Learning](https://fullstackdeeplearning.com/) — practical ML systems course materials.
- [OWASP Top 10](https://owasp.org/www-project-top-ten/) — web application risk awareness.
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/) — authorized security testing guidance.
- [MITRE ATT&CK](https://attack.mitre.org/) — adversary behavior knowledge base.
- [Designing Data-Intensive Applications resources](https://dataintensive.net/) — book information; the book itself is commercial.
- [MIT 6.824 Distributed Systems](https://pdos.csail.mit.edu/6.824/) — course materials; verify the current course iteration and lab requirements.

Open documentation and course materials may be free to read while books, hosted compute, certificates, datasets or managed services may be paid or separately licensed. Verify terms before assigning resources.
