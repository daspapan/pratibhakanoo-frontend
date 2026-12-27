"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import Reveal from "../Reveal";

export default function ClubPlans() {
  const { c } = useLanguage();
  return (
    <section id="club" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
      <h2 className="text-center text-4xl font-extrabold md:text-[44px]">{c.club.title}</h2>
      <p className="mx-auto mb-9 mt-1.5 max-w-xl text-center text-lg">{c.club.body}</p>
      <div className="grid gap-5 md:grid-cols-3">
        <Reveal className="lift flex flex-col gap-2.5 rounded-[28px] border-[3px] border-line bg-white p-6">
          <p className="font-display text-[22px] font-extrabold text-brand">{c.club.free.name}</p>
          <p className="font-display text-[44px] font-extrabold leading-none text-ink">₹0</p>
          <p className="text-muted">{c.club.free.note}</p>
          <Link href="/#stories" className="btn btn-soft mt-auto">{c.club.free.cta}</Link>
        </Reveal>
        <Reveal delay={100} className="lift flex flex-col gap-2.5 rounded-[28px] bg-yolk p-6 shadow-[0_8px_0_#E0A800]">
          <p className="font-display text-[22px] font-extrabold text-yolk-ink">{c.club.monthly.name}</p>
          <p className="font-display text-[44px] font-extrabold leading-none text-yolk-ink">
            ₹99<span className="text-lg">{c.club.perMonth}</span>
          </p>
          <p className="text-[#4A3A10]">{c.club.monthly.note}</p>
          <Link href="/club/?plan=monthly" className="btn mt-auto bg-ink text-white">{c.club.monthly.cta}</Link>
        </Reveal>
        <Reveal delay={200} className="lift flex flex-col gap-2.5 rounded-[28px] border-[3px] border-line bg-white p-6">
          <p className="font-display text-[22px] font-extrabold text-brand">{c.club.yearly.name}</p>
          <p className="font-display text-[44px] font-extrabold leading-none text-ink">
            ₹999<span className="text-lg">{c.club.perYear}</span>
          </p>
          <p className="text-muted">{c.club.yearly.note}</p>
          <Link href="/club/?plan=yearly" className="btn btn-soft mt-auto">{c.club.yearly.cta}</Link>
        </Reveal>
      </div>
    </section>
  );
}
