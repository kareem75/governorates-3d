/*
  CartContext.jsx — shared shopping cart across pages, persisted in the browser.
*/
import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "hekaya-cart";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  // Optional note: custom note for the product (e.g. the name requested on the hieroglyph papyrus)
  // Same-id products with different notes are treated as separate cart lines
  const sameLine = (i, id, note) => i.id === id && (i.note ?? undefined) === (note ?? undefined);

  const addItem = (product, qty = 1, note = undefined) => {
    setItems((prev) => {
      const existing = prev.find((i) => sameLine(i, product.id, note));
      if (existing) {
        return prev.map((i) => (sameLine(i, product.id, note) ? { ...i, qty: i.qty + qty } : i));
      }
      return [...prev, { id: product.id, name: product.name, price: product.price, image: product.image, qty, ...(note ? { note } : {}) }];
    });
  };

  const removeItem = (id, note = undefined) => setItems((prev) => prev.filter((i) => !sameLine(i, id, note)));

  const setQty = (id, qty, note = undefined) => {
    if (qty < 1) return removeItem(id, note);
    setItems((prev) => prev.map((i) => (sameLine(i, id, note) ? { ...i, qty } : i)));
  };

  const clearCart = () => setItems([]);

  const { count, subtotal } = useMemo(() => {
    return {
      count: items.reduce((sum, i) => sum + i.qty, 0),
      subtotal: items.reduce((sum, i) => sum + i.qty * i.price, 0),
    };
  }, [items]);

  const value = { items, addItem, removeItem, setQty, clearCart, count, subtotal };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
