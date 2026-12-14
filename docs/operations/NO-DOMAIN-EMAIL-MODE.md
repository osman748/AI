# Nova email when no custom domain is available

**Current production mode (14 December 2026):** Nova's API is configured to use the Google Apps Script Gmail bridge. A custom domain and DNS records are not required for this low-volume transactional route.

## Current configuration

- The Render `nova-api` service has `GOOGLE_APPS_SCRIPT_MAIL_URL` and `GOOGLE_APPS_SCRIPT_SHARED_SECRET` configured.
- The production readiness endpoint reports `emailConfigured: true`.
- The bridge uses the Gmail account that owns the Apps Script deployment and the display name **Nova Learning**.
- This readiness flag confirms configuration, not successful delivery to an external recipient. A controlled verification and password-reset inbox test remains necessary before mandatory verification is enabled.
- Support forwarding is currently disabled because `NOVA_SUPPORT_EMAIL` has not been designated. The in-platform support queue remains available.

## Why Google DNS is not a substitute for domain ownership

Google Cloud DNS is authoritative DNS hosting, not a free domain-registration service. A DNS zone can publish records only for a domain or delegated subdomain the operator controls, and Cloud DNS is billed separately. A custom domain is needed for a branded domain-address sender, not for the current Gmail bridge.

## Gmail bridge limitations

This route is appropriate for low-volume account verification and password-reset messages, not bulk newsletters or a high-volume mail service with an SLA. Gmail and Apps Script recipient quotas, execution limits and anti-abuse controls apply. Keep mandatory email verification disabled until actual delivery, expiry and single-use behaviour have been tested.

Setup instructions: `docs/operations/GOOGLE-GMAIL-DNS-FREE-SETUP.md`.
Current status: `docs/operations/EMAIL-DELIVERY-STATUS-2026-12-14.md`.

Do not purchase a domain, enable paid Google Cloud resources, or activate a metered provider without explicit owner authorization.
