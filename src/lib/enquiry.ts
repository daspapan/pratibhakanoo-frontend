/**
 * Sends the enquiry form to a Google Apps Script web app, which saves it to a Google Sheet
 * and emails it to you. No server of our own. Setup: docs/enquiry-form.md.
 *
 * Build-time settings (GitHub Actions variables):
 *   NEXT_PUBLIC_ENQUIRY_ENDPOINT   the Apps Script web app URL (ends in /exec)
 *   NEXT_PUBLIC_TURNSTILE_SITE_KEY Cloudflare Turnstile site key (the human check)
 *   NEXT_PUBLIC_WHATSAPP_NUMBER    optional, digits with country code, shows a WhatsApp button
 *
 * The endpoint URL and site key are public by design. The Turnstile SECRET key lives only in
 * the Apps Script's Script Properties, where the token is verified with Cloudflare.
 */

export const ENQUIRY_TOPICS = ["session", "workshop", "collab", "books", "other"] as const;
export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

export interface Enquiry {
  name: string;
  email: string;
  phone: string;
  /** Empty when the visitor didn't choose one. */
  topic: EnquiryTopic | "";
  organisation: string;
  message: string;
}

export type EnquiryResult = { ok: true } | { ok: false; reason: "not-configured" | "human-check" | "error" };

const ENDPOINT = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT ?? "";
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

const WHATSAPP_NUMBER = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");
export const whatsappLink = (text: string) =>
  WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : "";

export const LIMITS = { name: 80, email: 254, phone: 20, organisation: 120, message: 2000 } as const;

/** English labels for the email and sheet, whatever language the visitor used. */
const TOPIC_LABEL: Record<EnquiryTopic | "", string> = {
  session: "Storytelling session or event",
  workshop: "Workshop",
  collab: "Collaboration",
  books: "Books",
  other: "Something else",
  "": "General enquiry",
};

/**
 * @param token    Cloudflare Turnstile token from the human check
 * @param botcheck hidden honeypot field; real people leave it empty
 */
export async function sendEnquiry(e: Enquiry, token: string, botcheck: string): Promise<EnquiryResult> {
  if (botcheck) return { ok: true }; // bots get a fake success, nothing is sent
  if (!ENDPOINT) return { ok: false, reason: "not-configured" };

  try {
    // text/plain avoids a CORS preflight, which Apps Script can't answer.
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        name: e.name,
        email: e.email,
        phone: e.phone,
        topic: TOPIC_LABEL[e.topic],
        organisation: e.organisation,
        message: e.message,
        token,
        botcheck,
      }),
    });
    const text = await res.text();
    let data: { ok?: boolean; error?: string } = {};
    try {
      data = JSON.parse(text);
    } catch {
      // Not JSON: usually a Google sign-in or error page (wrong URL, or access not set to "Anyone").
      console.error("Enquiry form: Apps Script did not return JSON. HTTP", res.status, text.slice(0, 200));
      return { ok: false, reason: "error" };
    }
    if (data.ok) return { ok: true };
    // "server" = the script threw: see Apps Script > Executions. "invalid" = a field failed validation.
    console.error("Enquiry form: Apps Script replied", data);
    return { ok: false, reason: data.error === "human-check" ? "human-check" : "error" };
  } catch (err) {
    // Network or CORS failure: usually the deployment isn't public ("Who has access: Anyone").
    console.error("Enquiry form: request failed", err);
    return { ok: false, reason: "error" };
  }
}
