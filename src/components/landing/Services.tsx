import { HeadphonesIcon, Database, Magnet, ShieldCheck } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const services = [
  {
    icon: HeadphonesIcon,
    title: "Customer Support Autonom",
    desc: "Disponibilitate 24/7.",
    tags: ["n8n", "OpenAI"],
    accent: "from-violet-500/10 to-blue-500/10",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-600",
    hoverBorder: "group-hover:border-violet-500/40",
  },
  {
    icon: Database,
    title: "Sincronizare Inteligentă CRM",
    desc: "Eliminăm 100% munca manuală. Sincronizare în timp real între utilitare.",
    tags: ["Make", "APIs"],
    accent: "from-blue-500/10 to-cyan-500/10",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-600",
    hoverBorder: "group-hover:border-blue-500/40",
  },
  {
    icon: Magnet,
    title: "Lead Generation AI",
    desc: "Achiziție și contactare prospecți calificați 24/7. Scalare fără angajați.",
    tags: ["Apify", "Zapier"],
    accent: "from-emerald-500/10 to-teal-500/10",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-600",
    hoverBorder: "group-hover:border-emerald-500/40",
  },
  {
    icon: ShieldCheck,
    title: "Securitate & Confidențialitate",
    desc: "Date izolate garantat. Zero date folosite pentru antrenarea modelelor publice.",
    tags: ["GDPR", "SOC2"],
    accent: "from-rose-500/10 to-pink-500/10",
    iconBg: "bg-rose-500/10",
    iconColor: "text-rose-600",
    hoverBorder: "group-hover:border-rose-500/40",
  },
];

export default function Services() {
  const ref = useFadeIn();
  const ref2 = useFadeIn();

  return (
    <section id="services" className="py-24 lg:py-48 relative overflow-hidden">
      {/* Soft background orb */}
      <div className="orb orb-2 absolute -right-60 top-10 opacity-60" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={ref} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            ⚡ Ce Automatizez
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Servicii care <span className="gradient-text-accent">Dublează Profitul</span>
          </h2>
          <p className="mt-4 text-foreground/80 font-medium max-w-sm mx-auto leading-relaxed">
            Preluăm complet fluxurile repetitive.
            <br />
            Scalare operațională garantată.
          </p>
        </div>

        {/* Cards */}
        <div
          ref={ref2}
          className="fade-in-section stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto"
        >
          {services.map((s) => (
            <div
              key={s.title}
              className={`bg-white/40 backdrop-blur-2xl border border-white/50 rounded-[12px] p-6 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 shimmer relative overflow-hidden group ${s.hoverBorder}`}
            >
              {/* Gradient background accent */}
              <div className={`absolute inset-0 bg-gradient-to-br ${s.accent} opacity-40 rounded-[12px] transition-opacity duration-300 group-hover:opacity-70`} />

              <div className="relative z-10">
                <div className={`w-10 h-10 rounded-lg ${s.iconBg} flex items-center justify-center mb-5 border border-white/40 shadow-sm transition-transform duration-300 group-hover:scale-110`}>
                  <s.icon size={18} className={s.iconColor} strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-bold text-foreground">{s.title}</h3>
                <p className="mt-2 text-foreground/70 text-[13px] leading-relaxed font-medium">{s.desc}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {s.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 text-[10px] uppercase font-bold tracking-wider rounded-md bg-white/60 text-foreground/70 border border-white/40 shadow-sm backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
