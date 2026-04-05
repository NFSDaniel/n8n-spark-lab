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
    <section id="portfolio" className="py-24 relative overflow-hidden">
      {/* Radial accent */}
      <div className="absolute inset-0 gradient-radial-accent pointer-events-none" />

      <div ref={ref} className="fade-in-section container mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            Real Automations. Real Results.
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`glass-card rounded-3xl overflow-hidden border-glow-hover group ${p.featured ? "md:row-span-2" : ""}`}
            >
              {/* Video thumbnail */}
              <div
                onClick={onOpenVideo}
                className={`relative bg-muted/20 flex items-center justify-center cursor-pointer overflow-hidden ${p.featured ? "aspect-[4/3]" : "aspect-video"}`}
              >
                {/* Gradient placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5" />
                <div className="w-14 h-14 rounded-full gradient-blue-purple flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary/30">
                  <Play size={24} className="text-primary-foreground ml-1" />
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-base font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 text-xs font-medium text-success">{p.result}</p>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="px-2.5 py-0.5 text-[11px] font-mono font-medium rounded-full bg-primary/10 text-primary/80 border border-primary/15">
                      {t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={onOpenVideo}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:gap-3 transition-all duration-300"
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
