import { useFadeIn } from "@/hooks/useFadeIn";

export default function ProblemSection() {
  const headerRef = useFadeIn();

  return (
    <section className="py-24 lg:py-32 relative bg-secondary/30" id="problema">
      <div className="gradient-divider absolute top-0 left-0 right-0 opacity-10" />
      <div className="container mx-auto px-4">
        <div ref={headerRef} className="fade-in-section text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-8">
            ⚠️ Problema
          </span>
          <p className="font-display text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed font-semibold">
            Dimineața verifici OLX, răspunzi la DM-uri, trimiți reminder-uri pe WhatsApp. Seara ești obosit și tot îți mai scapă câte un client.
            <br />
            <br />
            <span className="text-muted-foreground">
              Nu e lipsă de muncă — e muncă pe care n-ar trebui s-o faci tu.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
