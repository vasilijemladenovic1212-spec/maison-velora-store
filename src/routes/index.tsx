import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/components/boutique/media";
import {
  SectionHeading,
  ProductCard,
  Newsletter,
  pageHead,
  Ornament,
} from "@/components/boutique/shared";
import { Benefits } from "@/components/boutique/shell";
import { useCart } from "@/components/boutique/cart";
export const Route = createFileRoute("/")({
  head: () =>
    pageHead(
      "Umetnost bezvremenskih mirisa",
      "Otkrijte Maison Velora: 45 pažljivo odabranih muških, ženskih i unisex parfema svetskih kuća.",
    ),
  component: Index,
});
function Index() {
  const { products } = useCart();
  return (
    <div className="fade-in">
      <section className="hero">
        <img
          className="hero-photo"
          src={images.hero}
          alt="Maison Velora — zlatni parfemski flakoni i bordo ruža"
          fetchPriority="high"
        />
        <div className="site-width hero-content">
          <div className="eyebrow text-gold flex items-center gap-3">
            <span className="w-8 h-px bg-gold" />
            MAISON VELORA · ODABRANI MIRISI
          </div>
          <h1>
            Umetnost
            <br />
            <em>bezvremenskih</em>
            <br />
            mirisa.
          </h1>
          <p className="hero-copy">
            Više od parfema. Izraz vašeg karaktera.
            <br />
            Zakoračite u svet izuzetnih mirisa, gde se tradicija
            <br className="hidden sm:block" /> susreće sa savremenom elegancijom.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Button variant="luxury" className="h-12 px-6 text-[11px]" asChild>
              <Link to="/prodavnica">
                Istražite kolekciju <ArrowRight className="ml-3" />
              </Link>
            </Button>
            <Button variant="heroOutline" className="h-12 px-6 text-[11px]" asChild>
              <Link to="/prica">Otkrijte našu priču</Link>
            </Button>
          </div>
        </div>
        <div className="hero-meta">
          <div className="site-width flex justify-between items-center">
            <span>SVAKI MIRIS ČUVA JEDNU PRIČU.</span>
            <ArrowDown className="size-4 text-gold" />
            <span>VAŠA POČINJE OVDE.</span>
          </div>
        </div>
      </section>
      <Benefits />
      <section className="site-width py-16 md:py-20">
        <SectionHeading
          label="TRI SVETA. BESKRAJNO MOGUĆNOSTI."
          title="Pronađite svoj miris"
          description="Pažljivo odabrane kolekcije za svaki karakter i svaku priliku."
        />
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { category: "Muški", title: "Za njega", image: images.men, label: "SNAGA I KARAKTER" },
            {
              category: "Ženski",
              title: "Za nju",
              image: images.women,
              label: "ELEGANCIJA I NEŽNOST",
            },
            {
              category: "Unisex",
              title: "Bez granica",
              image: images.unisex,
              label: "MIRISI KOJI SPAJAJU",
            },
          ].map((c) => (
            <Link
              to="/prodavnica"
              search={{ kategorija: c.category }}
              className="collection"
              key={c.category}
            >
              <img src={c.image} alt={`${c.category} parfemi`} loading="lazy" />
              <div className="collection-text">
                <span className="eyebrow text-ivory/75">{c.label}</span>
                <h3>{c.title}</h3>
                <span className="text-[10px] inline-flex items-center gap-5">
                  Otkrijte kolekciju <ArrowRight className="size-4 text-gold" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <section className="border-t border-border py-16 md:py-20">
        <div className="site-width">
          <SectionHeading
            label="IKONE PARFIMERIJE"
            title="Najprodavaniji"
            description="Mirisi koji osvajaju. Klasici kojima se uvek vraćamo."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
            {["p01", "p16", "p31", "p11"].map((id) => {
              const p = products.find((p) => p.id === id);
              return p ? <ProductCard key={id} product={p} /> : null;
            })}
          </div>
          <div className="text-center mt-10">
            <Button variant="outline" asChild className="px-7 h-11 text-[11px]">
              <Link to="/prodavnica">
                Pogledajte sve parfeme <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <section className="story-band">
        <div className="site-width grid md:grid-cols-2 gap-12 py-16 md:py-20 items-center">
          <div className="h-[340px] overflow-hidden">
            <img
              className="story-photo"
              src={images.hero}
              alt="Umetnost parfimerije Maison Velora"
              loading="lazy"
            />
          </div>
          <div className="md:pl-10">
            <div className="eyebrow text-gold mb-5">DUŠA MAISON VELORA</div>
            <h2>
              Miris prolazi.
              <br />
              <em>Uspomena ostaje.</em>
            </h2>
            <p className="text-xs text-ivory/65 leading-8 mt-5 max-w-md">
              Verujemo da pravi parfem nije samo miris — već lični potpis. Inspirisani elegancijom
              starih parfemskih salona, biramo kompozicije koje spajaju izuzetno umeće, autentičnost
              i bezvremensku lepotu.
            </p>
            <Button variant="heroOutline" asChild className="mt-7 h-11 text-[11px]">
              <Link to="/prica">
                Naša priča <ArrowRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      <div className="py-10 text-center">
        <Ornament />
        <p className="serif text-2xl md:text-3xl italic">„Parfem je najlepši oblik sećanja.“</p>
      </div>
      <Newsletter />
    </div>
  );
}
