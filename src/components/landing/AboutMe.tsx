import { Code, Zap, Heart, Trophy } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const traits = [
  {
    icon: Code,
    title: "Autodidact",
    desc: "Am început să programez la 14 ani. Fără universitate, fără cursuri — doar curiozitate și muncă continuă.",
    accent: "from-violet-500/10 to-purple-500/10",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
  },
  {
    icon: Zap,
    title: "Obsedat de Viteză",
    desc: "Livrez în zile, nu săptămâni. Implementări la viteză nativă și precizie chirurgicală, fără compromisuri la calitate.",
    accent: "from-amber-500/10 to-orange-500/10",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-600",
  },
  {
    icon: Heart,
    title: "Clientul pe Primul Loc",
    desc: "Nu construiesc doar automatizări — rezolv probleme reale de afaceri care economisesc bani reali.",
    accent: "from-rose-500/10 to-pink-500/10",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
  },
  {
    icon: Trophy,
    title: "Orientat pe Rezultate",
    desc: "Peste 50 de automatizări construite. Fiecare a avut un impact măsurabil asupra fluxului de lucru al clientului.",
    accent: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
  },
];

export default function AboutMe() {
  const headerRef = useFadeIn();
  const contentRef = useFadeIn();
  const traitsRef = useFadeIn();

  return (
    <section id="about" className="py-24 lg:py-48 relative overflow-hidden">
      {/* Orb decoration */}
      <div className="orb orb-3 absolute -left-60 top-20 opacity-50" />
      <div className="orb orb-1 absolute -right-40 bottom-0 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-20">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-success" style={{ animation: "pulseDot 2s ease-in-out infinite" }} />
            The AI Native Founder
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
            De ce să lucrezi cu un{" "}
            <span className="gradient-text-accent">arhitect din noua generație?</span>
          </h2>
        </div>

        {/* Main content */}
        <div ref={contentRef} className="fade-in-section max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Photo placeholder */}
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Decorative rings */}
                <div className="absolute -inset-5 rounded-3xl border border-border/30" />
                <div className="absolute -inset-10 rounded-3xl border border-border/15" />

                {/* Avatar card */}
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden glass border border-white/60 shadow-xl group">
                  <img 
                    src="/images/daniel.jpg" 
                    alt="Daniel" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      const fallback = e.currentTarget.parentElement?.querySelector('.fallback') as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  {/* Fallback if image not found */}
                  <div className="fallback hidden w-full h-full absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-violet-100 to-blue-100">
                    <div className="w-20 h-20 rounded-full bg-white/70 border border-white shadow-inner flex items-center justify-center backdrop-blur-sm">
                      <span className="text-3xl font-bold gradient-text-accent">DT</span>
                    </div>
                    <span className="text-xs text-muted-foreground/60">Adaugă daniel.jpg în public/images</span>
                  </div>
                </div>

                {/* Floating badge — top right */}
                <div className="absolute -top-5 -right-6 glass-pill rounded-xl px-3 py-2.5 shadow-lg">
                  <p className="text-xs font-bold text-foreground">Peste 50 Automatizări</p>
                  <p className="text-[11px] text-muted-foreground">Construite & Livrate</p>
                </div>

                {/* Floating badge — bottom left */}
                <div className="absolute -bottom-5 -left-6 glass-pill rounded-xl px-3 py-2.5 shadow-lg">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success shadow-sm" style={{ animation: "pulseDot 2s ease-in-out infinite" }} />
                    <p className="text-xs font-semibold text-foreground">Disponibil acum</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Story */}
            <div className="space-y-5">
              <div className="space-y-4 text-base text-foreground leading-relaxed">
                <p>
                  Am 16 ani și am crescut construind cu aceste instrumente. În timp ce alții încearcă să înțeleagă AI-ul, eu îl folosesc pentru a rescrie eficiența în business.
                </p>
                <p>
                  În timp ce restul pieței se luptă cu procese manuale, tu primești un avantaj complet nedrept:{" "}
                  <strong className="text-foreground font-bold gradient-text-accent">
                    scalabilitate instantanee.
                  </strong>
                </p>
                <p>
                  Tu te ocupi de strategia la nivel înalt, iar <strong>AI-urile mele se ocupă de execuție.</strong>
                </p>
              </div>

              <div className="pt-3 flex flex-wrap gap-2">
                {["Expert n8n", "Integrări AI", "Automatizare Procese", "Dezvoltare API", "Design Fluxuri"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-bold rounded-xl bg-foreground/5 border border-foreground/30 text-foreground hover:bg-foreground/10 transition-colors shadow-sm cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Traits grid */}
        <div
          ref={traitsRef}
          className="fade-in-section stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-8 max-w-5xl mx-auto"
        >
          {traits.map((t) => (
            <div
              key={t.title}
              className="glass rounded-2xl p-6 card-hover shimmer relative overflow-hidden"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${t.accent} opacity-70 rounded-2xl`} />
              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-xl ${t.iconBg} border border-white/40 flex items-center justify-center mb-4`}>
                  <t.icon size={18} className={t.iconColor} strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-semibold text-foreground mb-2">{t.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
