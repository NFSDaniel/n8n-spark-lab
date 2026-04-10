import { Star, Quote } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const testimonials = [
  {
    quote: "Daniel ne-a construit automatizarea pe Instagram în 5 zile. Rezervăm de 3x mai multe vizionări acum.",
    name: "Maria I.",
    role: "Agenție Imobiliară",
    avatar: "MI",
    accent: "from-violet-500/10 to-blue-500/10",
    avatarBg: "bg-violet-100 text-violet-700",
  },
  {
    quote: "Scraper-ul OLX ne-a oferit un avantaj față de concurență. Merită fiecare euro.",
    name: "Alex P.",
    role: "Dealer Auto",
    avatar: "AP",
    accent: "from-blue-500/10 to-cyan-500/10",
    avatarBg: "bg-blue-100 text-blue-700",
  },
  {
    quote: "Are 16 ani, dar livrează ca un inginer senior. Recomand cu încredere.",
    name: "Ion D.",
    role: "Proprietar Restaurant",
    avatar: "ID",
    accent: "from-emerald-500/10 to-teal-500/10",
    avatarBg: "bg-emerald-100 text-emerald-700",
  },
];

export default function Testimonials() {
  const headerRef = useFadeIn();
  const cardsRef = useFadeIn();

  return (
    <section id="testimonials" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-3 absolute right-0 top-1/4 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            ⭐ Validare Socială
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Ce Spun <span className="gradient-text">Clienții</span>
          </h2>
        </div>

        <div
          ref={cardsRef}
          className="fade-in-section stagger grid md:grid-cols-3 gap-5 max-w-4xl mx-auto relative"
        >
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="glass rounded-2xl p-7 card-hover shimmer relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${t.accent} opacity-70 rounded-2xl`} />
              <div className="relative z-10">
                {/* Quote icon */}
                <Quote size={22} className="text-border mb-4" />

                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <p className="text-sm text-foreground/80 leading-relaxed mb-6">"{t.quote}"</p>

                <div className="flex items-center gap-3 pt-4 border-t border-white/30">
                  <div className={`w-9 h-9 rounded-xl ${t.avatarBg} flex items-center justify-center text-xs font-bold border border-white/40`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Coming soon overlay */}
          <div className="absolute inset-0 glass rounded-2xl flex items-center justify-center">
            <span className="glass-pill px-5 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground shadow-lg">
              ✨ Testimoniale reale în curând
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
