# Resend email configuration — optional legacy alternative

**Current status (14 December 2026):** Nova's production API is configured to use the Google Apps Script Gmail bridge. The readiness endpoint reports `emailConfigured: true`. Resend is not the active transport.

Do not add a Resend API key or sender address merely to make readiness green; the Google bridge already supplies the configured email path. See `docs/operations/EMAIL-DELIVERY-STATUS-2026-12-14.md` for the live status and support-forwarding gap.

## When Resend would be appropriate

Use Resend only if the Nova operator chooses to replace or supplement the Gmail bridge and controls a domain that Resend accepts for sending. A branded sender such as `no-reply@your-domain.example` requires a domain the operator owns and verifies through the DNS records Resend supplies. Do not invent DNS records, use a public/shared subdomain as proof of ownership, or claim verification without checking the provider dashboard.

## Safe migration sequence

1. Confirm that the operator controls the sending domain and can publish its DNS records.
2. Verify the domain in Resend and create a restricted sending-only API key.
3. Add `RESEND_API_KEY` and `EMAIL_FROM` directly to Render > nova-api > Environment. Preserve the existing Google bridge variables until the replacement path has been tested.
4. The API prefers the Google bridge whenever it is configured. To switch to Resend, the operator must deliberately remove or disable the bridge configuration only after approving the migration and confirming a rollback path.
5. Deploy and check `/api/health/ready`. Send a controlled verification and password-reset message to an intended external recipient, check provider delivery events and the recipient inbox, and test expiry and single-use behaviour.
6. Keep mandatory email verification disabled until delivery has been proven. Do not paste provider secrets into chat, source control, issues or client-side code.

## Current support setting

Support-ticket forwarding is not enabled because `NOVA_SUPPORT_EMAIL` is not configured. The in-platform support queue remains available. Configure a monitored support recipient only after the Nova operator explicitly designates the destination inbox.
