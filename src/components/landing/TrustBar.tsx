import { Zap, Clock, Euro } from "lucide-react";

const stats = [
  { icon: Zap, label: "50+ Automations Built" },
  { icon: Clock, label: "10-20h/week Time Saved" },
  { icon: Euro, label: "€300-5000 Project Range" },
];

export default function TrustBar() {
  return (
    <div className="border-y border-border bg-secondary/50 py-5">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-2.5 text-muted-foreground">
            <s.icon size={18} className="text-primary" />
            <span className="text-sm font-medium">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
