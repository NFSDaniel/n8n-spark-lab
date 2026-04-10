import { useFadeIn } from "@/hooks/useFadeIn";
import { Lock } from "lucide-react";

const techLogos = [
  { name: "n8n",       element: <span className="font-bold tracking-tighter text-lg md:text-xl">n8n</span> },
  { name: "Make",      element: <span className="font-extrabold tracking-tight text-lg md:text-xl">make</span> },
  { name: "OpenAI",    element: <span className="font-medium tracking-widest text-base md:text-lg uppercase">OpenAI</span> },
  { name: "Anthropic", element: <span className="font-serif italic tracking-wide text-lg md:text-xl">Anthropic</span> },
  { name: "Twilio",    element: <span className="font-medium text-lg md:text-xl">twilio</span> },
  { name: "WhatsApp",  element: <span className="font-bold text-lg md:text-xl">WhatsApp</span> },
  { name: "Zapier",    element: <span className="font-black text-lg md:text-xl">zapier</span> },
  { name: "Apify",     element: <span className="font-bold text-lg md:text-xl">apify</span> },
  { name: "Stripe",    element: <span className="font-bold tracking-tighter text-lg md:text-xl">stripe</span> },
  { name: "Airtable",  element: <span className="font-bold text-lg md:text-xl">Airtable</span> },
  { name: "Supabase",  element: <span className="font-semibold tracking-tight text-lg md:text-xl">supabase</span> },
];

export default function TechStack() {
  const headerRef = useFadeIn();
  const marqueeRef = useFadeIn();

  return (
    <section id="stack" className="py-24 lg:py-48 relative overflow-hidden">
      <div className="orb orb-1 absolute right-0 top-1/2 opacity-40 -translate-y-1/2" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div ref={headerRef} className="fade-in-section text-center mb-20">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
            🛠️ Arhitectură
          </span>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
            Tehnologii de <span className="gradient-text-accent">Calibru Enterprise</span>
          </h2>
          <p className="mt-4 text-foreground/70 font-medium max-w-xl mx-auto leading-relaxed">
            Integrăm cele mai avansate modele de inteligență artificială cu infrastructură robustă de date.
            <br className="hidden sm:block" />
            Scalabilitatea ta, susținută de liderii industriei.
          </p>
        </div>

        {/* Stack label above logos */}
        <div className="text-center mb-10">
          <span className="text-[10px] font-bold tracking-[0.3em] text-foreground/30 uppercase">Stack-ul Nostru Tehnologic</span>
        </div>

        {/* Marquee */}
        <div ref={marqueeRef} className="fade-in-section max-w-6xl mx-auto flex overflow-hidden relative fade-mask-x group cursor-default">
          {/* Track 1 */}
          <div className="flex gap-12 md:gap-20 items-center animate-scroll-x pl-8 md:pl-12 shrink-0">
            {techLogos.map((logo, idx) => (
              <div
                key={`t1-${idx}`}
                className="grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-400 whitespace-nowrap"
                aria-label={logo.name}
              >
                {logo.element}
              </div>
            ))}
          </div>

          {/* Track 2 (Duplicate for seamless loop) */}
          <div className="flex gap-12 md:gap-20 items-center animate-scroll-x pl-12 md:pl-20 shrink-0" aria-hidden="true">
            {techLogos.map((logo, idx) => (
              <div
                key={`t2-${idx}`}
                className="grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-400 whitespace-nowrap"
              >
                {logo.element}
              </div>
            ))}
          </div>
        </div>

        {/* Security badge below */}
        <div className="flex justify-center mt-14">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full glass-pill border border-border/40 shadow-sm">
            <Lock size={13} className="text-foreground/50" strokeWidth={2} />
            <span className="text-xs font-semibold text-foreground/60 tracking-wide">
              Data-Privacy First — Conexiuni securizate prin API criptat
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
