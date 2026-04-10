import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useFadeIn } from "@/hooks/useFadeIn";

const faqs = [
  { q: "Cât durează să construiești o automatizare?",  a: "Majoritatea proiectelor: 3-7 zile. Fluxuri complexe: până la 2 săptămâni. Îți voi oferi estimări exacte după apelul inițial." },
  { q: "Am nevoie de cunoștințe tehnice?",                 a: "NU categoric. Rolul meu este să preiau complexitatea. Tu primești o soluție turnkey (la cheie). Singura ta sarcină este să te bucuri de timpul liber recuperat." },
  { q: "Ce se întâmplă dacă ceva nu funcționează?",                     a: "Sistemele mele includ protocoale de eroare. Dacă un API se schimbă, primesc o alertă instantanee și intervin înainte ca afacerea ta să simtă impactul. În plus, ai 30 de zile de suport prioritar incluse." },
  { q: "Te poți integra cu instrumentul meu?",               a: "Dacă are un API sau webhook, da. Lucrez cu peste 500 de integrări: Google, Instagram, WhatsApp, CRM-uri, baze de date personalizate." },
  { q: "De ce aș avea încredere într-un tânăr de 16 ani?",             a: "Vârsta nu înseamnă competență. Am construit peste 50 de automatizări, lucrez cu afaceri reale și generez rezultate. Programează un apel gratuit — judecă-mă după muncă, nu după vârstă." },
];

export default function FAQ() {
  const headerRef = useFadeIn();
  const listRef = useFadeIn();

  return (
    <section id="faq" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-2 absolute left-0 bottom-0 opacity-35" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            💬 Întrebări Frecvente
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Întrebări <span className="gradient-text">Comune</span>
          </h2>
        </div>

        <div ref={listRef} className="fade-in-section max-w-2xl mx-auto">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="glass border border-white/20 rounded-2xl px-6 py-1 overflow-hidden data-[state=open]:border-violet-500/30 data-[state=open]:shadow-[0_0_15px_rgba(139,92,246,0.1)] transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-foreground font-semibold hover:no-underline text-sm py-5 hover:text-foreground/80 transition-colors">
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
