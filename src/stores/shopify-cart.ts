import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import {
  CART_QUERY,
  CART_CREATE,
  CART_ADD,
  CART_UPDATE,
  CART_REMOVE,
  storefrontApiRequest,
  formatCheckoutUrl,
  type ShopCart,
  type CartMutation,
  type LiveProduct,
  variantForSize,
} from "@/lib/shopify/storefront";
import { CASH_ON_DELIVERY_ATTRIBUTE } from "@/lib/shopify/order-policy";
export interface LiveCartItem {
  productId: string;
  size: number;
  quantity: number;
  lineId: string;
  variantId: string;
  name: string;
  brand: string;
  image: string;
  unitPrice: number;
}
interface CartStore {
  items: LiveCartItem[];
  cartId: string | null;
  checkoutUrl: string | null;
  total: number;
  busy: boolean;
  ready: boolean;
  error: string;
  setError: (error: string) => void;
  add: (p: LiveProduct, size: number, quantity: number) => Promise<void>;
  update: (id: string, size: number, quantity: number) => Promise<void>;
  remove: (id: string, size: number) => Promise<void>;
  sync: () => Promise<void>;
  accept: (cart: ShopCart | null) => void;
}
export const useShopifyCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartId: null,
      checkoutUrl: null,
      total: 0,
      busy: false,
      ready: false,
      error: "",
      setError: (error) => set({ error }),
      accept: (cart) => {
        if (!cart || !cart.totalQuantity) {
          set({ items: [], cartId: null, checkoutUrl: null, total: 0 });
          return;
        }
        set({
          cartId: cart.id,
          checkoutUrl: formatCheckoutUrl(cart.checkoutUrl),
          total: Number(cart.cost.subtotalAmount.amount),
          items: cart.lines.nodes.map((line) => ({
            productId: line.merchandise.sku.split("-")[0] ?? "",
            size: Number(
              line.merchandise.selectedOptions
                .find((o) => o.name === "Zapremina")
                ?.value.replace(" ml", "") ?? 100,
            ),
            quantity: line.quantity,
            lineId: line.id,
            variantId: line.merchandise.id,
            name: line.merchandise.product.title,
            brand: line.merchandise.product.vendor,
            image: line.merchandise.product.images.nodes[0]?.url ?? "",
            unitPrice: Number(line.merchandise.price.amount),
          })),
        });
      },
      add: async (p, size, quantity) => {
        if (get().busy) return;
        const variant = variantForSize(p, size);
        if (!variant?.availableForSale) {
          set({ error: "Odabrana zapremina trenutno nije dostupna." });
          return;
        }
        set({ busy: true, error: "" });
        try {
          const current = get();
          const item = current.items.find((i) => i.variantId === variant.id);
          let result: CartMutation;
          if (!current.cartId) {
            result = (
              await storefrontApiRequest<{ cartCreate: CartMutation }>(CART_CREATE, {
                input: {
                  buyerIdentity: { countryCode: "RS" },
                  attributes: [CASH_ON_DELIVERY_ATTRIBUTE],
                  lines: [{ merchandiseId: variant.id, quantity }],
                },
              })
            ).cartCreate;
          } else if (item) {
            result = (
              await storefrontApiRequest<{ cartLinesUpdate: CartMutation }>(CART_UPDATE, {
                cartId: current.cartId,
                lines: [{ id: item.lineId, quantity: Math.min(99, item.quantity + quantity) }],
              })
            ).cartLinesUpdate;
          } else {
            result = (
              await storefrontApiRequest<{ cartLinesAdd: CartMutation }>(CART_ADD, {
                cartId: current.cartId,
                lines: [{ merchandiseId: variant.id, quantity }],
              })
            ).cartLinesAdd;
          }
          handleMutation(result, get().accept);
        } catch (error) {
          set({ error: error instanceof Error ? error.message : "Dodavanje u korpu nije uspelo." });
        } finally {
          set({ busy: false });
        }
      },
      update: async (id, size, quantity) => {
        const current = get();
        if (current.busy || !current.cartId) return;
        const item = current.items.find((i) => i.productId === id && i.size === size);
        if (!item) return;
        set({ busy: true, error: "" });
        try {
          const result = await storefrontApiRequest<{ cartLinesUpdate: CartMutation }>(
            CART_UPDATE,
            {
              cartId: current.cartId,
              lines: [{ id: item.lineId, quantity: Math.max(1, Math.min(99, quantity)) }],
            },
          );
          handleMutation(result.cartLinesUpdate, get().accept);
        } catch (error) {
          set({ error: error instanceof Error ? error.message : "Količina nije promenjena." });
        } finally {
          set({ busy: false });
        }
      },
      remove: async (id, size) => {
        const current = get();
        if (current.busy || !current.cartId) return;
        const item = current.items.find((i) => i.productId === id && i.size === size);
        if (!item) return;
        set({ busy: true, error: "" });
        try {
          const result = await storefrontApiRequest<{ cartLinesRemove: CartMutation }>(
            CART_REMOVE,
            { cartId: current.cartId, lineIds: [item.lineId] },
          );
          handleMutation(result.cartLinesRemove, get().accept);
        } catch (error) {
          set({ error: error instanceof Error ? error.message : "Uklanjanje nije uspelo." });
        } finally {
          set({ busy: false });
        }
      },
      sync: async () => {
        const current = get();
        if (current.busy || !current.cartId) return;
        set({ busy: true });
        try {
          const result = await storefrontApiRequest<{ cart: ShopCart | null }>(CART_QUERY, {
            id: current.cartId,
          });
          get().accept(result.cart);
        } catch (error) {
          set({ error: error instanceof Error ? error.message : "Osvežavanje korpe nije uspelo." });
        } finally {
          set({ busy: false });
        }
      },
    }),
    {
      name: "velora-shopify-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (s) => ({
        items: s.items,
        cartId: s.cartId,
        checkoutUrl: s.checkoutUrl,
        total: s.total,
      }),
    },
  ),
);
function handleMutation(result: CartMutation, accept: (cart: ShopCart | null) => void) {
  if (result.userErrors.length) {
    if (result.userErrors.some((e) => /cart.*(not found|does not exist)/i.test(e.message))) {
      accept(null);
      throw new Error("Korpa je istekla. Dodajte proizvode ponovo.");
    }
    throw new Error(result.userErrors.map((e) => e.message).join(", "));
  }
  if (!result.cart) throw new Error("Korpa nije dostupna. Pokušajte ponovo.");
  accept(result.cart);
}
