import { Play } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const projects = [
  {
    title: "Instagram Auto-Responder for Real Estate",
    desc: "Automatically replies to DMs, books viewings in Google Calendar, sends Telegram alerts. Saves 2h/day.",
    tags: ["n8n", "OpenAI", "Instagram API"],
  },
  {
    title: "OLX Lead Scraper & CRM Sync",
    desc: "Scrapes new listings every 30 minutes, enriches data with AI, and pushes to Google Sheets + Telegram.",
    tags: ["n8n", "Web Scraping", "Google Sheets"],
  },
  {
    title: "AI Customer Support Bot",
    desc: "WhatsApp chatbot that handles FAQs, books appointments, and escalates complex queries to humans.",
    tags: ["n8n", "OpenAI", "WhatsApp API"],
  },
  {
    title: "Booking System Automation",
    desc: "Connects Calendly → Google Calendar → CRM → email confirmations. Zero manual data entry.",
    tags: ["n8n", "Calendly", "Gmail API"],
  },
];

export default function Portfolio({ onOpenVideo }: { onOpenVideo: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="portfolio" className="py-24 bg-section-dark">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-section-dark-foreground">
          Real Automations. Real Results.
        </h2>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className="bg-section-dark-foreground/5 border border-section-dark-foreground/10 rounded-2xl overflow-hidden group"
            >
              <div
                onClick={onOpenVideo}
                className="relative aspect-video bg-section-dark-foreground/5 flex items-center justify-center cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 transition-colors">
                  <Play size={28} className="text-primary ml-1" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-section-dark-foreground">{p.title}</h3>
                <p className="mt-2 text-section-dark-foreground/60 text-sm leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary">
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
