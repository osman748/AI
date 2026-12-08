# Nova Render free-tier operations

Last reviewed: 2026-12-08

## Observed deployment topology

The connected Render workspace currently contains these Nova services:

| Service | Type | Repository root | Deploy branch | Plan observed |
| --- | --- | --- | --- | --- |
| `nova-api` | Web service | `platform/api` | `main` | Free |
| `nova-web` | Static site | `platform/app` | `main` | Static site |
| `Tiltalk` | Web service | Not reviewed in this run | Not reviewed in this run | Not reviewed in this run |

The learner web app is served at https://nova-web-qqwc.onrender.com and the API readiness endpoint is https://nova-api-nnq6.onrender.com/api/health/ready.

Render's API service is configured as a free web service. Treat it as a sleep-capable, quota-limited service, not guaranteed always-on compute. A learner request after inactivity may encounter a cold start. Do not promise uninterrupted availability or use it as a scheduler, worker, or 24/7 virtual machine.

## API startup behavior observed

The current `nova-api` start command runs these operations before starting the Node server:

1. `prisma migrate deploy`, with up to 12 attempts and a 10-second wait between attempts.
2. `npm run db:seed`.
3. `npm run db:import-curricula`.
4. `node dist/src/server.js`.

This behavior is part of the existing production configuration and was not changed during this review.

### Operational precautions

- Do not trigger a production deploy merely to wake the service or test an endpoint.
- Before changing startup behavior, inspect whether seed and curriculum import operations are idempotent and safe to run on every restart. This run did not independently establish that.
- Do not run ad hoc production migrations, reset databases, or reseed production data as a diagnostic.
- A successful build or deploy does not by itself prove learner login, enrolment, file access, or assessment flows work.
- Check the deployed readiness endpoint and recent service events before diagnosing an outage. Do not expose environment variables, database URLs, tokens, or logs containing personal data in issues or progress notes.

## $0 operating policy

- Keep the existing service on its currently observed free plan. Do not change plans, add paid instances, create workers, or enable billing.
- Do not assume a free plan includes always-on availability, guaranteed capacity, or unlimited build/runtime hours.
- Avoid repeated manual deploys, load tests, uptime pings, or synthetic traffic that could consume included quotas.
- Use repository-local tests and GitHub Actions only within the account's included free allowance. A public repository does not make all hosted compute unlimited.
- The daily Nova coordinator is periodic work only. It is not a persistent process and does not provide 24/7 monitoring.
- If the free allowance, service availability, or capacity is insufficient, record the limitation and keep development/test work local or static rather than enabling paid usage.

## Safe incident triage

1. Check the static learner site independently from the API.
2. Check the API readiness endpoint once; allow for a cold start before concluding it is unavailable.
3. Review Render's recent deploy/event status and GitHub CI for the deployed commit.
4. If the API remains unhealthy, capture only non-sensitive error summaries and stop. Do not restart repeatedly, change environment variables, or run database repair commands without an approved diagnosis.
5. Record the observed timestamp, service, deployed commit, HTTP result, and non-sensitive error summary.

## Changes and limitations

This document records the live configuration observed on 2026-12-08. It does not change Render settings, deployments, environment variables, database state, or service plans. Service plans and included quotas can change; re-check the dashboard before any action that could consume resources.
