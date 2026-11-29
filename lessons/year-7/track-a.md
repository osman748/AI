# Track A — Enterprise Database Administration & Cloud Ecosystems

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Oracle SGA/PGA and redo architecture

**Concepts:** Model SGA/PGA, SCNs, redo threads and memory areas; distinguish conceptual architecture from exact deployment sizing.

**Practical / evidence:** Draw instance/database memory and redo flow.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 2: Tables, indexes and schema isolation

**Concepts:** Understand table/index structures, SYS/SYSTEM boundaries, privileges and isolation controls.

**Practical / evidence:** Design a tenant schema and least-privilege roles.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 3: SQL tuning and execution plans

**Concepts:** Read optimizer plans, cardinality estimates, access paths, hints and baselines; avoid treating hints as a substitute for statistics.

**Practical / evidence:** Tune a query against a reproducible sample dataset.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 4: High availability: RAC and Data Guard

**Concepts:** Compare clustered instances, replication, failover, RPO/RTO and split-brain concerns.

**Practical / evidence:** Draw RAC/Data Guard topology and failure modes.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 5: Oracle multitenant lab

**Concepts:** Plan container database, pluggable databases, tablespaces, quotas and resource isolation. Oracle licensing and container image terms must be checked.

**Practical / evidence:** Create a local permitted development container only after confirming current terms.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 6: RMAN backup and recovery

**Concepts:** Understand backup sets, archived redo, restore/recover and point-in-time recovery.

**Practical / evidence:** Write a recovery runbook and perform a sandbox recovery drill.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 7: Terraform, Argo CD and Istio

**Concepts:** Model infrastructure state, declarative deployment, reconciliation, service routing and mesh policy.

**Practical / evidence:** Build a local GitOps workflow with non-production cluster.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 8: FinOps and cloud cost controls

**Concepts:** Estimate compute/storage/network cost, budgets, quotas, egress and multi-region overhead.

**Practical / evidence:** Produce a cost model with explicit provider assumptions.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 9: OPA and zero-trust policy

**Concepts:** Policy-as-code, identity, encryption, admission controls and least privilege.

**Practical / evidence:** Write OPA policy tests and negative cases.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.

## Day 10: Multi-region database platform capstone

**Concepts:** Integrate tenancy, high availability, backup, GitOps, security and alerting; do not deploy costly resources without approval.

**Practical / evidence:** Architecture binder, recovery proof, cost estimate and threat model.

**Reflection:** State the main trade-off, one failure mode and how you validated the result.


## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.