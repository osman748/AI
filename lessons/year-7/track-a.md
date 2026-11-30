# Track A — Enterprise Database Administration & Cloud Ecosystems

**Specialist studio option.** Choose one track, not all. Labs are educational and require permitted software/hardware; graphics and cloud workloads depend on device capabilities.

## Day 1: Oracle instance architecture — SGA, PGA, SCNs and redo

**Study time:** 120–150 minutes  
**Prerequisites:** Relational databases, SQL transactions, operating-system memory concepts, storage and basic networking.  
**Tools:** Oracle Database documentation and architecture diagrams. An Oracle Free/local lab is optional; check current licensing and platform requirements before installing or using images.

### Learning outcomes
1. Distinguish an Oracle database from an Oracle instance.
2. Explain the major System Global Area (SGA) and Program Global Area (PGA) responsibilities.
3. Trace a simplified transaction through buffer cache, redo log buffer and online redo logs.
4. Explain System Change Numbers (SCNs) and their role in consistency/recovery.
5. Identify why memory sizing must be workload- and version-specific.

### 1. Database versus instance
An Oracle database is the persistent set of files that store data and metadata. An Oracle instance is the running memory structures and background processes that manage access to the database. In a single-instance deployment, one instance mounts and opens a database. In clustered configurations, multiple instances can coordinate access to shared database storage under the supported architecture.

Do not use “database” and “instance” as synonyms in an operations runbook. A database can persist while an instance is stopped; an instance can be started in a state where the database is mounted but not open.

### 2. SGA and PGA
The SGA is shared memory associated with the instance. Major areas commonly include:
- Database buffer cache: cached copies of data blocks.
- Shared pool: library cache and data dictionary cache structures.
- Redo log buffer: change records awaiting writing to online redo logs.
- Large pool, Java pool and other optional/configurable areas depending on workload and version.

The PGA is private memory associated with a server or background process. It supports process-specific work areas such as sorts, hash joins and session-related execution state. Actual memory components and management options vary by Oracle release and configuration.

### 3. Worked transaction flow
A simplified update:
1. A session issues an UPDATE.
2. Oracle locates the relevant data block, reading it into the buffer cache if required.
3. The session changes the in-memory block and creates redo describing the change.
4. Redo is placed in the redo log buffer.
5. At COMMIT, the commit record is written to the redo stream and the commit is acknowledged according to the database's durability rules.
6. DBWR writes dirty data blocks to data files later; commit does not require every changed data block to be written immediately.

This distinction is central: redo protects committed changes before the corresponding dirty data blocks are necessarily written to their data files. Do not claim that a successful commit means every changed data block has already been flushed by DBWR.

### 4. SCN and read consistency
An SCN is a logical timestamp used by Oracle to order database events and support consistency/recovery. Read consistency allows a query to observe a consistent point-in-time view, using undo as required. SCNs are not wall-clock timestamps and should not be treated as a substitute for application event time.

### 5. Guided architecture exercise
1. Draw instance memory and background processes separately from persistent database files.
2. Label SGA/PGA and the buffer cache, shared pool and redo log buffer.
3. Trace a SELECT, UPDATE and COMMIT through the relevant structures.
4. Explain the distinct responsibilities of LGWR and DBWR.
5. Mark where undo and redo contribute to recovery and read consistency.
6. List the configuration parameters and workload measurements you would need before recommending a memory target.

### 6. Independent practice
Write an operations note for a transactional course-enrolment workload. Explain which memory areas influence shared SQL execution, sorting, hashing and cached blocks. Propose a measurement plan using workload statistics and wait events. Do not invent a fixed SGA/PGA percentage or sizing recommendation without a measured workload and a version-specific reference.

### 7. Knowledge check
1. What is the difference between an Oracle database and an instance?  
   **Answer:** The database is the persistent file set; the instance is the running memory structures and processes that manage it.
2. Which memory area is shared across instance processes?  
   **Answer:** The SGA.
3. What is the PGA used for?  
   **Answer:** Process-private memory and work areas such as sorts and hash operations.
4. Does COMMIT require DBWR to write every changed data block immediately?  
   **Answer:** No. Redo durability allows committed changes to be recovered even if dirty data blocks are written later.
5. Is an SCN the same as a wall-clock timestamp?  
   **Answer:** No. It is a logical ordering/consistency value.

### 8. Mastery evidence
Submit an annotated architecture diagram, transaction/redo trace, explanation of SCN and read consistency, and a workload-specific memory measurement plan. Cite the Oracle release documentation used.

### 9. References
- Oracle Database Concepts, memory architecture: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; select the exact installed release.
- Oracle Database Concepts, instance and database: same official documentation set; record chapter/section for your release.
- Oracle Database Administrator's Guide, memory management: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; features and parameters vary by release.
- Oracle Database Reference, initialization parameters: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official reference.

## Day 2: Tables, indexes, schemas, privileges and tenant isolation

**Study time:** 120–150 minutes  
**Prerequisites:** SQL, relational modelling, transactions, database users/roles and access-control concepts.  
**Tools:** Oracle Database documentation; optional local Oracle lab after confirming permitted licensing and platform requirements.

### Learning outcomes
1. Distinguish users, schemas, tablespaces, data files and database objects.
2. Explain how B-tree indexes support access paths and their write/storage costs.
3. Design schema and role boundaries for multiple tenants.
4. Apply least privilege and object-level access controls.
5. Test that one tenant cannot access another tenant's records.

### 1. Schema and storage concepts
In Oracle, a schema is a collection of database objects owned by a database user. A tablespace is a logical storage container that maps to one or more data files. Users, schemas and tablespaces are related but distinct concepts. A user may own a schema and receive quota on tablespaces; objects are stored in segments allocated from tablespaces.

Avoid assuming that a schema is a physical database or that a tablespace itself is a data file.

### 2. Indexes and access paths
A B-tree index can support selective equality and range lookups, ordering and joins depending on the query and index definition. Indexes consume storage and add work to inserts, updates and deletes. An index is not automatically beneficial for every column; low selectivity, data distribution, clustering factor and query shape matter.

A full table scan may be the correct plan for a query that reads a large fraction of the table. Do not force an index merely because an index exists.

### 3. Worked design: tenant isolation
A learning platform stores learners from several institutions. One design uses a shared schema with tenant_id on each tenant-owned row. The application includes tenant_id in every relevant query and uses database-enforced constraints/policies where supported. Another design uses separate schemas or databases per tenant, increasing isolation boundaries but also provisioning and operations complexity.

For shared tables, a query such as SELECT * FROM submissions WHERE id = :id is insufficient if the identifier is not globally authorised. The access path must include the authenticated tenant/owner context and enforce it server-side. A random or hard-to-guess ID is not authorization.

### 4. Least privilege
Separate application roles by function:
- read-only reporting;
- learner submission;
- instructor grading;
- schema migration/deployment;
- operational administration.

Grant only required object privileges. Avoid granting DBA-like roles to application accounts. Use bind variables for SQL values and parameterised statements to prevent injection. Keep migration credentials separate from runtime credentials.

### 5. Guided lab
1. Model institution, learner, course, enrolment and submission tables.
2. Define primary/foreign keys and uniqueness constraints.
3. Add tenant_id and owner relationships to tenant-owned data.
4. Create distinct read, learner-write and instructor-grade roles.
5. Write a least-privilege grant matrix.
6. Create representative indexes and compare execution plans for selective and non-selective queries.
7. Attempt cross-tenant reads/writes with the learner role and verify denial.
8. Document which controls are enforced in the database and which in the application.

### 6. Independent practice
Create a schema isolation threat model for a multi-institution learning platform. Compare shared schema, schema-per-tenant and database-per-tenant. Evaluate blast radius, operational overhead, migrations, backup/restore, reporting, noisy-neighbour risk and regulatory constraints. Recommend one model for a clearly stated scale and risk profile.

### 7. Knowledge check
1. What is an Oracle schema?  
   **Answer:** A collection of database objects owned by a database user.
2. Is a tablespace the same as a data file?  
   **Answer:** No. A tablespace is a logical storage container backed by data files.
3. Do indexes always make queries faster?  
   **Answer:** No. They have storage and write costs, and full scans may be better for broad reads.
4. Why is filtering by a resource ID alone insufficient?  
   **Answer:** The server must also enforce tenant/owner authorization.
5. Why separate runtime and migration roles?  
   **Answer:** It limits the privileges available to the running application and reduces blast radius.

### 8. Mastery evidence
Submit relational schema, index rationale, tenant-isolation comparison, role/privilege matrix, negative cross-tenant tests and execution-plan evidence. Include a version-specific Oracle reference.

### 9. References
- Oracle Database Concepts, schema objects and storage structures: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- Oracle SQL Language Reference: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- Oracle Database Security Guide: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- OWASP Multi-Tenant Security Cheat Sheet: https://cheatsheetseries.owasp.org/ — free security guidance; consult the current multi-tenant guidance.

## Day 3: SQL tuning, execution plans and cardinality

**Study time:** 120–150 minutes  
**Prerequisites:** SQL joins, indexes, statistics, relational algebra and query-plan basics.  
**Tools:** Oracle SQL Developer or permitted SQL client, EXPLAIN PLAN/DBMS_XPLAN, and a reproducible sample dataset. A licensed production diagnostic pack is not required for the core lab.

### Learning outcomes
1. Read a query execution plan as a tree of row-source operations.
2. Distinguish estimated rows from actual rows.
3. Explain how optimizer statistics and cardinality estimates influence plan choice.
4. Compare table scans, index access, joins and sort operations.
5. Tune a query using measured evidence rather than hints-first trial and error.

### 1. Cost-based optimisation
The optimizer considers candidate access paths and join orders using metadata and statistics. Estimates depend on table/column statistics, data distribution, predicates, constraints and optimizer settings. A poor estimate can produce a poor plan. Stale or insufficient statistics are one possible cause, but not the only one.

The lowest estimated cost is not a guarantee of the lowest elapsed time under every runtime condition. Cache state, concurrency, bind values, I/O, CPU and parallel execution can change observed performance.

### 2. Plan operations
Common operations include table access full, index range scan, index unique scan, nested loops, hash join, sort and filter. Read the plan from its root/children according to the tool's display. Identify where rows are filtered, joined, sorted and multiplied. Pay attention to estimated rows, bytes, cost and predicates.

### 3. Worked tuning example
A query lists the most recent submissions for one learner:
    SELECT submission_id, submitted_at, status
    FROM submissions
    WHERE learner_id = :learner_id
    ORDER BY submitted_at DESC
    FETCH FIRST 20 ROWS ONLY;

A candidate index might begin with learner_id and include submitted_at in an order useful for the query. Whether it helps depends on selectivity, table size, clustering and write workload. Compare the plan and actual runtime on a reproducible dataset before and after creating the index. Do not claim the index is universally optimal.

### 4. Bind variables and plan stability
Bind variables reduce hard parsing and help reuse SQL cursors. However, data skew and bind peeking/adaptive features can affect plan selection. A plan baseline or SQL profile is an operational control with version/licensing considerations; do not deploy one without understanding the support and licensing terms for the target Oracle edition.

### 5. Guided lab
1. Generate a reproducible dataset with skewed and uniform learner_id distributions.
2. Run the query and capture its plan.
3. Compare estimated and actual row counts where supported.
4. Add a candidate composite index and gather appropriate statistics in the sandbox.
5. Re-run with representative bind values and compare plan shape, logical reads and elapsed time.
6. Test an alternative query shape and explain why it helps or hurts.
7. Record database version, statistics state, cache conditions and measurement method.

### 6. Independent practice
Choose a join-heavy reporting query over courses, enrolments and submissions. Form a hypothesis about its bottleneck. Capture baseline plan and measurements, change one factor at a time, and provide before/after evidence. Include write overhead and storage cost of any new index. Do not use optimizer hints to conceal a bad schema or missing statistics without a justified reason.

### 7. Knowledge check
1. What does cardinality estimate?  
   **Answer:** The optimizer's estimate of the number of rows produced by an operation.
2. Why can stale statistics hurt performance?  
   **Answer:** They can cause the optimizer to misestimate row counts and choose poor access paths or join orders.
3. Does an index always beat a full table scan?  
   **Answer:** No. A full scan can be more efficient when a large portion of the table is needed.
4. Why use bind variables?  
   **Answer:** They reduce repeated parsing and separate values from SQL text, improving security and cursor reuse.
5. What evidence supports a tuning change?  
   **Answer:** Reproducible plans and runtime/IO measurements on representative data, including write and storage trade-offs.

### 8. Mastery evidence
Submit SQL, dataset-generation script, baseline and revised plans, representative measurements, index DDL and a tuning memo that distinguishes estimates from observed values.

### 9. References
- Oracle Database SQL Tuning Guide: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; select the target release.
- Oracle DBMS_XPLAN package reference: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- Oracle Optimizer blog: https://blogs.oracle.com/optimizer/ — free technical guidance; verify version applicability.
- Use only diagnostics included in the chosen edition or appropriately licensed; do not assume every diagnostic pack feature is available.

## Day 4: High availability — RAC, Data Guard, RPO and RTO

**Study time:** 120–150 minutes  
**Prerequisites:** Oracle instance/database architecture, storage, networking, transactions and failure-domain concepts.  
**Tools:** Oracle architecture documentation, diagramming tool and optional permitted lab environment. Do not provision paid cloud or licensed infrastructure without explicit approval.

### Learning outcomes
1. Distinguish instance high availability, database disaster recovery and application resilience.
2. Explain the roles of Oracle RAC and Data Guard at a conceptual level.
3. Define recovery point objective (RPO) and recovery time objective (RTO).
4. Identify failure domains and split-brain risks.
5. Design a failover/failback runbook with measurable validation steps.

### 1. Availability is a system property
High availability is not achieved by adding one replica. The design must consider application, network, compute, storage, database, identity, DNS and operational failure modes. Define service-level objectives before choosing a technology.

RPO is the maximum tolerable data-loss window measured in time. RTO is the target time to restore service. They are business requirements, not properties automatically guaranteed by a database product. A design must prove it can meet the targets under defined failure scenarios.

### 2. RAC and Data Guard are different tools
Oracle RAC allows multiple instances to access a shared database architecture with cluster coordination. It addresses certain instance/node availability and scalability scenarios, but it does not by itself protect against every site-level disaster or logical corruption.

Data Guard maintains standby database copies and supports role transitions such as switchover and failover. Protection mode, transport/apply lag, network capacity and operational policy determine potential data loss and recovery time. Exact options and licensing vary by Oracle edition/release.

### 3. Worked failure-domain design
A primary database runs in site A and a standby in site B. The application connects through a service endpoint that can be redirected after a controlled role transition. A site-A failure triggers a decision: if the standby is sufficiently current and the business RTO requires recovery, an authorised operator performs failover according to the runbook. After recovery, the team verifies database role, data consistency, application connectivity, job processing and monitoring before declaring service restored.

The design must also prevent both sites from accepting conflicting writes. Fencing, quorum/role controls and clear authority are essential; “both sides are alive” is not a safe failover policy.

### 4. Guided topology exercise
1. Draw primary, standby, application, network and monitoring components.
2. Mark site, zone, node and storage failure domains.
3. Define RPO/RTO and the assumptions behind them.
4. Compare synchronous and asynchronous redo transport at a conceptual level.
5. Identify split-brain, network partition, lag and operator-error scenarios.
6. Define who authorises failover and how the former primary is fenced.
7. Define failback/reinstatement steps and evidence required.

### 5. Independent practice
Write a failure matrix for node loss, site loss, network partition, storage corruption, accidental deletion and credential compromise. For each, state detection signal, decision owner, recovery action, expected RPO/RTO, validation and rollback. Explain which failures RAC may address, which require Data Guard/backup, and which need application-level resilience.

### 6. Knowledge check
1. What does RPO measure?  
   **Answer:** The maximum tolerable data-loss interval.
2. What does RTO measure?  
   **Answer:** The target time to restore service.
3. Does RAC replace disaster recovery planning?  
   **Answer:** No. It addresses certain cluster/instance availability cases, not all site-level or logical failures.
4. What is split brain?  
   **Answer:** Multiple partitions or nodes act as authoritative writers when they should not, risking conflicting state.
5. Why test failback as well as failover?  
   **Answer:** Returning to the intended topology is a separate operational procedure with its own data-consistency and risk checks.

### 7. Mastery evidence
Submit architecture/failure-domain diagrams, RPO/RTO justification, failure matrix, failover and failback runbooks, operator authorization model and a tabletop exercise record.

### 8. References
- Oracle Data Guard Concepts and Administration: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; choose the exact release.
- Oracle Real Application Clusters documentation: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- Oracle Maximum Availability Architecture: https://www.oracle.com/database/technologies/high-availability/maa.html — free official architecture guidance.
- NIST contingency planning guidance: https://csrc.nist.gov/pubs/sp/800/34/r1/final — free government guidance.

## Day 5: Oracle multitenant architecture and controlled lab

**Study time:** 120–150 minutes  
**Prerequisites:** Oracle schemas, privileges, tablespaces, instance/database architecture and storage basics.  
**Tools:** A permitted Oracle Free/local environment or an approved institutional lab. Verify current Oracle licensing, edition limits, image terms and platform compatibility before installation.

### Learning outcomes
1. Explain container databases (CDBs) and pluggable databases (PDBs).
2. Distinguish common users and local users.
3. Describe tablespace, service and resource-isolation considerations.
4. Perform a controlled PDB lifecycle exercise in an approved sandbox.
5. Document edition, licensing and operational constraints accurately.

### 1. Multitenant model
In Oracle's multitenant architecture, a container database hosts pluggable databases. A PDB provides a logical database boundary for application data and metadata while sharing parts of the instance infrastructure. A CDB includes a root container and may include a seed used to create PDBs. Common and local users have different scope and privileges.

This architecture can simplify consolidation and lifecycle management, but it does not mean PDBs are equivalent to independent physical servers or that all isolation risks disappear.

### 2. Worked design
An institution hosts separate PDBs for development and production-like testing. A common administrative user performs controlled CDB-level tasks, while application users are local to their PDB and receive only required object privileges. Each PDB has documented services, resource controls, backup/recovery policy and lifecycle ownership. The production PDB is not exposed through the same credentials or endpoints as a student lab.

### 3. Guided sandbox lab
Only after confirming a permitted environment:
1. Record Oracle version, edition, deployment model and applicable licence/usage terms.
2. Inspect CDB/PDB status using supported views and documented commands.
3. Create a disposable PDB only if the edition and environment allow it.
4. Create a local user and grant the minimum required privileges.
5. Connect through a PDB-specific service and verify current container.
6. Create a sample table and test isolation from another PDB.
7. Close/open the PDB and verify service availability.
8. Remove the disposable PDB using documented safe procedures and verify cleanup.

If a permitted Oracle environment is unavailable, complete the topology/privilege design and use a non-Oracle relational database to practise general schema isolation. Clearly label that as a conceptual comparison, not an Oracle hands-on lab.

### 4. Independent practice
Design a CDB/PDB layout for development, testing, reporting and production. Define common/local users, services, tablespaces, resource controls, backup strategy and upgrade path. Identify which operations require CDB-level privilege and which should be delegated within a PDB.

### 5. Knowledge check
1. What is a PDB?  
   **Answer:** A pluggable database hosted within a container database.
2. What is the CDB root used for?  
   **Answer:** Container-wide metadata and common administration functions, according to the Oracle version/architecture.
3. Are common and local users interchangeable?  
   **Answer:** No. Their scope and visibility differ.
4. Does PDB separation eliminate all cross-tenant risk?  
   **Answer:** No. Shared infrastructure, privileged administrators, network access and configuration still require controls.
5. What must be checked before installing an Oracle lab image?  
   **Answer:** Current licensing, edition restrictions, image terms and platform compatibility.

### 6. Mastery evidence
Submit a CDB/PDB topology, user/privilege matrix, service map, resource-isolation plan, exact environment/version record and lab evidence or a clearly labelled conceptual alternative.

### 7. References
- Oracle Multitenant Administrator's Guide: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; use the target release.
- Oracle Database Licensing Information User Manual: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official licensing reference; verify current edition/terms.
- Oracle Database Free: https://www.oracle.com/database/free/ — official product page; terms and limits can change.
- Oracle Database Security Guide: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.

## Day 6: RMAN backup, restore and recovery drills

**Study time:** 120–150 minutes  
**Prerequisites:** Database files, redo/undo concepts, transactions, storage and recovery objectives.  
**Tools:** Approved disposable Oracle sandbox with RMAN access, isolated backup destination and a recovery runbook. Do not practise destructive recovery on production.

### Learning outcomes
1. Distinguish backup, restore and recover.
2. Explain full/incremental backups, archived redo and recovery windows.
3. Design a backup strategy around RPO/RTO and retention.
4. Perform a controlled restore/recovery drill in a disposable environment.
5. Verify backups through restore tests rather than relying on job-success messages.

### 1. Backup is not recovery
A backup is a copy of data needed to reconstruct a database. Restore copies required files back to a target location. Recovery applies redo (and other required information) to make restored files consistent at a desired point. A successful backup job does not prove the database can be recovered; restore/recovery tests are required.

### 2. RMAN concepts
Recovery Manager (RMAN) manages Oracle backup and recovery operations. It can create backup sets and image copies, manage archived redo, validate backup contents and support point-in-time recovery. Exact commands and options depend on database version, configuration and privileges.

A backup plan must define control-file/spfile protection, data-file backups, archived redo retention, encryption/key management, off-host copies, retention policy and restore testing. Keep backup credentials and encryption keys separate from the database host where possible.

### 3. Worked recovery scenario
A developer accidentally drops a table at 14:10. The team confirms the incident time, identifies the required recovery objective and checks available backups/archived redo. If supported and authorised, a point-in-time recovery strategy may restore the relevant database or use a separate auxiliary/flashback approach to recover the object. The operator validates recovered data, records the recovery point and coordinates application reconciliation.

Do not immediately restore the entire production database without assessing scope; that can destroy valid transactions committed after the target time.

### 4. Guided lab
In a disposable environment:
1. Record database version and current backup configuration.
2. Create a small test schema and known rows.
3. Perform a documented RMAN backup.
4. Insert additional rows and force log switches as appropriate.
5. Simulate a controlled data loss in the sandbox.
6. Restore and recover to the planned target.
7. Verify row counts and checksums against expected values.
8. Record elapsed recovery time and data-loss window.
9. Confirm the backup and encryption material remain accessible from a separate location.

If RMAN access is unavailable, produce a detailed runbook and perform an equivalent restore drill on a non-production database, explicitly stating that it is not an Oracle RMAN execution.

### 5. Independent practice
Design backup and recovery for a multi-tenant learning platform with a stated RPO of 15 minutes and RTO of 2 hours. Define backup frequency, archived redo protection, offsite copy, encryption, retention, restore test cadence and operator responsibilities. Estimate storage cost and identify the risk if encryption keys are lost.

### 6. Knowledge check
1. What is the difference between restore and recover?  
   **Answer:** Restore copies backup files to the target; recover applies redo/changes to reach a consistent target point.
2. Does a successful backup job prove recoverability?  
   **Answer:** No. Restore/recovery drills are required.
3. Why protect archived redo?  
   **Answer:** It supports recovery beyond the last data-file backup and reduces potential data loss.
4. Why store backups away from the primary host/site?  
   **Answer:** To reduce correlated loss from host, site, ransomware or operator failures.
5. Why must recovery time be measured?  
   **Answer:** The RTO is an operational objective that must be demonstrated, not assumed.

### 7. Mastery evidence
Submit backup policy, RMAN scripts or clearly labelled alternative runbook, restore/recovery transcript, integrity checks, measured RPO/RTO, key-management plan and a post-drill review.

### 8. References
- Oracle Backup and Recovery User's Guide: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation; select exact release.
- Oracle RMAN Reference: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official command reference.
- NIST contingency planning guide: https://csrc.nist.gov/pubs/sp/800/34/r1/final — free government guidance.
- CISA ransomware guidance: https://www.cisa.gov/stopransomware — free security guidance.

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