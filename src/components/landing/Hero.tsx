import { ArrowRight, Play } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Hero({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="min-h-screen flex items-center justify-center pt-16 bg-background relative overflow-hidden">
      {/* Subtle grid bg */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
        backgroundSize: "32px 32px"
      }} />

      <div ref={ref} className="fade-in-section container mx-auto px-4 text-center max-w-4xl relative z-10">
        <div className="inline-block mb-6 px-4 py-1.5 rounded-full border border-border bg-secondary text-muted-foreground text-xs font-medium tracking-wide">
          n8n Automation Expert · AI Integrations
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] text-foreground text-balance">
          I Automate Your Business.{" "}
          <span className="text-primary">You Save 10 Hours Per Week.</span>
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          16 years old. Expert in n8n automation. Helping businesses save time and money through custom AI workflows.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenCalendly}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-full text-base font-semibold shadow-lg shadow-primary/25 hover:opacity-90 transition-opacity"
          >
            Book Free Consultation <ArrowRight size={18} />
          </button>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-3.5 rounded-full text-base font-semibold hover:bg-secondary transition-colors"
          >
            <Play size={16} /> See My Work
          </a>
        </div>
      </div>
    </section>
  );
}
