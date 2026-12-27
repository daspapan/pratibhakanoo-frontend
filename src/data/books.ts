/**
 * THE BOOKSHELF. Add a new book by adding one entry to BOOKS.
 *
 * status controls the button everywhere on the site:
 *   "preorder"  → yellow "Pre-order" button, ships on shipsOn
 *   "available" → green "Order now" button
 *   "coming"    → "Notify me" (opens WhatsApp), no checkout
 * When a book is printed, change its status from "preorder" to "available". That's all.
 *
 * Prices are in rupees. The server must recalculate every price before payment
 * (see docs/website-redesign.md), so changing a price here is for display only
 * until the backend catalogue is updated too.
 */
export type BookStatus = "preorder" | "available" | "coming";

export interface Book {
  id: string;
  title: string;
  titleHi?: string;
  blurb: string;
  blurbHi?: string;
  ages: string;
  pages?: number;
  format?: string;
  isbn?: string;
  price: number; // ₹, MRP
  status: BookStatus;
  /** Shown on pre-order books, e.g. "February 2027". */
  shipsOn?: string;
  /** Real cover image in /public/images/books. If missing, a drawn Kuckle cover is shown. */
  cover?: string;
  /** Fallback drawn cover colours and character art */
  coverBg: string;
  coverInk: string;
  coverArt: string;
  signed?: boolean;
}

export const BOOKS: Book[] = [
  {
    id: "30-kuckle-rhymes",
    title: "30 Kuckle Rhymes",
    titleHi: "30 कुकल राइम्स",
    blurb: "30 short sing-along rhymes for ages 1 to 3, set to tunes you already know. Meet Kuckle, Mama, Papa, little Moina, Phullu the frog and Dallu the duckling.",
    blurbHi: "1 से 3 साल के बच्चों के लिए 30 छोटी-छोटी गाने वाली कविताएँ, उन धुनों पर जो आप पहले से जानते हैं।",
    ages: "1–3",
    pages: 36,
    format: "Paperback, 180 × 240 mm, full colour",
    isbn: "978-81-186002-0-6",
    price: 250,
    status: "preorder",
    shipsOn: "February 2027", // TODO: confirm once the printer gives a date
    cover: undefined, // TODO: add /images/books/30-kuckle-rhymes.webp
    coverBg: "#DFF3FF",
    coverInk: "#17402A",
    coverArt: "/images/kuckle/kuckle-hero.webp",
    signed: true,
  },
  // Example of the next book. Fill in and keep status "coming" until pre-orders open.
  // {
  //   id: "kuckle-book-2",
  //   title: "[Book 2 title]",
  //   blurb: "[One line about the book]",
  //   ages: "2–5",
  //   price: 0,
  //   status: "coming",
  //   coverBg: "#FFE3A3",
  //   coverInk: "#3A2A00",
  //   coverArt: "/images/kuckle/kuckle-walk.webp",
  // },
];

export const SHIPPING = {
  fee: 60, // ₹ per order
  freeAbove: 499, // ₹, order subtotal for free shipping
};

/** Bulk prices for schools and preschools (applied by the server). */
export const BULK_TIERS = [
  { min: 10, max: 49, off: 10 },
  { min: 50, max: Infinity, off: 20 },
];

export const getBook = (id: string) => BOOKS.find((b) => b.id === id);
