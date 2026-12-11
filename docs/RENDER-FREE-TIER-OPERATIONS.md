# Nova Render free-tier operations

Last reviewed: 2026-12-11

## Observed deployment topology

| Service | Type | Repository root | Deploy branch | Plan observed |
| --- | --- | --- | --- | --- |
| `nova-api` | Web service | `platform/api` | `main` | Free |
| `nova-web` | Static site | `platform/app` | `main` | Static site |
| `Tiltalk` | Web service | Not reviewed | Not reviewed | Not reviewed |

Learner app: https://nova-web-qqwc.onrender.com  
API readiness: https://nova-api-nnq6.onrender.com/api/health/ready

Render Free web services may sleep and are quota-limited. They are not guaranteed always-on compute and must not be treated as a scheduler, worker or 24/7 virtual machine.

## API startup behavior observed

The existing `nova-api` start command runs before starting the Node server:

1. `prisma migrate deploy`, with up to 12 attempts and a 10-second wait between attempts.
2. `npm run db:seed`.
3. `npm run db:import-curricula`.
4. `node dist/src/server.js`.

This configuration was observed, not changed. Before changing startup behavior, inspect whether seed and curriculum import operations are idempotent and safe on every restart.

## Operational precautions

- Do not trigger a production deploy merely to wake the service or test an endpoint.
- Do not run ad hoc production migrations, reset databases or reseed production as diagnostics.
- A successful build or deploy does not prove learner login, enrolment, file access or assessment flows work.
- Do not expose environment variables, database URLs, tokens or logs containing personal data.
- Check the static site independently from the API; allow for a cold start before concluding the API is unavailable.

## $0 operating policy

- Keep the existing service on its observed free plan. Do not change plans, add paid instances, create workers or enable billing.
- Do not assume free plans include always-on availability, guaranteed capacity or unlimited build/runtime hours.
- Avoid repeated manual deploys, load tests, uptime pings or synthetic traffic that could consume included quotas.
- Use repository-local tests and GitHub Actions only within included free allowance. A public repository does not make hosted compute unlimited.
- The daily Nova coordinator is periodic work only, not a persistent process or 24/7 monitor.
- If free allowance or capacity is insufficient, record the limitation and keep work local/static rather than enabling paid usage.

## Safe incident triage

1. Check the static learner site independently.
2. Check API readiness once; allow for a cold start.
3. Review Render's recent deploy/event status and GitHub CI for the deployed commit.
4. If still unhealthy, capture only non-sensitive error summaries and stop. Do not restart repeatedly, change environment variables or run database repair commands without an approved diagnosis.
5. Record timestamp, service, deployed commit, HTTP result and non-sensitive error summary.

This is an operations guide, not a guarantee of availability. Re-check plans and included quotas before any action that could consume resources.
