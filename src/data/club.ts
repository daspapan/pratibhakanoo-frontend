/**
 * Bedtime Story Club plans. The real amounts live in Razorpay (Subscriptions → Plans)
 * and on the server; keep these numbers in step with them.
 */
export type PlanId = "free" | "monthly" | "yearly";

export interface Plan {
  id: PlanId;
  price: number; // ₹ per period
  /** Founding-member first payment, if any */
  firstPrice?: number;
  period: "week" | "month" | "year";
  highlight?: boolean;
  /** Razorpay plan id, set in GitHub Actions variables */
  razorpayPlanEnv?: string;
}

export const PLANS: Plan[] = [
  { id: "free", price: 0, period: "week" },
  { id: "monthly", price: 99, firstPrice: 49, period: "month", highlight: true },
  { id: "yearly", price: 999, period: "year" },
];

/** Founding offer switch: set to false when the ₹49 first month ends. */
export const FOUNDING_OFFER = true;

export const CLUB = {
  storiesPerMonth: 4,
  deliveryDay: "Sunday",
  deliveryTime: "8 pm",
  languages: ["English", "हिंदी"],
};
