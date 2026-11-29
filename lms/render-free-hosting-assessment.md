# Render hosting assessment for Nova

**Reviewed:** 2026-11-29  
**Decision:** Render Free is useful for a frontend/demo and limited API prototype, but it is not a safe all-free production host for Moodle or a learner-record system.

## What Render Free can do

Official documentation:
- Free services: https://render.com/docs/free
- Web services: https://render.com/docs/web-services
- PHP/Docker deployment: https://render.com/docs/deploy-php-laravel-docker
- Persistent disks: https://render.com/docs/disks
- Postgres: https://render.com/docs/postgresql

Render supports deploying web applications, including PHP applications packaged with Docker. A free web service receives 750 free instance hours per workspace per calendar month and spins down after 15 minutes without inbound traffic. It can take around a minute to wake up.

## Critical limitations for an LMS

1. **Ephemeral filesystem:** files written to the service filesystem are lost on restart, redeploy or spin-down. Learner uploads, local SQLite data and Moodle file storage cannot safely live there.
2. **Persistent disks:** Render persistent disks require a paid service; they are not available to make a free Moodle instance durable.
3. **Free PostgreSQL:** Render Free Postgres is limited to 1 GB and expires 30 days after creation. It is therefore not an ongoing free database for learner records.
4. **Idle spin-down:** free web services sleep after 15 minutes without inbound traffic, causing delays on first request and interrupting an always-on LMS experience.
5. **Cron:** Render cron jobs have a minimum monthly charge; do not assume Moodle's scheduled cron can run indefinitely for free.
6. **Production suitability:** Render explicitly describes free instances as intended for testing/hobby use, not production applications.

## Verdict by use case

| Nova component | Render Free suitability |
|---|---|
| Static public frontend/demo | Good, if deployed as a static site |
| Temporary API/backend prototype | Possible, with sleep and resource limits |
| Moodle production server | Not recommended |
| Moodle data/uploads | Not safe on ephemeral filesystem |
| Permanent learner database | Not with Render Free Postgres |
| Moodle cron | Not reliably free on Render cron |

## Recommended Nova direction

Do not deploy Moodle to Render Free as the live LMS. It creates a risk of losing uploaded content or database availability.

Instead, use Render Free for a **prototype of Nova's custom web interface** only if desired. Keep the curriculum and master content in GitHub and the public portal on WordPress. Before implementing authentication, learner progress, submissions or grades, choose a database and object-storage service with durable free-tier terms, and design backups/export from day one.

A genuinely free production LMS is difficult because user records, uploaded assignments, backups and scheduled jobs need persistent services. A free tier may be useful for a small pilot, but its current limits must be checked before storing real learner data.

## Official evidence

- Render says free web services spin down after 15 minutes without inbound traffic and service filesystem changes are lost on restart/redeploy: https://render.com/docs/free
- Render's free Postgres is 1 GB and expires 30 days after creation: https://render.com/docs/free
- Persistent disk documentation and limitations: https://render.com/docs/disks
- Cron jobs have a minimum monthly charge: https://render.com/docs/cronjobs

## Action

Keep WordPress live. Do not put Moodle or real learner data on Render Free. If Nova proceeds with a custom platform, first deploy a static UI prototype, then select durable database and file storage before implementing accounts and assessments.
