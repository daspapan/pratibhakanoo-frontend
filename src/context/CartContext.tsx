"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { BOOKS, SHIPPING, type Book } from "@/data/books";
import type { CartLine } from "@/lib/shop";

interface CartState {
  lines: CartLine[];
  items: { book: Book; qty: number }[];
  count: number;
  subtotal: number;
  shipping: number;
  total: number;
  add: (bookId: string, qty?: number) => void;
  setQty: (bookId: string, qty: number) => void;
  remove: (bookId: string) => void;
  clear: () => void;
}

const CartContext = createContext<CartState | null>(null);
const KEY = "swp-cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) ?? "[]") as CartLine[];
      if (Array.isArray(saved)) setLines(saved.filter((l) => BOOKS.some((b) => b.id === l.bookId && b.status !== "coming")));
    } catch {
      /* storage blocked or bad data: start empty */
    }
  }, []);

  const save = (next: CartLine[]) => {
    setLines(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const value = useMemo<CartState>(() => {
    const items = lines
      .map((l) => ({ book: BOOKS.find((b) => b.id === l.bookId), qty: l.qty }))
      .filter((i): i is { book: Book; qty: number } => Boolean(i.book));
    const subtotal = items.reduce((s, i) => s + i.book.price * i.qty, 0);
    const shipping = subtotal === 0 || subtotal >= SHIPPING.freeAbove ? 0 : SHIPPING.fee;
    return {
      lines,
      items,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal,
      shipping,
      total: subtotal + shipping,
      add: (bookId, qty = 1) => {
        const existing = lines.find((l) => l.bookId === bookId);
        save(existing ? lines.map((l) => (l.bookId === bookId ? { ...l, qty: Math.min(99, l.qty + qty) } : l)) : [...lines, { bookId, qty }]);
      },
      setQty: (bookId, qty) => save(qty <= 0 ? lines.filter((l) => l.bookId !== bookId) : lines.map((l) => (l.bookId === bookId ? { ...l, qty: Math.min(99, qty) } : l))),
      remove: (bookId) => save(lines.filter((l) => l.bookId !== bookId)),
      clear: () => save([]),
    };
  }, [lines]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
