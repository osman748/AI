# Nova Moodle Hosting Shortlist and Procurement Gate

**Reviewed:** 2026-11-29  
**Status:** Research and recommendation only. No hosting has been purchased and no Moodle server exists yet.

## Recommendation

Start with a Ghana-based managed/shared hosting pilot only if the provider confirms Moodle 5.3 compatibility in writing. Hostnali Standard is the lowest-friction local-currency candidate found. Do not buy its Starter plan for Moodle; the provider itself says Starter is not recommended.

## Candidate A — Hostnali Standard

Published price: **GH₵418/year** (about GH₵34.83/month equivalent, billed annually).

Published features: 2 GB RAM, 30 GB NVMe, 300 GB monthly bandwidth, up to five domains, free domain (first year), cPanel, SSL, automatic backups, Softaculous installer and one-click Moodle.

Official page: https://hostnali.com/gh/hosting/moodle-hosting/

**Unresolved technical details:** exact PHP 8.3 support; MariaDB 11.4.0 / MySQL 8.4 support; Moodle 5.3 installer version; sodium extension; max_input_vars; cron frequency; CPU/process/PHP worker limits; whether RAM is shared or dedicated; backup retention and off-server storage; domain renewal price; annual renewal and refund terms; accepted Ghana payment methods.

### Mandatory pre-purchase questions

1. Does this exact Standard plan support Moodle 5.3?
2. Which exact PHP and MariaDB/MySQL versions are currently available?
3. Is PHP 8.3 64-bit, sodium and all Moodle 5.3 extensions enabled? Can max_input_vars be set to 5000 or higher?
4. Can Moodle cron run at the required schedule? Is Softaculous offering Moodle 5.3 or can support install it?
5. Is the advertised 2 GB RAM shared or guaranteed? What CPU, entry-process, PHP-worker, inode and I/O limits apply?
6. How many daily backups are retained, are they off-server, and can Nova download and restore a full backup?
7. What are Standard's renewal price, domain renewal price and refund policy?
8. Which payment methods are accepted from Ghana, and are there additional fees?

**Purchase gate:** do not buy for Moodle unless the provider confirms Moodle 5.3 requirements in writing. A low price is not useful if the plan cannot run the required runtime and database.

## Candidate B — Contabo Cloud VPS 4

Official price page lists €4.40/month including VAT, 4 vCPU cores, 8 GB RAM, 100 GB SSD, 200 Mbit/s port and unlimited traffic subject to fair-use terms.

Official page: https://contabo.com/en/pricing/

This is a technically stronger low-cost VPS candidate but is unmanaged. Nova would need to install, harden, monitor, patch, back up and restore Linux, web server, PHP, database, Moodle and mail integration. Include administrator time and optional external backup in total cost. Do not choose it without a competent server administrator.

## Candidate C — Hetzner Cost-Optimized CX23

Official page lists 2 vCPU, 4 GB RAM, 40 GB NVMe at €5.99/month excluding VAT, with 20 TB included traffic at EU locations. The page currently labels the displayed instance unavailable. Comparison only, not an immediate recommendation.

Official page: https://www.hetzner.com/cloud/cost-optimized/

## Candidate D — DigitalOcean

Official pricing lists a 2 GiB Basic Droplet at US$12/month. Good documentation and ecosystem, but more expensive than the budget candidates and still unmanaged unless managed services are added.

Official page: https://www.digitalocean.com/pricing/droplets

## Moodle 5.3 requirements

Official Moodle 5.3 requirements specify:
- 64-bit PHP 8.3 minimum (PHP 8.4 also supported)
- PHP sodium extension
- max_input_vars >= 5000
- Database minimums: PostgreSQL 17, MySQL 8.4, MariaDB 11.4.0 (or other listed supported alternatives)

Sources:
- https://moodledev.io/general/releases/5.3
- https://moodledev.io/docs/5.3/gettingstarted/requirements

## Staged rollout

1. Keep WordPress as the public curriculum portal while hosting is unresolved.
2. If Hostnali confirms every technical requirement, use Standard for a private test Moodle at a dedicated subdomain. No public enrolment yet.
3. Pilot one Year 1 course: lesson, resource, quiz, assignment, rubric, completion tracking, email, mobile view, backup and restore.
4. Test with a small group and measure actual resource use and concurrency.
5. Migrate to a VPS when shared-hosting resource limits become a bottleneck. Use Contabo only with an administrator; otherwise choose managed hosting at a higher cost.
6. Host large video externally or in suitable object storage rather than filling the LMS server.

## Decision

**Preferred first step: Hostnali Standard, conditional on written technical confirmation.** No account has been purchased and no server has been deployed. If the provider cannot confirm Moodle 5.3 compatibility, do not use the shared plan for Moodle.