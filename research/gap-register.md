# Research gap register — 28 November 2026

This register prevents an unverified or incomplete source from being presented as a vetted course recommendation. Status describes evidence in the current research set, not a permanent judgment about the resource.

| Gap | Curriculum mapping | Current evidence/status | Next action |
|---|---|---|---|
| Cisco Packet Tracer free access/eligibility | Year 3 networking labs | Not verified from primary Cisco/NetAcad access page | Verify account eligibility, free/paid features and current download conditions |
| Neural information retrieval / dense retrieval / learned sparse ranking | Year 3 neural ranking loops | Manning et al. (2008) covers classical IR, not modern neural ranking; D2L/CS229 are foundations, not a complete IR course | Build a reading/lab sequence from current ACL Anthology papers and reproducible open implementations; check each paper's license |
| Cloud VM layouts and deployment labs | Year 3 cloud VM layouts | No complete topic-matched course verified | Build a staged lab from official AWS/GCP/Azure docs; disclose cloud account, region, quota and cost risks; prefer local/low-cost alternatives |
| Compiler construction structured course | Year 4 compiler generators | Crafting Interpreters is a free online practical text; Stanford Online CS143 is paid; NPTEL compiler syllabus remains unverified | Verify NPTEL course modules or assemble an explicit compiler sequence with tokenizer/parser/semantic analysis/codegen labs |
| Open-licensed C programming textbook | Year 2 C essentials and Year 3 POSIX | No fully suitable open-licensed text confirmed in current evidence | Continue Open Textbook Library and university OER search; until then use free course materials and official C/POSIX references without claiming an open textbook |
| Terraform/IaC structured course | Year 5 and Year 7 Track A | HashiCorp tutorials are a promising lead, but this report did not verify full syllabus and license | Check official tutorials, free access, provider billing and documentation license |
| Kafka: The Definitive Guide ebook free access | Year 5 Kafka | Current free access was not confirmed | Verify official Confluent/O'Reilly page; do not publish as free until confirmed |
| Full interactive Bioinformatics Algorithms textbook | Year 7 Track B | Full interactive product is paid; only selected chapters and Rosalind exercises are free | Keep Rosalind and selected free chapters separate; identify other fully free, legitimate textbook/course options |
| Postgres Professional DBA1 exact downloads/license | Year 7 Track A | Free download claim reported, but exact current download URL and license not retrieved | Verify on official Postgres Professional portal before linking to a specific file |
| WebGL Brown textbook exact license | Year 7 Track C3 | Free-to-read/open-source claim found; exact license not confirmed | Verify repository/license before describing as OER |
| Rust systems/OS bridge | Years 4 and 6 | Official Rust Book is a language foundation, not a full kernel/OS systems course | Verify maintained OS-in-Rust resources and lab support |
| REST/microservices structured architecture course | Year 5 | Node.js/Go/gRPC docs cover implementation pieces, not a full architecture course | Map official Microsoft/Fowler materials and verify reuse terms |

## Paid/restricted resources that must not be labelled free
- Stanford Online CS143: paid (research observed USD 6,300); the on-campus course is not systematically published as OER.
- NVIDIA instructor-led DLI CUDA workshops: paid; separate NVIDIA CUDA self-study notebooks/guides are free.
- Bioinformatics Algorithms full interactive product: paid; only selected chapters are free.
- CMU 15-213 graded labs and CS:APP textbook: restricted/commercial; public syllabus is useful as a benchmark only.
- Certificates, exams, cloud infrastructure, paid accounts and print editions must be separately disclosed where applicable.

## Review cadence
Recheck the register quarterly, and sooner if a course run or access policy changes. A gap can be closed only with a primary-source URL, verified topic coverage, access conditions, license status and a dated reviewer note.


## Round 3 update — 28 November 2026

The following Round 3 evidence supersedes earlier status where stated. Full 56 KB report: [research/year-2-to-7-gap-resolution-round-3-2026-11-28.md](year-2-to-7-gap-resolution-round-3-2026-11-28.md).

| Topic | Updated status | Editorial treatment |
|---|---|---|
| Cisco Packet Tracer | **Still open** — no primary Cisco/NetAcad access evidence retrieved | Do not list as verified free; check NetAcad official course/download pages |
| Neural IR | **Partially closed** — University of Stavanger DAT640 lectures confirm neural networks, transformers and transformers in IR; Sentence Transformers v6.3 docs/library (Apache 2.0) confirm dense bi-encoders, cross-encoders/rerankers and sparse encoders | DAT640 is free-to-read, no reuse license and assignments not public; use Sentence Transformers as practical implementation reference; standalone OER textbook remains open |
| Cloud VM layouts | **Substantially closed** — AWS Builder Center hypervisor/EC2 Nitro article plus official cloud-init QEMU tutorial | Cloud-init QEMU/NoCloud can run locally without a cloud account; provider free-tier labs and costs remain unverified |
| Terraform | **Closed for official tutorials** — HashiCorp Developer tracks include Docker, AWS, Azure, GCP and HCP Terraform | Tutorials free-to-access; content reuse license not stated. OpenTofu status/tutorials remain unverified |
| NPTEL Compiler Design | **12-week syllabus reported via secondary source**, course ID 106105190/IIT Kharagpur confirmed on NPTEL primary page | Week sequence covers lexical analysis, parsing, syntax-directed translation, type checking/symbol tables, runtime environments and intermediate code generation. Session code noc26_cs56 not confirmed; code optimization/register allocation not covered by retrieved syllabus evidence |
| C textbooks | **Substantially closed** — Jens Gustedt's Modern C (C23) free version; Illinois CS341 System Programming Coursebook | Modern C text is CC-licensed but exact CC variant must be checked; code examples MIT. Illinois coursebook is free-to-read, but repository license needs verification |
| REST/backend frameworks | **Substantially closed** — official Spring Boot quickstart, FastAPI tutorial, NestJS first steps | All free-to-access; detailed OAuth/JWT, microservices, guards/interceptors/pipes and database guide subtopics need per-chapter verification. Redis University page failed to load; access remains unverified |
| OAuth 2.0/JWT | **Still open as a structured teaching course** | IETF RFCs are reference specifications, not a complete guided course; verify official primers and framework-specific advanced guides |
| Year 7 bioinformatics | **Substantially closed** — NCBI training, EMBL-EBI training, Nextflow training, Snakemake tutorial and Biopython | Most free-to-access; licenses vary or are unstated. Nextflow/Seqera cloud platform is optional/commercial; compute can cost money |
| Year 7 embedded/robotics | **Substantially closed** — Zephyr RTOS (Apache 2.0; native_sim runs as Linux executable without hardware), ROS 2 docs/tutorials | Link current ROS 2 Lyrical docs only after URL/version check; physical boards optional for initial Zephyr simulation |
| Year 7 graphics | **Vulkan substantially closed; WebGPU remains open** | Khronos Vulkan Learn is primary entry; Vulkan tutorial text CC BY-SA 4.0 and code CC0. Verify WebGPU/W3C sources and browser/hardware requirements |

### Remaining high-priority checks
1. Cisco Packet Tracer official access and download conditions.
2. ACL Anthology licensing and specific neural IR papers/code; Tevatron/Pyserini licenses.
3. AWS/GCP/Azure lab pricing and free-tier restrictions.
4. OpenTofu license and official learning sequence.
5. NPTEL Compiler Design current session dates/code on NPTEL itself.
6. Exact CC sub-license for Modern C and GitHub license for Illinois CS341.
7. Spring Security/OAuth2 and FastAPI Advanced guide topic lists; NestJS microservices/security chapters.
8. Redis University course/access model; OAuth2/JWT structured learning material.
9. Nextflow training SPDX license; ROS 2 Lyrical docs; WebGPU official tutorial/spec licenses.

**Important correction:** This Round 3 report's NPTEL weekly syllabus evidence is secondary (Class Central), not directly extracted from NPTEL. Do not label it primary-source verified. Likewise, the Modern C exact CC variant, Packet Tracer access model, Redis University access and WebGPU remain unverified.
