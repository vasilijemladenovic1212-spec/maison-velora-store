import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { type CartItem, products, cartTotal } from "@/data/catalog";
interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (open: boolean) => void;
  add: (id: string, size?: number, quantity?: number) => void;
  update: (id: string, size: number, quantity: number) => void;
  remove: (id: string, size: number) => void;
}
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem("velora-cart") ?? "[]");
      if (Array.isArray(raw))
        setItems(
          raw.filter(
            (i): i is CartItem =>
              typeof i === "object" &&
              i !== null &&
              typeof i.productId === "string" &&
              products.some((p) => p.id === i.productId) &&
              [30, 50, 100].includes(i.size) &&
              Number.isInteger(i.quantity) &&
              i.quantity > 0 &&
              i.quantity <= 99,
          ),
        );
    } catch {
      /* damaged storage starts empty */
    }
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem("velora-cart", JSON.stringify(items));
      } catch {
        /* cart still works without storage */
      }
  }, [items, ready]);
  const add = (productId: string, size = 100, quantity = 1) => {
    setItems((old) => {
      const found = old.find((i) => i.productId === productId && i.size === size);
      return found
        ? old.map((i) =>
            i === found ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i,
          )
        : [...old, { productId, size, quantity }];
    });
    setOpen(true);
  };
  const update = (id: string, size: number, quantity: number) =>
    setItems((old) =>
      old.map((i) =>
        i.productId === id && i.size === size
          ? { ...i, quantity: Math.max(1, Math.min(99, quantity)) }
          : i,
      ),
    );
  const remove = (id: string, size: number) =>
    setItems((old) => old.filter((i) => i.productId !== id || i.size !== size));
  return (
    <CartContext.Provider
      value={{
        items,
        count: items.reduce((s, i) => s + i.quantity, 0),
        total: cartTotal(items),
        open,
        setOpen,
        add,
        update,
        remove,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Korpa nije dostupna.");
  return cart;
}
