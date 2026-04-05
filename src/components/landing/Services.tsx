import { Magnet, MessageSquare, GitBranch } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const services = [
  {
    icon: Magnet,
    title: "Lead Generation",
    desc: "Automatic scraping from OLX, Storia, Instagram. Fresh leads delivered daily to your CRM.",
  },
  {
    icon: MessageSquare,
    title: "Customer Communication",
    desc: "Instagram DMs, WhatsApp, email automation. Reply instantly 24/7, never lose a lead.",
  },
  {
    icon: GitBranch,
    title: "Workflow Integration",
    desc: "Connect Google Sheets, Calendar, CRM, Telegram. Everything talks to everything.",
  },
];

export default function Services() {
  const ref = useFadeIn();

  return (
    <section id="services" className="py-24 bg-background">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground">What I Automate</h2>
        <p className="mt-3 text-center text-muted-foreground max-w-lg mx-auto">End-to-end automation solutions tailored to your business needs.</p>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className="group bg-card rounded-2xl border border-border p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                <s.icon size={24} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-card-foreground">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
