import type { Metadata } from "next";
import LegalPage, { ManagedBy } from "@/components/LegalPage";
import { COMPANY } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact us · Story with Pratibha",
  description: `Contact ${COMPANY.brand}, managed by ${COMPANY.legalName}.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  const tel = COMPANY.phone.replace(/\s/g, "");
  return (
    <LegalPage title="Contact us" intro="We'd love to hear from you: questions, feedback, session or workshop enquiries.">
      <ManagedBy />

      <h2>Get in touch</h2>
      <ul>
        <li>
          Email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
        </li>
        <li>
          Phone / WhatsApp: <a href={`tel:${tel}`}>{COMPANY.phone}</a>
        </li>
        <li>Hours: {COMPANY.supportHours}</li>
      </ul>
      <p>We usually reply within 2 working days.</p>

      <h2>Company details</h2>
      <ul>
        <li>Legal name: {COMPANY.legalName}</li>
        <li>Brand: {COMPANY.brand}</li>
        <li>CIN: {COMPANY.cin}</li>
        <li>GSTIN: {COMPANY.gstin}</li>
        <li>Registered office: {COMPANY.registeredOffice}</li>
      </ul>

      <h2>Grievance Officer</h2>
      <p>
        For complaints about payments, content or how we handle your personal data, contact our Grievance Officer:
      </p>
      <ul>
        <li>
          {COMPANY.grievanceOfficer.name}, {COMPANY.grievanceOfficer.designation}, {COMPANY.legalName}
        </li>
        <li>
          Email: <a href={`mailto:${COMPANY.grievanceOfficer.email}`}>{COMPANY.grievanceOfficer.email}</a>
        </li>
      </ul>
      <p>We acknowledge complaints within 48 hours and aim to resolve them within 30 days.</p>
    </LegalPage>
  );
}
