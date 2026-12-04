import { useState } from "react";
import { useSuspenseQuery } from "@tanstack/react-query";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, ArrowLeft, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { money } from "@/data/catalog";
import { useCart } from "@/components/boutique/cart";
import { liveProductsQuery, variantForSize, type LiveProduct } from "@/lib/shopify/storefront";
import { ProductCard, SectionHeading, pageHead, Rating } from "@/components/boutique/shared";
export const Route = createFileRoute("/parfem/$id")({
  loader: async ({ params, context }) => {
    const products = await context.queryClient.ensureQueryData(liveProductsQuery);
    const p = products.find((p) => p.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  head: ({ loaderData }) =>
    pageHead(
      loaderData ? `${loaderData.brand} ${loaderData.name}` : "Parfem nije pronađen",
      loaderData?.description ?? "Istražite mirise Maison Velora.",
    ),
  component: ProductPage,
  errorComponent: ({ error }) => (
    <div className="site-width py-20" role="alert">
      {error instanceof Error ? error.message : 'Parfem trenutno nije dostupan.'}
    </div>
  ),
  notFoundComponent: () => (
    <div className="site-width py-20">
      <h1 className="text-4xl">Parfem nije pronađen</h1>
      <Link to="/prodavnica">Nazad na kolekciju</Link>
    </div>
  ),
});
function ProductPage() {
  const { id } = Route.useParams();
  const { data: products } = useSuspenseQuery(liveProductsQuery);
  const product = products.find((p) => p.id === id);
  if (!product) return <div className="site-width py-20">Parfem nije pronađen.</div>;
  return <ProductDetails key={product.id} product={product} />;
}
function ProductDetails({ product: p }: { product: LiveProduct }) {
  const [size, setSize] = useState(100);
  const [quantity, setQuantity] = useState(1);
  const cart = useCart();
  const selectedVariant = variantForSize(p, size);
  const products = cart.products;
  return (
    <div className="site-width py-10 md:py-14 fade-in">
      <Button asChild variant="link" className="px-0 mb-6 text-xs">
        <Link to="/prodavnica">
          <ArrowLeft />
          Nazad na kolekciju
        </Link>
      </Button>
      <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-start">
        <div className="product-photo !aspect-square">
          <img className="!h-[80%] !w-[80%]" src={p.image} alt={`${p.brand} ${p.name}`} />
        </div>
        <div className="py-3">
          <p className="eyebrow text-muted-foreground">{p.brand}</p>
          <h1 className="page-title mt-3">{p.name}</h1>
          <div className="flex items-center gap-3 my-5">
            <Rating />
          </div>
          <p className="text-2xl font-medium mb-6">
            {selectedVariant ? money(Number(selectedVariant.price.amount)) : "Nije dostupno"}
          </p>
          <p className="text-xs leading-7 text-muted-foreground">{p.description}</p>
          <div className="border-t border-b border-border py-4 my-6 flex gap-6 text-[11px]">
            <span>{p.category}</span>
            <span className="text-muted-foreground">{p.family}</span>
          </div>
          <p className="filter-label">Zapremina</p>
          <div className="flex gap-3 mb-6">
            {[30, 50, 100].map((s) => (
              <Button
                key={s}
                variant={s === size ? "default" : "outline"}
                className="h-11 px-6"
                onClick={() => setSize(s)}
                aria-pressed={s === size}
                disabled={!variantForSize(p, s)?.availableForSale}
              >
                {s} ml
              </Button>
            ))}
          </div>
          <div className="flex gap-3">
            <div className="flex items-center border border-border">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Smanji količinu"
                disabled={quantity <= 1}
                onClick={() => setQuantity((q) => q - 1)}
              >
                <Minus />
              </Button>
              <span className="w-8 text-center">{quantity}</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Povećaj količinu"
                disabled={quantity >= 99}
                onClick={() => setQuantity((q) => q + 1)}
              >
                <Plus />
              </Button>
            </div>
            <Button
              className="flex-1 h-12"
              variant="luxury"
              onClick={() => cart.add(p.id, size, quantity)}
              disabled={cart.busy || !selectedVariant?.availableForSale}
            >
              <ShoppingBag />
              Dodaj u korpu
            </Button>
          </div>
          <p className="flex items-center gap-2 mt-5 text-[10px] text-muted-foreground">
            <Check className="size-3 text-primary" />
            Pažljivo odabran miris iz naše kolekcije
          </p>
        </div>
      </div>
      <section className="py-16 md:py-20">
        <SectionHeading label="KOMPOZICIJA" title="Miris koji se otkriva u slojevima" />
        <div className="grid md:grid-cols-3 gap-8 text-center">
          {[
            { title: "Gornje note", notes: p.top, number: "01" },
            { title: "Srednje note", notes: p.heart, number: "02" },
            { title: "Bazne note", notes: p.base, number: "03" },
          ].map((n) => (
            <div key={n.title} className="border-t border-border pt-6">
              <span className="serif text-3xl text-gold">{n.number}</span>
              <h3 className="text-3xl mt-3 mb-2">{n.title}</h3>
              <p className="text-xs text-muted-foreground">{n.notes.join(" · ")}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-muted-foreground text-center mt-8">
          Mirisne note zasnovane su na dostavljenom izboru glavnih nota.
        </p>
      </section>
      <section className="border-t border-border py-14">
        <SectionHeading label="NASTAVITE ISTRAŽIVANJE" title="Možda će vam se dopasti" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {products
            .filter((other) => other.category === p.category && other.id !== p.id)
            .slice(0, 4)
            .map((other) => (
              <ProductCard key={other.id} product={other} />
            ))}
        </div>
      </section>
    </div>
  );
}
