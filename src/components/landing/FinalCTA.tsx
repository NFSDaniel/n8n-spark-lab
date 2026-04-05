import { ArrowRight, MessageCircle } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function FinalCTA({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 gradient-blue-purple opacity-90" />
      {/* Blob decorations */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-primary-foreground/5 blur-[80px] blob-float" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-primary-foreground/5 blur-[60px] blob-float-delayed" />

      <div ref={ref} className="fade-in-section container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground">
          Ready to Save 10 Hours This Week?
        </h2>
        <p className="mt-4 text-primary-foreground/80 max-w-md mx-auto text-lg">
          Book a free call. No commitment. Just results.
        </p>
        <button
          onClick={onOpenCalendly}
          className="mt-8 inline-flex items-center gap-2 bg-primary-foreground text-background px-8 py-4 rounded-full font-semibold text-base shadow-2xl hover:scale-105 transition-all duration-300"
        >
          Schedule Free Call Now <ArrowRight size={18} />
        </button>
        <div className="mt-5">
          <a
            href="https://wa.me/?text=Hi%20Daniel!%20I%20want%20to%20automate..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-foreground/70 hover:text-primary-foreground text-sm transition-colors"
          >
            <MessageCircle size={16} /> Or message me instantly on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
