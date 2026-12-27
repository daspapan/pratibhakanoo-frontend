# Kuckle Pond redesign (December 2026)

The whole visual design was replaced. Nothing of the old storybook look (plum and orange
palette, old header, hero banner, bottom nav, story tiles, audiences and benefits blocks) is left.
What was reusable was kept and restyled: the enquiry form with Cloudflare Turnstile and the
Google Apps Script backend, the audio player, the English/Hindi switch, the story list and
thumbnails, the policy pages, the thank-you page, analytics, the AWS deploy.

## What's on the site now

| Page | What it does |
|---|---|
| `/` | Hero with floating and walking Kuckle, Story Club plans, bookshelf, reels, parent feedback, order tracking, free stories with the player, About Pratibha, enquiry form |
| `/club/` | Join flow: plan → your child → pay (Razorpay subscription, UPI AutoPay) → welcome |
| `/books/` | The bookshelf on its own page |
| `/checkout/` | Basket → details and address → pay (Razorpay order) → thank you |
| `/track/` | Order tracking by order number or phone |
| `/admin/` | Private order dashboard: filter by status, mark printed / shipped (courier + tracking link) / delivered, "book printed: mark all pre-orders printed". Not indexed, blocked in robots.txt |

Until the backend is live (`NEXT_PUBLIC_API_URL` empty) every buying step falls back to
WhatsApp with a pre-filled message, so the site can go live today.

## Everyday edits (no coding knowledge needed)

- **Add a book:** add one entry to `BOOKS` in `src/data/books.ts`. Put its cover at
  `public/images/books/<id>.webp` (3:4, under 200 KB) and set `cover`.
- **Book released (pre-order → order):** in `src/data/books.ts` change `status: "preorder"` to
  `status: "available"`. The yellow Pre-order button becomes a green Order now button everywhere.
  Also change it in the backend catalogue.
- **Book not open yet:** `status: "coming"` shows "Notify me" (opens WhatsApp), no checkout.
- **Add a reel:** add an entry to `REELS` in `src/data/social.ts` (title, platform, link, optional
  9:16 thumbnail in `public/images/reels/`).
- **Add parent feedback:** add to `TESTIMONIALS` in `src/data/social.ts`. Real words only, with the
  parent's permission. While the list is empty the section invites families to share.
- **Club prices / founding offer:** `src/data/club.ts` (`FOUNDING_OFFER = false` ends the ₹49 month).
  Keep Razorpay plans and the server in step.
- **Words in English and Hindi:** `src/lib/copy.ts` (new pages) and `src/lib/i18n.ts` (enquiry form,
  player, story shelves). Hindi is a first draft: Pratibha should read it over.
- **Colours:** `src/app/globals.css`, the `@theme` block at the top.

## Build settings (GitHub → Settings → Environments → production → Variables)

| Variable | Needed for | Example |
|---|---|---|
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | enquiry form (unchanged) | Apps Script `/exec` URL |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | enquiry human check (unchanged) | |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | all WhatsApp buttons | `919641443962` |
| `NEXT_PUBLIC_API_URL` | checkout, Club, tracking, admin | `https://api.pratibhakanoo.com` |
| `NEXT_PUBLIC_COGNITO_DOMAIN` | admin sign-in | `https://pk-admin.auth.ap-south-1.amazoncognito.com` |
| `NEXT_PUBLIC_COGNITO_CLIENT_ID` | admin sign-in | |

All six are public by design. Secrets (Razorpay key secret, webhook secret) live only in SSM on the backend.

## API the frontend expects (`pratibhakanoo-backend`)

This matches `booking-orders-plan.md`. CORS must allow `https://www.pratibhakanoo.com` (and
`http://localhost:3000` on dev). Amounts are calculated on the server, in paise, from the
server-side catalogue. The browser's Razorpay success only shows "processing"; **only the
`payment.captured` / `subscription.charged` webhook marks anything paid** (HMAC-verified,
duplicate payment ids ignored).

### Shop
- `POST /orders`
  - body `{ items: [{ bookId, format: "print", qty }], customer: { name, email, phone }, shippingAddress: { line1, line2, city, state, pincode }, gstin? }`
  - returns `{ orderId: "JJB/26-27/0042", razorpayOrderId, amount, currency: "INR", keyId }`
  - status `PREORDERED` if any book is on pre-order, else `PAID` after the webhook.
  - shipping ₹60, free from ₹499; bulk tiers 10–49 = 10% off, 50+ = 20% off; 100+ → `QUOTE_REQUESTED`.
- `GET /orders/{orderIdOrPhone}/status`
  - returns `{ orderId, status, items: [{ title, qty }], shipsOn?, courier?, trackingUrl?, updatedAt }`
  - by phone: return the latest order for that phone only, with no name or address (privacy).

### Story Club
- `POST /subscriptions`
  - body `{ planId: "monthly" | "yearly", customer: { name, email, phone }, childAge, language, founding }`
  - creates a Razorpay Subscription (plans in Razorpay → Subscriptions → Plans; founding month as an
    addon/offer of –₹50 on the first charge) and returns `{ memberId, subscriptionId, keyId }`.
  - on `subscription.activated`: add the number to the WhatsApp Business broadcast list and send the
    welcome message with a cancel link (Razorpay subscription management link).

### Admin (Cognito user pool, group `admins`; API Gateway JWT authorizer)
- `GET /admin/orders` → `{ orders: [{ orderId, createdAt, status, customer: { name, phone, city }, items, amount, type: "single" | "bulk", courier?, trackingUrl? }] }`
- `POST /admin/orders/{orderId}/status` body `{ status: "PRINTED" | "SHIPPED" | "DELIVERED", courier?, trackingUrl? }`
  - every change emails the customer (SES) and writes an audit entry (who, when, from → to).

### Admin sign-in setup (once)
1. Cognito → Create user pool (email sign-in, no self sign-up). Add Papan and Pratibha, group `admins`.
2. App client: public, no secret, **Implicit grant**, scopes `openid email`, callback URL
   `https://www.pratibhakanoo.com/admin/` (and `http://localhost:3000/admin/`).
3. Set a Hosted UI domain. Put the domain and client id in the two GitHub variables above.

## Before switching on payments
- Railway Services (Conduct) Rules: settle permission for Pratibha's paid work (Club, sessions)
  before taking money. Book sales go through Jal Jaivik Bazaar Pvt Ltd.
- Update `terms`, `refund-policy` and `privacy-policy` for subscriptions: auto-renewal, how to cancel,
  refunds on pre-orders if printing is delayed, WhatsApp consent. The CA should confirm GST
  (printed books likely exempt, digital subscriptions likely 18%).
- Test end to end on dev with Razorpay **test** keys: pre-order, ordinary order, Club monthly and
  yearly, cancel, failed payment, webhook retry, admin status emails.

## Checks done for this release
- `npm run build`: all 15 pages export statically.
- Desktop (1280 px) and phone (390 px) screenshots reviewed; headings, buttons and forms meet
  4.5:1 contrast; every button is at least 44 px tall.
- With "reduce motion" on, Kuckle and the bubbles stay still.
