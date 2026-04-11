import { ArrowRight, Play, Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Hero({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Subtle navy gradient mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 80% 60% at 30% 0%, hsl(216 50% 11% / 0.06) 0%, transparent 60%),
            radial-gradient(ellipse 60% 50% at 80% 100%, hsl(43 50% 54% / 0.05) 0%, transparent 60%)
          `,
        }}
      />

      <div
        ref={ref}
        className="fade-in-section relative z-10 container mx-auto px-4 text-center max-w-3xl py-24 lg:py-32"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full border border-border bg-background/80 text-xs font-medium text-muted-foreground">
          🏠 Automatizări AI exclusiv pentru agenți imobiliari
          <span className="w-1.5 h-1.5 rounded-full bg-success" style={{ animation: "pulseDot 2s ease-in-out infinite" }} />
        </div>

        {/* Headline */}
        <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
          Agentul tău AI lucrează{" "}
          <span className="gradient-text-accent">24/7.</span>
          <br />
          Tu închei tranzacțiile.
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Consemnări automate, lead-uri calificate din Instagram și OLX, zero neprezentări la vizionări. Sistemul care aduce proprietăți și clienți noi — fără să ridici un deget.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenCalendly}
            className="btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold"
          >
            Programează Apel Gratuit <ArrowRight size={16} />
          </button>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border px-8 py-3.5 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition-colors"
          >
            <Play size={14} /> Urmărește Demo
          </a>
        </div>

        {/* Trust signals */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-muted-foreground">
          {["Apel gratuit de 15 min", "Fără angajament", "Exclusiv imobiliare"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <Check size={14} className="text-success" /> {t}
            </span>
          ))}
        </div>

        {/* 3 mini stats */}
        <div className="mt-14 grid grid-cols-3 gap-4 max-w-lg mx-auto">
          {[
            { value: "50+", label: "Automatizări" },
            { value: "10-20h", label: "Economie / săpt." },
            { value: "24/7", label: "Disponibilitate" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-2xl font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
