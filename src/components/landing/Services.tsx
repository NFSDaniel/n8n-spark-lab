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
    <section id="services" className="py-24 grid-bg relative">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">What I Automate</h2>
          <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
            From lead generation to full workflow orchestration
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((s) => (
            <div
              key={s.title}
              className="glass-card rounded-3xl p-8 border-glow-hover group"
            >
              <div className="w-14 h-14 rounded-2xl gradient-blue-purple flex items-center justify-center mb-6 group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow">
                <s.icon size={26} className="text-primary-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 text-xs font-mono font-medium rounded-full bg-primary/10 text-primary border border-primary/20"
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
