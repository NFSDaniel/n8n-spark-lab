import { Code, Zap, Heart, Trophy } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const traits = [
  {
    icon: Code,
    title: "Autodidact",
    desc: "Am început la 14 ani. Fără universitate, fără cursuri. Doar curiozitate și muncă.",
  },
  {
    icon: Zap,
    title: "Direct",
    desc: "Îți spun clar ce funcționează pentru afacerea ta și ce nu. Fără promisiuni umflate.",
  },
  {
    icon: Heart,
    title: "Fără dispariții",
    desc: "Dacă ceva nu merge după livrare, sun eu primul. Nu aștept să fii tu cel care raportează problema.",
  },
  {
    icon: Trophy,
    title: "Orientat pe rezultat",
    desc: "Nu livrăm sisteme. Livrăm ore recuperate și clienți care nu mai scapă printre degete.",
  },
];

export default function AboutMe() {
  const headerRef = useFadeIn();
  const contentRef = useFadeIn();
  const traitsRef = useFadeIn();

  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden bg-background">
      {/* Subtle background tokens matching Hero */}
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, hsl(216 50% 11% / 0.03) 0%, transparent 40%),
            radial-gradient(circle at 90% 80%, hsl(43 50% 54% / 0.04) 0%, transparent 40%)
          `,
        }}
      />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
            Cine îți construiește{" "}
            <span className="gradient-text-accent">sistemele?</span>
          </h2>
        </div>

        {/* Main content */}
        <div ref={contentRef} className="fade-in-section max-w-5xl mx-auto">
          <div className="border border-border rounded-3xl p-8 md:p-12 bg-card/50 backdrop-blur-sm grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Photo placeholder */}
            <div className="relative flex justify-center">
              <div className="relative">
                {/* Decorative elements */}
                <div className="absolute -inset-4 rounded-3xl border border-border/40 -rotate-2" />
                <div className="absolute -inset-4 rounded-3xl border border-accent/20 rotate-3" />

                {/* Avatar card */}
                <div className="relative w-64 h-64 rounded-2xl overflow-hidden border border-border shadow-2xl group bg-muted">
                  <img
                    src="/images/daniel.jpg"
                    alt="Daniel"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      const fallback = e.currentTarget.parentElement?.querySelector('.fallback') as HTMLElement;
                      if (fallback) fallback.style.display = 'flex';
                    }}
                  />
                  {/* Fallback if image not found */}
                  <div className="fallback hidden w-full h-full absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-secondary to-background">
                    <div className="w-20 h-20 rounded-full bg-background border border-border shadow-inner flex items-center justify-center backdrop-blur-sm">
                      <span className="text-3xl font-display font-bold gradient-text-accent">DT</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground/60 font-medium">Avatar Placeholder</span>
                  </div>
                </div>

                {/* Floating badge — top right */}
                <div className="absolute -top-4 -right-6 bg-card border border-border rounded-xl px-4 py-3 shadow-xl backdrop-blur-md">
                  <p className="text-xs font-bold text-foreground">50+ Automatizări</p>
                  <p className="text-[10px] text-muted-foreground">Construite & Funcționale</p>
                </div>

                {/* Floating badge — bottom left */}
                <div className="absolute -bottom-4 -left-6 bg-card border border-border rounded-xl px-4 py-3 shadow-xl backdrop-blur-md">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success shadow-[0_0_8px_rgba(34,197,94,0.4)]" style={{ animation: "pulseDot 2s ease-in-out infinite" }} />
                    <p className="text-xs font-bold text-foreground">Disponibil acum</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Story */}
            <div className="space-y-6">
              <div className="space-y-4 text-base text-muted-foreground leading-relaxed">
                <p>
                  Am 16 ani. Știu că mulți se opresc aici.
                </p>
                <p>
                  Dar am construit sisteme de automatizare de 2 ani, am studiat singur, fără cursuri sau facultate, și am lucrat îndeaproape cu agenți imobiliari ca să înțeleg cum arată cu adevărat o zi de-a lor.
                </p>
                <p>
                  Nu vin cu un pachet pregătit. Vin cu întrebări: Cum arată ziua ta? Ce urăști să faci? Unde vrei să ajungi în 6 luni? Abia după ce înțeleg afacerea, îți spun ce are sens să automatizăm — și ce nu.
                </p>
              </div>

              <div className="pt-4 flex flex-wrap gap-2">
                {["Expert n8n", "Integrări AI", "Automatizare Procese", "Dezvoltare API", "Design Fluxuri"].map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded-md bg-secondary text-foreground border border-border transition-colors hover:border-accent/40"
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
          className="fade-in-section stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12 max-w-5xl mx-auto"
        >
          {traits.map((t) => (
            <div
              key={t.title}
              className="bg-card border border-border rounded-2xl p-6 card-hover group"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <t.icon size={18} className="text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-2">{t.title}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
