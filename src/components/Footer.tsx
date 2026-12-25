"use client";

import Link from "next/link";
import { COMPANY, LEGAL_LINKS } from "@/data/company";
import { SOCIAL_LINKS } from "@/data/stories";
import { FacebookIcon, InstagramIcon, YouTubeIcon } from "./Icons";

const SOCIALS = [
  { href: SOCIAL_LINKS.youtube, label: "YouTube", Icon: YouTubeIcon },
  { href: SOCIAL_LINKS.instagramKids, label: "Instagram", Icon: InstagramIcon },
  { href: SOCIAL_LINKS.facebook, label: "Facebook", Icon: FacebookIcon },
];

export default function Footer({ navSpace = true }: { navSpace?: boolean }) {
  return (
    <footer
      className={`mx-auto flex max-w-5xl flex-col items-center gap-3 px-5 pt-4 text-center md:pb-10 ${navSpace ? "pb-48" : "pb-10"}`}
    >
      <div className="flex gap-3">
        {SOCIALS.map(({ href, label, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-ink transition-transform hover:-translate-y-1 hover:animate-wiggle"
          >
            <Icon size={22} />
          </a>
        ))}
      </div>
      <nav aria-label="Policies" className="flex flex-wrap justify-center gap-x-4 gap-y-1 pt-2 text-sm font-semibold">
        {LEGAL_LINKS.map((l) => (
          <Link key={l.href} href={l.href} className="text-ink-soft hover:text-ink">
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="max-w-xl text-xs leading-relaxed text-ink-soft">
        {COMPANY.brand} is managed by{" "}
        <a href={COMPANY.companyWebsite} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink-soft">
          {COMPANY.legalName}
        </a>{" "}
        · CIN {COMPANY.cin} · GSTIN {COMPANY.gstin}
      </p>
      <span className="text-sm text-ink-soft">
        © {new Date().getFullYear()} {COMPANY.legalName}. All rights reserved.
      </span>
    </footer>
  );
}
