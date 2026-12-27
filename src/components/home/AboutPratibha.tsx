"use client";

import { useLanguage } from "@/context/LanguageContext";
import { wa } from "@/lib/wa";

export default function AboutPratibha() {
  const { c } = useLanguage();
  return (
    <section id="about" className="mx-auto flex max-w-6xl flex-wrap items-center gap-11 px-5 py-[72px] md:px-6">
      <div className="relative mx-auto min-w-0 flex-[0_1_320px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/pratibha-portrait.webp" alt={c.hero.portraitAlt} width={320} height={320} className="block aspect-square w-full max-w-[320px] rounded-full border-8 border-white object-cover shadow-[0_14px_30px_rgb(23_64_42/0.16)]" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/kuckle/kuckle-hero.webp" alt="" className="absolute -bottom-1.5 -right-2.5 w-[110px] animate-float" />
      </div>
      <div className="min-w-0 flex-[1_1_440px]">
        <h2 className="text-4xl font-extrabold md:text-[40px]">{c.about.title}</h2>
        <p className="mb-5 mt-2 text-lg leading-relaxed">{c.about.body}</p>
        <div className="flex flex-wrap gap-2.5">
          <a href="#enquiry" className="btn btn-green">{c.about.book}</a>
          <a href="#enquiry" className="btn btn-white">{c.about.voice}</a>
          <a href={wa("Hello Pratibha!")} target="_blank" rel="noopener noreferrer" className="btn btn-white">{c.about.whatsapp}</a>
        </div>
        <p className="mt-4 text-[15px] text-muted">{c.about.list}</p>
      </div>
    </section>
  );
}
