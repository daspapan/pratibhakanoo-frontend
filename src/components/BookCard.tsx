"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import type { Book } from "@/data/books";
import { rupees } from "@/lib/shop";
import { wa } from "@/lib/wa";

/** One book on the shelf. Its button follows book.status (pre-order / order / notify). */
export default function BookCard({ book }: { book: Book }) {
  const { c, lang } = useLanguage();
  const { add } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  const title = lang === "hi" && book.titleHi ? book.titleHi : book.title;
  const blurb = lang === "hi" && book.blurbHi ? book.blurbHi : book.blurb;

  const look = {
    preorder: { badge: c.books.badgePre, badgeCls: "text-[#8A5A00]", cta: c.books.preorder, btn: "btn-yolk" },
    available: { badge: c.books.badgeNew, badgeCls: "text-brand", cta: c.books.available, btn: "btn-green" },
    coming: { badge: c.books.badgeSoon, badgeCls: "text-muted", cta: c.books.coming, btn: "btn-soft" },
  }[book.status];

  function onClick() {
    if (book.status === "coming") {
      window.open(wa(`Hello! Please tell me when "${book.title}" is available.`), "_blank", "noopener,noreferrer");
      return;
    }
    add(book.id);
    setAdded(true);
    setTimeout(() => router.push("/checkout/"), 450);
  }

  return (
    <article className="lift flex flex-col gap-2.5 rounded-[26px] bg-white p-4">
      <div className="flex aspect-[3/4] flex-col items-center justify-between overflow-hidden rounded-2xl p-4" style={{ background: book.coverBg }}>
        {book.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={book.cover} alt={`Cover of ${book.title}`} className="h-full w-full object-contain" />
        ) : (
          <>
            <p className="text-center font-display text-[26px] font-extrabold leading-tight" style={{ color: book.coverInk }}>{title}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={book.coverArt} alt="" className="w-[70%]" />
          </>
        )}
      </div>
      <span className={`self-start rounded-full bg-[#F4F1E6] px-2.5 py-1 text-xs font-extrabold ${look.badgeCls}`}>{look.badge}</span>
      <h3 className="text-[22px] font-extrabold leading-tight">{title}</h3>
      <p className="text-[15px] leading-relaxed text-muted">{blurb}</p>
      <p className="text-sm text-muted">
        {c.books.ages} {book.ages}
        {book.pages ? ` · ${book.pages} ${c.books.pages}` : ""}
        {book.status === "preorder" && book.shipsOn ? ` · ${c.books.ships} ${book.shipsOn}` : ""}
      </p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-1">
        {book.price > 0 && <span className="font-display text-3xl font-extrabold text-ink">{rupees(book.price)}</span>}
        <button type="button" onClick={onClick} className={`btn ${look.btn}`}>
          {added ? c.books.added : look.cta}
        </button>
      </div>
    </article>
  );
}
