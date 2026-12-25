# Enquiry form: Google Apps Script + Google Sheet + Cloudflare Turnstile

The "Send an enquiry" form on the home page (`src/components/EnquirySection.tsx`, `src/lib/enquiry.ts`)
posts from the visitor's browser to a Google Apps Script web app. The script checks the Cloudflare
Turnstile human check, saves the enquiry to a Google Sheet and emails it to you. No AWS, no server.

```
Visitor's browser ──(form + Turnstile token)──▶ Apps Script web app ──▶ Cloudflare siteverify (is it a human?)
                                                     ├──▶ Google Sheet "Website enquiries" (new row)
                                                     └──▶ Gmail to NOTIFY_EMAIL (Reply-To = visitor)
```

## One-time setup (about 20 minutes)

### 1. Cloudflare Turnstile (the human check)
1. Sign in (or sign up free) at dash.cloudflare.com. The domain does NOT need to move to Cloudflare.
2. Turnstile > Add widget. Name: `Enquiry form`. Hostnames: `www.pratibhakanoo.com`, `pratibhakanoo.com`, `localhost`.
   Widget mode: **Managed**. Create.
3. Copy the **Site key** (public, goes in GitHub) and the **Secret key** (private, goes only in Apps Script).

### 2. Google Sheet + Apps Script
1. In the Google account that should own the data, create a Google Sheet named `Website enquiries`.
2. Extensions > Apps Script. Delete the sample code, paste all of `docs/enquiry-apps-script.gs`, save.
3. Project Settings (gear) > Script properties > add:
   - `NOTIFY_EMAIL` = the address that should receive enquiries
   - `TURNSTILE_SECRET` = the Turnstile secret key
4. Deploy > New deployment > type **Web app**. Description `Enquiry form`. Execute as **Me**.
   Who has access **Anyone**. Deploy, approve the permissions (Google warns because the script is yours
   and unverified: Advanced > Go to project), then copy the **Web app URL** (ends in `/exec`).

### 3. GitHub variables (frontend repo)
Settings > Secrets and variables > Actions > Variables > New repository variable:

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | the Apps Script `/exec` URL |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | the Turnstile site key |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | optional, digits with country code, e.g. `919876543210`, shows a "Chat on WhatsApp" button |

The deploy workflow already passes these to the build. The old `NEXT_PUBLIC_BOOKING_API_URL`,
`NEXT_PUBLIC_GOOGLE_BOOKING_URL`, `NEXT_PUBLIC_ENQUIRY_PROVIDER` and `NEXT_PUBLIC_WEB3FORMS_KEY` variables
are no longer used and can be deleted.

### 4. Test
Push or re-run the deploy, send a test enquiry, and check the sheet and your inbox.
For local testing put the same variables in `.env.local` (localhost is allowed in the widget and script).

## Day to day
- Each enquiry arrives by email; press Reply to answer the visitor directly.
- The sheet keeps every enquiry. Use the `Status` column (New / Replied / Done) to track them.
- Turn on Gmail app notifications on your phone to see enquiries instantly.

## Security
- The Turnstile secret is only in Apps Script. Every token is verified server-side with Cloudflare
  (genuine, unused, action `enquiry`, our hostname). Without the secret the script refuses all enquiries.
- Also: hidden honeypot field, length limits, consent checkbox, one enquiry per email per 2 minutes,
  and formula-injection protection for the sheet.
- The `/exec` URL and the site key are public by design. No name or email is ever put in a URL;
  the thank-you page only gets `?type=enquiry`.
- Gmail via Apps Script can email up to 100 recipients a day on a personal Google account.
- If you change the script, deploy a **new version** of the same deployment so the URL stays the same.
