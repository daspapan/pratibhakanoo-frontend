"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { FOUNDING_OFFER, PLANS } from "@/data/club";
import { createSubscription, payWithRazorpay, rupees, shopEnabled } from "@/lib/shop";
import { wa } from "@/lib/wa";
import { Steps } from "./PageShell";

type PaidPlan = "monthly" | "yearly";

/** Plan → your child → pay (Razorpay subscription, UPI AutoPay) → welcome. */
export default function ClubJoin() {
  const { c, t } = useLanguage();
  const [step, setStep] = useState(0);
  const [plan, setPlan] = useState<PaidPlan>("monthly");
  const [childAge, setChildAge] = useState("2");
  const [language, setLanguage] = useState("English");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  // /club/?plan=yearly preselects a plan (links from the home page).
  useEffect(() => {
    const p = new URLSearchParams(window.location.search).get("plan");
    if (p === "monthly" || p === "yearly") setPlan(p);
  }, []);

  const chosen = PLANS.find((p) => p.id === plan)!;
  const firstPayment = plan === "monthly" && FOUNDING_OFFER && chosen.firstPrice ? chosen.firstPrice : chosen.price;

  async function pay(e: FormEvent) {
    e.preventDefault();
    if (!shopEnabled) return;
    setBusy(true);
    setError(false);
    try {
      const sub = await createSubscription(plan, { name, email, phone }, childAge, language);
      const r = await payWithRazorpay({ key: sub.keyId, subscription_id: sub.subscriptionId, description: `Story Club · ${plan}`, prefill: { name, email, contact: phone } });
      if (r === "paid") setStep(3);
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  const planCard = (id: PaidPlan, title: string, price: string, note: string) => (
    <label
      key={id}
      className={`lift flex cursor-pointer flex-col gap-2 rounded-[28px] border-[3px] p-6 ${plan === id ? "border-brand bg-white shadow-[0_6px_0_var(--color-brand)]" : "border-line bg-white"}`}
    >
      <span className="flex items-center justify-between">
        <span className="font-display text-[22px] font-extrabold text-brand">{title}</span>
        <input type="radio" name="plan" value={id} checked={plan === id} onChange={() => setPlan(id)} className="h-6 w-6 accent-brand" />
      </span>
      <span className="font-display text-[40px] font-extrabold leading-none text-ink">{price}</span>
      <span className="text-muted">{note}</span>
    </label>
  );

  if (step === 3) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 text-center md:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/kuckle/kuckle-hero.webp" alt="" className="mx-auto w-48 animate-float" />
        <h1 className="mt-4 text-4xl font-extrabold">{c.join.welcomeTitle}</h1>
        <p className="mt-3 text-lg">{c.join.welcomeBody}</p>
        <Link href="/#stories" className="btn btn-green mt-6">{c.checkout.keep}</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 md:px-6">
      <h1 className="mb-4 text-4xl font-extrabold md:text-5xl">{c.join.title}</h1>
      <Steps steps={c.join.steps} current={step} />

      {step === 0 && (
        <section>
          <h2 className="mb-4 text-2xl font-extrabold">{c.join.choose}</h2>
          <div className="grid gap-5 md:grid-cols-2" role="radiogroup">
            {planCard("monthly", c.club.monthly.name, `₹99${c.club.perMonth}`, c.club.monthly.note)}
            {planCard("yearly", c.club.yearly.name, `₹999${c.club.perYear}`, c.club.yearly.note)}
          </div>
          <button type="button" onClick={() => setStep(1)} className="btn btn-green mt-6">{c.join.next}</button>
        </section>
      )}

      {step >= 1 && (
        <form onSubmit={step === 1 ? (e) => { e.preventDefault(); setStep(2); } : pay} className="flex flex-col gap-5 rounded-[28px] bg-white p-6">
          <h2 className="text-2xl font-extrabold">{c.join.child}</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="field-label">
              {c.join.childAge}
              <select className="field" value={childAge} onChange={(e) => setChildAge(e.target.value)}>
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((a) => <option key={a} value={a}>{a}</option>)}
              </select>
            </label>
            <fieldset className="field-label">
              <legend className="mb-1.5">{c.join.lang}</legend>
              <div className="flex flex-wrap gap-2">
                {["English", "हिंदी", c.join.both].map((l) => (
                  <label key={l} className={`flex min-h-12 cursor-pointer items-center rounded-xl border-2 px-4 font-extrabold ${language === l ? "border-brand bg-leaf text-brand" : "border-line"}`}>
                    <input type="radio" name="lang" className="sr-only" checked={language === l} onChange={() => setLanguage(l)} />
                    {l}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="field-label">{c.join.parent}<input required className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="field-label">{c.join.whatsapp}<input required type="tel" inputMode="tel" pattern="[0-9+ ]{10,15}" className="field" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
            <label className="field-label sm:col-span-2">{c.join.email}<input required type="email" className="field" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          </div>
          <label className="flex items-start gap-3 text-sm leading-snug">
            <input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-brand" />
            <span>{c.join.consent} (<Link href="/privacy-policy/">{t.enquiry.privacy}</Link>)</span>
          </label>

          {step === 2 && (
            <div className="rounded-2xl bg-cream-dark p-4">
              <p className="font-display text-2xl font-extrabold text-ink">
                {plan === "monthly" ? c.club.monthly.name : c.club.yearly.name} · {rupees(firstPayment)}
              </p>
              <p className="mt-1 text-sm text-yolk-ink">{c.join.autopay}</p>
            </div>
          )}

          {!shopEnabled && step === 2 ? (
            <>
              <p className="text-sm">{c.join.off}</p>
              <a href={wa(`Hello! I'd like to join the Story Club (${plan}). Child's age ${childAge}, language ${language}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-green self-start">
                {c.checkout.whatsappOrder}
              </a>
            </>
          ) : (
            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={() => setStep(step - 1)} className="btn btn-white">{c.join.back}</button>
              <button type="submit" disabled={busy} className={`btn ${step === 2 ? "btn-yolk" : "btn-green"} disabled:opacity-60`}>
                {step === 1 ? c.join.next : busy ? c.checkout.paying : `${c.join.pay} · ${rupees(firstPayment)}`}
              </button>
            </div>
          )}
          {error && <p role="alert" className="text-sm font-bold text-[#9A2418]">{c.checkout.error}</p>}
        </form>
      )}
    </div>
  );
}
