import { Clock, Search, Users, TrendingDown } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const painPoints = [
  {
    icon: Clock,
    title: "Ore pierdute pe răspunsuri manuale",
    desc: "Răspunzi la DM-uri pe Instagram, OLX și WhatsApp manual — în timp ce concurența ta automatizează totul.",
  },
  {
    icon: Search,
    title: "Căutare manuală de proprietăți",
    desc: "Verifici zilnic OLX și Storia pentru anunțuri noi. Un scraper poate face asta în 30 de secunde.",
  },
  {
    icon: Users,
    title: "Lead-uri reci și negestionate",
    desc: "Clienții potențiali te contactează, dar nu primesc răspuns la timp. Pierderi de comisioane reale.",
  },
  {
    icon: TrendingDown,
    title: "Neprezentări la vizionări",
    desc: "Fără reminder-uri automate, rata de neprezentare poate ajunge la 40%. Timp irosit, benzină irosită.",
  },
];

export default function PainPoints() {
  const headerRef = useFadeIn();
  const cardsRef = useFadeIn();

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            ⚠️ Problema
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            De ce automatizarea <span className="gradient-text-accent">imobiliară?</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Fiecare oră petrecută pe sarcini repetitive este o oră în care nu închei tranzacții.
          </p>
        </div>

        <div ref={cardsRef} className="fade-in-section stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
          {painPoints.map((p) => (
            <div
              key={p.title}
              className="border border-border rounded-xl p-6 card-hover bg-card"
            >
              <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-5">
                <p.icon size={18} className="text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-2">{p.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
