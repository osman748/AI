# Verify Nova's deployed Neon project association

## Current inventory (read-only review, 2026-12-12)

The Neon organization contains two projects named `Nova`, each with a ready default `production` branch:

| Project ID | Observed activity | Logical size | Interpretation |
|---|---:|---:|---|
| `wandering-rice-17424128` | Active time and data transfer recorded | ~34.3 MiB | Active project candidate |
| `green-poetry-03567433` | No compute/active time recorded | ~31.0 MiB | Idle project candidate |

These observations do **not** prove which database the deployed Nova API uses. Render service metadata identifies the API service and its configured branch, but the association must not be guessed from project activity, matching names, or database contents.

## Safe verification procedure

1. In the Render dashboard, open the existing `nova-api` service and inspect the *names* of its database-related environment variables. Do not copy, print, screenshot, export, or share their values.
2. In a trusted local environment, compare the hostname/project identifier embedded in the private connection configuration against the two project IDs shown above. Do not paste connection strings into chat, issues, logs, shell commands recorded in history, or repository files.
3. If the hostname does not unambiguously identify one project, stop. Ask the project owner to verify the intended project in the Neon console.
4. Record only the confirmed project ID and the date/verification method in an approved operations record. Never record credentials, passwords, connection strings, API keys, or full environment values.
5. Before any future database operation, independently verify the target project and branch. Read-only metadata inspection is not permission to migrate, seed, reset, or write to production.

## What this run did not do

- No Render environment variables were read or changed.
- No Neon SQL was run; no branch, compute, database, or storage resource was changed.
- No connection string, password, token, or secret was retrieved or disclosed.
- No database association is claimed as confirmed.

## Follow-up

Once the owner has confirmed the exact project ID, update this document with that ID and the verification date. Then separately assess whether the other project is unused; do not delete, suspend, migrate, or consolidate it without explicit owner approval and a verified backup/recovery plan.
