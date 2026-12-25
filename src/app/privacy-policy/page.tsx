import type { Metadata } from "next";
import LegalPage, { ManagedBy } from "@/components/LegalPage";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Privacy policy · Story with Pratibha",
  description: `How ${COMPANY.legalName} collects, uses and protects your personal data on ${COMPANY.brand}.`,
  alternates: { canonical: "/privacy-policy/" },
};

export default function PrivacyPage() {
  const mail = <a href={`mailto:${COMPANY.grievanceOfficer.email}`}>{COMPANY.grievanceOfficer.email}</a>;
  return (
    <LegalPage
      title="Privacy policy"
      intro="We collect as little as possible, use it only for what you asked for, and never sell it."
    >
      <ManagedBy />
      <p>
        {COMPANY.legalName} is the data fiduciary for personal data collected on this website. This policy follows
        India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.
      </p>

      <h2>1. What we collect</h2>
      <ul>
        <li>
          <strong>Ebook and newsletter sign-ups:</strong> your name (optional) and email address, plus a record of your
          consent (what you agreed to and when).
        </li>
        <li>
          <strong>Enquiries:</strong> your name, email, phone number (if given), school or organisation (if given), the
          topic you choose and your message. We use these only to reply to you.
        </li>
        <li>
          <strong>Payments and contributions:</strong> your name, email, phone number (if given), amount and payment
          reference. Card, UPI and bank details are entered on Razorpay&apos;s secure page; we never see or store them.
        </li>
        <li>
          <strong>Printed book orders:</strong> your name, delivery address with PIN code, phone number and email, so we
          can ship the book, send tracking updates and issue a GST invoice.
        </li>
        <li>
          <strong>Messages you send us</strong> by email, phone or WhatsApp.
        </li>
        <li>
          <strong>Usage data:</strong> pages visited, device and browser type, and approximate location, collected
          through Google Analytics using cookies.
        </li>
      </ul>
      <p>
        <strong>Children:</strong> this website is meant for parents, caregivers, teachers and organisers aged 18 or
        over. Our forms are for adults only and we do not knowingly collect personal data from children. If you believe
        a child has given us their details, write to {mail} and we will delete them.
      </p>

      <h2>2. Why we use it</h2>
      <ul>
        <li>To send you the ebook or newsletter you asked for (based on your consent).</li>
        <li>To confirm and run a session you booked.</li>
        <li>To deliver ebooks and printed books you ordered, and handle returns.</li>
        <li>To process payments, send receipts and keep accounts required by tax law.</li>
        <li>To reply to your messages and complaints.</li>
        <li>To understand how the site is used and improve it.</li>
      </ul>
      <p>
        We send occasional stories and tips (at most twice a month) only if you agreed to receive them. Every email has
        an unsubscribe link. We never sell, rent or trade your personal data.
      </p>

      <h2>3. Who we share it with</h2>
      <p>Only with service providers that help us run the website, under their own security and privacy terms:</p>
      <ul>
        <li>Amazon Web Services (hosting, email delivery and secure storage, in the Mumbai region).</li>
        <li>Razorpay Software Private Limited (payment processing).</li>
        <li>Our courier and shipping partners (only your name, address and phone, to deliver printed books).</li>
        <li>Google (Google Analytics; Google Sheets and Gmail, where enquiry form messages are saved and sent to us).</li>
        <li>Cloudflare (Turnstile, which checks that the enquiry form is sent by a person and not a bot).</li>
      </ul>
      <p>We may also share data when the law requires it, for example with tax or law enforcement authorities.</p>

      <h2>4. How long we keep it</h2>
      <ul>
        <li>Unconfirmed sign-ups: deleted automatically after 48 hours.</li>
        <li>Newsletter subscribers: until you unsubscribe, then only your email is kept on a &ldquo;do not email&rdquo; list.</li>
        <li>Enquiries: up to 12 months after our last reply.</li>
        <li>Delivery addresses: up to 12 months after delivery, unless kept longer as part of an invoice.</li>
        <li>Payment records: 8 years, as required by Indian tax and company law.</li>
        <li>Analytics data: 14 months.</li>
      </ul>

      <h2>5. How we protect it</h2>
      <p>
        Data is encrypted in transit (HTTPS) and at rest, stored in private systems, and accessible only to the people
        who run this website. Ebook files are delivered through private, time-limited links.
      </p>

      <h2>6. Your rights</h2>
      <p>You can, at any time:</p>
      <ul>
        <li>ask what personal data we hold about you and get a summary of it;</li>
        <li>ask us to correct, update or delete it;</li>
        <li>withdraw your consent (for example, unsubscribe from emails);</li>
        <li>nominate someone to exercise these rights for you;</li>
        <li>complain to our Grievance Officer, and if you are not satisfied, to the Data Protection Board of India.</li>
      </ul>
      <p>
        Write to {mail}. We will reply within 30 days. Withdrawing consent does not affect anything we did before you
        withdrew it.
      </p>

      <h2>7. Amazon</h2>
      <p>
        If you follow a link to Amazon.in and buy there, Amazon collects and uses your data under its own privacy notice.
        We don&apos;t receive your Amazon account, address or payment details.
      </p>

      <h2>8. Cookies</h2>
      <p>
        We use cookies only for Google Analytics, to count visits and see which pages are useful. You can block or delete
        cookies in your browser settings; the website will still work.
      </p>

      <h2>9. Grievance Officer</h2>
      <p>
        {COMPANY.grievanceOfficer.name}, {COMPANY.grievanceOfficer.designation}, {COMPANY.legalName},{" "}
        {COMPANY.registeredOffice}. Email: {mail}.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        If we change this policy, we will update the date at the top. For important changes we will also tell
        subscribers by email.
      </p>
    </LegalPage>
  );
}
