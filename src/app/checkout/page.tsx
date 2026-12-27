import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Checkout from "@/components/Checkout";

export const metadata: Metadata = {
  title: "Checkout · Story with Pratibha",
  robots: { index: false, follow: false },
  alternates: { canonical: "/checkout/" },
};

export default function CheckoutPage() {
  return (
    <PageShell>
      <Checkout />
    </PageShell>
  );
}
