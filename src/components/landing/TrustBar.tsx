import { Zap, Clock, Euro } from "lucide-react";

const stats = [
  { icon: Zap, label: "Peste 50+ Automatizări Construite" },
  { icon: Clock, label: "10-20h/săptămână Timp Economisit" },
  { icon: Euro, label: "Gamă de Preț €300-5000" },
];

export default function TrustBar() {
  return (
    <div className="border-y border-border py-5">
      <div className="container mx-auto px-4 flex flex-wrap items-center justify-center gap-8 md:gap-16">
        {stats.map((s) => (
          <div key={s.label} className="flex items-center gap-2.5 text-muted-foreground">
            <s.icon size={16} strokeWidth={1.5} />
            <span className="text-sm font-medium">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
