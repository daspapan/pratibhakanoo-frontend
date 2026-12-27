"use client";

import { useLanguage } from "@/context/LanguageContext";
import { TESTIMONIALS } from "@/data/social";
import { wa } from "@/lib/wa";
import Reveal from "../Reveal";

const Star = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
    <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.8z" fill="#F2A900" />
  </svg>
);
const TINTS = ["bg-leaf-mid", "bg-sun", "bg-pond"];

/** Shows real parent feedback from data/social.ts. While empty, invites the first families to share. */
export default function Testimonials() {
  const { c } = useLanguage();
  return (
    <section id="love" className="border-y-[3px] border-line-sun bg-cream-dark">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        <div className="mb-7 flex flex-wrap items-center gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kuckle/kuckle-happy.webp" alt="" width={92} height={104} className="w-[92px] animate-float" />
          <div className="flex-[1_1_300px]">
            <h2 className="text-4xl font-extrabold md:text-[44px]">{c.love.title}</h2>
            <p className="mt-1 text-lg text-[#4A3A10]">{c.love.body}</p>
          </div>
          <a href={wa(c.love.shareText)} target="_blank" rel="noopener noreferrer" className="btn bg-ink text-white">{c.love.share}</a>
        </div>

        {TESTIMONIALS.length === 0 ? (
          <p className="max-w-2xl rounded-[26px] bg-white p-6 text-lg leading-relaxed">{c.love.empty}</p>
        ) : (
          <div className="grid gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name + i} delay={i * 100}>
                <figure className="lift flex h-full flex-col gap-3.5 rounded-[26px] bg-white p-6">
                  <div className="flex gap-1" role="img" aria-label="5 out of 5 stars">
                    <Star /><Star /><Star /><Star /><Star />
                  </div>
                  <blockquote className="text-[17px] leading-relaxed">{t.quote}</blockquote>
                  <figcaption className="mt-auto flex items-center gap-3">
                    <span className={`flex h-11 w-11 items-center justify-center rounded-full font-extrabold text-ink ${TINTS[i % 3]}`}>{t.name.charAt(0)}</span>
                    <span className="text-sm"><strong className="text-ink">{t.name}</strong><br /><span className="text-muted">{t.detail}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
