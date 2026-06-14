import { createContext, useContext, useState, type ReactNode } from "react";
import type { Product, SizeOption } from "./products";

export type EnrichedCartItem = {
  product: Product;
  variant: SizeOption;
  qty: number;
  lineTotal: number;
};

type CartCtx = {
  enriched: EnrichedCartItem[];
  add: (product: Product, variant: SizeOption, qty?: number) => void;
  remove: (productId: string, size: string) => void;
  setQty: (productId: string, size: string, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<EnrichedCartItem[]>([]);

  const add = (product: Product, variant: SizeOption, qty = 1) => {
    setItems((cur) => {
      const idx = cur.findIndex(
        (i) => i.product.id === product.id && i.variant.size === variant.size,
      );
      if (idx >= 0) {
        const next = [...cur];
        next[idx] = {
          ...next[idx],
          qty: next[idx].qty + qty,
          lineTotal: variant.price * (next[idx].qty + qty),
        };
        return next;
      }
      return [...cur, { product, variant, qty, lineTotal: variant.price * qty }];
    });
  };

  const remove = (productId: string, size: string) =>
    setItems((cur) => cur.filter((i) => !(i.product.id === productId && i.variant.size === size)));

  const setQty = (productId: string, size: string, qty: number) =>
    setItems((cur) =>
      cur.map((i) =>
        i.product.id === productId && i.variant.size === size
          ? { ...i, qty: Math.max(1, qty), lineTotal: i.variant.price * Math.max(1, qty) }
          : i,
      ),
    );

  const clear = () => setItems([]);

  const total = items.reduce((s, i) => s + i.lineTotal, 0);
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <Ctx.Provider value={{ enriched: items, add, remove, setQty, clear, count, total }}>
      {children}
    </Ctx.Provider>
  );
}

export const useCart = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart must be used within CartProvider");
  return c;
};