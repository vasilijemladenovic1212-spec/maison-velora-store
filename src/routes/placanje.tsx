import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, ArrowLeft, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/boutique/cart";
import { products, money, sizePrice } from "@/data/catalog";
import { productImage } from "@/components/boutique/media";
import { Ornament, pageHead } from "@/components/boutique/shared";
export const Route = createFileRoute("/placanje")({
  head: () =>
    pageHead(
      "Plaćanje — probni pregled",
      "Pregled odabranih parfema i ukupnog iznosa. Plaćanje trenutno nije omogućeno.",
    ),
  component: Checkout,
});
function Checkout() {
  const cart = useCart();
  return (
    <section className="site-width py-16 md:py-20 min-h-[600px]">
      <div className="text-center mb-12">
        <Ornament />
        <div className="eyebrow text-muted-foreground mb-4">VAŠ IZBOR</div>
        <h1 className="page-title">Plaćanje</h1>
      </div>
      <div className="max-w-3xl mx-auto">
        {cart.items.length ? (
          <>
            <div className="bg-muted border-y border-border p-5 flex gap-4 mb-8">
              <LockKeyhole className="size-5 text-gold shrink-0" />
              <div>
                <h2 className="text-2xl">Još malo do vašeg novog mirisa.</h2>
                <p className="text-xs text-muted-foreground leading-6 mt-2">
                  Ovo je probni pregled porudžbine. Plaćanje i slanje porudžbina nisu omogućeni.
                  Nijedan iznos neće biti naplaćen.
                </p>
              </div>
            </div>
            {cart.items.map((item) => {
              const p = products.find((p) => p.id === item.productId);
              return p ? (
                <div
                  key={`${p.id}-${item.size}`}
                  className="flex items-center gap-5 py-5 border-b border-border"
                >
                  <img src={productImage(p.id)} className="w-16 h-20 object-contain" alt={p.name} />
                  <div className="flex-1">
                    <span className="product-brand">{p.brand}</span>
                    <h3 className="text-2xl">{p.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {item.size} ml · Količina: {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm">{money(sizePrice(p, item.size) * item.quantity)}</span>
                </div>
              ) : null;
            })}
            <div className="py-7 space-y-4">
              <div className="flex justify-between text-sm">
                <span>Međuzbir</span>
                <span>{money(cart.total)}</span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Dostava</span>
                <span>Nije obračunata</span>
              </div>
              <div className="flex justify-between text-xl pt-4 border-t border-border">
                <span className="serif text-3xl">Ukupno</span>
                <strong>{money(cart.total)}</strong>
              </div>
            </div>
            <div className="flex flex-wrap justify-between gap-4">
              <Button variant="outline" onClick={() => cart.setOpen(true)}>
                Izmeni korpu
              </Button>
              <Button asChild>
                <Link to="/prodavnica">
                  <ArrowLeft />
                  Nastavi kupovinu
                </Link>
              </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <ShoppingBag className="size-12 text-gold mx-auto" />
            <h2 className="text-3xl my-6">Vaša korpa je prazna</h2>
            <Button asChild>
              <Link to="/prodavnica">Istražite kolekciju</Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
