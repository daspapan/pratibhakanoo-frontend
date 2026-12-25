"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { COMPANY } from "@/data/company";
import {
  ENQUIRY_TOPICS,
  LIMITS,
  sendEnquiry,
  TURNSTILE_SITE_KEY,
  whatsappLink,
  type EnquiryTopic,
} from "@/lib/enquiry";
import { MusicIcon } from "./Icons";
import Reveal from "./Reveal";

type Status = "idle" | "sending" | "error" | "not-configured" | "human-check";

interface TurnstileApi {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  reset: (id?: string) => void;
  remove: (id: string) => void;
}
declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const TURNSTILE_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

/** Loads Cloudflare's script once, however many times the form mounts. */
function loadTurnstile(): Promise<TurnstileApi> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let s = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!s) {
      s = document.createElement("script");
      s.src = TURNSTILE_SRC;
      s.async = true;
      document.head.appendChild(s);
    }
    s.addEventListener("load", () => (window.turnstile ? resolve(window.turnstile) : reject()));
    s.addEventListener("error", () => reject());
  });
}

const input =
  "min-h-12 rounded-xl border-2 border-line bg-white px-3.5 text-base font-medium text-ink outline-none focus:border-brand";
const label = "flex flex-col gap-1.5 text-sm font-bold text-ink-soft";

export default function EnquirySection() {
  const { t, lang } = useLanguage();
  const router = useRouter();

  const [topic, setTopic] = useState<EnquiryTopic | "">("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [botcheck, setBotcheck] = useState("");
  const [token, setToken] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const widgetBox = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);

  // Human check: Cloudflare Turnstile. Usually it passes by itself in a second or two;
  // only suspicious visitors are asked to tick a box. No picture puzzles.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || !widgetBox.current) return;
    let cancelled = false;
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !widgetBox.current) return;
        widgetId.current = ts.render(widgetBox.current, {
          sitekey: TURNSTILE_SITE_KEY,
          action: "enquiry",
          theme: "light",
          language: lang === "hi" ? "hi" : "en",
          callback: (tok: string) => setToken(tok),
          "expired-callback": () => setToken(""),
          "error-callback": () => setToken(""),
        });
      })
      .catch(() => setStatus("human-check"));
    return () => {
      cancelled = true;
      if (widgetId.current && window.turnstile) window.turnstile.remove(widgetId.current);
      widgetId.current = null;
      setToken("");
    };
  }, [lang]);

  const needsToken = Boolean(TURNSTILE_SITE_KEY);
  const waitingForCheck = needsToken && !token;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (waitingForCheck) {
      setStatus("human-check");
      return;
    }
    setStatus("sending");
    const result = await sendEnquiry(
      {
        topic,
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        organisation: organisation.trim(),
        message: message.trim(),
      },
      token,
      botcheck
    );
    if (result.ok) {
      router.push("/thank-you/?type=enquiry");
      return;
    }
    // A Turnstile token works only once, so get a fresh one before the next try.
    if (widgetId.current && window.turnstile) window.turnstile.reset(widgetId.current);
    setToken("");
    setStatus(result.reason);
  }

  const errorText =
    status === "error"
      ? t.enquiry.error
      : status === "not-configured"
        ? t.enquiry.notConfigured
        : status === "human-check"
          ? t.enquiry.humanCheckFailed
          : "";

  return (
    <section id="enquiry" className="relative px-5 pt-10">
      {/* Old links to /#book (YouTube descriptions etc.) land here. */}
      <span id="book" aria-hidden className="absolute -top-20" />

      <Reveal>
        <h2 className="flex items-center gap-2 text-[26px] font-extrabold md:text-3xl">
          <MusicIcon size={26} className="animate-float text-brand" />
          {t.enquiry.title}
        </h2>
        <p className="pt-2 text-base leading-relaxed text-ink-soft md:max-w-2xl">{t.enquiry.body}</p>
      </Reveal>

      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4 md:max-w-2xl">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className={label}>
            {t.enquiry.name}
            <input required maxLength={LIMITS.name} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={input} />
          </label>
          <label className={label}>
            {t.enquiry.email}
            <input required type="email" maxLength={LIMITS.email} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={input} />
          </label>
          <label className={label}>
            {t.enquiry.phone}
            <input type="tel" inputMode="tel" maxLength={LIMITS.phone} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" className={input} />
          </label>
          <label className={label}>
            {t.enquiry.topicLabel}
            <span className="relative">
              <select
                value={topic}
                onChange={(e) => setTopic(e.target.value as EnquiryTopic | "")}
                className={`${input} w-full cursor-pointer appearance-none pr-10 ${topic ? "" : "text-ink-soft"}`}
              >
                <option value="">{t.enquiry.topicPlaceholder}</option>
                {ENQUIRY_TOPICS.map((id) => (
                  <option key={id} value={id}>
                    {t.enquiry.topics[id]}
                  </option>
                ))}
              </select>
              <svg aria-hidden width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ink-soft">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </span>
          </label>
        </div>

        <label className={label}>
          {t.enquiry.organisation}
          <input maxLength={LIMITS.organisation} value={organisation} onChange={(e) => setOrganisation(e.target.value)} autoComplete="organization" className={input} />
        </label>

        <label className={label}>
          {t.enquiry.message}
          <textarea
            required
            rows={5}
            maxLength={LIMITS.message}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t.enquiry.messageHint}
            className={`${input} py-3 leading-relaxed`}
          />
        </label>

        {/* Honeypot: hidden from people, bots fill it in. */}
        <input
          type="text"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          value={botcheck}
          onChange={(e) => setBotcheck(e.target.value)}
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />

        <label className="flex items-start gap-3 text-sm leading-snug text-ink-soft">
          <input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-5 w-5 flex-none accent-brand" />
          <span>
            {t.enquiry.consent} <Link href="/privacy-policy/">{t.enquiry.privacy}</Link>.
          </span>
        </label>

        {needsToken && (
          <div className="flex flex-col gap-1">
            <div ref={widgetBox} className="min-h-[65px]" />
            <span className="text-xs text-ink-soft">{t.enquiry.humanCheck}</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "sending" || waitingForCheck}
          className="min-h-[54px] rounded-[18px] bg-brand text-lg font-bold text-white transition-transform hover:bg-brand-dark active:scale-[0.98] disabled:opacity-60"
        >
          {status === "sending" ? t.enquiry.sending : waitingForCheck ? t.enquiry.checking : t.enquiry.send}
        </button>

        {errorText && (
          <p role="alert" className="animate-pop-in text-center font-semibold text-brand">
            {errorText} <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          </p>
        )}

        {whatsappLink(t.enquiry.whatsappText) && (
          <a
            href={whatsappLink(t.enquiry.whatsappText)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center gap-2 rounded-[18px] border-2 border-[#1f9d55] bg-white text-base font-bold text-[#17753f] no-underline"
          >
            {t.enquiry.whatsapp} →
          </a>
        )}
      </form>
    </section>
  );
}
