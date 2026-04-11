import { useFadeIn } from "@/hooks/useFadeIn";

export default function Testimonials() {
  const headerRef = useFadeIn();
  const cardRef = useFadeIn();

  return (
    <section id="testimonials" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center mb-16">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
            ⭐ Validare
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
            Transparență <span className="gradient-text-accent">100%</span>
          </h2>
        </div>

        <div
          ref={cardRef}
          className="fade-in-section max-w-2xl mx-auto text-center"
        >
          <div className="border border-border rounded-xl p-8 md:p-12 bg-card/30">
            <h3 className="font-display text-2xl font-bold text-foreground mb-4">Primul meu client primește -50%</h3>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed">
              Sunt la început și am nevoie de validare, nu doar de bani. <br/><br/>
              Primul agent cu care lucrez primește o reducere de 50% pentru construirea primului sistem, <strong>în schimbul unui testimonial video onest</strong> după prima lună de rezultate.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
