import { Check } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function Pricing({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="pricing" className="py-32 bg-muted/50">
      <div ref={ref} className="fade-in-section container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Simple, Transparent Pricing</h2>
          <p className="mt-3 text-muted-foreground">Choose what fits your needs</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-8">
            <span className="inline-block px-3 py-1 rounded-md text-xs font-medium bg-muted text-muted-foreground mb-4">
              Custom Build
            </span>
            <h3 className="text-base font-semibold text-foreground">One-Time Project</h3>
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
              className="mt-8 w-full py-2.5 rounded-lg border border-border text-foreground font-medium text-sm hover:bg-muted transition-colors"
            >
              Request Quote
            </button>
          </div>

          <div className="bg-card border-2 border-foreground rounded-xl p-8 relative">
            <span className="absolute -top-3 right-6 bg-foreground text-background text-xs font-medium px-3 py-1 rounded-md">
              POPULAR
            </span>
            <span className="inline-block px-3 py-1 rounded-md text-xs font-medium bg-foreground text-background mb-4">
              Best Value
            </span>
            <h3 className="text-base font-semibold text-foreground">Monthly Retainer</h3>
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
              className="mt-8 w-full py-2.5 rounded-lg bg-foreground text-background font-medium text-sm hover:opacity-80 transition-opacity"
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
