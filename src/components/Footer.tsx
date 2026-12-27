"use client";

import Link from "next/link";
import { COMPANY, LEGAL_LINKS } from "@/data/company";
import { SOCIAL_LINKS } from "@/data/stories";
import { useLanguage } from "@/context/LanguageContext";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./Icons";

const SOCIALS = [
  { href: SOCIAL_LINKS.youtube, label: "YouTube", Icon: YouTubeIcon },
  { href: SOCIAL_LINKS.instagramKids, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FacebookIcon },
];

/** navSpace is kept for older pages; the new design has no bottom bar to clear. */
export default function Footer(_props: { navSpace?: boolean }) {
  const { c } = useLanguage();
  return (
    <footer className="mt-auto bg-ink text-[#CDE5D4]">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-[1.4fr_1fr_1fr] md:px-6">
        <div>
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kuckle/kuckle-walk.webp" alt="" width={64} height={48} className="h-12 w-16 object-contain" />
            <span className="font-display text-2xl font-extrabold text-white">Story with Pratibha</span>
          </div>
          <div className="mt-4 flex gap-2">
            {SOCIALS.map(({ href, label, Icon }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-white hover:bg-white/20">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
        <nav aria-label="Shop" className="flex flex-col gap-2 text-sm font-bold">
          <Link href="/club/" className="text-white">{c.footer.club}</Link>
          <Link href="/books/" className="text-white">{c.footer.books}</Link>
          <Link href="/track/" className="text-white">{c.footer.orders}</Link>
          <Link href="/#enquiry" className="text-white">Contact</Link>
        </nav>
        <nav aria-label="Policies" className="flex flex-col gap-2 text-sm font-bold">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-white">{l.label}</Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs leading-relaxed md:px-6">
          © {new Date().getFullYear()} {COMPANY.legalName} · CIN {COMPANY.cin} · GSTIN {COMPANY.gstin} · {COMPANY.brand} is managed by{" "}
          <a href={COMPANY.companyWebsite} target="_blank" rel="noopener noreferrer" className="font-bold text-white">{COMPANY.legalName}</a>
        </p>
      </div>
    </footer>
  );
}
