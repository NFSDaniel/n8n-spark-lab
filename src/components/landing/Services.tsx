import { MessageSquare, Search, Bell, Star } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const services = [
  {
    icon: MessageSquare,
    title: "Instagram DM Automation",
    desc: "Răspunde automat la toți potențialii clienți, rezervă vizionări în calendar, 24/7.",
    tags: ["n8n", "OpenAI", "Instagram API"],
  },
  {
    icon: Search,
    title: "OLX / Storia Scraper",
    desc: "Monitorizează zilnic proprietățile noi care se potrivesc criteriilor tale. Notificare instantă pe Telegram.",
    tags: ["n8n", "Apify", "Telegram"],
  },
  {
    icon: Bell,
    title: "WhatsApp Reminder Bot",
    desc: "Reduce neprezentările cu 40% prin reminder-uri automate înainte de fiecare vizionare.",
    tags: ["n8n", "Twilio", "Calendar"],
  },
  {
    icon: Star,
    title: "Google Reviews Automation",
    desc: "Colectează recenzii automat după fiecare tranzacție reușită. Rating-ul tău crește pe pilot automat.",
    tags: ["n8n", "Google My Business", "SMS"],
  },
];

export default function Services() {
  const ref = useFadeIn();
  const cardsRef = useFadeIn();

  return (
    <section id="services" className="py-24 lg:py-32 relative">
      <div className="gradient-divider absolute top-0 left-0 right-0 opacity-10" />
      <div className="container mx-auto px-4">
        <div ref={ref} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            ⚡ Exemple de soluții
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Ce poate fi <span className="gradient-text-accent">automatizat</span> în afacerea ta
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Nu există un pachet standard. Există afacerea ta — cu problemele ei specifice. Mai jos sunt <span className="text-foreground font-semibold">exemple de soluții</span> pe care le-am construit deja. Ce primești tu depinde de ce descoperim împreună în primul apel.
          </p>
        </div>

        <div
          ref={cardsRef}
          className="fade-in-section stagger grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto"
        >
          {services.map((s) => (
            <div
              key={s.title}
              className="border border-border rounded-xl p-6 card-hover bg-card group hover:shadow-[0_0_30px_hsl(var(--champagne)/0.15)] hover:border-accent/40 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <s.icon size={18} className="text-foreground" strokeWidth={1.5} />
              </div>
              <h3 className="font-display text-base font-bold text-foreground mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{s.desc}</p>
              <div className="flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-[10px] uppercase font-bold tracking-wider rounded-md bg-muted text-muted-foreground border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
