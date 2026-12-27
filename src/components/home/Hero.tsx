"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/** Rising bubbles, floating Kuckle, and a strip where Kuckle walks back and forth. */
export default function Hero() {
  const { c } = useLanguage();
  return (
    <section id="top" className="relative overflow-hidden bg-pond">
      {[
        "left-[8%] bottom-28 h-5 w-5",
        "left-[46%] bottom-36 h-3.5 w-3.5 [animation-delay:2s]",
        "right-[6%] bottom-44 h-4 w-4 [animation-delay:4s]",
      ].map((cls) => (
        <span key={cls} aria-hidden="true" className={`absolute animate-bubble rounded-full border-[3px] border-white ${cls}`} />
      ))}

      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-8 px-5 pb-10 pt-12 md:px-6 md:pt-14">
        <div className="min-w-0 flex-[1_1_460px]">
          <p className="inline-block rounded-full bg-white px-3.5 py-2 text-sm font-extrabold text-brand">{c.hero.badge}</p>
          <h1 className="mt-3 text-[42px] font-extrabold leading-[1.02] md:text-[62px]">{c.hero.title}</h1>
          <p className="mt-4 max-w-[520px] text-lg leading-relaxed md:text-[19px]">{c.hero.body}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/club/" className="btn btn-green text-[17px]">{c.hero.join}</Link>
            <Link href="/books/" className="btn btn-yolk text-[17px]">{c.hero.books}</Link>
          </div>
          <div className="mt-6 flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/pratibha-portrait.webp" alt={c.hero.portraitAlt} width={52} height={52} className="h-[52px] w-[52px] rounded-full border-[3px] border-white object-cover" />
            <p className="text-[15px] leading-snug">
              <strong className="text-ink">Pratibha Kanoo</strong>
              <br />
              {c.hero.by}
            </p>
          </div>
        </div>
        <div className="flex min-w-0 flex-[1_1_360px] justify-center">
          <div className="flex aspect-square w-full max-w-[440px] items-center justify-center rounded-full border-8 border-white bg-pond-deep">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kuckle/kuckle-hero.webp" alt={c.hero.kuckleAlt} width={640} height={585} className="w-[82%] animate-float" />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative h-24 border-t-4 border-dashed border-white bg-pond-deep [--walk-distance:calc(100vw-180px)]">
        <div className="absolute bottom-1.5 left-6 w-[120px] animate-walk">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kuckle/kuckle-walk.webp" alt="" width={120} height={89} className="block w-[120px] animate-bob" />
        </div>
      </div>
    </section>
  );
}
