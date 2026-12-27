"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { usePlayer } from "@/context/PlayerContext";
import { CATEGORIES, CHANNEL_URL, STORIES } from "@/data/stories";
import type { CategoryId } from "@/types";
import { wa } from "@/lib/wa";
import { PlayIcon } from "../Icons";
import SmartImage from "../SmartImage";

const TINT: Record<CategoryId, string> = {
  bedtime: "bg-pond",
  rhymes: "bg-sun",
  moral: "bg-leaf-mid",
  moms: "bg-peach",
  tips: "bg-cream-dark",
};

/** Free stories (newest first) with category chips, plus the "7 free stories on WhatsApp" strip. */
export default function StoriesShelf() {
  const { t, c } = useLanguage();
  const { play } = usePlayer();
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [showAll, setShowAll] = useState(false);

  const list = useMemo(
    () => [...STORIES].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).filter((s) => cat === "all" || s.category === cat),
    [cat]
  );
  const shown = showAll ? list : list.slice(0, 6);

  return (
    <section id="stories" className="border-t-[3px] border-pond-deep bg-pond">
      <div className="mx-auto max-w-6xl px-5 py-16 md:px-6">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-4xl font-extrabold">{c.free.title}</h2>
          <a href={CHANNEL_URL} target="_blank" rel="noopener noreferrer" className="font-extrabold">{t.stories.seeAll} →</a>
        </div>

        <div className="no-scrollbar -mx-1 mb-6 flex gap-2 overflow-x-auto px-1 pb-1" role="group" aria-label="Story shelves">
          {(["all", ...CATEGORIES.map((x) => x.id)] as const).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setCat(id)}
              aria-pressed={cat === id}
              className={`min-h-11 flex-none rounded-full px-4 text-[15px] font-extrabold ${cat === id ? "bg-ink text-white" : "bg-white text-ink"}`}
            >
              {t.categories[id]}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="rounded-3xl bg-white p-6 font-bold">{t.stories.empty}</p>
        ) : (
          <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(230px,1fr))]">
            {shown.map((s) => (
              <article key={s.id} className="lift flex flex-col rounded-3xl bg-white p-4">
                <div className={`relative aspect-video overflow-hidden rounded-2xl ${TINT[s.category]}`}>
                  {s.thumbnail && <SmartImage src={s.thumbnail} alt="" fill sizes="(max-width: 768px) 100vw, 300px" className="object-cover" fallbackClassName={TINT[s.category]} />}
                </div>
                <p className="mt-3 text-xs font-extrabold uppercase tracking-wide text-brand">{s.kicker}</p>
                <h3 className="mt-1 text-xl font-extrabold leading-tight">{s.title}</h3>
                <p className="mb-3 mt-1 text-sm text-muted">
                  {t.categories[s.category]} · {s.language}
                  {s.durationMin ? ` · ${s.durationMin} ${t.stories.min}` : ""}
                </p>
                <button type="button" onClick={() => play(s)} className="btn mt-auto min-h-11 self-start bg-ink px-4 text-white">
                  <PlayIcon size={14} /> {t.stories.play}
                </button>
              </article>
            ))}
          </div>
        )}
        {!showAll && list.length > 6 && (
          <div className="mt-6 text-center">
            <button type="button" onClick={() => setShowAll(true)} className="btn btn-white">+ {list.length - 6}</button>
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center gap-4 rounded-[28px] bg-ink p-6 text-white">
          <p className="flex-[1_1_300px] font-display text-[26px] font-extrabold leading-tight text-white">{c.free.cta}</p>
          <a href={wa(c.free.waText)} target="_blank" rel="noopener noreferrer" className="btn btn-yolk">{c.free.button}</a>
          <p className="basis-full text-sm text-[#CDE5D4]">{c.free.consent}</p>
        </div>
      </div>
    </section>
  );
}
