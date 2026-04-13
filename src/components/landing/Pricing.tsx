import { Check, Scale, Zap, ShieldCheck } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Pricing({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="pricing" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={ref} className="fade-in-section max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
              💳 Investiție
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Investiție pe baza <span className="gradient-text-accent">valorii</span>, nu a orelor
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Nu am tarife fixe pentru că nu construiesc același lucru de două ori. Prețul îl stabilim după ce înțeleg ce pierzi acum și ce câștigi după.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Left: Philosophy */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="font-display text-xl font-bold text-foreground mb-4">Cum determinăm costul?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Evaluăm fiecare proiect pe baza nevoilor tale specifice ca agent imobiliar:
                </p>
              </div>

              <ul className="space-y-6">
                {[
                  { icon: Scale, title: "Complexitatea Sistemului", desc: "Câte platforme integrăm (Instagram, OLX, CRM, Calendar)." },
                  { icon: Zap, title: "Urgența Implementării", desc: "Livrare express în 3 zile sau standard în 7 zile." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                      <item.icon size={18} className="text-foreground" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{item.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Pricing card */}
            <div className="lg:col-span-3">
              <div className="bg-primary rounded-xl p-8 md:p-10 text-primary-foreground relative overflow-hidden">
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-primary-foreground/10 text-[10px] uppercase font-bold tracking-widest border border-primary-foreground/20 mb-6">
                    Estimare Generală
                  </span>

                  <div className="mb-8">
                    <p className="text-sm text-primary-foreground/70 font-medium mb-2">Costul per sistem variază între:</p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-5xl md:text-6xl font-bold tracking-tighter">€300</span>
                      <span className="text-3xl font-light text-primary-foreground/40">–</span>
                      <span className="font-display text-5xl md:text-6xl font-bold tracking-tighter">€800</span>
                    </div>
                    <p className="text-[11px] text-primary-foreground/50 font-bold tracking-wide uppercase mt-3 text-pretty">
                      Ca referință, majoritatea proiectelor se încadrează între 300 și 800 EUR — dar nu ăsta e primul număr la care ar trebui să te uiți. Primul număr e: câte ore recuperezi în fiecare săptămână?
                    </p>
                  </div>

                  <div className="space-y-3 mb-10 text-left">
                    {[
                      "Implementare completă + documentație",
                      "30 de zile suport prioritar",
                      "Actualizări la schimbări de API",
                      "Diagnosticare gratuită inclusă",
                    ].map((f) => (
                      <div key={f} className="flex items-center gap-3">
                        <Check size={14} className="text-success shrink-0" />
                        <span className="text-sm text-primary-foreground/80">{f}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={onOpenCalendly}
                    className="w-full py-4 rounded-lg bg-primary-foreground text-primary font-bold text-sm hover:opacity-90 transition-opacity"
                  >
                    Obține o Estimare Exactă
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
