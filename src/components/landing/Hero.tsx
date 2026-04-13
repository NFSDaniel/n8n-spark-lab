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
          Afacerea ta imobiliară are locuri unde{" "}
          <span className="gradient-text-accent">pierzi timp și bani</span> în fiecare zi.
          <br />
          Eu le găsesc.
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Nu îți vând un bot sau un scraper. Îți analizez ziua de lucru, înțeleg ce te consumă cel mai mult și îți prezint un plan concret — ce poate fi automatizat, ce nu, cât timp economisești și în cât timp livrăm. Abia după aceea discutăm despre sisteme.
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

      </div>
    </section>
  );
}
