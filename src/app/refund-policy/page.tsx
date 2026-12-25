import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ManagedBy } from "@/components/LegalPage";
import { COMPANY, STORE } from "@/data/company";

export const metadata: Metadata = {
  title: "Refund & cancellation policy · Story with Pratibha",
  description: `Returns, refunds and cancellations for ebooks, printed books, sessions and contributions on ${COMPANY.brand}.`,
  alternates: { canonical: "/refund-policy/" },
};

export default function RefundPage() {
  const mail = <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>;
  return (
    <LegalPage
      title="Refund & cancellation policy"
      intro="Clear, fair rules for every kind of order and payment on this website."
    >
      <ManagedBy />
      <p>
        This policy covers purchases made on www.pratibhakanoo.com. Books bought on Amazon follow Amazon&apos;s return
        and refund policy (see section 7).
      </p>

      <h2>1. Free ebooks</h2>
      <p>
        Free ebooks cost nothing, so no refund applies. If a download link doesn&apos;t work, write to us and we will resend
        it.
      </p>

      <h2>2. Paid ebooks</h2>
      <p>
        Because ebooks are delivered instantly as digital files, they cannot be returned and are{" "}
        <strong>non-refundable once delivered</strong>. We will send a working copy or refund you in full if:
      </p>
      <ul>
        <li>the file is damaged or won&apos;t open;</li>
        <li>you received a different ebook from the one you paid for;</li>
        <li>the ebook never reached you, even after we resent it;</li>
        <li>you were charged twice for the same order.</li>
      </ul>
      <p>Write to {mail} within 7 days of purchase with your order number.</p>

      <h2>3. Printed books ordered on this website</h2>
      <p>
        <strong>Cancelling an order:</strong> you can cancel for a full refund any time before it is dispatched. Write to{" "}
        {mail} with your order number. Once dispatched, an order can no longer be cancelled.
      </p>
      <p>
        <strong>Damaged, defective or wrong book:</strong> tell us within {STORE.returnWindowDays} days of delivery, with
        photos of the book and the packaging. We will send a replacement free of charge or give you a full refund,
        including shipping. You won&apos;t need to pay to send the damaged copy back.
      </p>
      <p>
        <strong>Changed your mind:</strong> books in new, unused condition can be returned within{" "}
        {STORE.returnWindowDays} days of delivery. Write to us first; return shipping is paid by you, and we refund the
        book price once it reaches us in good condition. The original shipping charge is not refunded.
      </p>
      <p>
        <strong>Not delivered:</strong> if your parcel hasn&apos;t arrived within 15 working days of dispatch and tracking
        shows it is lost, we will send a new copy or refund you in full.
      </p>

      <h2>4. Storytelling sessions</h2>
      <ul>
        <li>Cancelled by you 48 hours or more before the session: full refund, or move to another date.</li>
        <li>Cancelled by you less than 48 hours before: 50% refund, or one free change of date.</li>
        <li>No-show without notice: no refund.</li>
        <li>Cancelled by us for any reason: full refund, or another date of your choice.</li>
      </ul>
      <p>To cancel or change a session, reply to your confirmation email or write to {mail}.</p>

      <h2>5. Supporter contributions</h2>
      <p>
        Contributions are voluntary and generally <strong>non-refundable</strong>. We refund in full if you were charged
        twice, if the payment failed but money was deducted, or if the payment was made without your permission (please
        also inform your bank). Write to us within 7 days with the Razorpay payment ID.
      </p>

      <h2>6. How refunds are paid</h2>
      <p>
        Approved refunds are made to the original payment method through Razorpay within 5 to 7 working days of approval
        (for returned books, from the day the book reaches us). Your bank may take a few more days to show the money. We
        don&apos;t charge any fee for refunds.
      </p>

      <h2>7. Books bought on Amazon</h2>
      <p>
        Orders placed on Amazon.in are sold and fulfilled under Amazon&apos;s terms. Returns, replacements and refunds
        for those orders must be requested through your Amazon account.
      </p>

      <h2>8. Questions</h2>
      <p>
        Contact {COMPANY.legalName} at {mail} or {COMPANY.phone}. See also our{" "}
        <Link href="/shipping-delivery/">Shipping &amp; delivery policy</Link>.
      </p>
    </LegalPage>
  );
}
