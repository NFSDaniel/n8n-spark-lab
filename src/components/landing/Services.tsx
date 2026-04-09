import { Magnet, MessageSquare, GitBranch } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const services = [
  {
    icon: Magnet,
    title: "Lead Generation",
    desc: "Automatic scraping from OLX, Storia, Instagram. Fresh leads delivered daily to your CRM.",
    tags: ["n8n", "OpenAI", "Apify"],
  },
  {
    icon: MessageSquare,
    title: "Customer Communication",
    desc: "Instagram DMs, WhatsApp, email automation. Reply instantly 24/7, never lose a lead.",
    tags: ["n8n", "Twilio", "APIs"],
  },
  {
    icon: GitBranch,
    title: "System Integration",
    desc: "Connect Google Sheets, Calendar, CRM, Telegram. Everything talks to everything.",
    tags: ["n8n", "Zapier", "Webhooks"],
  },
];

export default function Services() {
  const ref = useFadeIn();

  return (
    <section id="services" className="py-32">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">What I Automate</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            From lead generation to full workflow orchestration
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="border border-border rounded-xl p-8 hover:-translate-y-1 transition-transform duration-300"
            >
              <s.icon size={24} className="text-foreground mb-5" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-muted text-muted-foreground"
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
