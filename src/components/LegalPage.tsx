import Link from "next/link";
import type { ReactNode } from "react";
import { COMPANY, LEGAL_LINKS } from "@/data/company";
import Footer from "./Footer";

interface LegalPageProps {
  title: string;
  /** One-line summary under the title */
  intro?: string;
  children: ReactNode;
}

/** Shared layout for the policy pages: simple header, readable text column, footer. */
export default function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <>
      <header className="border-b-[3px] border-line-sun bg-white">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center gap-2 no-underline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kuckle/kuckle-hero.webp" alt="" width={40} height={36} className="h-9 w-10 object-contain" />
            <span className="font-display text-lg font-extrabold leading-none text-ink">{COMPANY.brand}</span>
          </Link>
          <Link href="/" className="text-sm font-bold">
            ← Back to Story with Pratibha
          </Link>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-10">
        <h1 className="text-[32px] font-extrabold leading-tight md:text-4xl">{title}</h1>
        {intro && <p className="mt-2 text-lg text-ink-soft">{intro}</p>}
        <p className="mt-2 text-sm text-ink-soft">Last updated: {COMPANY.lastUpdated}</p>

        <article className="legal mt-8 rounded-[28px] border-[3px] border-line bg-white p-6 md:p-10">{children}</article>

        <nav aria-label="Policies" className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
      </main>

      <Footer navSpace={false} />
    </>
  );
}

/** "Story with Pratibha is managed by …" block reused on several pages. */
export function ManagedBy() {
  return (
    <p>
      <strong>{COMPANY.brand}</strong> (the website {COMPANY.website.replace("https://", "")}) is owned and
      managed by <strong>{COMPANY.legalName}</strong>, a private limited company registered in India
      (CIN {COMPANY.cin}), with its registered office at {COMPANY.registeredOffice}. In these pages,
      &ldquo;we&rdquo;, &ldquo;us&rdquo; and &ldquo;our&rdquo; mean {COMPANY.legalName}.
    </p>
  );
}
