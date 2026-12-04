import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  Search,
  ShoppingBag,
  Menu,
  X,
  ArrowRight,
  Minus,
  Plus,
  Trash2,
  Flower2,
  Instagram,
  Mail,
  MapPin,
  Truck,
  ShieldCheck,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "./cart";
import { money } from "@/data/catalog";
export function Brand() {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-2">
        <Flower2 className="size-5 text-gold" />
        <span className="brand">MAISON VELORA</span>
      </div>
      <div className="brand-sub">UMETNOST PARFIMERIJE</div>
    </div>
  );
}
export function Header() {
  const cart = useCart();
  const [menu, setMenu] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => setMenu(false), [pathname]);
  return (
    <>
      <div className="bg-forest text-ivory text-center py-2 text-[9px] tracking-widest">
        PAŽLJIVO ODABRANI MIRISI. BEZVREMENSKA ELEGANCIJA.
      </div>
      <header className="sticky top-0 z-40 bg-background border-b border-border">
        <div className="site-width h-[86px] flex items-center justify-between gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Otvori meni"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </Button>
          <Link to="/" aria-label="Maison Velora — Početna">
            <Brand />
          </Link>
          <nav className="hidden md:flex gap-9 items-center" aria-label="Glavna navigacija">
            {(
              [
                { to: "/", name: "Početna" },
                { to: "/prodavnica", name: "Prodavnica" },
                { to: "/prica", name: "Naša priča" },
                { to: "/kontakt", name: "Kontakt" },
              ] as const
            ).map((n) => (
              <Link key={n.to} to={n.to} className="nav-link" data-active={pathname === n.to}>
                {n.name}
              </Link>
            ))}
          </nav>
          <div className="flex gap-3">
            <Button asChild variant="ghost" size="icon" aria-label="Pretraži parfeme">
              <Link to="/prodavnica" search={{ q: "", kategorija: "Svi" }}>
                <Search className="size-[18px]" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Otvori korpu (${cart.count})`}
              onClick={() => cart.setOpen(true)}
              className="relative"
            >
              <ShoppingBag className="size-[18px]" />
              {cart.count > 0 && (
                <span className="absolute -top-1 -right-1 bg-burgundy text-ivory text-[9px] min-w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.count}
                </span>
              )}
            </Button>
          </div>
        </div>
        {menu && (
          <nav className="md:hidden border-t border-border p-5 flex flex-col gap-5">
            <Link to="/">Početna</Link>
            <Link to="/prodavnica">Prodavnica</Link>
            <Link to="/prica">Naša priča</Link>
            <Link to="/kontakt">Kontakt</Link>
          </nav>
        )}
      </header>
    </>
  );
}
export function Benefits() {
  return (
    <div className="border-b border-border">
      <div className="site-width grid grid-cols-3 py-5 gap-2 text-center">
        {[
          { icon: ShieldCheck, label: "Odabrani svetski brendovi" },
          { icon: Gift, label: "Mirisi za posebne trenutke" },
          { icon: Truck, label: "Pažnja u svakom detalju" },
        ].map(({ icon: Icon, label }) => (
          <div key={label} className="flex justify-center items-center gap-2 md:gap-3">
            <Icon className="text-gold size-4 shrink-0" />
            <span className="text-[8px] md:text-[10px]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Footer() {
  return (
    <footer className="bg-muted border-t border-border pt-14 pb-6">
      <div className="site-width grid grid-cols-1 md:grid-cols-[1.7fr_1fr_1fr] gap-10 pb-12">
        <div className="max-w-[300px]">
          <Link to="/" className="inline-block">
            <Brand />
          </Link>
          <p className="text-xs text-muted-foreground leading-7 mt-6">
            Mesto gde miris postaje uspomena.
            <br />
            Odabrani parfemi. Bezvremenska elegancija.
          </p>
          <div className="flex gap-4 mt-5">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              <Instagram className="size-4" />
            </a>
            <a href="mailto:bonjour@maisonvelora.example" aria-label="Imejl">
              <Mail className="size-4" />
            </a>
          </div>
        </div>
        <div>
          <div className="eyebrow mb-5">ISTRAŽITE</div>
          <div className="flex flex-col gap-4">
            <Link className="footer-link" to="/prodavnica">
              Svi parfemi
            </Link>
            <Link className="footer-link" to="/prodavnica" search={{ kategorija: "Muški" }}>
              Muški parfemi
            </Link>
            <Link className="footer-link" to="/prodavnica" search={{ kategorija: "Ženski" }}>
              Ženski parfemi
            </Link>
            <Link className="footer-link" to="/prodavnica" search={{ kategorija: "Unisex" }}>
              Unisex parfemi
            </Link>
          </div>
        </div>
        <div>
          <div className="eyebrow mb-5">MAISON VELORA</div>
          <div className="flex flex-col gap-4">
            <Link className="footer-link" to="/prica">
              Naša priča
            </Link>
            <Link className="footer-link" to="/kontakt">
              Kontaktirajte nas
            </Link>
            <span className="footer-link flex gap-2">
              <MapPin className="size-3" />
              Beograd, Srbija · primer lokacije
            </span>
            <span className="footer-link">bonjour@maisonvelora.example</span>
          </div>
        </div>
      </div>
      <div className="site-width border-t border-border pt-6 flex flex-wrap justify-between gap-3 text-[9px] text-muted-foreground">
        <span>© {new Date().getFullYear()} Maison Velora. Sva prava zadržana.</span>
        <span>Sa ljubavlju prema umetnosti parfimerije.</span>
      </div>
    </footer>
  );
}
export function CartDrawer() {
  const cart = useCart();
  useEffect(() => {
    if (!cart.open) return;
    const old = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") cart.setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = old;
      document.removeEventListener("keydown", close);
    };
  }, [cart.open]);
  if (!cart.open) return null;
  return (
    <>
      <div className="scrim" onClick={() => cart.setOpen(false)} />
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label="Korpa">
        <div className="flex justify-between items-center border-b border-border pb-5">
          <h2 className="text-3xl">
            Vaša korpa <span className="text-lg text-muted-foreground">({cart.count})</span>
          </h2>
          <Button
            variant="ghost"
            size="icon"
            aria-label="Zatvori korpu"
            onClick={() => cart.setOpen(false)}
            autoFocus
          >
            <X />
          </Button>
        </div>
        {cart.error && (
          <p role="alert" className="text-xs text-destructive py-3">
            {cart.error}
          </p>
        )}
        {cart.busy && (
          <p role="status" className="text-xs text-muted-foreground py-3">
            Ažuriranje korpe…
          </p>
        )}
        {cart.items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-5">
            <ShoppingBag className="size-12 text-gold" />
            <h3 className="text-3xl">Korpa je prazna</h3>
            <p className="text-xs text-muted-foreground">Pronađite miris koji priča vašu priču.</p>
            <Button asChild onClick={() => cart.setOpen(false)}>
              <Link to="/prodavnica">
                Istražite kolekciju <ArrowRight />
              </Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-5">
              {cart.items.map((item) => {
                return (
                  <div
                    key={`${item.productId}-${item.size}`}
                    className="flex gap-4 border-b border-border py-5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-24 object-contain bg-card"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="product-brand">{item.brand}</span>
                      <h3 className="text-2xl">{item.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {item.size} ml · {money(item.unitPrice)}
                      </p>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center border border-border">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Smanji količinu: ${item.name}`}
                            onClick={() =>
                              cart.update(item.productId, item.size, item.quantity - 1)
                            }
                            disabled={item.quantity === 1 || cart.busy}
                          >
                            <Minus />
                          </Button>
                          <span className="w-7 text-center">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={`Povećaj količinu: ${item.name}`}
                            onClick={() =>
                              cart.update(item.productId, item.size, item.quantity + 1)
                            }
                            disabled={cart.busy}
                          >
                            <Plus />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          aria-label={`Ukloni: ${item.name}`}
                          onClick={() => cart.remove(item.productId, item.size)}
                          disabled={cart.busy}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-border pt-6">
              <div className="flex justify-between mb-2">
                <span>Međuzbir</span>
                <strong>{money(cart.total)}</strong>
              </div>
              <p className="text-[10px] text-muted-foreground mb-6">
                Dostava se obračunava pri završetku porudžbine.
              </p>
              <Button
                asChild
                className="w-full h-12"
                variant="luxury"
                onClick={() => cart.setOpen(false)}
              >
                <Link to="/placanje">
                  Nastavi na plaćanje <ArrowRight />
                </Link>
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
