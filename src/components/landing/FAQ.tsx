import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useFadeIn } from "@/hooks/useFadeIn";

const faqs = [
  { q: "How long does it take to build an automation?", a: "Most projects: 3-7 days. Complex workflows: up to 2 weeks. I'll give you an exact timeline after the discovery call." },
  { q: "Do I need technical knowledge?", a: "No. I handle everything — build, setup, documentation, training. You just use it." },
  { q: "What if something breaks?", a: "30-day support included on all projects. Monthly retainer clients get priority fixes within 24h." },
  { q: "Can you integrate with my tool?", a: "If it has an API or webhook, yes. I work with 500+ integrations: Google, Instagram, WhatsApp, CRMs, custom databases." },
  { q: "Why should I trust a 16-year-old?", a: "Age ≠ skill. I've built 50+ automations, work with real businesses, and deliver results. Book a free call — judge by my work, not my age." },
];

export default function FAQ() {
  const ref = useFadeIn();

  return (
    <section id="faq" className="py-24">
      <div ref={ref} className="fade-in-section container mx-auto px-4 max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Common Questions</h2>
        </div>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="glass-card rounded-2xl border-0 px-6 overflow-hidden data-[state=open]:glow-blue transition-shadow duration-300"
            >
              <AccordionTrigger className="text-left text-foreground font-medium hover:no-underline text-sm py-5">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
