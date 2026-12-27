"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { useCart } from "@/context/CartContext";
import { useLanguage } from "@/context/LanguageContext";
import { SHIPPING } from "@/data/books";
import { fill } from "@/lib/copy";
import { createOrder, payWithRazorpay, rupees, shopEnabled, type Address, type Customer } from "@/lib/shop";
import { wa } from "@/lib/wa";
import { Steps } from "./PageShell";

type Stage = "basket" | "details" | "done";

/** Basket → details → Razorpay → thank you. Prices shown here are re-checked by the server. */
export default function Checkout() {
  const { c } = useLanguage();
  const cart = useCart();
  const [stage, setStage] = useState<Stage>("basket");
  const [customer, setCustomer] = useState<Customer>({ name: "", email: "", phone: "" });
  const [address, setAddress] = useState<Address>({ line1: "", line2: "", city: "", state: "Odisha", pincode: "" });
  const [gstin, setGstin] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  const hasPreorder = cart.items.some((i) => i.book.status === "preorder");
  const orderText = `Hello! I'd like to order:\n${cart.items.map((i) => `${i.qty} × ${i.book.title}`).join("\n")}\nTotal ${rupees(cart.total)}`;

  async function pay(e: FormEvent) {
    e.preventDefault();
    if (!shopEnabled) return;
    setBusy(true);
    setError(false);
    try {
      const order = await createOrder(cart.lines, customer, address, gstin.trim() || undefined);
      const result = await payWithRazorpay({
        key: order.keyId,
        order_id: order.razorpayOrderId,
        amount: order.amount,
        currency: order.currency,
        description: order.orderId,
        prefill: { name: customer.name, email: customer.email, contact: customer.phone },
      });
      if (result === "paid") {
        cart.clear();
        setStage("done");
      }
    } catch {
      setError(true);
    } finally {
      setBusy(false);
    }
  }

  if (stage === "done") {
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 text-center md:px-6">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/kuckle/kuckle-happy.webp" alt="" className="mx-auto w-40 animate-pop-in" />
        <h1 className="mt-4 text-4xl font-extrabold">{c.checkout.thanksTitle}</h1>
        <p className="mt-3 text-lg">{c.checkout.thanksBody}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/track/" className="btn btn-green">{c.checkout.track}</Link>
          <Link href="/#stories" className="btn btn-white">{c.checkout.keep}</Link>
        </div>
      </div>
    );
  }

  const set = <T extends object>(setter: (fn: (p: T) => T) => void, k: keyof T) => (e: { target: { value: string } }) => setter((p) => ({ ...p, [k]: e.target.value }));

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-6">
      <h1 className="mb-4 text-4xl font-extrabold">{stage === "basket" ? c.cart.title : c.checkout.title}</h1>
      <Steps steps={c.checkout.steps} current={stage === "basket" ? 0 : 1} />

      {cart.items.length === 0 ? (
        <div className="rounded-[28px] bg-white p-8 text-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/kuckle/kuckle-walk.webp" alt="" className="mx-auto w-36 animate-bob" />
          <p className="mt-3 text-lg font-bold">{c.cart.empty}</p>
          <Link href="/books/" className="btn btn-green mt-4">{c.cart.browse}</Link>
        </div>
      ) : (
        <div className="flex flex-wrap items-start gap-6">
          <div className="min-w-0 flex-[1_1_520px]">
            {stage === "basket" ? (
              <ul className="flex flex-col gap-3">
                {cart.items.map(({ book, qty }) => (
                  <li key={book.id} className="flex flex-wrap items-center gap-4 rounded-[24px] bg-white p-4">
                    <div className="flex h-24 w-[72px] flex-none items-center justify-center rounded-xl" style={{ background: book.coverBg }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={book.cover ?? book.coverArt} alt="" className="w-[80%]" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl font-extrabold text-ink">{book.title}</p>
                      <p className="text-sm text-muted">
                        {book.status === "preorder" ? `${c.books.badgePre} · ${c.books.ships} ${book.shipsOn ?? ""}` : c.books.badgeNew}
                      </p>
                    </div>
                    <label className="flex items-center gap-2 text-sm font-extrabold text-ink">
                      {c.cart.qty}
                      <select value={qty} onChange={(e) => cart.setQty(book.id, Number(e.target.value))} className="field w-20">
                        {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                          <option key={n} value={n}>{n}</option>
                        ))}
                      </select>
                    </label>
                    <p className="w-20 text-right font-display text-xl font-extrabold text-ink">{rupees(book.price * qty)}</p>
                    <button type="button" onClick={() => cart.remove(book.id)} className="text-sm font-bold text-[#9A2418] underline">{c.cart.remove}</button>
                  </li>
                ))}
              </ul>
            ) : (
              <form id="checkout-form" onSubmit={pay} className="flex flex-col gap-5 rounded-[28px] bg-white p-6">
                <fieldset className="grid gap-3 sm:grid-cols-2">
                  <legend className="mb-2 font-display text-2xl font-extrabold text-ink">{c.checkout.contact}</legend>
                  <label className="field-label sm:col-span-2">{c.checkout.name}<input required className="field" autoComplete="name" value={customer.name} onChange={set(setCustomer, "name")} /></label>
                  <label className="field-label">{c.checkout.phone}<input required type="tel" inputMode="tel" pattern="[0-9+ ]{10,15}" className="field" autoComplete="tel" value={customer.phone} onChange={set(setCustomer, "phone")} /></label>
                  <label className="field-label">{c.checkout.email}<input required type="email" className="field" autoComplete="email" value={customer.email} onChange={set(setCustomer, "email")} /></label>
                </fieldset>
                <fieldset className="grid gap-3 sm:grid-cols-2">
                  <legend className="mb-2 font-display text-2xl font-extrabold text-ink">{c.checkout.address}</legend>
                  <label className="field-label sm:col-span-2">{c.checkout.line1}<input required className="field" autoComplete="address-line1" value={address.line1} onChange={set(setAddress, "line1")} /></label>
                  <label className="field-label sm:col-span-2">{c.checkout.line2}<input className="field" autoComplete="address-line2" value={address.line2} onChange={set(setAddress, "line2")} /></label>
                  <label className="field-label">{c.checkout.city}<input required className="field" autoComplete="address-level2" value={address.city} onChange={set(setAddress, "city")} /></label>
                  <label className="field-label">{c.checkout.state}<input required className="field" autoComplete="address-level1" value={address.state} onChange={set(setAddress, "state")} /></label>
                  <label className="field-label">{c.checkout.pincode}<input required inputMode="numeric" pattern="[0-9]{6}" className="field" autoComplete="postal-code" value={address.pincode} onChange={set(setAddress, "pincode")} /></label>
                  <label className="field-label">{c.checkout.gstin}<input className="field" maxLength={15} value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} /></label>
                </fieldset>
                {hasPreorder && <p className="rounded-2xl bg-cream-dark p-4 text-sm font-bold text-yolk-ink">{c.checkout.preorderNote}</p>}
              </form>
            )}
          </div>

          <aside className="w-full flex-[1_1_300px] rounded-[28px] border-[3px] border-line-sun bg-white p-6 md:sticky md:top-24">
            <dl className="flex flex-col gap-2 text-[15px]">
              <div className="flex justify-between"><dt>{c.cart.subtotal}</dt><dd className="font-bold text-ink">{rupees(cart.subtotal)}</dd></div>
              <div className="flex justify-between"><dt>{c.cart.shipping}</dt><dd className="font-bold text-ink">{cart.shipping ? rupees(cart.shipping) : c.cart.free}</dd></div>
              <div className="mt-2 flex justify-between border-t-2 border-line pt-3 font-display text-2xl font-extrabold text-ink"><dt>{c.cart.total}</dt><dd>{rupees(cart.total)}</dd></div>
            </dl>
            {cart.shipping > 0 && (
              <p className="mt-2 text-sm text-muted">{fill(c.cart.freeHint, { amount: rupees(SHIPPING.freeAbove - cart.subtotal) })}</p>
            )}

            {!shopEnabled ? (
              <>
                <p className="mt-4 text-sm">{c.checkout.off}</p>
                <a href={wa(orderText)} target="_blank" rel="noopener noreferrer" className="btn btn-green mt-3 w-full">{c.checkout.whatsappOrder}</a>
              </>
            ) : stage === "basket" ? (
              <button type="button" onClick={() => setStage("details")} className="btn btn-green mt-5 w-full">{c.join.next}</button>
            ) : (
              <>
                <button type="submit" form="checkout-form" disabled={busy} className="btn btn-yolk mt-5 w-full text-lg disabled:opacity-60">
                  {busy ? c.checkout.paying : fill(c.checkout.pay, { amount: rupees(cart.total) })}
                </button>
                <button type="button" onClick={() => setStage("basket")} className="mt-3 w-full text-sm font-bold underline">{c.join.back}</button>
              </>
            )}
            {error && <p role="alert" className="mt-3 text-sm font-bold text-[#9A2418]">{c.checkout.error}</p>}
            <p className="mt-4 text-xs leading-relaxed text-muted">
              {c.checkout.secure} {c.checkout.agree} <Link href="/terms/">{c.checkout.terms}</Link> {c.checkout.and} <Link href="/refund-policy/">{c.checkout.refund}</Link>.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
