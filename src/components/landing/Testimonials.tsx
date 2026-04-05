import { Star } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const testimonials = [
  { quote: "Daniel's automation saved us 15h/week. ROI in the first month.", name: "Ion Popescu", role: "Real Estate Agent" },
  { quote: "We went from manually tracking 200 leads to a fully automated pipeline. Game-changer.", name: "Maria Ionescu", role: "Marketing Director" },
  { quote: "Fast, professional, and way ahead of his age. Highly recommend.", name: "Andrei Moldovan", role: "Startup Founder" },
];

export default function Testimonials() {
  const ref = useFadeIn();

  return (
    <section className="py-24 bg-secondary/50 relative">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground">What Clients Say</h2>
        <div className="mt-14 grid md:grid-cols-3 gap-6 relative">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-card rounded-2xl border border-border p-6">
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className="fill-primary text-primary" />
                ))}
              </div>
              <p className="text-card-foreground text-sm leading-relaxed italic">"{t.quote}"</p>
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm font-semibold text-card-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </div>
          ))}
          {/* Coming soon overlay */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-2xl flex items-center justify-center">
            <span className="bg-card border border-border px-6 py-3 rounded-full text-sm font-semibold text-muted-foreground shadow-sm">
              Coming Soon — Real Testimonials
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
