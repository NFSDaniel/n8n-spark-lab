import { CalendarDays, Wrench, Rocket } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const steps = [
  {
    icon: CalendarDays,
    num: "01",
    title: "Apel de Descoperire (15 Min)",
    desc: "Discutăm ce te consumă cel mai mult ca agent imobiliar. Zero angajament — doar o conversație.",
  },
  {
    icon: Wrench,
    num: "02",
    title: "Construcție Automatizare",
    desc: "Construiesc sistemul personalizat în 3-7 zile. Primești update-uri zilnice de progres.",
  },
  {
    icon: Rocket,
    num: "03",
    title: "Lansare și Suport",
    desc: "Implementăm totul, te instruiesc și ai 30 de zile de suport inclus. Tu doar închei tranzacții.",
  },
];

export default function HowItWorks() {
  const headerRef = useFadeIn();
  const stepsRef = useFadeIn();

  return (
    <section id="process" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            🚀 Proces
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Proces simplu. <span className="gradient-text">Rezultate puternice.</span>
          </h2>
          <p className="mt-3 text-muted-foreground">De la primul apel la automatizare live în zile, nu luni.</p>
        </div>

        <div
          ref={stepsRef}
          className="fade-in-section stagger grid md:grid-cols-3 gap-5 max-w-4xl mx-auto"
        >
          {steps.map((s) => (
            <div
              key={s.num}
              className="border border-border rounded-xl p-8 card-hover bg-card group"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <s.icon size={18} className="text-foreground" strokeWidth={1.5} />
                </div>
                <span className="font-display text-3xl font-bold text-border select-none">{s.num}</span>
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-3">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
