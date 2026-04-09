import { Play, ArrowRight } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const projects = [
  {
    title: "Instagram Lead Machine for Real Estate",
    desc: "Automated DM responses, calendar booking, Telegram alerts",
    result: "2h/day saved, 30% more viewings booked",
    tags: ["n8n", "OpenAI", "Instagram API", "Google Calendar"],
    featured: true,
  },
  {
    title: "OLX Property Scraper → CRM Pipeline",
    desc: "Daily scraping, auto-notification, CRM integration",
    result: "5 new listings/day, competitor intel",
    tags: ["n8n", "Apify", "Pipedrive", "Telegram"],
    featured: false,
  },
  {
    title: "WhatsApp Booking Bot",
    desc: "Accept appointments via WhatsApp, sync to calendar",
    result: "40% reduction in no-shows",
    tags: ["n8n", "Twilio", "Google Calendar"],
    featured: false,
  },
  {
    title: "Multi-Platform Review Collection",
    desc: "Post-service SMS, Google review requests, sentiment routing",
    result: "10 reviews/month increase",
    tags: ["n8n", "Twilio", "Google My Business"],
    featured: false,
  },
];

export default function Portfolio({ onOpenVideo }: { onOpenVideo: () => void }) {
  const ref = useFadeIn();

  return (
    <section id="portfolio" className="py-32 bg-muted/50">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">
            Real Automations. Real Results.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`bg-card border border-border rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 ${p.featured ? "md:row-span-2" : ""}`}
            >
              <div
                onClick={onOpenVideo}
                className={`relative bg-muted flex items-center justify-center cursor-pointer ${p.featured ? "aspect-[4/3]" : "aspect-video"}`}
              >
                <div className="w-12 h-12 rounded-full bg-foreground/10 flex items-center justify-center hover:bg-foreground/20 transition-colors">
                  <Play size={20} className="text-foreground ml-0.5" strokeWidth={1.5} />
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-sm font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 text-xs font-medium text-success">{p.result}</p>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-muted text-muted-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={onOpenVideo}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:gap-3 transition-all duration-300"
                >
                  Watch Demo <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
