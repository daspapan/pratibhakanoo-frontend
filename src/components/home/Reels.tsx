"use client";

import { useLanguage } from "@/context/LanguageContext";
import { REELS, type Platform } from "@/data/social";
import { SOCIAL_LINKS } from "@/data/stories";

const TAG: Record<Platform, { label: string; cls: string; bg: string }> = {
  instagram: { label: "Instagram Reel", cls: "text-[#8A1F4E]", bg: "bg-sun" },
  youtube: { label: "YouTube Short", cls: "text-[#9A2418]", bg: "bg-leaf-mid" },
  facebook: { label: "Facebook", cls: "text-[#1D4C9A]", bg: "bg-pond" },
};

export default function Reels() {
  const { c } = useLanguage();
  return (
    <section id="videos" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-4xl font-extrabold md:text-[44px]">{c.reels.title}</h2>
          <p className="mt-1 text-lg">{c.reels.body}</p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <a href={SOCIAL_LINKS.instagramKids} target="_blank" rel="noopener noreferrer" className="btn btn-white min-h-11 text-[#8A1F4E]">Instagram</a>
          <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" className="btn btn-white min-h-11 text-[#9A2418]">YouTube</a>
          <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-white min-h-11 text-[#1D4C9A]">Facebook</a>
        </div>
      </div>
      <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(190px,1fr))]">
        {REELS.map((r, i) => {
          const tag = TAG[r.platform];
          return (
            <a key={r.id} href={r.url} target="_blank" rel="noopener noreferrer" className="lift block rounded-[22px] bg-white p-2.5 text-ink no-underline">
              <div className={`relative flex aspect-[9/14] items-center justify-center overflow-hidden rounded-2xl ${tag.bg}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={r.thumbnail ?? (i % 2 ? "/images/kuckle/kuckle-hero.webp" : "/images/kuckle/kuckle-walk.webp")}
                  alt=""
                  className={r.thumbnail ? "absolute inset-0 h-full w-full object-cover" : "w-[78%]"}
                />
                <span className={`absolute left-2.5 top-2.5 rounded-full bg-white px-2.5 py-1 text-xs font-extrabold ${tag.cls}`}>{tag.label}</span>
                <span className="absolute flex h-14 w-14 items-center justify-center rounded-full bg-ink/85" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20"><path d="M6 4 L16 10 L6 16 Z" fill="#fff" /></svg>
                </span>
              </div>
              <p className="mx-1.5 mb-1 mt-2.5 font-extrabold">{r.title}</p>
              <p className="sr-only">{c.reels.watch} on {tag.label}</p>
            </a>
          );
        })}
      </div>
    </section>
  );
}
