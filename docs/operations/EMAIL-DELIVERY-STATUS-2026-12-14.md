# Nova email delivery status — 14 December 2026

## Current production configuration

Nova's production API is configured to use the Google Apps Script Gmail bridge as its primary email transport. The Render service has the bridge URL and shared-secret environment-variable names configured, and the production readiness endpoint currently reports:

- `emailConfigured: true`
- `supportForwardingConfigured: false`

The API prefers the Google Apps Script bridge when its URL, shared secret and frontend origin are present. Resend is an optional fallback provider, not the active transport in the current configuration.

The bridge sends from the Google account that owns the Apps Script deployment and uses the display name **Nova Learning**, as documented in the bridge implementation and setup guide. The actual sender mailbox is that Google account's address.

## What this status proves — and what it does not

- The application has the required bridge configuration and can attempt transactional email delivery.
- Private bridge credentials are held in Render environment variables, not the browser bundle or repository source.
- This readiness check does not itself prove that a fresh verification email or password-reset email was delivered to an external recipient. A controlled inbox test remains the acceptance test.
- Google Apps Script and Gmail quotas, execution limits and anti-abuse controls apply. This is a low-volume route, not a high-volume mail service with an SLA.
- Do not enable mandatory email verification unless actual delivery and single-use link behaviour have been tested.

## Support-ticket forwarding

The in-platform support ticket and administrator queue remain available. Email forwarding is not enabled because `NOVA_SUPPORT_EMAIL` is not currently configured. Do not route student reports to a personal mailbox without the operator explicitly designating that inbox as Nova's monitored support destination.

When the owner chooses the support destination, add `NOVA_SUPPORT_EMAIL` to the Render `nova-api` environment, preserve all existing variables, redeploy, and confirm that readiness reports `supportForwardingConfigured: true`. Then submit a non-sensitive test ticket and verify delivery to the intended inbox.

## Operational references

- Google bridge setup: `docs/operations/GOOGLE-GMAIL-DNS-FREE-SETUP.md`
- Legacy Resend alternative: `docs/operations/RESEND-EMAIL-SETUP.md`
- API readiness: `https://nova-api-nnq6.onrender.com/api/health/ready`
