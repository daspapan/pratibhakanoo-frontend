import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { ManagedBy } from "@/components/LegalPage";
import { COMPANY, STORE } from "@/data/company";

export const metadata: Metadata = {
  title: "Terms & conditions · Story with Pratibha",
  description: `Terms of use for ${COMPANY.brand}, managed by ${COMPANY.legalName}.`,
  alternates: { canonical: "/terms/" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms & conditions" intro="The rules for using this website, its stories, books and payments.">
      <ManagedBy />
      <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>

      <h2>1. Who can use this website</h2>
      <p>
        The website is for parents, caregivers, teachers and organisers. You must be 18 or older to sign up, book a
        session or make a payment. Children may listen to the stories with an adult&apos;s supervision.
      </p>

      <h2>2. Stories, ebooks and other content</h2>
      <p>
        The stories, recordings, videos, ebooks, illustrations and text on this website are created by Pratibha Kanoo
        and are used and published by {COMPANY.legalName} under licence. All rights are reserved.
      </p>
      <ul>
        <li>You may listen, read, download and print them for your own family or classroom use.</li>
        <li>
          You may not copy, re-upload, sell, translate, or publish them elsewhere (including on social media or other
          websites) without our written permission.
        </li>
        <li>Sharing a link to this website or to our official YouTube and Instagram pages is always welcome.</li>
      </ul>

      <h2>3. Free ebooks and emails</h2>
      <p>
        Free ebooks are sent by email after you sign up and confirm your email address. Download links expire after 7
        days. By signing up you agree to receive the ebook and, if you ticked the box, occasional stories and tips. You
        can unsubscribe at any time.
      </p>

      <h2>4. Buying ebooks and printed books</h2>
      <ul>
        <li>
          Paid ebooks and printed books are sold by {COMPANY.legalName}. Prices are in Indian Rupees and include
          applicable GST; shipping charges for printed books are shown separately at checkout.
        </li>
        <li>
          Your order is confirmed when payment succeeds and you receive our confirmation email. If a printed book is out
          of stock or a price was shown in error, we will contact you and either fulfil the order at the correct price
          with your agreement or refund you in full.
        </li>
        <li>
          To get any ebook, free or paid, you first enter your email address. Free ebooks are sent to that inbox after
          you confirm it; paid ebooks are sent to the same inbox as soon as your payment succeeds.
        </li>
        <li>
          Ebooks are licensed for personal use only. Each purchase is for one family or one classroom; please don&apos;t
          share, resell or upload the file.
        </li>
        <li>
          Printed books are shipped to {STORE.shipsTo}. Delivery is covered by our{" "}
          <Link href="/shipping-delivery/">Shipping &amp; delivery policy</Link>, and returns by our{" "}
          <Link href="/refund-policy/">Refund &amp; cancellation policy</Link>.
        </li>
        <li>
          We will send you a tax invoice by email for every paid order.
        </li>
      </ul>

      <h2>5. Books on Amazon</h2>
      <p>
        Some printed books are also listed on Amazon.in, and we may link to those listings. Purchases made on Amazon are a
        contract between you and Amazon or its seller, under Amazon&apos;s terms, pricing, delivery and return policies.
        {STORE.amazonAffiliate
          ? " Some Amazon links are affiliate links: if you buy through them, we may earn a small commission at no extra cost to you."
          : ""}
      </p>

      <h2>6. Storytelling sessions</h2>
      <p>
        Session requests made through the website are confirmed by email or calendar invite. Prices, if any, are shared
        before confirmation. Cancellations and refunds follow our{" "}
        <Link href="/refund-policy/">Refund &amp; cancellation policy</Link>.
      </p>

      <h2>7. Payments and contributions</h2>
      <ul>
        <li>All payments on this website are processed securely by Razorpay and received by {COMPANY.legalName}.</li>
        <li>
          <strong>Supporter contributions are voluntary payments to {COMPANY.legalName}</strong> to support the creation
          of free stories. They are not charitable donations and are <strong>not eligible for tax deduction</strong>{" "}
          (for example under section 80G of the Income-tax Act). Contributions do not buy any product or service unless
          a reward is clearly stated at the time of payment.
        </li>
      </ul>

      <h2>8. Acceptable use</h2>
      <p>
        Do not misuse the website: no false sign-ups, spam, attempts to break or overload it, or uploading anything
        harmful. We may block access for anyone who does.
      </p>

      <h2>9. Links to other websites</h2>
      <p>
        We link to YouTube, Instagram, Facebook, Amazon and Razorpay. Those services have their own terms and privacy policies,
        and we are not responsible for them.
      </p>

      <h2>10. Disclaimer and limitation of liability</h2>
      <p>
        Stories and parenting tips are shared for general information and enjoyment, not as medical, psychological or
        professional advice. We try to keep the website available and accurate but cannot promise it will always be
        error-free. To the extent the law allows, our total liability for any claim relating to the website is limited
        to the amount you paid us in the 12 months before the claim.
      </p>

      <h2>11. Privacy</h2>
      <p>
        Our <Link href="/privacy-policy/">Privacy policy</Link> explains how we handle your personal data.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of India. Courts at {COMPANY.jurisdiction} have exclusive jurisdiction over
        any dispute.
      </p>

      <h2>13. Changes and contact</h2>
      <p>
        We may update these terms; the date at the top shows the latest version. Questions? Write to{" "}
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> or see <Link href="/contact/">Contact us</Link>.
      </p>
    </LegalPage>
  );
}
