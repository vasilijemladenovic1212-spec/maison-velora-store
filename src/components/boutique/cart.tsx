import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { liveProductsQuery, type LiveProduct } from "@/lib/shopify/storefront";
import { useShopifyCart, type LiveCartItem } from "@/stores/shopify-cart";
interface CartContextValue {
  items: LiveCartItem[];
  products: LiveProduct[];
  count: number;
  total: number;
  open: boolean;
  busy: boolean;
  error: string;
  ready: boolean;
  checkoutUrl: string | null;
  setOpen: (open: boolean) => void;
  add: (id: string, size?: number, quantity?: number) => Promise<void>;
  update: (id: string, size: number, quantity: number) => Promise<void>;
  remove: (id: string, size: number) => Promise<void>;
}
const CartContext = createContext<CartContextValue | null>(null);
export function CartProvider({ children }: { children: ReactNode }) {
  const state = useShopifyCart();
  const [open, setOpenState] = useState(false);
  const { data: products } = useSuspenseQuery(liveProductsQuery);
  useEffect(() => {
    let active = true;
    void Promise.resolve(useShopifyCart.persist.rehydrate()).then(async () => {
      await useShopifyCart.getState().sync();
      if (active) useShopifyCart.setState({ ready: true });
    });
    const visible = () => {
      if (document.visibilityState === "visible") void useShopifyCart.getState().sync();
    };
    document.addEventListener("visibilitychange", visible);
    return () => {
      active = false;
      document.removeEventListener("visibilitychange", visible);
    };
  }, []);
  const setOpen = (value: boolean) => {
    setOpenState(value);
    if (value) void useShopifyCart.getState().sync();
  };
  const add = async (id: string, size = 100, quantity = 1) => {
    const p = products.find((p) => p.id === id);
    if (!p) return;
    setOpenState(true);
    await state.add(p, size, quantity);
  };
  return (
    <CartContext.Provider
      value={{
        ...state,
        busy: state.busy || !state.ready,
        products,
        open,
        setOpen,
        add,
        count: state.items.reduce((sum, i) => sum + i.quantity, 0),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("Korpa nije dostupna.");
  return value;
}
