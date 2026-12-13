# Track A — Enterprise Database Administration & Cloud Ecosystems

**Open resources:** [Nova's curated open academic resource catalogue](../../docs/curriculum/OPEN-RESOURCE-CATALOGUE.md). See also the [academic quality and review standard](../../docs/curriculum/ACADEMIC-QUALITY-REVIEW.md).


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

## Day 7: Terraform, Argo CD and Istio — declarative platform operations

**Study time:** 120–150 minutes  
**Prerequisites:** Containers, Kubernetes, networking, identity, version control and infrastructure-as-code concepts.  
**Tools:** Terraform or OpenTofu, local Kubernetes (kind/minikube), Argo CD and Istio documentation. No paid cloud deployment is required.

### Learning outcomes
1. Explain the difference between infrastructure provisioning and application reconciliation.
2. Model a local Kubernetes environment with declarative configuration.
3. Explain GitOps desired state, reconciliation and drift.
4. Describe service-mesh sidecars, traffic policy and mutual TLS at a conceptual level.
5. Protect state, secrets and deployment permissions.

### 1. Infrastructure versus application state
Terraform/OpenTofu provisions infrastructure resources through providers and maintains state describing managed objects. A GitOps controller such as Argo CD continuously compares desired Kubernetes manifests in Git with the live cluster and reconciles drift. These tools solve related but different problems; avoid having two controllers fight over the same resource fields.

### 2. Argo CD reconciliation
An application definition points to a repository path, revision and destination cluster/namespace. Argo CD renders manifests, compares them with live state and reports sync/health status. Automated sync and pruning are powerful and can delete resources; use protected branches, review gates and namespace boundaries. Rollback strategy must account for database migrations and stateful resources.

### 3. Istio service mesh
A service mesh can provide traffic management, telemetry and service-to-service security through data-plane proxies and a control plane. Mutual TLS can authenticate workloads and encrypt traffic between participating proxies. A mesh does not replace application authorization, secure database credentials or end-user identity checks. Additional proxies and control-plane components add resource and operational overhead.

### 4. Worked local platform
A local kind cluster runs a course API and a worker. Terraform/OpenTofu creates the local cluster prerequisites or supporting resources where supported. Argo CD reconciles Kubernetes manifests from a Git repository. Istio is enabled only for the namespace under study. A test request flows from gateway to API to worker service; telemetry and mTLS status are observed. No public cloud resources are created.

### 5. Guided lab
1. Create a local cluster and record its version.
2. Store manifests in a version-controlled repository.
3. Install Argo CD using official instructions and restrict access to the local environment.
4. Register a test application and observe initial sync.
5. Change a manifest in Git and observe reconciliation.
6. Introduce a manual drift and verify the controller's response.
7. Enable Istio for a disposable namespace and inspect traffic policy.
8. Test mTLS between two sample services.
9. Remove the lab safely and verify no paid cloud resources remain.

### 6. Independent practice
Design a production promotion flow for a database-backed API. Define who can merge, who can approve production sync, how secrets are injected, how schema migrations are ordered and how rollback handles irreversible data changes. Identify where Terraform state and GitOps manifests are stored and who can access them.

### 7. Knowledge check
1. What is Terraform/OpenTofu primarily responsible for?  
   **Answer:** Provisioning and managing infrastructure resources through declarative configuration and state.
2. What does Argo CD reconcile?  
   **Answer:** The live Kubernetes state toward the desired state declared in Git.
3. Why can automatic pruning be dangerous?  
   **Answer:** Removing a manifest may delete live resources, including stateful objects if not protected.
4. Does mTLS replace application authorization?  
   **Answer:** No. It authenticates/encrypts workload connections but does not decide every user/domain permission.
5. Why should two controllers not own the same fields?  
   **Answer:** They may continuously overwrite each other's changes and cause configuration drift.

### 8. Mastery evidence
Submit local cluster configuration, GitOps repository, sync/drift evidence, service-mesh diagram, mTLS test, access-control policy and cleanup proof. Include no cloud billable resources.

### 9. References
- Terraform documentation: https://developer.hashicorp.com/terraform/docs — free official documentation.
- OpenTofu documentation: https://opentofu.org/docs/ — free project documentation.
- Argo CD documentation: https://argo-cd.readthedocs.io/ — free official documentation.
- Istio documentation: https://istio.io/latest/docs/ — free official documentation.
- OpenGitOps principles: https://opengitops.dev/ — free project guidance.

## Day 8: FinOps, cloud economics and cost controls

**Study time:** 100–130 minutes  
**Prerequisites:** Compute/storage/network basics, cloud deployment models, database capacity and spreadsheet arithmetic.  
**Tools:** Spreadsheet, public cloud pricing calculators and documented sample workload. Do not create billable resources for this exercise.

### Learning outcomes
1. Identify the main cost dimensions of a cloud database platform.
2. Build a transparent cost model with explicit workload and provider assumptions.
3. Explain the effects of egress, multi-region replication, storage growth and backups.
4. Design budgets, quotas, alerts and resource ownership.
5. Evaluate cost alongside availability, security and performance requirements.

### 1. Cost is a workload model
Cloud cost depends on resource type, region, runtime, capacity, storage, network traffic, backup retention, support and pricing model. A database estimate must include compute hours, storage growth, IOPS/throughput where billed, backup storage, replication and egress. A multi-region design can multiply storage and network charges.

A calculator result is only as accurate as its assumptions. Record pricing date, region, currency, service tier, committed-use discount assumptions and expected usage.

### 2. Worked model
Assume a teaching platform with 1,000 monthly active learners, 20 study days per month and 3 API hours of peak database-heavy use each day. Estimate average and peak connections, storage growth, backup retention, read/write ratio and data transfer. Create low/base/high scenarios rather than one precise-looking number. Show which assumptions dominate the estimate and which are uncertain.

Do not invent exact provider prices in the lesson; retrieve current prices from the chosen provider calculator and preserve the calculation date.

### 3. Cost controls
Use budgets, alerts, quotas, autoscaling limits, scheduled shutdown for disposable environments, tagging/labels and resource ownership. A budget alert does not automatically stop spend unless an enforcement mechanism is configured. Avoid relying on a free-tier label without checking limits and overage behaviour.

### 4. Guided lab
1. Select one provider and region, but do not provision resources.
2. Define a workload with learner counts, request rate, storage growth and retention.
3. Estimate database compute, storage, backups, network and monitoring.
4. Model a multi-region failover replica and quantify incremental costs.
5. Add low/base/high demand scenarios.
6. Identify budget alert thresholds and a response owner.
7. Record free-tier limits, egress assumptions and possible overage charges.

### 5. Independent practice
Prepare a cost review for a proposed database platform with a primary region, disaster-recovery region, daily backups and 30-day retention. Compare a single-region design with a two-region design. Explain what availability/RPO improvement the additional cost buys and what it does not guarantee.

### 6. Knowledge check
1. Why include egress in a cloud database estimate?  
   **Answer:** Data leaving a region/provider or crossing certain network boundaries may incur charges.
2. Does a budget alert automatically stop resource spend?  
   **Answer:** Not unless a separate enforcement/automation action is configured.
3. Why model low/base/high demand?  
   **Answer:** It exposes sensitivity to uncertain workload assumptions.
4. What does a second region add besides availability?  
   **Answer:** Additional compute/storage, replication traffic, operational complexity and potentially egress costs.
5. Why record pricing date and region?  
   **Answer:** Prices and service availability vary by provider, region and time.

### 7. Mastery evidence
Submit a dated cost workbook, workload assumptions, provider calculator references, scenario comparison, budget/alert plan and a short memo explaining cost versus resilience trade-offs. No paid resources should be created.

### 8. References
- AWS Pricing Calculator: https://calculator.aws/ — free estimation tool; estimates are not a bill guarantee.
- Azure Pricing Calculator: https://azure.microsoft.com/pricing/calculator/ — free estimation tool.
- Google Cloud Pricing Calculator: https://cloud.google.com/products/calculator — free estimation tool.
- FinOps Foundation framework: https://www.finops.org/framework/ — free community framework.
- Cloud provider pricing pages and service terms — verify current region-specific charges before any real deployment.

## Day 9: OPA policy-as-code and zero-trust database access

**Study time:** 110–140 minutes  
**Prerequisites:** Identity and access management, Kubernetes, API authorization, database privileges and policy evaluation.  
**Tools:** Open Policy Agent (OPA), Rego, conftest or an OPA test harness, local manifests and sample policy input. No production policy changes are required.

### Learning outcomes
1. Explain policy-as-code and the role of a policy decision point.
2. Write Rego policies for identity, role, tenant and resource attributes.
3. Distinguish policy decision from policy enforcement.
4. Test allow and deny cases, including missing or malformed attributes.
5. Explain zero-trust principles and why network location alone is not a trust signal.

### 1. Policy decision and enforcement
OPA is a general-purpose policy engine. An application or platform provides input data, OPA evaluates policy and returns a decision. The caller must enforce that decision correctly. A policy that returns deny is ineffective if the application ignores it or defaults to allow when the policy service is unavailable.

A policy input may include subject, action, resource, tenant and environment attributes. Minimise sensitive data passed into the policy engine and protect policy distribution and decision logs.

### 2. Worked access policy
A learner requests access to a submission. The policy should allow read only if the authenticated subject is the submission owner and tenant IDs match. An instructor may read submissions only for courses assigned to that instructor. An admin exception must be explicit and auditable. A missing tenant ID or missing subject must result in deny, not an implicit allow.

The policy engine does not prove that the input attributes are true. The application must authenticate the principal and load authoritative resource ownership before evaluating the policy.

### 3. Zero-trust principles
Zero trust avoids implicit trust based only on network location or device presence. Each request should be authenticated, authorised with least privilege and evaluated in context. Database access should use narrowly scoped identities; service-to-service traffic should be authenticated; secrets should rotate; privileged operations should be logged and reviewed.

Zero trust is an architecture approach, not a single product or a claim that every request must traverse one specific network appliance.

### 4. Guided lab
1. Define JSON policy input with subject, action, resource and tenant.
2. Write a Rego policy for learner-owned submission reads.
3. Add instructor/course and admin cases.
4. Add explicit deny cases for missing identity, tenant mismatch and wrong owner.
5. Write unit tests for every allow and deny branch.
6. Evaluate sample Kubernetes admission or API authorization inputs using OPA/conftest.
7. Simulate policy-engine unavailability and document fail-open versus fail-closed choice for each action.
8. Review policy logs for sensitive data leakage.

### 5. Independent practice
Design policy-as-code for a multi-tenant database platform. Cover read, write, backup, schema migration and administrative operations. Define policy ownership, review/approval, versioning, test coverage, rollback and emergency access. Explain why row-level authorization still needs enforcement close to the data and why OPA cannot replace database constraints.

### 6. Knowledge check
1. What is the difference between policy decision and enforcement?  
   **Answer:** The policy engine evaluates and returns a decision; the application/platform must enforce it.
2. Why should missing identity attributes default to deny?  
   **Answer:** Missing context cannot establish permission; default allow creates privilege escalation risk.
3. Does OPA authenticate a user by itself?  
   **Answer:** No. The caller must supply trusted, authenticated identity context.
4. Is a private network location sufficient proof of trust?  
   **Answer:** No. Zero-trust design evaluates identity, context and least privilege.
5. Why test deny paths as carefully as allow paths?  
   **Answer:** Authorization failures often arise from missing, malformed or inconsistent context.

### 7. Mastery evidence
Submit Rego policies, test cases for every allow/deny rule, integration decision flow, failure-mode analysis, policy change/rollback procedure and a short zero-trust threat model.

### 8. References
- Open Policy Agent documentation: https://www.openpolicyagent.org/docs/latest/ — free official documentation.
- Rego language reference: https://www.openpolicyagent.org/docs/latest/policy-language/ — free official documentation.
- OPA policy testing: https://www.openpolicyagent.org/docs/latest/policy-testing/ — free official documentation.
- NIST SP 800-207, Zero Trust Architecture: https://csrc.nist.gov/pubs/sp/800/207/final — free government standard.
- OWASP Authorization Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html — free security guidance.

## Day 10: Multi-region database platform capstone and defense

**Study time:** 2–4 study sessions plus a 15–20 minute technical defense  
**Prerequisites:** Completion of Track A Days 1–9 or an approved equivalent portfolio.  
**Tools:** Architecture diagrams, SQL and IaC repositories, local/sandbox environment, test plans and cost model. Do not deploy billable infrastructure without explicit budget approval.

### Learning outcomes
1. Integrate database architecture, tenant isolation, high availability, backup/recovery, GitOps and security policy.
2. Produce an architecture with explicit RPO/RTO and cost assumptions.
3. Demonstrate a recovery procedure using a sandbox or a validated tabletop exercise.
4. Defend least-privilege, multi-region and operational decisions.
5. Distinguish implemented evidence from proposed architecture and simulation.

### 1. Capstone brief
Design a multi-region database platform for a learning provider serving multiple institutions. The platform must support course catalogue reads, learner enrolment, assignment submissions, instructor grading and reporting. It must protect tenant data, recover from a regional failure and provide a cost model.

The goal is not to deploy a production Oracle cluster. A credible design plus local/sandbox evidence is acceptable when enterprise licences or hardware are unavailable. Label every simulated component.

### 2. Required architecture pack
Include:
- context and deployment diagrams;
- CDB/PDB or alternative tenancy model;
- user/role/privilege matrix;
- primary/standby or backup/recovery design;
- RPO/RTO assumptions and failure-domain analysis;
- backup/restore runbook;
- GitOps/IaC structure and state protection;
- OPA/authorization policy tests;
- monitoring, alerting and incident response;
- dated cloud/licensing cost estimate;
- threat model and data classification.

### 3. Worked scenario: regional outage
A primary region becomes unavailable during active learner submissions. The incident commander confirms the failure scope, checks standby lag and the declared RPO, and authorises failover according to the runbook. The database role changes, the application endpoint is redirected, and the team validates authentication, tenant isolation, enrolment writes and submission reads before reopening traffic. The team records any transactions outside the recovery point and coordinates application reconciliation.

A successful database role transition alone is not proof that the full learning service is healthy.

### 4. Guided capstone workshop
1. Define the workload, service objectives and data sensitivity.
2. Choose tenancy and deployment topology with a documented alternative.
3. Build the role/privilege and policy model.
4. Write backup and recovery procedures with measurable targets.
5. Create a plan-only IaC/GitOps repository.
6. Execute at least one local database backup/restore drill where possible.
7. Run policy tests for cross-tenant and least-privilege cases.
8. Complete a dated cost model and risk register.
9. Conduct a peer review and resolve at least one issue.
10. Prepare a defense based on diagrams, commands and test evidence.

### 5. Independent practice
Choose one failure not covered by the guided scenario—logical corruption, credential compromise, network partition, backup-key loss or accidental deletion. Extend the architecture and runbook to address it. Provide detection, decision owner, recovery steps, data validation and residual risk.

### 6. Assessment rubric
| Criterion | Weight | Evidence |
|---|---:|---|
| Database architecture and tenancy | 20% | Topology, data model and isolation controls |
| Availability and recovery | 20% | RPO/RTO, runbook and recovery evidence |
| Security and policy | 20% | Least privilege, OPA tests and threat model |
| Infrastructure and cost | 15% | IaC/GitOps plan, state security and dated estimate |
| Technical defense and reproducibility | 25% | Reproduction steps, evidence and oral defense |

A project cannot pass if cross-tenant access is possible, recovery claims are unsupported or costs/licensing assumptions are omitted.

### 7. Knowledge check and oral defense prompts
1. Why is a multi-region standby not a substitute for backups?  
   **Answer:** Replication can copy logical corruption or accidental deletion; independent backups support different recovery scenarios.
2. What determines the acceptable failover point?  
   **Answer:** The business RPO, standby lag, consistency requirements and authorised incident decision.
3. Why must tenant isolation be tested at both application and database boundaries?  
   **Answer:** One missing filter or privilege can expose another tenant's records.
4. What is the difference between a tabletop recovery exercise and a live recovery drill?  
   **Answer:** A tabletop validates decisions and procedures without executing recovery; a live drill tests the actual technical process in a controlled environment.
5. Why include licensing and cost in the architecture defense?  
   **Answer:** A technically possible design may be legally unavailable or financially unsustainable.

### 8. Mastery evidence
Submit the architecture binder, policy tests, cost model, risk register, recovery runbook, lab transcript or tabletop record, reproducibility notes and oral-defense assessment. Explicitly label which components were implemented, simulated or only proposed.

### 9. References
- Oracle Maximum Availability Architecture: https://www.oracle.com/database/technologies/high-availability/maa.html — free official architecture guidance.
- Oracle Database Backup and Recovery documentation: https://docs.oracle.com/en/database/oracle/oracle-database/ — free official documentation.
- NIST SP 800-34 Rev. 1, Contingency Planning Guide: https://csrc.nist.gov/pubs/sp/800/34/r1/final — free government guidance.
- NIST SP 800-207, Zero Trust Architecture: https://csrc.nist.gov/pubs/sp/800/207/final — free government standard.
- FinOps Foundation framework: https://www.finops.org/framework/ — free community framework.

## Track assessment
Submit source, test evidence, architecture diagrams, reproducibility notes, cost/safety considerations and an oral defense.