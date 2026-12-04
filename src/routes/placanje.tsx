import { createFileRoute, Link } from "@tanstack/react-router";
import { ShoppingBag, ArrowLeft, Truck, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/components/boutique/cart";
import { money } from "@/data/catalog";
import { Ornament, pageHead } from "@/components/boutique/shared";
export const Route = createFileRoute("/placanje")({
  head: () =>
    pageHead(
      "Završite porudžbinu",
      "Pregled odabranih parfema i nastavak na poručivanje. Željeni način plaćanja: pouzećem.",
    ),
  component: Checkout,
});
function Checkout() {
  const cart = useCart();
  const checkout = () => {
    if (!cart.checkoutUrl || cart.busy) return;
    const opened = window.open(cart.checkoutUrl, "_blank", "noopener,noreferrer");
    void opened;
  };
  return (
    <section className="site-width py-16 md:py-20 min-h-[600px]">
      <div className="text-center mb-12">
        <Ornament />
        <div className="eyebrow text-muted-foreground mb-4">VAŠ IZBOR</div>
        <h1 className="page-title">Završite porudžbinu</h1>
      </div>
      <div className="max-w-3xl mx-auto">
        {!cart.ready ? (
          <p role="status" className="text-center py-12 text-muted-foreground">
            Učitavanje korpe…
          </p>
        ) : cart.items.length ? (
          <>
            <div className="bg-muted border-y border-border p-5 flex gap-4 mb-8">
              <Truck className="size-5 text-gold shrink-0" />
              <div>
                <h2 className="text-2xl">Željeni način plaćanja: pouzećem</h2>
                <p className="text-xs text-muted-foreground leading-6 mt-2">
                  U sledećem koraku unesite podatke za dostavu i izaberite plaćanje pouzećem, ako je
                  omogućeno. Porudžbina se potvrđuje tek na kraju tog koraka.
                </p>
              </div>
            </div>
            {cart.items.map((item) => (
              <div
                key={item.variantId}
                className="flex items-center gap-5 py-5 border-b border-border"
              >
                <img src={item.image} className="w-16 h-20 object-contain" alt={item.name} />
                <div className="flex-1 min-w-0">
                  <span className="product-brand">{item.brand}</span>
                  <h3 className="text-2xl">{item.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {item.size} ml · Količina: {item.quantity}
                  </p>
                </div>
                <span className="text-sm shrink-0">{money(item.unitPrice * item.quantity)}</span>
              </div>
            ))}
            <div className="py-7 space-y-4">
              <div className="flex justify-between text-sm">
                <span>Međuzbir</span>
                <span>{money(cart.total)}</span>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Dostava</span>
                <span>Obračun u sledećem koraku</span>
              </div>
              <div className="flex justify-between text-xl pt-4 border-t border-border">
                <span className="serif text-3xl">Ukupno bez dostave</span>
                <strong>{money(cart.total)}</strong>
              </div>
            </div>
            {cart.error && (
              <p role="alert" className="text-destructive text-xs mb-4">
                {cart.error}
              </p>
            )}
            <Button
              variant="luxury"
              className="w-full h-12 mb-4"
              disabled={cart.busy || !cart.checkoutUrl}
              onClick={checkout}
            >
              {cart.busy ? <Loader2 className="animate-spin" /> : <ExternalLink />}Nastavi na
              poručivanje
            </Button>
            <p className="text-[10px] text-muted-foreground text-center mb-7">
              Otvara se nova kartica za podatke kupca, dostavu i potvrdu porudžbine.
            </p>
            <div className="flex flex-wrap justify-between gap-4">
              <Button variant="outline" onClick={() => cart.setOpen(true)}>
                Izmeni korpu
              </Button>
              <Button asChild variant="ghost">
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
