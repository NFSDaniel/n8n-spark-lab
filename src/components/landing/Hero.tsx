import { ArrowRight, Play, Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Hero({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="min-h-screen flex items-center justify-center pt-14">
      <div ref={ref} className="fade-in-section container mx-auto px-4 text-center max-w-2xl py-32">
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-success" />
          16 Years Old · 50+ Automations Built
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] text-foreground">
          I Automate Your Business.
          <br />
          <span className="text-muted-foreground">
            You Save 10 Hours Per Week.
          </span>
        </h1>

        <p className="mt-6 text-base text-muted-foreground max-w-lg mx-auto leading-relaxed">
          Expert in n8n workflows, AI integrations, and custom automation. Helping businesses save time and money through intelligent systems.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={onOpenCalendly}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-foreground text-background px-7 py-3 rounded-lg text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Book Free Consultation <ArrowRight size={16} />
          </button>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border text-foreground px-7 py-3 rounded-lg text-sm font-medium hover:bg-muted transition-colors"
          >
            <Play size={14} /> Watch Demo
          </a>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {["Free 15-min call", "No commitment", "Custom solutions"].map((t) => (
            <span key={t} className="flex items-center gap-1.5">
              <Check size={14} className="text-success" /> {t}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
