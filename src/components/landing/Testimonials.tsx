import { Star, Quote } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const testimonials = [
  {
    quote: "Daniel ne-a construit automatizarea pe Instagram în 5 zile. Rezervăm de 3x mai multe vizionări acum.",
    name: "Maria I.",
    role: "Agenție Imobiliară București",
    avatar: "MI",
  },
  {
    quote: "Scraper-ul OLX ne-a oferit un avantaj imens. Vedem proprietățile noi înaintea concurenței.",
    name: "Alex P.",
    role: "Agent Imobiliar Independent",
    avatar: "AP",
  },
  {
    quote: "Are 16 ani, dar livrează ca un inginer senior. Reminder-ul WhatsApp ne-a redus neprezentările cu 40%.",
    name: "Ion D.",
    role: "Agenție Imobiliară Cluj",
    avatar: "ID",
  },
];

export default function Testimonials() {
  const headerRef = useFadeIn();
  const cardsRef = useFadeIn();

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            ⭐ Validare
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Ce spun <span className="gradient-text-accent">agenții imobiliari</span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="fade-in-section stagger grid md:grid-cols-3 gap-5 max-w-4xl mx-auto relative"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="border border-border rounded-xl p-7 bg-card card-hover"
            >
              <Quote size={20} className="text-border mb-4" />

              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className="fill-accent text-accent" />
                ))}
              </div>

              <p className="text-sm text-foreground/80 leading-relaxed mb-6">"{t.quote}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <div className="w-9 h-9 rounded-lg bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Coming soon overlay */}
          <div className="absolute inset-0 bg-background/60 backdrop-blur-[2px] rounded-xl flex items-center justify-center">
            <span className="px-5 py-2.5 rounded-lg text-sm font-semibold text-muted-foreground border border-border bg-card shadow-sm">
              ✨ Testimoniale reale în curând
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
