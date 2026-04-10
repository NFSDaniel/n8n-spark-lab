import { CalendarDays, Wrench, Rocket } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const steps = [
  {
    icon: CalendarDays,
    num: "01",
    title: "Apel de Descoperire (15 Min)",
    desc: "Discutăm punctele tale de durere și obiectivele. Nu este nevoie de niciun angajament — doar o conversație.",
    accent: "from-violet-500/15 to-blue-500/10",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
  },
  {
    icon: Wrench,
    num: "02",
    title: "Construcție Automatizare Personalizată",
    desc: "Implementările standard sunt finalizate în 3-7 zile lucrătoare, cu actualizări zilnice de progres. Zero surprize, doar livrare predictibilă.",
    accent: "from-blue-500/15 to-cyan-500/10",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
  },
  {
    icon: Rocket,
    num: "03",
    title: "Lansare și Suport",
    desc: "Implementăm sistemul, oferăm documentație completă și instruim echipa ta. Include 30 de zile de suport prioritar pentru o tranziție perfectă.",
    accent: "from-emerald-500/15 to-teal-500/10",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
];

export default function HowItWorks() {
  const headerRef = useFadeIn();
  const stepsRef = useFadeIn();

  return (
    <section id="process" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-2 absolute left-1/2 -translate-x-1/2 top-0 opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            🚀 Proces
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Proces Simplu.{" "}
            <span className="gradient-text">Rezultate Puternice.</span>
          </h2>
          <p className="mt-3 text-muted-foreground">De la primul apel la automatizarea live în zile, nu luni.</p>
        </div>

        {/* Steps */}
        <div
          ref={stepsRef}
          className="fade-in-section stagger grid md:grid-cols-3 gap-5 max-w-4xl mx-auto relative"
        >
          {/* Connector line — dashed with arrow dots between steps */}
          <div className="hidden md:block absolute top-[2.2rem] left-[calc(33.3%+12px)] right-[calc(33.3%+12px)] z-0 pointer-events-none">
            <div className="relative h-px border-t-2 border-dashed border-border/40 w-full">
              {/* Dot at 1/2 */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-border/60" />
            </div>
          </div>

          {steps.map((s) => (
            <div
              key={s.num}
              className="glass rounded-2xl p-8 card-hover shimmer relative overflow-hidden group"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} rounded-2xl`} />
              <div className="relative z-10">
                {/* Step number */}
                <div className="flex items-center justify-between mb-6">
                  <div className={`w-11 h-11 rounded-xl ${s.iconBg} border border-white/40 flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}>
                    <s.icon size={18} className={s.iconColor} strokeWidth={1.5} />
                  </div>
                  <span className="text-3xl font-black text-foreground/10 select-none group-hover:text-foreground/20 transition-colors duration-300">{s.num}</span>
                </div>
                <h3 className="text-sm font-bold text-foreground mb-3">{s.title}</h3>
                <p className="text-xs text-foreground/65 leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
