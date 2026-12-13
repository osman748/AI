# Resend email configuration for Nova

Nova's API already contains Resend delivery for account verification, verification resend, password recovery and support forwarding. The production service is not yet configured: its Render environment currently has no RESEND_API_KEY or EMAIL_FROM. Do not describe email as live until the readiness endpoint reports emailConfigured=true.

## Required production settings

Configure these on the Render **nova-api** service. Merge settings; never replace the complete environment-variable set.

- RESEND_API_KEY — a restricted Resend API key with permission to send email.
- EMAIL_FROM — a sender address on a domain verified in the Resend account, formatted as `Nova <no-reply@your-verified-domain.example>`.
- FRONTEND_ORIGIN — the deployed Nova frontend URL (already configured).
- NOVA_SUPPORT_EMAIL — optional support destination; set only after deciding which monitored inbox receives support requests.
- REQUIRE_EMAIL_VERIFICATION — set to `1` only after live delivery has been tested to an address outside the Resend account owner's address.

## Domain and test-sender constraints

A production sender must use a domain the Nova operator controls and has verified in Resend by publishing the DNS records Resend supplies. Do not invent DNS records or claim verification without checking the Resend dashboard.

Resend's shared test sender (for example, `onboarding@resend.dev`) is suitable only for provider testing and is restricted; it is not a substitute for a verified production sender that can deliver to arbitrary Nova learners. Do not use it to claim that learner verification and password recovery are production-ready.

If Nova does not yet have a domain, leave mandatory email verification disabled. Registration must remain usable, and the UI/API should clearly explain that email-dependent recovery is temporarily unavailable rather than silently promising delivery.

## Safe activation sequence

1. Sign in to the Nova Resend account and inspect Domains. Reuse a domain already owned and verified by the operator if one exists. Otherwise the operator must acquire/control a domain before production email can be activated.
2. In Resend, create a sending-only API key. Never paste it into chat, source control, a curriculum file, a browser URL or a public issue.
3. In Render > nova-api > Environment, add RESEND_API_KEY and EMAIL_FROM. Add NOVA_SUPPORT_EMAIL only if the destination inbox is confirmed. Preserve all existing variables.
4. Deploy the API and check `/api/health/ready`. Confirm `features.emailConfigured` is true. If support forwarding is enabled, confirm `features.supportForwardingConfigured` is true.
5. Send a controlled verification and password-reset test to an address permitted by the verified domain configuration. Check Resend delivery events and the recipient inbox, including spam.
6. Only after successful tests, set REQUIRE_EMAIL_VERIFICATION=1 and deploy again. Test new registration, resend verification, expired/used token handling, password reset and support forwarding.
7. Record the domain, sender, verification date, test results and key rotation owner in the private operations register. Never record the API key value.

## Current blocker

The connected Render API service currently has neither RESEND_API_KEY nor EMAIL_FROM. No Resend browser sign-in is available in the connected browser sessions, and the user has not supplied a verified sending domain. Therefore Nova email cannot be activated safely by changing code alone. The account owner must sign in to Resend and provide/verify a domain they control; the secret itself should be entered directly in Render.

## Operational acceptance criteria

- Readiness reports emailConfigured=true.
- A real message is accepted by Resend and delivered to an intended recipient.
- Verification links expire and cannot be reused.
- Password-reset links expire and cannot be reused.
- Registration remains available if email verification is not enabled.
- Support forwarding is reported as configured only when both sender and destination exist.
- API logs and responses never expose API keys or raw authentication tokens.
