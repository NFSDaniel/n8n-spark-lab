import { TrendingUp, Euro, Zap } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const metrics = [
  { icon: TrendingUp, value: "10-20h", label: "Time Saved Weekly" },
  { icon: Euro, value: "€300-5K", label: "Project Range" },
  { icon: Zap, value: "24/7", label: "Automation Uptime" },
];

export default function MetricsCards() {
  const ref = useFadeIn();

  return (
    <div className="pb-16">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-px bg-border rounded-xl overflow-hidden max-w-3xl mx-auto border border-border">
          {metrics.map((m) => (
            <div key={m.label} className="bg-card p-8 text-center">
              <m.icon size={20} className="text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
              <p className="text-2xl font-bold text-foreground">{m.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{m.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
