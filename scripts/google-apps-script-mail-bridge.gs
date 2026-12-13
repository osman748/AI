/**
 * Nova Learning transactional mail bridge.
 * Deploy as a Google Apps Script Web App executing as the script owner.
 * Store NOVA_MAIL_SECRET in Project Settings > Script properties.
 */
function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const expected = PropertiesService.getScriptProperties().getProperty("NOVA_MAIL_SECRET");
    if (!expected || !payload.secret || !constantTimeEquals_(String(payload.secret), String(expected))) {
      return json_({ ok: false, error: "unauthorized" });
    }
    const to = String(payload.to || "").trim();
    const subject = String(payload.subject || "").trim().slice(0, 180);
    const html = String(payload.html || "");
    const plain = String(payload.text || "");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to) || !subject || (!html && !plain)) {
      return json_({ ok: false, error: "invalid_message" });
    }
    if (html.length > 30000 || plain.length > 10000) {
      return json_({ ok: false, error: "message_too_large" });
    }
    GmailApp.sendEmail(to, subject, plain || "Please view this message in an HTML-capable email client.", {
      htmlBody: html,
      name: "Nova Learning"
    });
    return json_({ ok: true });
  } catch (err) {
    console.error("Nova mail bridge error: " + String(err));
    return json_({ ok: false, error: "delivery_failed" });
  }
}

function constantTimeEquals_(a, b) {
  if (a.length !== b.length) return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
