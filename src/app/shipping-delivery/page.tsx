import type { Metadata } from "next";
import LegalPage, { ManagedBy } from "@/components/LegalPage";
import { COMPANY, STORE } from "@/data/company";

export const metadata: Metadata = {
  title: "Shipping & delivery policy · Story with Pratibha",
  description: `How ebooks, printed books and sessions from ${COMPANY.brand} are delivered.`,
  alternates: { canonical: "/shipping-delivery/" },
};

export default function ShippingPage() {
  const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
  return (
    <LegalPage
      title="Shipping & delivery policy"
      intro="How and when you'll receive ebooks, printed books and sessions."
    >
      <ManagedBy />

      <h2>1. Ebooks (free and paid)</h2>
      <p>
        Ebooks are delivered by email to the address you provide, usually within a few minutes and always within 24
        hours of sign-up or successful payment. Download links stay active for 7 days. If the email doesn&apos;t arrive,
        check your Spam or Promotions folder, then write to {mail} and we will resend it. There is no shipping charge
        for ebooks.
      </p>

      <h2>2. Printed books ordered on this website</h2>
      <ul>
        <li>
          <strong>Where we ship:</strong> {STORE.shipsTo}.
        </li>
        <li>
          <strong>Dispatch:</strong> within {STORE.dispatchDays} of a successful payment.
        </li>
        <li>
          <strong>Delivery time:</strong> {STORE.deliveryDays}, depending on your location.
        </li>
        <li>
          <strong>Shipping charge:</strong> {STORE.shippingFee}
          {STORE.freeShippingAbove ? `, free on orders above ${STORE.freeShippingAbove}` : ""}. The exact amount is shown
          at checkout before you pay.
        </li>
        <li>
          <strong>Courier:</strong> {STORE.courierPartners}. We email you the tracking number once your order is
          dispatched.
        </li>
        <li>
          <strong>Payment:</strong> online only
          {STORE.cashOnDelivery ? ", or cash on delivery where available" : " (no cash on delivery)"}.
        </li>
      </ul>
      <p>
        Please give a complete address with PIN code and a working phone number for the courier. If a parcel is
        returned to us because of an incorrect address or because nobody accepted it, we can re-send it once you pay the
        shipping charge again.
      </p>
      <p>
        Delivery times are estimates. Delays caused by the courier, weather, holidays or other events outside our control
        may happen; we will help you track the parcel and keep you informed.
      </p>

      <h2>3. Books bought on Amazon</h2>
      <p>
        Some of our printed books are also sold on Amazon.in. Orders placed on Amazon are shipped, delivered, returned and
        refunded by Amazon or its sellers under Amazon&apos;s own policies, not by us. For those orders, please contact
        Amazon customer service.
      </p>

      <h2>4. Storytelling sessions</h2>
      <p>
        Online sessions are held on a video call; the link is sent by email or calendar invite before the session.
        In-person sessions take place at the venue agreed in your confirmation email.
      </p>

      <h2>5. Supporter contributions</h2>
      <p>
        Contributions do not involve any delivery. You receive a payment receipt from Razorpay and a thank-you email from
        us.
      </p>

      <h2>6. Questions about an order</h2>
      <p>
        Write to {mail} or call {COMPANY.phone} ({COMPANY.supportHours}) with your order number.
      </p>
    </LegalPage>
  );
}
