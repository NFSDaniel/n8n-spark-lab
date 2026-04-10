import { TrendingUp, Euro, Zap } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const metrics = [
  { icon: TrendingUp, value: "10–20h",  label: "Timp Economisit",         sub: "în medie per client" },
  { icon: Euro,       value: "Scalabil",label: "Investiție per Proiect",  sub: "ROI garantat din prima lună" },
  { icon: Zap,        value: "99.9%",   label: "Disponibilitate",         sub: "Execuție instantanee, 24/7/365" },
];

export default function MetricsCards() {
  const ref = useFadeIn();

  return (
    <div className="pb-24 relative">
      <div ref={ref} className="fade-in-section stagger container mx-auto px-4">
        {/* Title Constraint to link with Hero */}
        <div className="text-center mb-10">
          <h3 className="text-xs font-bold tracking-[0.2em] text-foreground/40 uppercase">Performanță în Cifre</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {metrics.map((m) => (
            <div
              key={m.label}
              className="glass rounded-3xl p-7 text-center card-hover shimmer border border-white/40"
            >
              <div className="w-11 h-11 rounded-xl bg-foreground/5 flex items-center justify-center mx-auto mb-5 border border-border/40 shadow-sm">
                <m.icon size={20} className="text-foreground/80" strokeWidth={1.5} />
              </div>
              <p className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">{m.value}</p>
              <p className="text-sm font-bold text-foreground/90 mt-2">{m.label}</p>
              <p className="text-xs font-medium text-foreground/60 mt-1">{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
