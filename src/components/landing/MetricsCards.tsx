import { useFadeIn } from "@/hooks/useFadeIn";

export default function MetricsCards() {
  const ref = useFadeIn();

  return (
    <section className="py-12 border-y border-border/50 bg-card/30 relative">
      <div className="container mx-auto px-4">
        <div
          ref={ref}
          className="fade-in-section grid grid-cols-3 gap-4 max-w-4xl mx-auto divide-x divide-border/50"
        >
          {[
            { value: "50+", label: "Automatizări Imobiliare" },
            { value: "10-20h", label: "Salvate Săptămânal" },
            { value: "24/7", label: "Disponibilitate Agenți AI" },
          ].map((s) => (
            <div key={s.label} className="text-center px-4">
              <p className="font-display text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">{s.value}</p>
              <p className="text-sm font-medium text-muted-foreground mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
