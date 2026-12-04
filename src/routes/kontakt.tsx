import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Ornament, pageHead } from "@/components/boutique/shared";
export const Route = createFileRoute("/kontakt")({
  head: () =>
    pageHead(
      "Kontakt",
      "Kontaktirajte Maison Velora. Tu smo za pitanja o parfemima i izboru mirisa.",
    ),
  component: Contact,
});
function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section className="site-width py-16 md:py-20 fade-in">
      <div className="text-center mb-14">
        <Ornament />
        <div className="eyebrow text-muted-foreground mb-4">ZAPOČNIMO RAZGOVOR</div>
        <h1 className="page-title">Tu smo za vas.</h1>
        <p className="text-xs text-muted-foreground mt-5">
          Pitanje, inspiracija ili pomoć pri izboru? Pišite nam.
        </p>
      </div>
      <div className="grid md:grid-cols-[1fr_1.4fr] gap-12 lg:gap-24 max-w-5xl mx-auto">
        <div>
          <h2 className="text-4xl mb-5">Vaš miris, naša pažnja.</h2>
          <p className="text-xs text-muted-foreground leading-7 mb-8">
            Rado ćemo vam pomoći da istražite našu kolekciju i pronađete kompoziciju koja odgovara
            vašem karakteru.
          </p>
          <div className="space-y-7">
            {[
              { icon: Mail, title: "Pišite nam", text: "bonjour@maisonvelora.example" },
              { icon: Phone, title: "Pozovite nas", text: "+381 11 000 0000 · primer broja" },
              { icon: MapPin, title: "Naš salon", text: "Beograd, Srbija · primer adrese" },
            ].map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <Icon className="size-5 text-gold mt-1" />
                <div>
                  <p className="text-xs font-medium mb-2">{title}</p>
                  <p className="text-xs text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-muted-foreground mt-8">
            Kontakt podaci su ilustrativni dok salon ne bude otvoren.
          </p>
        </div>
        <div>
          {sent ? (
            <div role="status" className="border-y border-border py-16 text-center">
              <CheckCircle2 className="size-10 text-gold mx-auto mb-5" />
              <h2 className="text-4xl">Hvala vam na poruci.</h2>
              <p className="text-xs text-muted-foreground leading-7 mt-4">
                Probni obrazac je uspešno popunjen.
                <br />
                Poruka nije poslata — slanje još nije povezano.
              </p>
              <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>
                Nova poruka
              </Button>
            </div>
          ) : (
            <form
              className="space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
              }}
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <label className="block text-xs">
                  Ime i prezime
                  <input
                    required
                    minLength={2}
                    name="name"
                    autoComplete="name"
                    placeholder="Vaše ime"
                    className="block w-full mt-2"
                    onInvalid={(e) =>
                      e.currentTarget.setCustomValidity("Unesite ime i prezime (najmanje 2 znaka).")
                    }
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </label>
                <label className="block text-xs">
                  Imejl adresa
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="vas@primer.rs"
                    className="block w-full mt-2"
                    onInvalid={(e) =>
                      e.currentTarget.setCustomValidity("Unesite ispravnu imejl adresu.")
                    }
                    onInput={(e) => e.currentTarget.setCustomValidity("")}
                  />
                </label>
              </div>
              <label className="block text-xs">
                Tema
                <input
                  required
                  name="subject"
                  placeholder="Kako možemo da pomognemo?"
                  className="block w-full mt-2"
                  onInvalid={(e) => e.currentTarget.setCustomValidity("Unesite temu poruke.")}
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                />
              </label>
              <label className="block text-xs">
                Poruka
                <textarea
                  required
                  minLength={10}
                  name="message"
                  rows={6}
                  placeholder="Vaša poruka..."
                  className="block w-full mt-2 resize-y"
                  onInvalid={(e) =>
                    e.currentTarget.setCustomValidity("Unesite poruku od najmanje 10 znakova.")
                  }
                  onInput={(e) => e.currentTarget.setCustomValidity("")}
                />
              </label>
              <p className="text-[10px] text-muted-foreground">
                Probni obrazac — poruka neće biti poslata.
              </p>
              <Button type="submit" variant="luxury" className="h-12 px-7">
                Pošalji poruku <ArrowRight />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
