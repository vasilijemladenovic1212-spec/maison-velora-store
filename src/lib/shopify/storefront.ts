import { queryOptions } from "@tanstack/react-query";
import { products as suppliedProducts, type Product } from "@/data/catalog";
const SHOPIFY_API_VERSION = "2026-10";
const SHOPIFY_STORE_PERMANENT_DOMAIN = "screenshot-perfect-slzvh-maman1qv.myshopify.com";
const SHOPIFY_STOREFRONT_TOKEN = "5f986608361f6b95b366f509200e947c";
export async function storefrontApiRequest<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  const response = await fetch(
    `https://${SHOPIFY_STORE_PERMANENT_DOMAIN}/api/${SHOPIFY_API_VERSION}/graphql.json`,
    {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": SHOPIFY_STOREFRONT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    },
  );
  if (!response.ok)
    throw new Error(`Prodavnica trenutno nije dostupna (${response.status}). Pokušajte ponovo.`);
  const result = (await response.json()) as { data: T; errors?: { message: string }[] };
  if (result.errors?.length) throw new Error(result.errors.map((e) => e.message).join(", "));
  return result.data;
}
export interface ShopVariant {
  id: string;
  title: string;
  sku: string;
  availableForSale: boolean;
  requiresShipping: boolean;
  price: { amount: string; currencyCode: string };
  selectedOptions: { name: string; value: string }[];
}
export interface ShopProduct {
  id: string;
  title: string;
  vendor: string;
  description: string;
  productType: string;
  tags: string[];
  images: { nodes: { url: string; altText: string | null }[] };
  variants: { nodes: ShopVariant[] };
}
export type LiveProduct = Product & { shopifyId: string; image: string; variants: ShopVariant[] };
export const PRODUCT_QUERY = `query Products { products(first:100) { nodes { id title vendor description productType tags images(first:1){nodes{url altText}} variants(first:10){nodes{id title sku availableForSale requiresShipping price{amount currencyCode} selectedOptions{name value}}} } } }`;
export function mapShopProducts(shopProducts: ShopProduct[]): LiveProduct[] {
  return shopProducts
    .flatMap((p) => {
      const tag = p.tags.find((t) => t.startsWith("velora:"));
      const original = suppliedProducts.find((s) => s.id === tag?.slice(7));
      const variant =
        p.variants.nodes.find((v) => v.selectedOptions.some((o) => o.value === "100 ml")) ??
        p.variants.nodes[0];
      if (!original || !variant) return [];
      return [
        {
          ...original,
          name: p.title,
          brand: p.vendor,
          description: p.description,
          price: Number(variant.price.amount),
          shopifyId: p.id,
          image: p.images.nodes[0]?.url ?? "",
          variants: p.variants.nodes,
        },
      ];
    })
    .sort((a, b) => a.id.localeCompare(b.id));
}
export const liveProductsQuery = queryOptions({
  queryKey: ["shopify", "products"],
  queryFn: async () =>
    mapShopProducts(
      (await storefrontApiRequest<{ products: { nodes: ShopProduct[] } }>(PRODUCT_QUERY)).products
        .nodes,
    ),
  staleTime: 60_000,
});
export const variantForSize = (p: LiveProduct, size: number) =>
  p.variants.find((v) => v.selectedOptions.some((o) => o.value === `${size} ml`));
export function formatCheckoutUrl(checkoutUrl: string) {
  const url = new URL(checkoutUrl);
  url.searchParams.set("channel", "online_store");
  url.searchParams.set("locale", "sr");
  return url.toString();
}
export const CART_FIELDS = `id checkoutUrl totalQuantity cost{subtotalAmount{amount currencyCode}} lines(first:100){nodes{id quantity merchandise{... on ProductVariant{id title sku price{amount currencyCode} selectedOptions{name value} product{title vendor images(first:1){nodes{url}}}}}}}`;
export interface ShopCart {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: { amount: string; currencyCode: string } };
  lines: {
    nodes: {
      id: string;
      quantity: number;
      merchandise: ShopVariant & {
        product: { title: string; vendor: string; images: { nodes: { url: string }[] } };
      };
    }[];
  };
}
export interface CartMutation {
  cart: ShopCart | null;
  userErrors: { field: string[] | null; message: string }[];
}
export const CART_QUERY = `query Cart($id:ID!){cart(id:$id){${CART_FIELDS}}}`;
export const CART_CREATE = `mutation Create($input:CartInput!){cartCreate(input:$input){cart{${CART_FIELDS}} userErrors{field message}}}`;
export const CART_ADD = `mutation Add($cartId:ID!,$lines:[CartLineInput!]!){cartLinesAdd(cartId:$cartId,lines:$lines){cart{${CART_FIELDS}} userErrors{field message}}}`;
export const CART_UPDATE = `mutation Update($cartId:ID!,$lines:[CartLineUpdateInput!]!){cartLinesUpdate(cartId:$cartId,lines:$lines){cart{${CART_FIELDS}} userErrors{field message}}}`;
export const CART_REMOVE = `mutation Remove($cartId:ID!,$lineIds:[ID!]!){cartLinesRemove(cartId:$cartId,lineIds:$lineIds){cart{${CART_FIELDS}} userErrors{field message}}}`;
