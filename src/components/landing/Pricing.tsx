import { Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Pricing({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="pricing" className="py-24 grid-bg relative">
      <div ref={ref} className="fade-in-section container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Simple, Transparent Pricing</h2>
          <p className="mt-3 text-muted-foreground">Choose what fits your needs</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 items-start">
          {/* One-Time */}
          <div className="glass-card rounded-3xl p-8 border-glow-hover">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground mb-4">
              Custom Build
            </span>
            <h3 className="text-lg font-semibold text-foreground">One-Time Project</h3>
            <div className="mt-4">
              <span className="text-3xl font-bold text-foreground">€300 – €5,000</span>
              <p className="text-sm text-muted-foreground mt-1">Based on complexity</p>
            </div>
            <ul className="mt-6 space-y-3">
              {[
                "Custom n8n workflow design",
                "Full documentation & training",
                "30-day priority support",
                "Unlimited revisions during build",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/80">
                  <Check size={15} className="text-success flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenCalendly}
              className="mt-8 w-full py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:border-primary/50 hover:bg-primary/5 transition-all duration-300"
            >
              Request Quote
            </button>
          </div>

          {/* Retainer - featured */}
          <div className="glass-card rounded-3xl p-8 border-glow-hover glow-blue relative md:scale-105 border-primary/30">
            <span className="absolute -top-3 right-6 gradient-blue-purple text-primary-foreground text-xs font-bold px-4 py-1 rounded-full shadow-lg shadow-primary/30">
              POPULAR
            </span>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-medium gradient-blue-purple text-primary-foreground mb-4">
              Best Value
            </span>
            <h3 className="text-lg font-semibold text-foreground">Monthly Retainer</h3>
            <div className="mt-4">
              <span className="text-3xl font-bold text-foreground">€300 – €500</span>
              <span className="text-muted-foreground text-sm ml-1">/month</span>
              <p className="text-sm text-muted-foreground mt-1">Ongoing automation & maintenance</p>
            </div>
            <ul className="mt-6 space-y-3">
              {[
                "Unlimited workflow updates",
                "Priority 24h support",
                "Monthly optimization reviews",
                "New automations on-demand",
                "Dedicated Slack/Telegram channel",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5 text-sm text-foreground/80">
                  <Check size={15} className="text-success flex-shrink-0" /> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={onOpenCalendly}
              className="mt-8 w-full py-3 rounded-full gradient-blue-purple text-primary-foreground font-semibold text-sm shadow-xl shadow-primary/20 hover:shadow-2xl hover:shadow-primary/30 hover:scale-[1.02] transition-all duration-300"
            >
              Book Consultation
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground mt-8">
          All projects include setup, testing, and documentation. No hidden fees.
        </p>
      </div>
    </section>
  );
}
