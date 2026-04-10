"use client";
import { Play, ArrowRight, TrendingUp, X, Wrench, Target, BarChart3 } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useState } from "react";

type Project = {
  title: string;
  category: string;
  before: string;
  after: string;
  result: string;
  tags: string[];
  featured: boolean;
  accent: string;
  resultColor: string;
  caseStudy: {
    challenge: string;
    tools: string[];
    outcome: string;
  };
  videoSrc?: string; // e.g. YouTube embed URL
};

const projects: Project[] = [
  {
    title: "Aparat de Lead-uri Instagram pentru Imobiliare",
    category: "Lead Gen",
    before: "3h/zi de răspunsuri manuale la DM-uri pe Instagram.",
    after: "Răspunsuri automate, rezervări în calendar, alerte Telegram — fără nicio intervenție.",
    result: "2h/zi economisite · 30% mai multe vizionări rezervate",
    tags: ["n8n", "OpenAI", "Instagram API", "Google Calendar"],
    featured: true,
    accent: "from-violet-500/10 to-blue-500/10",
    resultColor: "text-violet-600",
    caseStudy: {
      challenge: "Agentul imobiliar pierdea 3 ore zilnic răspunzând manual la DM-uri pe Instagram, ratând clienți care nu primeau răspuns rapid.",
      tools: ["n8n", "OpenAI GPT-4", "Instagram API", "Google Calendar"],
      outcome: "2 ore/zi recuperate. Rata de rezervări a crescut cu 30% în prima lună.",
    },
  },
  {
    title: "Scraper Proprietăți OLX → Pipeline CRM",
    category: "Real Estate",
    before: "Căutare manuală zilnică pe OLX pentru proprietăți noi.",
    after: "Scraping automat, notificare instantanee, date direct în CRM.",
    result: "5 anunțuri noi/zi · Avantaj față de competiție",
    tags: ["n8n", "Apify", "Pipedrive", "Telegram"],
    featured: false,
    accent: "from-blue-500/10 to-cyan-500/10",
    resultColor: "text-blue-600",
    caseStudy: {
      challenge: "Echipa pierdea ore căutând zilnic anunțuri noi pe OLX și introducea manual datele în CRM.",
      tools: ["n8n", "Apify", "Pipedrive", "Telegram Bot"],
      outcome: "5 lead-uri noi per zi importate automat. Zero muncă manuală de introducere date.",
    },
  },
  {
    title: "Bot de Rezervări WhatsApp",
    category: "E-commerce",
    before: "Programări gestionate manual prin WhatsApp, multe neprezentări.",
    after: "Bot care acceptă rezervări, trimite reminder-uri și sincronizează calendarul automat.",
    result: "Reducere de 40% a neprezentărilor",
    tags: ["n8n", "Twilio", "Google Calendar"],
    featured: false,
    accent: "from-emerald-500/10 to-teal-500/10",
    resultColor: "text-emerald-600",
    caseStudy: {
      challenge: "Clinica pierded 40% din programări din cauza neprezentărilor — fără sistem de reminder automat.",
      tools: ["n8n", "Twilio WhatsApp API", "Google Calendar"],
      outcome: "Rata de neprezentări a scăzut cu 40%. Venitul lunar a crescut proporțional.",
    },
  },
  {
    title: "Colectare Recenzii Multi-Platformă",
    category: "E-commerce",
    before: "Zero sistem activ de colectare recenzii. Clienți mulțumiți care nu lăsau recenzii.",
    after: "SMS automat post-serviciu, cerere recenzie Google, filtrare după sentiment.",
    result: "10 recenzii noi/lună în plus",
    tags: ["n8n", "Twilio", "Google My Business"],
    featured: false,
    accent: "from-amber-500/10 to-orange-500/10",
    resultColor: "text-amber-600",
    caseStudy: {
      challenge: "Businessul aveva un rating scăzut pe Google din lipsă de recenzii, deși clienții erau mulțumiți.",
      tools: ["n8n", "Twilio SMS API", "Google My Business API"],
      outcome: "10 recenzii organice noi/lună. Rating Google crescut de la 3.8 la 4.6 stele în 60 zile.",
    },
  },
];

const categories = ["Toate", "Lead Gen", "Real Estate", "E-commerce"];

export default function Portfolio() {
  const headerRef = useFadeIn();
  const gridRef = useFadeIn();
  const [activeCategory, setActiveCategory] = useState("Toate");
  const [activeCase, setActiveCase] = useState<Project | null>(null);

  const filtered = activeCategory === "Toate"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-1 absolute -right-48 top-20 opacity-40" />

      {/* Case Study Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setActiveCase(null)}
        >
          <div className="absolute inset-0 bg-foreground/60 backdrop-blur-sm" />
          <div
            className="relative glass rounded-3xl w-full max-w-xl p-8 shadow-2xl border border-white/40"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCase(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg glass flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <X size={15} className="text-foreground/60" />
            </button>

            <h3 className="text-lg font-bold text-foreground mb-6 pr-8">{activeCase.title}</h3>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-xl bg-rose-500/10 border border-rose-200/40 flex items-center justify-center shrink-0">
                  <Target size={15} className="text-rose-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1">Provocarea</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{activeCase.caseStudy.challenge}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-200/40 flex items-center justify-center shrink-0">
                  <Wrench size={15} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-2">Soluția</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.caseStudy.tools.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-blue-50 text-blue-700 border border-blue-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-200/40 flex items-center justify-center shrink-0">
                  <BarChart3 size={15} className="text-emerald-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-foreground/50 uppercase tracking-wider mb-1">Rezultatul</p>
                  <p className="text-sm font-bold text-foreground leading-relaxed">{activeCase.caseStudy.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            📂 Portofoliu
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Automatizări Reale.{" "}
            <span className="gradient-text-accent">Rezultate Reale.</span>
          </h2>
          <p className="mt-3 text-foreground/60 font-medium max-w-md mx-auto">
            Fiecare proiect are o problemă clară, o soluție precisă și un impact măsurabil.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-14">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border ${
                activeCategory === cat
                  ? "bg-foreground text-background border-foreground shadow-sm"
                  : "glass-pill border-border/40 text-foreground/60 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="fade-in-section stagger grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
        >
          {filtered.map((p) => (
            <div
              key={p.title}
              className={`glass rounded-2xl overflow-hidden card-hover shimmer relative group ${p.featured ? "md:row-span-2" : ""}`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-60`} />

              {/* Video preview / Play area */}
              <div
                className={`relative bg-gradient-to-br ${p.accent} flex items-center justify-center cursor-pointer ${p.featured ? "aspect-[4/3]" : "aspect-video"} border-b border-white/30`}
                onClick={() => setActiveCase(p)}
              >
                {p.videoSrc ? (
                  <iframe
                    src={p.videoSrc}
                    className="w-full h-full"
                    allowFullScreen
                    title={p.title}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-full glass flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 relative">
                      {/* Pulse ring */}
                      <span className="absolute inset-0 rounded-full animate-ping bg-white/20 opacity-0 group-hover:opacity-100" />
                      <Play size={20} className="text-foreground ml-0.5" strokeWidth={1.5} />
                    </div>
                    <span className="text-[11px] font-semibold text-foreground/60 tracking-wide">Vezi Case Study</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="relative z-10 p-6">
                {/* Result pill — prominent */}
                <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl mb-4 bg-white/70 border border-white/60 shadow-sm`}>
                  <TrendingUp size={12} className={p.resultColor} />
                  <span className={`text-xs font-bold ${p.resultColor}`}>{p.result}</span>
                </div>

                <h3 className="text-sm font-bold text-foreground leading-tight">{p.title}</h3>

                {/* Before / After */}
                <div className="mt-3 space-y-1.5">
                  <p className="text-[12px] text-foreground/50">
                    <span className="font-bold text-rose-500">Înainte:</span> {p.before}
                  </p>
                  <p className="text-[12px] text-foreground/70">
                    <span className="font-bold text-emerald-600">După:</span> {p.after}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-white/60 text-foreground/60 border border-white/50 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveCase(p)}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-foreground hover:gap-3 transition-all duration-300"
                >
                  Detalii Case Study <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const projects = [
  {
    title: "Aparat de Lead-uri Instagram pentru Imobiliare",
    desc: "Răspunsuri DM automate, rezervări în calendar, alerte Telegram",
    result: "2h/zi economisite · 30% mai multe vizionări rezervate",
    tags: ["n8n", "OpenAI", "Instagram API", "Google Calendar"],
    featured: true,
    accent: "from-violet-500/10 to-blue-500/10",
    resultColor: "text-violet-600",
  },
  {
    title: "Scraper Proprietăți OLX → Pipeline CRM",
    desc: "Scraping zilnic, auto-notificare, integrare CRM",
    result: "5 anunțuri noi/zi, informații despre concurență",
    tags: ["n8n", "Apify", "Pipedrive", "Telegram"],
    featured: false,
    accent: "from-blue-500/10 to-cyan-500/10",
    resultColor: "text-blue-600",
  },
  {
    title: "Bot de Rezervări WhatsApp",
    desc: "Acceptă programări prin WhatsApp, sincronizare calendar",
    result: "Reducere de 40% a neprezentărilor",
    tags: ["n8n", "Twilio", "Google Calendar"],
    featured: false,
    accent: "from-emerald-500/10 to-teal-500/10",
    resultColor: "text-emerald-600",
  },
  {
    title: "Colectare Recenzii Multi-Platformă",
    desc: "SMS post-serviciu, cereri de recenzii Google, rutare după sentiment",
    result: "10 recenzii/lună în plus",
    tags: ["n8n", "Twilio", "Google My Business"],
    featured: false,
    accent: "from-amber-500/10 to-orange-500/10",
    resultColor: "text-amber-600",
  },
];

export default function Portfolio({ onOpenVideo }: { onOpenVideo: () => void }) {
  const headerRef = useFadeIn();
  const gridRef = useFadeIn();

  return (
    <section id="portfolio" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-1 absolute -right-48 top-20 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            📂 Portofoliu
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Automatizări Reale.{" "}
            <span className="gradient-text-accent">Rezultate Reale.</span>
          </h2>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="fade-in-section stagger grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
        >
          {projects.map((p) => (
            <div
              key={p.title}
              className={`glass rounded-2xl overflow-hidden card-hover shimmer relative ${p.featured ? "md:row-span-2" : ""}`}
            >
              {/* Top gradient accent strip */}
              <div className={`absolute inset-0 bg-gradient-to-br ${p.accent} opacity-60`} />

              {/* Video preview */}
              <div
                onClick={onOpenVideo}
                className={`relative bg-gradient-to-br ${p.accent} flex items-center justify-center cursor-pointer ${p.featured ? "aspect-[4/3]" : "aspect-video"} border-b border-white/30`}
              >
                <div className="w-14 h-14 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Play size={20} className="text-foreground ml-0.5" strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6">
                {/* Result pill */}
                <div className={`inline-flex items-center gap-1.5 glass-pill px-2.5 py-1 rounded-lg mb-3`}>
                  <TrendingUp size={11} className={p.resultColor} />
                  <span className={`text-[11px] font-semibold ${p.resultColor}`}>{p.result}</span>
                </div>

                <h3 className="text-sm font-semibold text-foreground leading-tight">{p.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{p.desc}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 text-[11px] font-medium rounded-lg bg-white/60 text-foreground/60 border border-white/50 backdrop-blur-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={onOpenVideo}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:gap-3 transition-all duration-300"
                >
                  Urmărește Demo <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
