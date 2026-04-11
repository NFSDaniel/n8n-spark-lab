import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useFadeIn } from "@/hooks/useFadeIn";

const faqs = [
  {
    q: "Cât durează să construiești o automatizare?",
    a: "Majoritatea sistemelor pentru agenți imobiliari: 3-7 zile. Fluxuri complexe cu integrări multiple: până la 2 săptămâni. Primești estimare exactă după apelul inițial.",
  },
  {
    q: "Am nevoie de cunoștințe tehnice?",
    a: "NU. Preiau complet partea tehnică. Tu primești un sistem gata de utilizat, cu documentație clară și instruire inclusă. Singura ta sarcină: închide tranzacții.",
  },
  {
    q: "Ce se întâmplă dacă un API se schimbă sau ceva nu funcționează?",
    a: "Monitorizez sistemele automat. Dacă ceva se schimbă, primesc alertă instantanee și intervin înainte să simți impactul. Plus 30 de zile suport prioritar incluse.",
  },
  {
    q: "Funcționează cu platformele pe care le folosesc deja?",
    a: "Dacă are API sau webhook, da. Integrez cu OLX, Storia, Instagram, WhatsApp, Google Calendar, CRM-uri (Pipedrive, HubSpot), Telegram și peste 500+ alte platforme.",
  },
  {
    q: "Cum știu că sistemul chiar funcționează după ce îl lansăm?",
    a: "Sistemele rulează pe infrastructură monitorizată 24/7. Dacă o platformă își schimbă API-ul, primesc o alertă instantanee. În plus, ai 30 de zile de garanție și suport tehnic inclus.",
  },
];

export default function FAQ() {
  const headerRef = useFadeIn();
  const listRef = useFadeIn();

  return (
    <section id="faq" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            💬 FAQ
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Întrebări <span className="gradient-text">frecvente</span>
          </h2>
        </div>

        <div ref={listRef} className="fade-in-section max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="border border-border rounded-xl px-6 py-1 overflow-hidden bg-card data-[state=open]:border-accent/40 transition-colors"
              >
                <AccordionTrigger className="text-left text-foreground font-semibold hover:no-underline text-sm py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
