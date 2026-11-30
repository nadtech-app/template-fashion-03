"use client";
import { useSyncExternalStore } from "react";

// Cart lives in localStorage (no backend); orders are sent by mailto from /gio-hang.html.
export type Cart = Record<string, number>; // product href -> quantity
const KEY = "gearbuff-cart";
const EMPTY: Cart = {};
let cache: { raw: string | null; cart: Cart } = { raw: null, cart: EMPTY };
const listeners = new Set<() => void>();

function read(): Cart {
  let raw: string | null = null;
  try { raw = localStorage.getItem(KEY); } catch {}
  if (raw !== cache.raw) {
    let cart = EMPTY;
    try { cart = raw ? JSON.parse(raw) : EMPTY; } catch {}
    cache = { raw, cart };
  }
  return cache.cart;
}

export function setCart(next: Cart) {
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  listeners.forEach((l) => l());
}

export function addToCart(href: string, qty = 1) {
  const c = read();
  setCart({ ...c, [href]: (c[href] ?? 0) + qty });
}

export function useCart() {
  return useSyncExternalStore(
    (l) => { listeners.add(l); window.addEventListener("storage", l); return () => { listeners.delete(l); window.removeEventListener("storage", l); }; },
    read,
    () => EMPTY,
  );
}
