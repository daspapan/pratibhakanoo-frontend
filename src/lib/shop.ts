/**
 * Talks to the orders API on AWS (the `pratibhakanoo-backend` CDK app) and opens Razorpay Checkout.
 * The browser never decides a price: it sends book ids and quantities, the server recalculates
 * everything, creates the Razorpay order and only the Razorpay webhook marks an order PAID.
 * Full contract: docs/website-redesign.md → "API the frontend expects".
 *
 * Build-time settings (GitHub Actions variables):
 *   NEXT_PUBLIC_API_URL            e.g. https://api.pratibhakanoo.com  (no trailing slash)
 *   NEXT_PUBLIC_COGNITO_DOMAIN     admin sign-in, e.g. https://pk-admin.auth.ap-south-1.amazoncognito.com
 *   NEXT_PUBLIC_COGNITO_CLIENT_ID  admin app client id
 * When NEXT_PUBLIC_API_URL is empty, checkout and the Club show a WhatsApp fallback instead.
 */

export const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
export const shopEnabled = Boolean(API_URL);

export type OrderStatus = "PREORDERED" | "PAID" | "PRINTED" | "PACKED" | "SHIPPED" | "DELIVERED" | "CANCELLED" | "QUOTE_REQUESTED";

export interface Customer {
  name: string;
  email: string;
  phone: string;
}

export interface Address {
  line1: string;
  line2: string;
  city: string;
  state: string;
  pincode: string;
}

export interface CartLine {
  bookId: string;
  qty: number;
}

export interface CreatedOrder {
  orderId: string; // e.g. JJB/26-27/0042
  razorpayOrderId: string;
  amount: number; // paise, as calculated by the server
  currency: "INR";
  keyId: string; // Razorpay key id (public)
}

export interface OrderStatusResult {
  orderId: string;
  status: OrderStatus;
  items: { title: string; qty: number }[];
  shipsOn?: string;
  courier?: string;
  trackingUrl?: string;
  updatedAt: string;
}

async function api<T>(path: string, init?: RequestInit & { token?: string }): Promise<T> {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (init?.token) headers.Authorization = `Bearer ${init.token}`;
  const res = await fetch(`${API_URL}${path}`, { ...init, headers: { ...headers, ...(init?.headers as object) } });
  if (!res.ok) throw new Error(`API ${res.status}`);
  return (await res.json()) as T;
}

export const createOrder = (lines: CartLine[], customer: Customer, shippingAddress: Address, gstin?: string) =>
  api<CreatedOrder>("/orders", {
    method: "POST",
    body: JSON.stringify({ items: lines.map((l) => ({ bookId: l.bookId, format: "print", qty: l.qty })), customer, shippingAddress, gstin }),
  });

export const getOrderStatus = (orderIdOrPhone: string) =>
  api<OrderStatusResult>(`/orders/${encodeURIComponent(orderIdOrPhone)}/status`);

export interface CreatedSubscription {
  memberId: string;
  subscriptionId: string; // Razorpay subscription id
  keyId: string;
}

export const createSubscription = (planId: "monthly" | "yearly", customer: Customer, childAge: string, language: string) =>
  api<CreatedSubscription>("/subscriptions", {
    method: "POST",
    body: JSON.stringify({ planId, customer, childAge, language, founding: true }),
  });

/* ---------- Razorpay Checkout ---------- */

interface RazorpayOptions {
  key: string;
  order_id?: string;
  subscription_id?: string;
  amount?: number;
  currency?: string;
  name: string;
  description: string;
  image?: string;
  prefill?: { name?: string; email?: string; contact?: string };
  theme?: { color: string };
  handler: (resp: Record<string, string>) => void;
  modal?: { ondismiss?: () => void };
}
declare global {
  interface Window {
    Razorpay?: new (opts: RazorpayOptions) => { open: () => void };
  }
}

const RZP_SRC = "https://checkout.razorpay.com/v1/checkout.js";

function loadRazorpay(): Promise<void> {
  if (window.Razorpay) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = RZP_SRC;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Razorpay script failed"));
    document.head.appendChild(s);
  });
}

/**
 * Opens Razorpay. Resolves "paid" when Razorpay says the payment went through
 * (the order page then shows "processing" until the webhook confirms), or "dismissed".
 */
export async function payWithRazorpay(opts: Omit<RazorpayOptions, "handler" | "modal" | "name" | "theme">): Promise<"paid" | "dismissed"> {
  await loadRazorpay();
  return new Promise((resolve) => {
    const rzp = new window.Razorpay!({
      ...opts,
      name: "Story with Pratibha",
      image: "/images/kuckle/kuckle-hero.webp",
      theme: { color: "#1F6B3F" },
      handler: () => resolve("paid"),
      modal: { ondismiss: () => resolve("dismissed") },
    });
    rzp.open();
  });
}

/* ---------- Money helpers ---------- */

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
