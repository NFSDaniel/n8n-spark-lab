import { Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Pricing({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="pricing" className="py-24 bg-secondary/30">
      <div ref={ref} className="fade-in-section container mx-auto px-4 max-w-4xl">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground">Simple, Transparent Pricing</h2>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {/* One-Time */}
          <div className="bg-card rounded-2xl border border-border p-8">
            <h3 className="text-lg font-semibold text-card-foreground">One-Time Automation</h3>
            <div className="mt-4">
              <span className="text-3xl font-bold text-foreground">€300 – €5,000</span>
              <p className="text-sm text-muted-foreground mt-1">Custom project pricing</p>
            </div>
            <ul className="mt-6 space-y-3">
              {["Custom n8n workflow", "Full documentation", "30-day support included"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-card-foreground">
                  <Check size={16} className="text-primary flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenCalendly}
              className="mt-8 w-full py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-secondary transition-colors"
            >
              Request Quote
            </button>
          </div>
          {/* Retainer */}
          <div className="bg-card rounded-2xl border-2 border-primary p-8 relative">
            <span className="absolute -top-3 left-6 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
              POPULAR
            </span>
            <h3 className="text-lg font-semibold text-card-foreground">Monthly Retainer</h3>
            <div className="mt-4">
              <span className="text-3xl font-bold text-foreground">€300 – €500</span>
              <span className="text-muted-foreground text-sm">/month</span>
              <p className="text-sm text-muted-foreground mt-1">Ongoing automation & maintenance</p>
            </div>
            <ul className="mt-6 space-y-3">
              {["Unlimited workflow updates", "Priority support", "Monthly optimization", "New automations on-demand"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-card-foreground">
                  <Check size={16} className="text-primary flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenCalendly}
              className="mt-8 w-full py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Book Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
