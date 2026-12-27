"use client";

import { useState, type FormEvent } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { getOrderStatus, shopEnabled, type OrderStatus, type OrderStatusResult } from "@/lib/shop";
import { wa } from "@/lib/wa";

/** Which of the four customer-facing steps an order has reached (0..3). */
export function stepOf(status: OrderStatus): number {
  switch (status) {
    case "PRINTED":
    case "PACKED":
      return 1;
    case "SHIPPED":
      return 2;
    case "DELIVERED":
      return 3;
    default:
      return 0;
  }
}

export function Progress({ step, labels }: { step: number; labels: string[] }) {
  const pct = [6, 36, 66, 94][step];
  return (
    <div>
      <div className="relative mb-2 h-[70px]">
        <div className="absolute inset-x-[6%] top-[52px] h-1.5 rounded bg-[#E3E8E4]" />
        <div className="absolute left-[6%] top-[52px] h-1.5 rounded bg-kuckle transition-[width] duration-700" style={{ width: `${pct - 6}%` }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/kuckle/kuckle-walk.webp" alt="" className="absolute top-0 w-[70px] -translate-x-1/2 animate-bob transition-[left] duration-700" style={{ left: `${pct}%` }} />
      </div>
      <ol className="grid grid-cols-4 gap-2 text-center text-sm">
        {labels.map((l, i) => (
          <li key={l} className={i <= step ? "font-extrabold text-ink" : "font-bold text-muted"} aria-current={i === step ? "step" : undefined}>
            {l}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function TrackOrder() {
  const { c } = useLanguage();
  const [q, setQ] = useState("");
  const [state, setState] = useState<"idle" | "loading" | "missing">("idle");
  const [result, setResult] = useState<OrderStatusResult | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!q.trim() || !shopEnabled) return;
    setState("loading");
    try {
      setResult(await getOrderStatus(q.trim()));
      setState("idle");
    } catch {
      setResult(null);
      setState("missing");
    }
  }

  return (
    <section id="track" className="mx-auto max-w-6xl px-5 py-16 md:px-6">
      <div className="flex flex-wrap gap-8 rounded-[32px] border-[3px] border-line-sun bg-white p-6 md:p-8">
        <form onSubmit={onSubmit} className="min-w-0 flex-[1_1_320px]">
          <h2 className="text-4xl font-extrabold">{c.track.title}</h2>
          <p className="mb-4 mt-1.5 text-muted">{c.track.body}</p>
          <label htmlFor="track-q" className="mb-2 block text-sm font-extrabold text-ink">{c.track.label}</label>
          <div className="flex flex-wrap gap-2.5">
            <input id="track-q" value={q} onChange={(e) => setQ(e.target.value)} placeholder="JJB/26-27/0042" className="field flex-[1_1_180px]" autoComplete="off" />
            <button type="submit" disabled={!shopEnabled || state === "loading"} className="btn btn-green disabled:opacity-60">{c.track.find}</button>
          </div>
          {!shopEnabled && (
            <p className="mt-3 text-sm text-muted">
              {c.track.off}{" "}
              <a href={wa("Hello! I'd like an update on my order.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            </p>
          )}
          {state === "missing" && <p role="alert" className="mt-3 text-sm font-bold text-[#9A2418]">{c.track.notFound}</p>}
        </form>
        <div className="min-w-0 flex-[1_1_440px]" aria-live="polite">
          <p className="mb-3 font-extrabold text-ink">
            {result ? `${result.orderId} · ${result.items.map((i) => `${i.qty} × ${i.title}`).join(", ")}` : c.track.onWay}
          </p>
          <Progress step={result ? stepOf(result.status) : 2} labels={c.track.steps} />
          {result?.trackingUrl && (
            <a href={result.trackingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-soft mt-4">{c.track.courier}{result.courier ? ` · ${result.courier}` : ""}</a>
          )}
        </div>
      </div>
    </section>
  );
}
