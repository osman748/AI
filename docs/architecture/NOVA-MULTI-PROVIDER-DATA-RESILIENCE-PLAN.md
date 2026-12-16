# Nova Multi-Provider Data and Storage Resilience Plan

**Status:** Architecture decision proposal; no new provider has been provisioned or connected by this document.  
**Hard constraint:** $0 monthly spend. Do not enable paid plans, pay-as-you-go billing, automatic upgrades or billable usage. Card verification must never be treated as permission to pay.

## 1. Design principle

Nova should be resilient across providers without creating a fragile multi-master database. Use **one authoritative transactional write store**, independent backup copies, purpose-specific secondary data stores and explicit recovery procedures. Never let two providers independently accept writes to the same learner, enrolment, assessment or certificate record.

A second database is not automatically a backup. It becomes useful only when data is copied, validated, access-controlled, versioned and successfully restored in a drill.

## 2. Current integration verification

- Neon PostgreSQL is confirmed as the live production database.
- The inspected `platform/api/package.json` and `render.yaml` do not show an Upstash Redis/QStash SDK dependency or runtime environment wiring. Therefore, although Upstash has been discussed as part of the intended stack, an active Upstash integration is **not verified in the current repository configuration**. Do not count it as a live database, queue or cache until the code and deployment configuration demonstrate its use.
- The API includes an S3 SDK dependency and a `FileAsset` model, but the exact live object-storage provider/configuration must be verified separately before treating it as a working independent storage copy.

## 3. Workload separation

| Workload | Preferred role | Source of truth? | Required protection |
|---|---|---:|---|
| Accounts, identity links, enrolments, progress, quizzes, grades, certificates, admissions, support tickets, moderation, audit events | Neon PostgreSQL (current production) | Yes, initially | Least-privilege credentials, migrations, tested point-in-time/backup export, restore drills |
| Hot cache, rate limits, ephemeral locks and short-lived job coordination | Upstash Redis | No | TTLs, bounded keys, no irreplaceable learner data |
| Durable delayed delivery / retries, if currently configured | Upstash QStash or equivalent queue | No; delivery state only | Idempotency keys, retry/dead-letter policy, replayable source event |
| Uploaded assignment files, evidence and other binary objects | Existing S3-compatible object storage integration | File bytes only | Private buckets, signed short-lived URLs, checksum, retention, independent backup |
| Version-controlled curriculum source, schemas and release manifests | GitHub repository `osman748/AI` | Source-of-truth for authored curriculum/code, not learner records | Protected main branch, PR review, signed/reproducible release artefacts |
| Secondary catalogue/search read model | Candidate: Cloudflare D1 or Turso | No | Rebuildable from PostgreSQL/Git; never used to authorize or grade learners |
| Independent PostgreSQL recovery copy | Candidate: Supabase Free for development/restore testing only | No, unless a tested DR design is approved | Periodic encrypted export/import; verify retention and inactivity pause behaviour |

## 4. Provider options checked on 16 December 2026

### Cloudflare D1
Official pricing page: https://developers.cloudflare.com/d1/platform/pricing/

The current Workers Free pricing page lists 5 million rows read per day, 100,000 rows written per day, 5 GB total account storage and 10 databases. Free daily limits reset at 00:00 UTC. Exceeding the daily read/write limits causes queries to fail until reset; it does not silently grant permission to upgrade. D1 is SQLite-compatible and suitable for a small, rebuildable read model, not a drop-in replica of Nova's PostgreSQL transactional database. It requires Cloudflare Workers code and account configuration; no Cloudflare connector is currently connected.

### Supabase Free
Official pricing page: https://supabase.com/pricing

The current Free plan lists 500 MB database size per active project, 1 GB file storage, 5 GB egress and a maximum of two active projects; free projects pause after one week of inactivity. Pro starts at $25/month. Supabase is a useful independent PostgreSQL environment for integration testing, migration rehearsal and restore drills. The inactivity pause and small quota make it unsuitable as the sole production failover target. Do not upgrade.

### Turso Free
Official pricing page: https://turso.tech/pricing

The current Free page lists 100 databases, 5 GB storage, 500 million monthly row reads, 10 million monthly row writes and 3 GB monthly sync. Turso is SQLite-compatible and can support a distributed, read-optimised catalogue/reference index or offline-friendly data projection. It is not a replacement for PostgreSQL transactions, nor a backup until a verified export/recovery process exists.

### Upstash Redis
Official pricing page: https://upstash.com/pricing/redis

The current Redis Free listing states 250 MB, 500,000 commands/month and 10 GB bandwidth. Keep Redis for cache, rate limiting and transient coordination only. Do not store the only copy of course content, user progress, grades, certificate state or evidence in Redis. Do not allow pay-as-you-go overages.

## 5. Recommended staged architecture

**Stage A — preserve the current system**
- Keep Neon PostgreSQL as the sole write authority for learner and institutional records.
- Keep Redis non-authoritative.
- Keep uploaded file storage separate from relational metadata.
- Keep curriculum and application source in GitHub.
- Add a database-independent backup format (encrypted PostgreSQL custom-format dump plus a manifest containing schema migration version, checksum, timestamp and row-count checks).
- Store backup copies outside the Neon account. GitHub is appropriate for backup scripts and manifests, not raw learner data or unencrypted database dumps.

**Stage B — add a secondary provider after connection**
- Connect Supabase only for isolated integration tests, schema migration rehearsal and periodic restore verification, unless a later measured design justifies a read replica.
- Do not mirror passwords, session tokens, private messages, personal identifiers or sensitive learner submissions into a secondary analytics/read model by default.
- Use synthetic or anonymised data for tests.
- The Supabase connector has been offered for connection; no project or database has been created.

**Stage C — add a rebuildable read model**
- Evaluate Cloudflare D1 or Turso for a public catalogue/search/reference index, not learner authority.
- Publish only public course metadata and licensed resource metadata.
- Generate the projection from a versioned export/outbox; include source version, generated-at timestamp and checksum.
- Treat the projection as disposable: delete/rebuild it from the authoritative source.
- Keep write operations disabled from learner-facing clients.

**Stage D — recovery and operational controls**
- Document recovery point objective (RPO) and recovery time objective (RTO) before claiming disaster recovery.
- Run scheduled backup jobs and alert on missing/failed jobs.
- Verify archive checksums and perform restore drills into an isolated database.
- Reconcile table counts, key relationships, migration version and representative records after restore.
- Maintain a tested provider outage mode: cache/read-only where safe; disable enrolment, grading and certificate writes if the authoritative database is unavailable.
- Use idempotent outbox delivery and dead-letter handling for asynchronous jobs.
- Never log secrets, full connection strings, password hashes, session tokens or private learner content.

## 6. Data classification and replication policy

- **Class A — critical/private:** credentials, sessions, personal data, grades, submissions, support conversations, admissions, safeguarding records. Keep in the authoritative protected store; encrypted backup only; no broad replication.
- **Class B — operational:** enrolment status, course progress, moderation/audit records. Replicate only where required for recovery, with access controls and retention limits.
- **Class C — public/rebuildable:** course titles, public descriptions, published lesson metadata, public references and programme maps. Suitable for a secondary read model.
- **Class D — transient:** cache keys, rate-limit counters, short-lived locks. Redis only; safe to expire/rebuild.

## 7. Implementation acceptance criteria

Do not call the system multi-provider resilient until all are true:
1. Provider account and project are confirmed connected.
2. No paid plan or billable overage is enabled.
3. A versioned adapter and migration/export process exist.
4. A controlled test proves writes go only to the authoritative store.
5. A test proves secondary projections can be rebuilt from source.
6. Backup files are encrypted, checksummed and stored independently.
7. A restore drill passes with reconciled row counts and referential integrity.
8. Monitoring reports provider health and quota exhaustion.
9. Failure behaviour is documented and tested.
10. Privacy and retention review is complete.

## 8. Explicit non-goals and prohibitions

- No multi-master writes or split-brain database arrangement.
- No Redis-as-database substitution for durable records.
- No copying production personal data into analytics or third-party projects without a lawful purpose, minimisation, security controls and appropriate notice.
- No paid tier, usage billing, auto-upgrade or payment authorisation.
- No claim that a second provider is a backup until a restore drill succeeds.

## 9. Backup and branch-protection evidence — 16 December 2026

- Production encrypted backup run [49466341506](https://github.com/osman748/AI/actions/runs/49466341506) succeeded on 15 December 2026. The archive was encrypted with GPG AES-256, decrypted for verification, restored into disposable PostgreSQL 18, and checked for core and learner-record table counts. The artifact is retained through 15 March 2027.
- A separate production restore drill [49465984940](https://github.com/osman748/AI/actions/runs/49465984940) also succeeded against an ephemeral database. This is evidence of a real backup and isolated restore, not indefinite archival or a continuously available failover database.
- The backup workflow's weekly Sunday 02:17 UTC schedule is now added to this PR branch. It is not active on the default branch until the PR is merged; manual workflow dispatch remains available meanwhile.
- An attempt to enable Neon protected-branch status on the production branch was rejected by the current Free plan. No upgrade was attempted. Protect the production branch only if the plan later supports it without violating the $0 rule.

## 10. Next technical dependencies

- Supabase connector connection is required before a Supabase project can be managed from this workspace.
- Cloudflare D1 has no connected provider tool in this workspace; account setup and credentials would be required before implementation.
- Turso has no connected provider tool in this workspace; account setup and credentials would be required before implementation.
- Current Neon production project and branch were inspected; production contains one PostgreSQL database named `neondb`.
