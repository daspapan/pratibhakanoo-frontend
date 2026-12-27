import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TrackOrder from "@/components/TrackOrder";

export const metadata: Metadata = {
  title: "Track your order · Story with Pratibha",
  description: "See where your Kuckle book is: pre-ordered, printed, shipped or delivered.",
  alternates: { canonical: "/track/" },
};

export default function TrackPage() {
  return (
    <PageShell>
      <TrackOrder />
    </PageShell>
  );
}
