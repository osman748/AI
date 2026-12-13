# DNS-free transactional email for Nova using Gmail

Nova now supports a Google Apps Script mail bridge as an alternative to Resend. It uses the Gmail account that owns the Apps Script project and sends with the display name **Nova Learning**. It requires no custom domain, DNS records, third-party paid mail provider, or extra server.

This is a low-volume transactional-email route for account verification and password resets, not a bulk newsletter system. Gmail and Apps Script recipient quotas and anti-abuse controls apply. Google can reject or suspend abusive or excessive sending. Do not use it for unsolicited mail.

## What is implemented

The API checks for a configured Google Apps Script bridge first, then falls back to Resend. Readiness reports email as configured only when the bridge URL, shared secret, and frontend origin are present. The shared secret is sent server-to-server and is never exposed to the browser.

## One-time Google setup

1. Sign in to the Google account whose mailbox should send Nova's mail. Prefer a dedicated Nova-owned Google account if available; the sender will be that account's Gmail address with the display name **Nova Learning**.
2. Open [the Apps Script project creation page](https://script.google.com/home/start) and create a project named **Nova Learning Mail Bridge**.
3. Open [the exact Nova mail-bridge source file](https://github.com/osman748/AI/blob/main/scripts/google-apps-script-mail-bridge.gs), copy all of its contents, and paste them into the Apps Script editor, replacing the starter function.
4. In Project Settings → Script Properties, add:
   - Property: NOVA_MAIL_SECRET
   - Value: a newly generated random secret of at least 32 characters. You can generate it with `openssl rand -hex 32` in a terminal or with a password manager's random-password generator. Use letters and numbers, and do not reuse the Render JWT secret.
5. Save the project.
6. Choose Deploy → New deployment → Web app.
   - Execute as: Me (the Google account that owns the project).
   - Who has access: Anyone. The endpoint checks the long random shared secret before sending.
7. Authorize the requested Gmail permission using the Google account. Review the permissions before approving.
8. Deploy and copy the Web app URL ending in /exec. Do not use the /dev test URL.

## Configure Render securely

Open the [Nova API Environment page in Render](https://dashboard.render.com/web/srv-dc5qv6k9v7es73blg7gg#env). Add these variables there. Enter the same secret value into Google Script Properties and Render; do not paste it into GitHub or this chat.

- GOOGLE_APPS_SCRIPT_MAIL_URL = the deployed /exec URL
- GOOGLE_APPS_SCRIPT_SHARED_SECRET = the generated random secret
- REQUIRE_EMAIL_VERIFICATION = 0 for the first deployment and test
- NOVA_SUPPORT_EMAIL = the inbox where Nova support requests should be forwarded (optional; use an inbox you control)

Save changes and let Render deploy. Do not add a personal EMAIL_FROM or a domain; the bridge sets the visible sender name to **Nova Learning** and Gmail supplies the authenticated address.

## Test before enabling mandatory verification

1. Check the [Nova API readiness page](https://nova-api-nnq6.onrender.com/api/health/ready); the response should show emailConfigured: true only after both Render variables are present and the API has restarted.
2. Register a test learner using an email inbox you control, with a strong unique password. With verification still disabled this tests only registration, not outbound delivery.
3. To test actual delivery, enable verification only after the deployment is healthy, register a fresh test account, and confirm that the verification message arrives and its single-use link works. Then test password recovery and expired/used-token rejection.
4. If Gmail rejects the message or quotas are exhausted, keep REQUIRE_EMAIL_VERIFICATION=0; learners must not be locked out by an unavailable email service.
5. Once successful, you may set REQUIRE_EMAIL_VERIFICATION=1 if you want verification mandatory. If NOVA_SUPPORT_EMAIL is configured, support tickets will also be forwarded through the same Gmail bridge; otherwise they remain in Nova's administrator support queue. This is an explicit operational choice; it is not enabled automatically.

## Important limitations and safeguards

- Consumer Gmail / Apps Script has daily recipient quotas, execution limits and anti-abuse controls. Check the current limits for the account type before production use. This bridge is suitable only for low-volume account messages; it is not a guaranteed high-volume transactional provider or SLA-backed service.
- The sender address is the Google account's Gmail address. The visible display name is **Nova Learning**; it does not create a branded domain address.
- Google may show an unverified-app warning during authorization because this is a private script. Review the script and scopes before granting access.
- Anyone can reach the web-app URL, but only a caller holding the long shared secret can request a send. Keep the secret private, rotate it in both places if exposed, and do not log it.
- If quotas or account policy make this unsuitable, use a verified domain with Resend or another transactional provider later. Google Cloud DNS alone cannot supply domain ownership.
