import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ClubJoin from "@/components/ClubJoin";

export const metadata: Metadata = {
  title: "Join the Bedtime Story Club · Story with Pratibha",
  description: "4 new voiced bedtime stories a month on WhatsApp, in English and Hindi. ₹99 a month, founding members pay ₹49 for the first month. Cancel anytime.",
  alternates: { canonical: "/club/" },
};

export default function ClubPage() {
  return (
    <PageShell bg="bg-pond">
      <ClubJoin />
    </PageShell>
  );
}
