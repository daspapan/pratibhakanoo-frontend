"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { BOOKS } from "@/data/books";
import BookCard from "../BookCard";
import { wa } from "@/lib/wa";

export default function Bookshelf({ heading = true }: { heading?: boolean }) {
  const { c } = useLanguage();
  return (
    <section id="books" className="border-y-[3px] border-line bg-leaf">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        {heading && (
          <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-4xl font-extrabold md:text-[44px]">{c.books.title}</h2>
              <p className="mt-1 text-lg">{c.books.body}</p>
            </div>
            <Link href="/#enquiry" className="font-extrabold">{c.books.bulk}</Link>
          </div>
        )}
        <div className="grid gap-5 [grid-template-columns:repeat(auto-fill,minmax(250px,1fr))]">
          {BOOKS.map((b) => (
            <BookCard key={b.id} book={b} />
          ))}
          {BOOKS.length < 3 && (
            <a
              href={wa("Hello! Please tell me when the next Kuckle book is out.")}
              target="_blank"
              rel="noopener noreferrer"
              className="lift flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-[26px] border-[3px] border-dashed border-kuckle bg-white/60 p-6 text-center text-ink no-underline"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/kuckle/kuckle-walk.webp" alt="" className="w-32 animate-bob" />
              <span className="font-display text-2xl font-extrabold">{c.books.moreTitle}</span>
              <span className="text-muted">{c.books.moreBody}</span>
              <span className="btn btn-soft">{c.books.coming}</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
