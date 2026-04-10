import { Check, Sparkles, Scale, Zap, ShieldAlert } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Pricing({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="pricing" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-3 absolute left-1/2 -translate-x-1/2 bottom-0 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        <div ref={ref} className="fade-in-section max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
              💳 Model de Colaborare
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Investiție <span className="gradient-text">Personalizată</span>
            </h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Nicio afacere nu este identică, deci niciun preț nu este standard. Plătești strict pentru arhitectura și complexitatea de care ai nevoie.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Left: Philosophy */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-xl font-bold text-foreground mb-4">Cum determinăm costul?</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Automatizarea este o investiție directă în scalarea afacerii tale. Evaluăm fiecare proiect pe baza a 3 piloni principali:
                </p>
              </div>

              <ul className="space-y-6">
                {[
                  { icon: Scale, title: "Complexitatea Arhitecturii", desc: "Numărul de integrări și logica de procesare a datelor." },
                  { icon: Zap, title: "Urgența Implementării", desc: "Proiecte prioritare cu livrare ultra-rapidă." },
                  { icon: ShieldAlert, title: "Nivelul de Risc", desc: "Protocoale de securitate enterprise pentru date sensibile." },
                ].map((item) => (
                  <li key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center shrink-0 border border-border/50">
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

            {/* Right: The Ticket / Pricing Details */}
            <div className="lg:col-span-3">
              <div className="glass rounded-[2rem] p-8 md:p-10 card-hover relative overflow-hidden bg-foreground shadow-2xl border border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/15 via-transparent to-blue-500/15 rounded-[2rem]" />
                
                <div className="absolute top-0 right-0 p-6 opacity-20">
                  <Sparkles size={120} className="text-white" />
                </div>

                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-white text-[10px] uppercase font-bold tracking-widest border border-white/20 mb-6 backdrop-blur-sm">
                    Estimare Generală
                  </span>
                  
                  <div className="mb-8">
                    <p className="text-sm text-white/70 font-medium mb-2">Costurile per sistem variază între:</p>
                    <div className="flex items-baseline gap-2">
                       <span className="text-5xl md:text-6xl font-black text-white tracking-tighter">€200</span>
                       <span className="text-3xl font-light text-white/50">–</span>
                       <span className="text-5xl md:text-6xl font-black text-white tracking-tighter">€10K+</span>
                    </div>
                    <p className="text-[11px] text-white/50 font-bold tracking-wide uppercase mt-3">Media investiției pentru un sistem complet: €1.5k – €3k</p>
                  </div>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10 backdrop-blur-md">
                      <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-white leading-none mb-3">Implementare + Garanția Funcționării</h4>
                        <ul className="text-xs text-white/70 space-y-2 list-disc list-inside">
                          <li>Taxă unică de construcție (One-time).</li>
                          <li>Mentenanță activă („Taxa de liniște”).</li>
                          <li>Update-uri automate la schimbările de API.</li>
                        </ul>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-3 bg-white/5 rounded-xl p-4 border border-white/10 backdrop-blur-md">
                      <Check size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <h4 className="text-sm font-bold text-white leading-none mb-1.5">Consultanță gratuită</h4>
                        <p className="text-xs text-white/60">Dizolvăm complexitatea într-un apel de 15 minute și îți livrez oferta exactă în 24h.</p>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={onOpenCalendly}
                    className="group relative overflow-hidden w-full py-4 rounded-2xl bg-white text-foreground font-bold text-[15px] shadow-[0_0_40px_rgba(255,255,255,0.4)] transition-all hover:scale-[1.02]"
                  >
                    {/* Shimmer effect inside button */}
                    <span className="absolute inset-0 -translate-x-[150%] skew-x-[30deg] bg-gradient-to-r from-transparent via-foreground/10 to-transparent group-hover:animate-[shimmer_2s_infinite]" />
                    <span className="relative z-10">Obține o Estimare Exactă</span>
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
