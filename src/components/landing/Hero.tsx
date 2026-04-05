import { ArrowRight, Play, Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Hero({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Mesh gradient blobs */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] rounded-full bg-primary/15 blur-[120px] blob-float" />
        <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] rounded-full bg-secondary/12 blur-[100px] blob-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-cyan-500/8 blur-[80px] blob-float-slow" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg" />

      {/* Floating geometric shapes */}
      <div className="absolute top-20 right-[15%] w-20 h-20 rounded-3xl border border-primary/10 rotate-12 blob-float opacity-20" />
      <div className="absolute bottom-32 left-[10%] w-14 h-14 rounded-full border border-secondary/15 blob-float-delayed opacity-15" />
      <div className="absolute top-[40%] right-[8%] w-8 h-8 rounded-xl bg-primary/5 blob-float-slow" />

      <div ref={ref} className="fade-in-section relative z-10 container mx-auto px-4 text-center max-w-3xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-full glass text-xs font-medium text-muted-foreground">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          16 Years Old · 50+ Automations Built
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-foreground text-glow">
          I Automate Your Business.
          <br />
          <span className="bg-clip-text text-transparent gradient-blue-purple">
            You Save 10 Hours Per Week.
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-base sm:text-lg text-muted-foreground max-w-xl mx-auto leading-relaxed">
          Expert in n8n workflows, AI integrations, and custom automation. Helping businesses save time and money through intelligent systems.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenCalendly}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 gradient-blue-purple text-primary-foreground px-8 py-3.5 rounded-full text-base font-semibold shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:scale-105 transition-all duration-300"
          >
            Book Free Consultation <ArrowRight size={18} />
          </button>
          <a
            href="#portfolio"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-border text-foreground px-8 py-3.5 rounded-full text-base font-semibold hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10 transition-all duration-300"
          >
            <Play size={16} /> Watch Demo
          </a>
        </div>

        {/* Trust line */}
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
