# Nova email when no domain is available

**Decision: Nova can send low-volume transactional messages without DNS through its Google Apps Script Gmail bridge. A verified custom domain is still needed only for a branded domain-address sender such as no-reply@nova.example.**

## Why the Google DNS route does not solve domain ownership

Google Cloud DNS is authoritative DNS hosting, not a free domain-registration service. A DNS zone can only publish records for a domain or delegated subdomain that the operator controls, and Cloud DNS is billed separately. Google's former Google Domains registrar business moved to Squarespace Domains; it is not a free Google-domain allocation route.

References:
- Google Cloud DNS pricing: https://cloud.google.com/dns/pricing
- Google Cloud Domains FAQ on the Google Domains/Squarespace transition: https://docs.cloud.google.com/domains/docs/faq
- Squarespace migration notice: https://support.squarespace.com/hc/en-us/articles/17131164996365-About-the-Google-Domains-migration

## Why public free subdomains are not a production Resend workaround

Resend's verified-domain documentation says sending domains must be domains the sender owns, not shared or public domains, and requires domain verification through DNS records. A public free subdomain service may offer TXT records, but that does not establish that Resend will accept it as an owned sender domain. Do not configure a public/shared suffix as Nova's production sender or claim it is verified.

References:
- Resend verified domains: https://resend.com/docs/dashboard/domains/introduction
- Resend add a domain: https://resend.com/docs/add-a-domain

## DNS-free production option: Google Apps Script + Gmail\n\nNova now includes a server-side Google Apps Script mail bridge. It uses the Gmail account that owns the script and displays the sender name **Nova Learning**. It does not require a custom domain or DNS. The implementation is in `scripts/google-apps-script-mail-bridge.gs`; setup and Render configuration are documented in `docs/operations/GOOGLE-GMAIL-DNS-FREE-SETUP.md`.\n\nThis is suitable only for low-volume account verification and password-reset messages. Gmail and Apps Script quotas and anti-abuse limits apply. The Google account owner must create/deploy the script and approve Gmail access; ChatGPT cannot grant that authorization. Until that one-time setup is completed, the production readiness endpoint correctly reports email as not configured.\n\n## Safe operating mode while the bridge is not yet authorized

- Keep `REQUIRE_EMAIL_VERIFICATION=0`. Do not lock learners out of registration or sign-in because email is unavailable.
- Leave `RESEND_API_KEY` and `EMAIL_FROM` unset. The API readiness endpoint should report `emailConfigured: false`.
- Do not claim welcome email, verification email, password reset email, or support forwarding is operational.
- Keep learning content, course progress, quizzes, assignments and in-platform feedback available independently of email.
- For account recovery, direct learners to the published support/help route and administrator-assisted recovery process; do not expose password hashes, reset tokens, or private account data.
- Use Resend only after the operator has a domain or subdomain delegated to their control, can publish the exact DNS records Resend supplies, and has created a Resend API key. The Gmail bridge is the immediate DNS-free alternative.
- Enter the API key only in Render's secret environment-variable interface, never in Git, a client bundle, issue, or chat. Test delivery to an unrelated recipient before enabling mandatory verification.

## Cost and authorization guardrail

Do not purchase a domain, enable paid Google Cloud resources, or activate any metered service without explicit user authorization. The existing Render-provided application URLs remain suitable for accessing Nova, but they are not sender domains for Resend.
