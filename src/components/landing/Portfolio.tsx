import { ArrowRight, TrendingUp, X, Target, Wrench, BarChart3 } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";
import { useState } from "react";

type Project = {
  title: string;
  before: string;
  after: string;
  result: string;
  tags: string[];
  featured: boolean;
  caseStudy: {
    challenge: string;
    tools: string[];
    outcome: string;
  };
};

const projects: Project[] = [
  {
    title: "Instagram Lead Machine pentru Agenție Imobiliară",
    before: "3h/zi răspunsuri manuale la DM-uri pe Instagram.",
    after: "Răspunsuri automate, vizionări rezervate în calendar, alerte Telegram — fără să faci nimic manual.",
    result: "3x mai multe vizionări · 2h/zi economisite",
    tags: ["n8n", "OpenAI", "Instagram API", "Google Calendar"],
    featured: true,
    caseStudy: {
      challenge: "Agentul pierdea 3 ore zilnic răspunzând manual la DM-uri, ratând clienți care nu primeau răspuns rapid.",
      tools: ["n8n", "OpenAI GPT-4", "Instagram API", "Google Calendar"],
      outcome: "De 3 ori mai multe vizionări rezervate. 2 ore/zi recuperate din prima săptămână.",
    },
  },
  {
    title: "Scraper Proprietăți OLX → CRM Pipeline",
    before: "Căutare manuală zilnică pe OLX pentru proprietăți noi.",
    after: "Scraping automat, notificare instantanee, date direct în CRM.",
    result: "5 consemnări noi/zi · Înainte ca concurența să vadă anunțul",
    tags: ["n8n", "Apify", "Pipedrive", "Telegram"],
    featured: false,
    caseStudy: {
      challenge: "Echipa pierdea ore verificând zilnic anunțuri noi pe OLX și introducând manual datele.",
      tools: ["n8n", "Apify", "Pipedrive", "Telegram Bot"],
      outcome: "5 proprietăți noi importate automat zilnic. Zero muncă manuală de introducere date.",
    },
  },
  {
    title: "WhatsApp Reminder Bot pentru Vizionări",
    before: "40% neprezentări la vizionările programate.",
    after: "Reminder-uri automate WhatsApp cu 24h și 1h înainte de vizionare.",
    result: "40% mai puține neprezentări",
    tags: ["n8n", "Twilio", "Google Calendar"],
    featured: false,
    caseStudy: {
      challenge: "Rata mare de neprezentări la vizionări — timp și benzină irosite constant.",
      tools: ["n8n", "Twilio WhatsApp API", "Google Calendar"],
      outcome: "Neprezentările au scăzut cu 40%. Agentul economisește 5h/săptămână.",
    },
  },
  {
    title: "Colectare Recenzii Google Automată",
    before: "3.8 stele pe Google, clienți mulțumiți dar fără recenzii.",
    after: "SMS automat post-tranzacție cu link direct la recenzie Google.",
    result: "10+ recenzii/lună · Rating 4.6★",
    tags: ["n8n", "Twilio", "Google My Business"],
    featured: false,
    caseStudy: {
      challenge: "Rating scăzut pe Google deși clienții erau mulțumiți — pur și simplu nu lăsau recenzii.",
      tools: ["n8n", "Twilio SMS", "Google My Business API"],
      outcome: "10 recenzii organice noi/lună. Rating crescut de la 3.8 la 4.6 stele în 60 zile.",
    },
  },
];

export default function Portfolio() {
  const headerRef = useFadeIn();
  const gridRef = useFadeIn();
  const [activeCase, setActiveCase] = useState<Project | null>(null);

  return (
    <section id="portfolio" className="py-24 lg:py-32 relative">
      {/* Case Study Modal */}
      {activeCase && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4"
          onClick={() => setActiveCase(null)}
        >
          <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
          <div
            className="relative bg-card border border-border rounded-xl w-full max-w-xl p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveCase(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors"
            >
              <X size={15} className="text-muted-foreground" />
            </button>

            <h3 className="font-display text-lg font-bold text-foreground mb-6 pr-8">{activeCase.title}</h3>

            <div className="space-y-5">
              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-lg bg-destructive/10 flex items-center justify-center shrink-0">
                  <Target size={15} className="text-destructive" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Provocarea</p>
                  <p className="text-sm text-foreground/80 leading-relaxed">{activeCase.caseStudy.challenge}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-lg bg-accent/20 flex items-center justify-center shrink-0">
                  <Wrench size={15} className="text-accent" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Soluția</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.caseStudy.tools.map((t) => (
                      <span key={t} className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-muted text-foreground border border-border">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-9 h-9 rounded-lg bg-success/10 flex items-center justify-center shrink-0">
                  <BarChart3 size={15} className="text-success" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Rezultatul</p>
                  <p className="text-sm font-bold text-foreground leading-relaxed">{activeCase.caseStudy.outcome}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            📂 Portofoliu
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Automatizări reale. <span className="gradient-text-accent">Rezultate reale.</span>
          </h2>
          <p className="mt-3 text-muted-foreground max-w-md mx-auto">
            Fiecare proiect are un „Înainte / După" clar și un impact măsurabil.
          </p>
        </div>

        <div
          ref={gridRef}
          className="fade-in-section stagger grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto"
        >
          {projects.map((p) => (
            <div
              key={p.title}
              className={`border border-border rounded-xl overflow-hidden card-hover bg-card group ${p.featured ? "md:row-span-2" : ""} hover:shadow-[0_0_30px_hsl(var(--champagne)/0.1)] hover:border-accent/30 transition-all duration-300`}
            >
              {/* Before/After header */}
              <div className="p-6 border-b border-border">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-success/10 mb-4">
                  <TrendingUp size={12} className="text-success" />
                  <span className="text-xs font-bold text-success">{p.result}</span>
                </div>

                <h3 className="font-display text-base font-bold text-foreground leading-tight mb-3">{p.title}</h3>

                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground">
                    <span className="font-bold text-destructive">Înainte:</span> {p.before}
                  </p>
                  <p className="text-sm text-foreground/80">
                    <span className="font-bold text-success">După:</span> {p.after}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-6 flex flex-col gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-md bg-muted text-muted-foreground border border-border"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setActiveCase(p)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground hover:text-accent transition-colors"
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
