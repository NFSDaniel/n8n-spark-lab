import { Star, Quote } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const testimonials = [
  {
    quote: "Daniel built our Instagram automation in 5 days. We're booking 3x more viewings now.",
    name: "Maria I.",
    role: "Real Estate Agency",
  },
  {
    quote: "The OLX scraper gave us an edge over competition. Worth every euro.",
    name: "Alex P.",
    role: "Auto Dealer",
  },
  {
    quote: "16 years old but delivers like a senior engineer. Highly recommend.",
    name: "Ion D.",
    role: "Restaurant Owner",
  },
];

export default function Testimonials() {
  const ref = useFadeIn();

  return (
    <section className="py-32">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">What Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto relative">
          {testimonials.map((t) => (
            <div key={t.name} className="border border-border rounded-xl p-6 relative">
              <Quote size={24} className="text-border absolute top-4 left-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-foreground/20 text-foreground/20" />
                ))}
              </div>
              <p className="text-foreground/80 text-sm leading-relaxed relative z-10">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-medium text-muted-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}

          <div className="absolute inset-0 bg-background/70 backdrop-blur-[2px] rounded-xl flex items-center justify-center">
            <span className="border border-border bg-card px-5 py-2.5 rounded-lg text-sm font-medium text-muted-foreground">
              Coming Soon — Real Testimonials
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
