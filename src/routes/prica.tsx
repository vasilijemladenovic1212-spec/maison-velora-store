import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { images } from "@/components/boutique/media";
import { Newsletter, Ornament, pageHead } from "@/components/boutique/shared";
export const Route = createFileRoute("/prica")({
  head: () =>
    pageHead(
      "Naša priča",
      "Maison Velora spaja eleganciju viktorijanskih parfemskih salona sa savremenim duhom. Otkrijte našu filozofiju.",
    ),
  component: Story,
});
function Story() {
  return (
    <div className="fade-in">
      <section className="hero">
        <img className="hero-photo" src={images.hero} alt="Maison Velora — umetnost parfimerije" />
        <div className="site-width hero-content">
          <div className="eyebrow text-gold">NAŠA PRIČA</div>
          <h1>
            Maison Velora.
            <br />
            <em>Umetnost osećaja.</em>
          </h1>
          <p className="hero-copy">Inspirisani prošlošću. Posvećeni vašoj priči.</p>
        </div>
      </section>
      <section className="site-width py-20 max-w-3xl text-center">
        <Ornament />
        <h2 className="text-5xl mb-8">Jedan miris. Hiljadu uspomena.</h2>
        <p className="text-sm leading-9 text-muted-foreground">
          Maison Velora je zamišljena kao savremeni parfemski salon — mesto susreta bezvremenske
          estetike i najlepših svetskih kompozicija. Naša inspiracija potiče iz viktorijanske
          ljubavi prema detaljima: prefinjenog stakla, bogatih tekstura i lepote malih rituala.
        </p>
        <p className="text-sm leading-9 text-muted-foreground mt-6">
          Ne pravimo sopstvene parfeme. Biramo one koji nas inspirišu. Od poznatih klasika do
          izražajnih niche mirisa, naša kolekcija predstavlja različite karaktere, raspoloženja i
          trenutke. Verujemo da izuzetan miris ne prati trend — on prati vas.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-14 border-t border-border pt-10">
          {["Umeće", "Autentičnost", "Bezvremenost"].map((s, i) => (
            <div key={s}>
              <span className="text-gold serif text-2xl">0{i + 1}</span>
              <h3 className="text-3xl mt-3">{s}</h3>
            </div>
          ))}
        </div>
        <Button asChild variant="luxury" className="h-12 mt-12">
          <Link to="/prodavnica">
            Pronađite svoj miris <ArrowRight />
          </Link>
        </Button>
      </section>
      <Newsletter />
    </div>
  );
}
