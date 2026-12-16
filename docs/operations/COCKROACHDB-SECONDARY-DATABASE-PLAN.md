# CockroachDB secondary database integration plan

Status: staged evaluation; no production connection is configured.

## Objective

Evaluate CockroachDB Cloud as a second SQL data platform for Nova while preserving Neon as the sole production system of record until compatibility, recovery, and operational safety are proven.

## Non-negotiable constraints

- $0 monthly spend. Do not enable paid plans, paid capacity, or billing upgrades.
- Do not move or copy production learner personal data into the evaluation cluster.
- Do not change the production DATABASE_URL or DIRECT_URL.
- Do not run production migrations, seed scripts, curriculum imports, or bulk replication against the evaluation cluster.
- Use synthetic test records only.
- Stop if the provider requires a payment method with a paid commitment, or if usage could incur charges without an enforceable free-tier cap.

## Compatibility approach

Nova currently uses Prisma with datasource provider `postgresql`. CockroachDB speaks the PostgreSQL wire protocol, but is not identical to PostgreSQL. Compatibility must be established by running Nova's generated Prisma client, schema validation, migrations, and focused integration tests against an isolated CockroachDB database.

Do not change Prisma's provider to `cockroachdb` unless the installed Prisma version and CockroachDB documentation require it. Keep any provider-specific configuration in a separate test-only branch or environment.

## Test sequence

1. Confirm the account's current free allowance, billing controls, region availability, and cluster limits in the CockroachDB console.
2. Create one isolated evaluation cluster only if the console clearly confirms no paid commitment and no automatic paid overage.
3. Store its connection string only in a local/test secret store; never commit it or expose it in logs.
4. Run Prisma schema validation and client generation.
5. Apply migrations to the empty evaluation database and capture every incompatibility.
6. Run focused tests for transactions, unique constraints, foreign keys, arrays, enums, timestamps, JSON fields, pagination, and concurrent writes.
7. Test backup/export and restore into a fresh isolated database.
8. Record latency and resource consumption under a small synthetic workload.
9. Produce a reviewed decision record before any production use.

## Production architecture decision

Do not implement dual writes or split related learner records across Neon and CockroachDB as a quick workaround. That creates partial-write and consistency risks. A production secondary must have an explicit role, ownership boundaries, replication direction, idempotency strategy, reconciliation process, recovery-point objective, and failback procedure.

The initial acceptable roles are:
- isolated compatibility and recovery test environment; or
- a future read-only/reporting workload with deliberately replicated, non-sensitive data after an approved design.

A failover target requires a tested replication and promotion procedure. Merely configuring a second connection string is not failover.

## Current production boundary

Neon remains the authoritative database. Upstash remains the Redis/cache/queue component. Sentry remains error monitoring. Neither is treated as a replacement relational database.

## Acceptance evidence required

- Free-tier and billing-control screenshots/records.
- Successful schema validation and migration logs.
- Passing focused integration tests.
- Successful synthetic backup/restore drill.
- Documented usage limits and alerts.
- Approved architecture decision and rollback procedure.

Until all evidence exists, CockroachDB is evaluation-only and must not receive live Nova learner data.
