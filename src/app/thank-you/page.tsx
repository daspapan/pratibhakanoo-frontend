import type { Metadata } from "next";
import ThankYou from "@/components/ThankYou";

export const metadata: Metadata = {
  title: "Thank you",
  description: "Thank you from Story with Pratibha.",
  alternates: { canonical: "/thank-you/" },
  // A post-signup page has no value in search results.
  robots: { index: false, follow: true },
};

export default function ThankYouPage() {
  return <ThankYou />;
}
