import { TrendingUp, Euro, Zap } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const metrics = [
  { icon: TrendingUp, value: "10-20h", label: "Time Saved Weekly", color: "from-primary to-secondary" },
  { icon: Euro, value: "€300-5K", label: "Project Range", color: "from-secondary to-primary" },
  { icon: Zap, value: "24/7", label: "Automation Uptime", color: "from-cyan-500 to-primary" },
];

export default function MetricsCards() {
  const ref = useFadeIn();

  return (
    <div className="relative z-10 -mt-16 pb-8">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`glass-card rounded-2xl p-6 border-glow-hover ${i === 1 ? "sm:-translate-y-2" : ""}`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${m.color} flex items-center justify-center mb-3`}>
                <m.icon size={20} className="text-primary-foreground" />
              </div>
              <p className="text-2xl font-bold text-foreground">{m.value}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
