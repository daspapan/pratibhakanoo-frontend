"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { API_URL, rupees, type OrderStatus } from "@/lib/shop";

/**
 * Admin order dashboard (Papan and Pratibha only).
 * Sign-in: Cognito Hosted UI, implicit flow. The id token stays in sessionStorage for this tab only.
 * Every read and write goes through the API with that token; the API checks the token and the
 * admin group. This page holds no data itself and is excluded from search engines and robots.txt.
 */
const COGNITO_DOMAIN = (process.env.NEXT_PUBLIC_COGNITO_DOMAIN ?? "").replace(/\/$/, "");
const CLIENT_ID = process.env.NEXT_PUBLIC_COGNITO_CLIENT_ID ?? "";
const TOKEN_KEY = "swp-admin-token";

interface AdminOrder {
  orderId: string;
  createdAt: string;
  status: OrderStatus;
  customer: { name: string; phone: string; city: string };
  items: { title: string; qty: number }[];
  amount: number; // ₹
  type: "single" | "bulk";
  courier?: string;
  trackingUrl?: string;
}

const FLOW: OrderStatus[] = ["PREORDERED", "PRINTED", "SHIPPED", "DELIVERED"];
const LABEL: Record<string, string> = { PREORDERED: "Pre-ordered", PAID: "Paid", PRINTED: "Printed", PACKED: "Packed", SHIPPED: "Shipped", DELIVERED: "Delivered", CANCELLED: "Cancelled", QUOTE_REQUESTED: "Quote requested" };
const CHIP: Record<string, string> = {
  PREORDERED: "bg-sun text-sun-ink",
  PAID: "bg-sun text-sun-ink",
  PRINTED: "bg-pond text-pond-ink",
  PACKED: "bg-pond text-pond-ink",
  SHIPPED: "bg-leaf-mid text-mint-ink",
  DELIVERED: "bg-kuckle text-white",
  CANCELLED: "bg-[#EEE] text-muted",
  QUOTE_REQUESTED: "bg-peach text-peach-ink",
};
const NEXT: Partial<Record<OrderStatus, OrderStatus>> = { PREORDERED: "PRINTED", PAID: "PRINTED", PRINTED: "SHIPPED", PACKED: "SHIPPED", SHIPPED: "DELIVERED" };

function signIn() {
  const redirect = `${window.location.origin}/admin/`;
  window.location.href = `${COGNITO_DOMAIN}/oauth2/authorize?response_type=token&client_id=${CLIENT_ID}&scope=openid+email&redirect_uri=${encodeURIComponent(redirect)}`;
}

export default function AdminOrders() {
  const [token, setToken] = useState("");
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [filter, setFilter] = useState<OrderStatus | "ALL">("ALL");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shipFor, setShipFor] = useState<AdminOrder | null>(null);
  const [courier, setCourier] = useState("");
  const [tracking, setTracking] = useState("");

  const configured = Boolean(API_URL && COGNITO_DOMAIN && CLIENT_ID);

  // Pick up the token Cognito puts in the URL hash after sign-in, then clean the URL.
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const fromHash = hash.get("id_token");
    if (fromHash) {
      sessionStorage.setItem(TOKEN_KEY, fromHash);
      history.replaceState(null, "", "/admin/");
    }
    setToken(fromHash ?? sessionStorage.getItem(TOKEN_KEY) ?? "");
  }, []);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/admin/orders`, { headers: { Authorization: `Bearer ${token}` } });
      if (res.status === 401 || res.status === 403) {
        sessionStorage.removeItem(TOKEN_KEY);
        setToken("");
        return;
      }
      if (!res.ok) throw new Error(String(res.status));
      setOrders(((await res.json()) as { orders: AdminOrder[] }).orders);
    } catch {
      setError("Couldn't load orders. Check the API and try again.");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    load();
  }, [load]);

  async function setStatus(o: AdminOrder, status: OrderStatus, extra?: { courier: string; trackingUrl: string }) {
    const res = await fetch(`${API_URL}/admin/orders/${encodeURIComponent(o.orderId)}/status`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ status, ...extra }),
    });
    if (res.ok) setOrders((list) => list.map((x) => (x.orderId === o.orderId ? { ...x, status, ...extra } : x)));
    else setError(`Couldn't update ${o.orderId}.`);
  }

  async function markAllPreordersPrinted() {
    const pre = orders.filter((o) => o.status === "PREORDERED" || o.status === "PAID");
    if (!pre.length || !confirm(`Mark ${pre.length} pre-orders as printed? Each customer gets an email.`)) return;
    for (const o of pre) await setStatus(o, "PRINTED");
  }

  const counts = useMemo(() => {
    const m: Record<string, number> = { ALL: orders.length };
    for (const s of FLOW) m[s] = orders.filter((o) => (s === "PREORDERED" ? o.status === "PREORDERED" || o.status === "PAID" : o.status === s)).length;
    return m;
  }, [orders]);

  const shown = orders
    .filter((o) => filter === "ALL" || o.status === filter || (filter === "PREORDERED" && o.status === "PAID"))
    .filter((o) => !query || `${o.orderId} ${o.customer.name} ${o.customer.phone}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b-[3px] border-line-sun bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3">
          <Link href="/" className="flex items-center gap-2 no-underline">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/kuckle/kuckle-hero.webp" alt="" className="h-10 w-11 object-contain" />
            <span className="font-display text-xl font-extrabold text-ink">Orders · Admin</span>
          </Link>
          {token && (
            <button type="button" onClick={() => { sessionStorage.removeItem(TOKEN_KEY); setToken(""); setOrders([]); }} className="btn btn-white min-h-11">
              Sign out
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8">
        {!configured ? (
          <p className="rounded-[24px] bg-white p-6">The admin screen switches on once the orders API and admin sign-in exist. Setup steps: <code>docs/website-redesign.md</code> → Admin.</p>
        ) : !token ? (
          <div className="rounded-[28px] bg-white p-8 text-center">
            <h1 className="text-3xl font-extrabold">Sign in to manage orders</h1>
            <button type="button" onClick={signIn} className="btn btn-green mt-5">Sign in</button>
          </div>
        ) : (
          <>
            <div className="mb-5 grid grid-cols-2 gap-3 md:grid-cols-5">
              {(["ALL", ...FLOW] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setFilter(s)}
                  aria-pressed={filter === s}
                  className={`rounded-[20px] border-[3px] p-4 text-left ${filter === s ? "border-brand bg-white" : "border-transparent bg-white/70"}`}
                >
                  <span className="block font-display text-3xl font-extrabold text-ink">{counts[s] ?? 0}</span>
                  <span className="text-sm font-extrabold text-muted">{s === "ALL" ? "All orders" : LABEL[s]}</span>
                </button>
              ))}
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-3">
              <label className="sr-only" htmlFor="q">Search orders</label>
              <input id="q" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search order, name or phone" className="field max-w-sm" />
              <button type="button" onClick={load} className="btn btn-white">{loading ? "Loading…" : "Refresh"}</button>
              <button type="button" onClick={markAllPreordersPrinted} className="btn btn-yolk ml-auto">Book printed: mark all pre-orders printed</button>
            </div>
            {error && <p role="alert" className="mb-3 font-bold text-[#9A2418]">{error}</p>}

            <div className="overflow-x-auto rounded-[24px] bg-white">
              <table className="w-full min-w-[760px] text-left text-[15px]">
                <thead className="border-b-2 border-line text-xs uppercase tracking-wide text-muted">
                  <tr>
                    <th className="p-4">Order</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Items</th>
                    <th className="p-4 text-right">Amount</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Next step</th>
                  </tr>
                </thead>
                <tbody>
                  {shown.map((o) => {
                    const next = NEXT[o.status];
                    return (
                      <tr key={o.orderId} className="border-b border-line last:border-0">
                        <td className="p-4"><strong className="text-ink">{o.orderId}</strong><br /><span className="text-xs text-muted">{new Date(o.createdAt).toLocaleDateString("en-IN")}{o.type === "bulk" ? " · bulk" : ""}</span></td>
                        <td className="p-4">{o.customer.name}<br /><span className="text-xs text-muted">{o.customer.city} · {o.customer.phone}</span></td>
                        <td className="p-4">{o.items.map((i) => `${i.qty} × ${i.title}`).join(", ")}</td>
                        <td className="p-4 text-right font-bold text-ink">{rupees(o.amount)}</td>
                        <td className="p-4"><span className={`rounded-full px-2.5 py-1 text-xs font-extrabold ${CHIP[o.status]}`}>{LABEL[o.status]}</span></td>
                        <td className="p-4">
                          {next ? (
                            <button
                              type="button"
                              onClick={() => (next === "SHIPPED" ? (setShipFor(o), setCourier(""), setTracking("")) : setStatus(o, next))}
                              className="btn btn-soft min-h-10 px-3 text-sm"
                            >
                              Mark {LABEL[next].toLowerCase()}
                            </button>
                          ) : o.trackingUrl ? (
                            <a href={o.trackingUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-bold">Tracking</a>
                          ) : (
                            <span className="text-sm text-muted">Done</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {shown.length === 0 && (
                    <tr><td colSpan={6} className="p-8 text-center text-muted">{loading ? "Loading…" : "No orders here yet."}</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </main>

      {shipFor && (
        <div role="dialog" aria-modal="true" aria-labelledby="ship-title" className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4">
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              await setStatus(shipFor, "SHIPPED", { courier, trackingUrl: tracking });
              setShipFor(null);
            }}
            className="w-full max-w-md rounded-[28px] bg-white p-6"
          >
            <h2 id="ship-title" className="text-2xl font-extrabold">Ship {shipFor.orderId}</h2>
            <label className="field-label mt-4">Courier<input required className="field" value={courier} onChange={(e) => setCourier(e.target.value)} placeholder="India Post, Delhivery…" /></label>
            <label className="field-label mt-3">Tracking link<input required type="url" className="field" value={tracking} onChange={(e) => setTracking(e.target.value)} placeholder="https://…" /></label>
            <p className="mt-3 text-sm text-muted">The customer gets an email with this link.</p>
            <div className="mt-5 flex gap-3">
              <button type="button" onClick={() => setShipFor(null)} className="btn btn-white">Cancel</button>
              <button type="submit" className="btn btn-green">Mark shipped</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
