import { Link } from "@tanstack/react-router";
import { ArrowRight, Star, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type Product, money } from "@/data/catalog";
import { productImage } from "./media";
import { useCart } from "./cart";
export const pageHead = (title: string, description: string) => ({
  meta: [
    { title: `${title} | Maison Velora` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | Maison Velora` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ],
});
export function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      ✧
    </div>
  );
}
export function SectionHeading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <Ornament />
      <div className="eyebrow text-muted-foreground">{label}</div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}
export function Rating({ value }: { value: number }) {
  return (
    <span className="inline-flex shrink-0 items-center gap-1 text-[10px] text-muted-foreground" title="Urednička ocena">
      <Star className="size-3 fill-gold text-gold" />
      {value.toFixed(1).replace(".", ",")} <span className="text-muted-foreground">/ 5</span>
    </span>
  );
}
export function ProductCard({ product, details = false }: { product: Product; details?: boolean }) {
  const { add } = useCart();
  return (
    <article className="product-card min-w-0">
      <Link to="/parfem/$id" params={{ id: product.id }} className="product-photo">
        <img
          src={productImage(product.id)}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
        />
        <span className="product-badge">{product.category}</span>
      </Link>
      <div className="pt-5">
        <div className="flex justify-between gap-2">
          <span className="product-brand">{product.brand}</span>
          <Rating value={product.rating} />
        </div>
        <Link to="/parfem/$id" params={{ id: product.id }}>
          <h3>{product.name}</h3>
        </Link>
        {details && (
          <>
            <p className="text-[10px] text-muted-foreground mb-2">{product.family} · 100 ml</p>
            <p className="text-[11px] text-muted-foreground leading-relaxed min-h-8">
              {product.notes.join(" · ")}
            </p>
          </>
        )}
        <div className="flex items-center justify-between gap-2 mt-4">
          <span className="text-sm font-medium">{money(product.price)}</span>
          <Button
            variant="outline"
            size="icon"
            aria-label={`Dodaj u korpu: ${product.name}`}
            title="Dodaj u korpu"
            onClick={() => add(product.id)}
          >
            <Plus className="size-4" />
          </Button>
        </div>
        {details && (
          <Button variant="link" size="sm" asChild className="px-0 mt-2">
            <Link to="/parfem/$id" params={{ id: product.id }}>
              Pogledaj detalje <ArrowRight />
            </Link>
          </Button>
        )}
      </div>
    </article>
  );
}
export function Newsletter() {
  return (
    <section className="border-t border-border py-16">
      <div className="site-width flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <div className="eyebrow text-muted-foreground mb-3">PISMA IZ MAISON VELORA</div>
          <h2 className="text-4xl">Mirisne priče, samo za vas.</h2>
          <p className="text-xs text-muted-foreground mt-3">
            Noviteti, inspiracija i pažljivo odabrani mirisi.
          </p>
        </div>
        <form
          className="w-full md:w-[390px]"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const message = form.querySelector("[role=status]");
            if (message)
              message.textContent =
                "Hvala na interesovanju. Prijava je prikazana kao probni pregled; adresa nije poslata.";
          }}
        >
          <div className="flex border-b border-foreground">
            <input
              required
              type="email"
              aria-label="Vaša imejl adresa"
              placeholder="Vaša imejl adresa"
              className="min-w-0 flex-1 !border-0 !bg-transparent !px-0"
            />
            <Button variant="ghost" type="submit" size="icon" aria-label="Prijavi se">
              <ArrowRight />
            </Button>
          </div>
          <p className="text-[10px] text-muted-foreground mt-3">
            Probna prijava. Vaša privatnost nam je važna.
          </p>
          <p role="status" className="text-xs mt-2 text-primary" />
        </form>
      </div>
    </section>
  );
}
