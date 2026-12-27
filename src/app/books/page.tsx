import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import Bookshelf from "@/components/home/Bookshelf";

export const metadata: Metadata = {
  title: "Books · 30 Kuckle Rhymes and more · Story with Pratibha",
  description: "Signed Kuckle picture books for toddlers by Pratibha Kanoo. Pre-order 30 Kuckle Rhymes, ₹250, free shipping above ₹499, bulk prices for schools.",
  alternates: { canonical: "/books/" },
};

export default function BooksPage() {
  return (
    <PageShell bg="bg-leaf">
      <Bookshelf />
    </PageShell>
  );
}
