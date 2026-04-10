import { ArrowRight, Play, Check, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Hero({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* ── Floating orbs ── */}
      <div className="orb orb-1 -top-40 -left-32 pointer-events-none" />
      <div className="orb orb-2 top-1/4 -right-40 pointer-events-none" />
      <div className="orb orb-3 bottom-0 left-1/3 pointer-events-none" />

      {/* ── Subtle grid ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(hsl(220 25% 8% / 0.03) 1px, transparent 1px), linear-gradient(90deg, hsl(220 25% 8% / 0.03) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div
        ref={ref}
        className="fade-in-section relative z-10 container mx-auto px-4 text-center max-w-4xl py-24 lg:py-32"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass-pill text-xs font-medium text-muted-foreground">
          <Sparkles size={12} className="text-violet-500" />
          16 Ani · Peste 50+ Automatizări Construite
          <span className="w-1.5 h-1.5 rounded-full bg-success" style={{ animation: "pulseDot 2s ease-in-out infinite" }} />
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05] max-w-4xl mx-auto">
          Recuperezi <span className="gradient-text">10-15 ore</span> de muncă manuală săptămânal.
        </h1>

        <p className="mt-6 text-xl sm:text-2xl font-light text-foreground tracking-tight max-w-3xl mx-auto">
          Implementăm arhitecturi AI care rulează în locul tău.
        </p>

        <p className="mt-6 text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Sisteme de automatizare B2B care elimină eroarea umană și maximizează profitul. Fără jargon tehnic, doar rezultate măsurabile.
        </p>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenCalendly}
            className="btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-foreground text-background px-8 py-3.5 rounded-2xl text-sm font-semibold shadow-lg"
          >
            Programează Consultanță Gratuită <ArrowRight size={16} />
          </button>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 glass px-8 py-3.5 rounded-2xl text-sm font-medium text-foreground card-hover"
          >
            <Play size={14} /> Urmărește Demo
          </a>
        </div>

        {/* Trust Line */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm font-medium text-foreground">
          <Sparkles size={14} className="text-violet-500" />
          <span>Tehnologie Enterprise. Arhitectură Zero-Maintenance.</span>
        </div>

        {/* Trust signals */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-7 gap-y-2 text-sm text-muted-foreground">
          {["Apel gratuit de 15 min", "Fără angajament", "Soluții personalizate"].map((t) => (
            <span key={t} className="flex items-center gap-2">
              <Check size={14} className="text-success" /> {t}
            </span>
          ))}
        </div>

        {/* Scroll hint */}
        <div className="mt-20 flex flex-col items-center gap-2 text-muted-foreground/40">
          <div className="w-px h-10 bg-gradient-to-b from-transparent to-border" />
          <span className="text-[10px] tracking-widest uppercase">Derulează</span>
        </div>
      </div>
    </section>
  );
}
