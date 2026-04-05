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
    <section className="py-24 relative overflow-hidden">
      {/* Purple accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-secondary/8 blur-[120px]" />

      <div ref={ref} className="fade-in-section container mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What Clients Say</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto relative">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card rounded-2xl p-6 relative">
              <Quote size={32} className="text-primary/15 absolute top-4 left-4" />
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-foreground/90 text-sm leading-relaxed italic relative z-10">"{t.quote}"</p>
              <div className="mt-5 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full gradient-blue-purple flex items-center justify-center text-xs font-bold text-primary-foreground">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Coming soon overlay */}
          <div className="absolute inset-0 bg-background/70 backdrop-blur-[3px] rounded-2xl flex items-center justify-center">
            <span className="glass-strong px-6 py-3 rounded-full text-sm font-semibold text-muted-foreground shadow-lg">
              Coming Soon — Real Testimonials
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
