/**
 * Enquiry form receiver for www.pratibhakanoo.com.
 * Checks the Cloudflare Turnstile "human check", saves the enquiry to this Google Sheet
 * and emails it to you. Free, no server. Full steps: docs/enquiry-form.md.
 *
 * Script properties (Project Settings > Script properties):
 *   NOTIFY_EMAIL      where enquiries are emailed, e.g. kanoopratibha@gmail.com
 *   TURNSTILE_SECRET  the Turnstile SECRET key (never put this in the website or GitHub)
 *
 * After editing: Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy.
 * The /exec URL stays the same.
 */

const LIMITS = { name: 80, email: 254, phone: 20, organisation: 120, message: 2000, topic: 60 };
const ALLOWED_HOSTS = ["www.pratibhakanoo.com", "pratibhakanoo.com", "localhost"];

function doPost(e) {
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");

    // Honeypot: bots fill the hidden field. Pretend success, do nothing.
    if (d.botcheck) return json_({ ok: true });

    // Human check first, so bots never reach the sheet or your inbox.
    if (!verifyTurnstile_(String(d.token || ""))) return json_({ ok: false, error: "human-check" });

    const clean = (v, max) => String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max);
    const name = clean(d.name, LIMITS.name);
    const email = clean(d.email, LIMITS.email);
    const phone = clean(d.phone, LIMITS.phone);
    const organisation = clean(d.organisation, LIMITS.organisation);
    const topic = clean(d.topic, LIMITS.topic) || "General enquiry";
    const message = String(d.message || "").trim().slice(0, LIMITS.message);

    if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      return json_({ ok: false, error: "invalid" });
    }

    // Flood guard: at most one enquiry per email address every 2 minutes.
    const cache = CacheService.getScriptCache();
    const key = "e:" + email.toLowerCase();
    if (cache.get(key)) return json_({ ok: true });
    cache.put(key, "1", 120);

    // A leading apostrophe stops values like "=HYPERLINK(...)" running as formulas in the sheet.
    const safe = (v) => (/^[=+\-@]/.test(v) ? "'" + v : v);
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Received", "Topic", "Name", "Email", "Phone", "Organisation", "Message", "Status"]);
    }
    sheet.appendRow([new Date(), safe(topic), safe(name), safe(email), safe(phone), safe(organisation), safe(message), "New"]);

    const to = PropertiesService.getScriptProperties().getProperty("NOTIFY_EMAIL");
    if (to) {
      MailApp.sendEmail({
        to: to,
        replyTo: email, // hitting Reply answers the visitor
        subject: "New enquiry: " + topic + " from " + name,
        body:
          "Topic: " + topic + "\nName: " + name + "\nEmail: " + email + "\nPhone / WhatsApp: " + (phone || "Not given") +
          "\nOrganisation: " + (organisation || "Not given") + "\n\n" + message +
          "\n\nSaved in the 'Website enquiries' sheet. Sent from the enquiry form on www.pratibhakanoo.com.",
      });
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: "server" });
  }
}

/** Asks Cloudflare whether the token is genuine, unused, for our form and our site. */
function verifyTurnstile_(token) {
  const secret = PropertiesService.getScriptProperties().getProperty("TURNSTILE_SECRET");
  if (!secret) {
    console.error("TURNSTILE_SECRET is not set: refusing all enquiries until it is.");
    return false;
  }
  if (!token || token.length > 2048) return false;
  const res = UrlFetchApp.fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "post",
    payload: { secret: secret, response: token },
    muteHttpExceptions: true,
  });
  if (res.getResponseCode() !== 200) return false;
  const r = JSON.parse(res.getContentText());
  return r.success === true && r.action === "enquiry" && ALLOWED_HOSTS.indexOf(r.hostname) !== -1;
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
