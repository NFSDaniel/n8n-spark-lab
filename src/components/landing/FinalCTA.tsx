import { ArrowRight, MessageCircle } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function FinalCTA({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="py-32 border-t border-border">
      <div ref={ref} className="fade-in-section container mx-auto px-4 text-center max-w-xl">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
          Ready to Save 10 Hours This Week?
        </h2>
        <p className="mt-4 text-muted-foreground text-base">
          Book a free call. No commitment. Just results.
        </p>
        <button
          onClick={onOpenCalendly}
          className="mt-8 inline-flex items-center gap-2 bg-foreground text-background px-8 py-3 rounded-lg font-medium text-sm hover:opacity-80 transition-opacity"
        >
          Schedule Free Call Now <ArrowRight size={16} />
        </button>
        <div className="mt-5">
          <a
            href="https://wa.me/?text=Hi%20Daniel!%20I%20want%20to%20automate..."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-colors"
          >
            <MessageCircle size={16} /> Or message me instantly on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
