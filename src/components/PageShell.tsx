import type { ReactNode } from "react";
import Footer from "./Footer";
import MiniPlayer from "./MiniPlayer";
import SiteHeader from "./SiteHeader";

/** Header + page + footer for the inner pages (books, Club, checkout, tracking). */
export default function PageShell({ children, bg = "bg-cream" }: { children: ReactNode; bg?: string }) {
  return (
    <>
      <SiteHeader />
      <main className={`flex-1 overflow-x-hidden ${bg}`}>{children}</main>
      <Footer />
      <MiniPlayer />
    </>
  );
}

/** Numbered step bar used by checkout and Club join. */
export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="mb-8 flex flex-wrap items-center gap-2" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2" aria-current={i === current ? "step" : undefined}>
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${
              i < current ? "bg-kuckle text-white" : i === current ? "bg-yolk text-yolk-ink" : "bg-white text-muted"
            }`}
          >
            {i < current ? "✓" : i + 1}
          </span>
          <span className={`text-sm font-extrabold ${i === current ? "text-ink" : "text-muted"}`}>{s}</span>
          {i < steps.length - 1 && <span aria-hidden="true" className="mx-1 h-1 w-6 rounded bg-line md:w-10" />}
        </li>
      ))}
    </ol>
  );
}
