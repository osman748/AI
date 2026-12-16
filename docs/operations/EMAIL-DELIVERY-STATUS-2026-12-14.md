# Nova email delivery status — 16 December 2026

## Current production configuration

Nova's production API is configured to use the Google Apps Script Gmail bridge as its primary email transport. The Render service has the bridge URL and shared-secret environment-variable names configured, and the production readiness endpoint currently reports:

- `emailConfigured: true`
- `supportForwardingConfigured: true`

The API prefers the Google Apps Script bridge when its URL, shared secret and frontend origin are present. Resend is an optional fallback provider, not the active transport in the current configuration.

The bridge sends from the Google account that owns the Apps Script deployment and uses the display name **Nova Learning**, as documented in the bridge implementation and setup guide. The actual sender mailbox is that Google account's address.

## What this status proves — and what it does not

- The application has the required bridge configuration and can attempt transactional email delivery.
- Private bridge credentials are held in Render environment variables, not the browser bundle or repository source.
- This readiness check does not itself prove that a fresh verification email or password-reset email was delivered to an external recipient. A controlled inbox test remains the acceptance test.
- Google Apps Script and Gmail quotas, execution limits and anti-abuse controls apply. This is a low-volume route, not a high-volume mail service with an SLA.
- Do not enable mandatory email verification unless actual delivery and single-use link behaviour have been tested.

## Support-ticket forwarding

The in-platform support ticket and administrator queue remain available. `NOVA_SUPPORT_EMAIL` is now configured in the Render `nova-api` environment, and the live readiness endpoint reports `supportForwardingConfigured: true`. The exact destination is kept in the private Render environment and is not reproduced in this document.

The configuration flag confirms that Nova can attempt forwarding; it does not prove that Gmail accepted a specific message or that the message reached the destination inbox. Submit a non-sensitive test ticket through Help and verify the message in the designated support inbox, including Spam. Keep the in-platform support queue as the system of record if email delivery fails.

## Production verification — 16 December 2026

- The live API readiness endpoint returned HTTP 200 with `status: ready` and `database: connected` on the follow-up check after a free-instance cold start.
- Readiness reported private storage configured and verified, email configured, support forwarding configured, distributed rate limiting configured, error monitoring configured, and shared catalogue cache configured.
- The Google Apps Script Gmail bridge remains the active primary transport; the bridge's `GmailApp.sendEmail` implementation uses the display name **Nova Learning**.
- The connected Gmail inbox contains a Nova Learning Platform message with subject `Reset your Nova password`, received 13 December 2026 at 20:06 UTC. This verifies that at least one live transactional password-reset message reached the intended mailbox through the configured mail path.
- The production support-ticket inbox search did not find a Nova support notification during this audit. Therefore, actual support-ticket delivery to the destination inbox remains unverified.
- The disposable backend integration suite verifies that `POST /api/support` persists the ticket, calls the configured mail bridge, and forwards the expected support recipient, subject and ticket content. This verifies application-to-bridge behaviour, not live Gmail inbox delivery.

## Operational references

- Google bridge setup: `docs/operations/GOOGLE-GMAIL-DNS-FREE-SETUP.md`
- Legacy Resend alternative: `docs/operations/RESEND-EMAIL-SETUP.md`
- API readiness: `https://nova-api-nnq6.onrender.com/api/health/ready`
