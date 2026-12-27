"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { CloseIcon, MenuIcon } from "./Icons";

const BasketIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 9h14l-1.5 10.5a2 2 0 0 1-2 1.5h-7a2 2 0 0 1-2-1.5L5 9Z" />
    <path d="M9 9V7a3 3 0 0 1 6 0v2" />
  </svg>
);

export default function SiteHeader() {
  const { c, lang, setLang } = useLanguage();
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/#club", label: c.nav.club },
    { href: "/books/", label: c.nav.books },
    { href: "/#videos", label: c.nav.videos },
    { href: "/#stories", label: c.nav.stories },
    { href: "/#about", label: c.nav.sessions },
    { href: "/track/", label: c.nav.orders },
  ];

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-line-sun bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 md:px-6">
        <Link href="/" className="group flex items-center gap-2.5 no-underline" onClick={() => setOpen(false)}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kuckle/kuckle-hero.webp" alt="" width={46} height={42} className="h-[42px] w-[46px] object-contain group-hover:animate-wiggle" />
          <span className="font-display text-xl font-extrabold leading-none text-ink md:text-2xl">Story with Pratibha</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 text-[15px] font-extrabold lg:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full px-3 py-2 text-ink no-underline hover:bg-leaf">
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="min-h-11 rounded-full border-2 border-line px-3 text-sm font-extrabold text-ink"
            aria-label={lang === "en" ? "हिंदी में देखें" : "View in English"}
          >
            {lang === "en" ? "हिं" : "EN"}
          </button>
          <Link href="/checkout/" aria-label={`${c.nav.cart} (${count})`} className="relative flex h-11 w-11 items-center justify-center rounded-full border-2 border-line text-ink no-underline">
            <BasketIcon />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 animate-pop-in items-center justify-center rounded-full bg-yolk px-1 text-xs font-extrabold text-yolk-ink">{count}</span>
            )}
          </Link>
          <Link href="/club/" className="btn btn-green hidden sm:inline-flex">
            {c.nav.join}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-line text-ink lg:hidden"
          >
            {open ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="border-t-2 border-line-sun bg-white px-4 pb-4 lg:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block border-b border-line py-3 text-lg font-extrabold text-ink no-underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/club/" onClick={() => setOpen(false)} className="btn btn-green mt-4 w-full">
            {c.nav.join}
          </Link>
        </nav>
      )}
    </header>
  );
}
