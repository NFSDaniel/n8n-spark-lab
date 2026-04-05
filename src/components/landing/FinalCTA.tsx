import { ArrowRight } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function FinalCTA({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="py-24 bg-primary">
      <div ref={ref} className="fade-in-section container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground">Ready to Automate?</h2>
        <p className="mt-4 text-primary-foreground/80 max-w-md mx-auto">
          Book a free 15-minute call. No commitment, just a quick chat about what you need.
        </p>
        <button
          onClick={onOpenCalendly}
          className="mt-8 inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-3.5 rounded-full font-semibold text-base hover:opacity-90 transition-opacity shadow-lg"
        >
          Schedule Free Call <ArrowRight size={18} />
        </button>
        <p className="mt-4">
          <a
            href="https://wa.me/?text=Hi%20Daniel!%20I%20want%20to%20automate..."
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-foreground/70 hover:text-primary-foreground text-sm underline underline-offset-4 transition-colors"
          >
            Or message me on WhatsApp
          </a>
        </p>
      </div>
    </section>
  );
}
