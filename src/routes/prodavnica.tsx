import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultFilters, filterProducts, noteGroups, money, type Filters } from "@/data/catalog";
import { ProductCard, pageHead, Ornament } from "@/components/boutique/shared";
import { useCart } from "@/components/boutique/cart";
export const Route = createFileRoute("/prodavnica")({
  validateSearch: z.object({ q: z.string().optional(), kategorija: z.string().optional() }),
  head: () =>
    pageHead(
      "Prodavnica parfema",
      "Istražite 45 originalnih parfema. Pretražite brendove, mirisne note i kolekcije uz cene u dinarima.",
    ),
  component: Store,
});
function Store() {
  const { products } = useCart();
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [local, setLocal] = useState(defaultFilters);
  const [drawer, setDrawer] = useState(false);
  const filters = { ...local, search: search.q ?? "", category: search.kategorija ?? "Svi" };
  const results = filterProducts(filters, products);
  const change = (key: keyof Filters, value: Filters[keyof Filters]) => {
    if (key === "category" || key === "search") {
      navigate({
        search: (old) => ({
          ...old,
          ...(key === "search" ? { q: String(value) } : { kategorija: String(value) }),
        }),
        replace: true,
      });
    } else setLocal((old) => ({ ...old, [key]: value }));
  };
  const clear = () => {
    setLocal(defaultFilters);
    navigate({ search: {}, replace: true });
  };
  const filterContent = (
    <>
      <div className="flex items-center justify-between">
        <h2 className="serif text-2xl">Filteri</h2>
        <Button variant="link" size="sm" className="text-[10px] px-0" onClick={clear}>
          Ukloni sve filtere
        </Button>
      </div>
      <div className="filter-group">
        <div className="filter-label">Kategorija</div>
        {["Svi", "Muški", "Ženski", "Unisex"].map((c) => (
          <label key={c} className="check-label">
            <input
              type="radio"
              name="category"
              checked={filters.category === c}
              onChange={() => change("category", c)}
            />
            {c === "Svi" ? "Svi parfemi" : c}
            <span className="ml-auto text-muted-foreground text-[10px]">
              {c === "Svi" ? products.length : products.filter((p) => p.category === c).length}
            </span>
          </label>
        ))}
      </div>
      <div className="filter-group">
        <div className="filter-label">Cena</div>
        <div className="grid grid-cols-2 gap-2">
          <label className="text-[9px] text-muted-foreground">
            Od (RSD)
            <input
              type="number"
              min="0"
              max="40000"
              className="w-full mt-1 !p-2 text-xs"
              aria-label="Minimalna cena"
              value={filters.min}
              onChange={(e) => change("min", Math.max(0, Number(e.target.value)))}
            />
          </label>
          <label className="text-[9px] text-muted-foreground">
            Do (RSD)
            <input
              type="number"
              min="0"
              max="40000"
              className="w-full mt-1 !p-2 text-xs"
              aria-label="Maksimalna cena"
              value={filters.max}
              onChange={(e) => change("max", Math.max(0, Number(e.target.value)))}
            />
          </label>
        </div>
        <input
          type="range"
          min="0"
          max="40000"
          step="500"
          aria-label="Raspon cene"
          className="w-full mt-4 !p-0 accent-primary"
          value={filters.max}
          onChange={(e) => change("max", Number(e.target.value))}
        />
        <div className="flex justify-between text-[9px] text-muted-foreground">
          <span>{money(filters.min)}</span>
          <span>{money(filters.max)}</span>
        </div>
      </div>
      <div className="filter-group">
        <div className="filter-label">Mirisne note</div>
        {Object.keys(noteGroups).map((n) => (
          <label className="check-label" key={n}>
            <input
              type="checkbox"
              checked={filters.notes.includes(n)}
              onChange={() =>
                change(
                  "notes",
                  filters.notes.includes(n)
                    ? filters.notes.filter((x) => x !== n)
                    : [...filters.notes, n],
                )
              }
            />
            {n}
          </label>
        ))}
      </div>
      <div className="filter-group">
        <label className="filter-label block" htmlFor="family">
          Mirisna porodica
        </label>
        <select
          id="family"
          aria-label="Mirisna porodica"
          className="w-full text-xs"
          value={filters.family}
          onChange={(e) => change("family", e.target.value)}
        >
          <option value="Sve">Sve porodice</option>
          {[...new Set(products.map((p) => p.family))].map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
      </div>
    </>
  );
  return (
    <div className="site-width py-12 md:py-16 fade-in">
      <div className="text-center mb-10">
        <Ornament />
        <div className="eyebrow text-muted-foreground mb-4">MAISON VELORA · ODABRANA KOLEKCIJA</div>
        <h1 className="page-title">Svet izuzetnih mirisa</h1>
        <p className="text-xs text-muted-foreground mt-4">
          45 parfema. Beskrajno mnogo priča. Pronađite svoju.
        </p>
      </div>
      <div className="flex items-center border border-border bg-card mb-9">
        <Search className="size-4 text-muted-foreground ml-4" />
        <input
          type="search"
          className="flex-1 min-w-0 !border-0 !bg-transparent !py-4"
          placeholder="Pretražite parfem ili brend..."
          aria-label="Pretraži parfem ili brend"
          value={filters.search}
          onChange={(e) => change("search", e.target.value)}
        />
        {filters.search && (
          <Button
            variant="ghost"
            size="icon"
            aria-label="Obriši pretragu"
            onClick={() => change("search", "")}
          >
            <X />
          </Button>
        )}
      </div>
      <div className="flex gap-10">
        <aside className="hidden lg:block w-56 shrink-0">{filterContent}</aside>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5 mb-6">
            <div className="flex items-center gap-3">
              <Button variant="outline" className="lg:hidden" onClick={() => setDrawer(true)}>
                <SlidersHorizontal />
                Filteri
              </Button>
              <p className="text-xs text-muted-foreground" role="status">
                Prikazano {results.length} od {products.length} parfema
              </p>
            </div>
            <select
              aria-label="Sortiraj parfeme"
              className="text-xs !py-2"
              value={filters.sort}
              onChange={(e) => change("sort", e.target.value)}
            >
              <option value="featured">Naš izbor</option>
              <option value="price-asc">Cena: rastuće</option>
              <option value="price-desc">Cena: opadajuće</option>
              <option value="name">Naziv: A–Z</option>
              <option value="newest">Najnoviji u kolekciji</option>
            </select>
          </div>
          {results.length ? (
            <div className="grid grid-cols-2 xl:grid-cols-3 gap-x-5 gap-y-10">
              {results.map((p) => (
                <ProductCard key={p.id} product={p} details />
              ))}
            </div>
          ) : (
            <div className="text-center py-24">
              <Search className="size-8 text-gold mx-auto mb-5" />
              <h2 className="text-3xl">Nijedan miris nije pronađen</h2>
              <p className="text-xs text-muted-foreground my-4">
                Pokušajte sa drugim pojmom ili uklonite filtere.
              </p>
              <Button variant="outline" onClick={clear}>
                Ukloni sve filtere
              </Button>
            </div>
          )}
        </div>
      </div>
      {drawer && (
        <>
          <div className="scrim" onClick={() => setDrawer(false)} />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Filteri"
            className="cart-panel overflow-y-auto"
          >
            <div className="flex justify-end">
              <Button
                variant="ghost"
                size="icon"
                aria-label="Zatvori filtere"
                onClick={() => setDrawer(false)}
              >
                <X />
              </Button>
            </div>
            {filterContent}
            <Button className="mt-6" onClick={() => setDrawer(false)}>
              Prikaži {results.length} parfema
            </Button>
          </aside>
        </>
      )}
    </div>
  );
}
