"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { useLanguage } from "@/context/LanguageContext";
import {
  THANK_YOU_COPY,
  THANK_YOU_LINKS,
  THANK_YOU_TYPES,
  THANK_YOU_UI,
  type ThankYouType,
} from "@/data/thankyou";
import { BookIcon, HeartIcon, InstagramIcon, YouTubeIcon } from "./Icons";
import Footer from "./Footer";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 event if analytics is loaded. Silently does nothing otherwise. */
function track(action: string, type: ThankYouType) {
  if (typeof window.gtag === "function") {
    window.gtag("event", "thank_you_click", { link_type: action, page_type: type });
  }
}

const StarIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" />
  </svg>
);

type CardKey = "instagram" | "review" | "support";

interface SmallCardProps {
  href: string;
  icon: ReactNode;
  iconClass: string;
  title: string;
  body: string;
  cta: string;
  onClick: () => void;
  /** Span both columns on desktop (used for the last, odd card). */
  wide?: boolean;
}

function SmallCard({ href, icon, iconClass, title, body, cta, onClick, wide }: SmallCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`group flex items-start gap-4 rounded-[20px] border border-line bg-white p-5 no-underline transition hover:-translate-y-0.5 hover:shadow-md ${wide ? "md:col-span-2" : ""}`}
    >
      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${iconClass}`}>{icon}</span>
      <span className="flex-1">
        <span className="block font-extrabold text-ink">{title}</span>
        <span className="mt-1 block text-sm text-ink-soft">{body}</span>
        <span className="mt-2 inline-block text-sm font-bold text-brand group-hover:underline">{cta} →</span>
      </span>
    </a>
  );
}

export default function ThankYou() {
  const { lang, setLang } = useLanguage();
  const [type, setType] = useState<ThankYouType>("free");

  // Static export: read ?type= on the client. Unknown values fall back to "free".
  useEffect(() => {
    const raw = new URLSearchParams(window.location.search).get("type");
    if (raw && (THANK_YOU_TYPES as string[]).includes(raw)) setType(raw as ThankYouType);
  }, []);

  const copy = THANK_YOU_COPY[lang][type];
  const ui = THANK_YOU_UI[lang];
  const L = THANK_YOU_LINKS;

  // Paying customers have something to review, so the Google card moves up for them.
  const order: CardKey[] =
    type === "ebook" || type === "book" ? ["review", "instagram", "support"] : ["instagram", "review", "support"];

  const cards: Record<CardKey, ReactNode> = {
    instagram: L.instagram ? (
      <SmallCard
        key="instagram"
        href={L.instagram}
        icon={<InstagramIcon size={22} />}
        iconClass="bg-rose text-rose-ink"
        title={ui.igTitle}
        body={ui.igBody}
        cta={ui.igCta}
        onClick={() => track("instagram", type)}
      />
    ) : null,
    review: L.googleReview ? (
      <SmallCard
        key="review"
        href={L.googleReview}
        icon={<StarIcon size={22} />}
        iconClass="bg-sun text-sun-ink"
        title={ui.reviewTitle}
        body={ui.reviewBody}
        cta={ui.reviewCta}
        onClick={() => track("google_review", type)}
      />
    ) : null,
    // Never ask someone who just contributed to contribute again.
    support:
      L.support && type !== "support" ? (
        <SmallCard
          key="support"
          href={L.support}
          icon={<HeartIcon size={22} />}
          iconClass="bg-mint text-mint-ink"
          title={ui.supportTitle}
          body={ui.supportBody}
          cta={ui.supportCta}
          onClick={() => track("support", type)}
          wide
        />
      ) : null,
  };

  return (
    <>
      <header className="border-b border-cream-dark bg-cream">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-5 py-3">
          <Link href="/" className="flex items-center gap-2 no-underline">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand text-white">
              <BookIcon size={20} />
            </span>
            <span className="text-lg font-extrabold leading-none text-ink">Story with Pratibha</span>
          </Link>
          <button
            type="button"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            className="rounded-full border border-line bg-white px-3 py-1 text-sm font-bold text-ink"
            aria-label="Switch language"
          >
            {lang === "en" ? "हिंदी" : "English"}
          </button>
        </div>
      </header>

      <main className="relative mx-auto max-w-3xl overflow-hidden px-5 pb-14 pt-10">
        {/* soft decorative blobs */}
        <span aria-hidden className="pointer-events-none absolute -left-10 top-6 h-32 w-32 animate-float rounded-full bg-sun/50 blur-2xl" />
        <span aria-hidden className="pointer-events-none absolute -right-8 top-40 h-28 w-28 animate-drift rounded-full bg-sky/50 blur-2xl" />

        <section className="relative animate-pop-in text-center">
          <span className="relative mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-mint text-mint-ink">
            <span aria-hidden className="absolute inset-0 animate-pulse-ring rounded-full bg-mint" />
            <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="relative">
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
          <h1 className="mt-5 text-[30px] font-extrabold leading-tight md:text-4xl">{copy.title}</h1>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">{copy.body}</p>
        </section>

        {copy.steps.length > 0 && (
          <section className="relative mt-8 rounded-[24px] bg-white p-6 md:p-8">
            <h2 className="text-sm font-extrabold uppercase tracking-wide text-clay">{ui.whatNext}</h2>
            <ol className="mt-4 space-y-3">
              {copy.steps.map((s, i) => (
                <li key={s} className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cream-dark text-sm font-extrabold text-ink">
                    {i + 1}
                  </span>
                  <span className="pt-0.5 text-ink">{s}</span>
                </li>
              ))}
            </ol>
          </section>
        )}

        <h2 className="relative mt-10 text-center text-xl font-extrabold">{ui.meanwhile}</h2>

        {/* The one big ask: YouTube */}
        <a
          href={L.youtubeSubscribe}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("youtube", type)}
          className="group relative mt-5 flex flex-col items-center gap-4 rounded-[28px] bg-ink p-7 text-center text-white no-underline shadow-lg transition hover:-translate-y-1 md:flex-row md:text-left"
        >
          <span className="flex h-16 w-16 shrink-0 animate-wiggle items-center justify-center rounded-2xl bg-[#ff0033] text-white">
            <YouTubeIcon size={34} />
          </span>
          <span className="flex-1">
            <span className="block text-xl font-extrabold">{ui.ytTitle}</span>
            <span className="mt-1 block text-white/80">{ui.ytBody}</span>
          </span>
          <span className="rounded-full bg-brand px-6 py-3 font-extrabold text-white transition group-hover:bg-white group-hover:text-brand">
            {ui.ytCta}
          </span>
        </a>

        <div className="relative mt-4 grid gap-4 md:grid-cols-2">{order.map((k) => cards[k])}</div>

        <p className="relative mt-10 text-center">
          <Link href="/" className="font-bold">
            ← {ui.home}
          </Link>
        </p>
      </main>

      <Footer navSpace={false} />
    </>
  );
}
