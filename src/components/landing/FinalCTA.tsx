import { ArrowRight, MessageCircle } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function FinalCTA({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={ref} className="fade-in-section max-w-2xl mx-auto">
          <div className="bg-primary rounded-xl p-12 text-center text-primary-foreground">
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              Ești gata să afli unde pierzi timp în fiecare zi?
            </h2>

            <p className="mt-5 text-primary-foreground/70 text-base max-w-md mx-auto leading-relaxed">
              30 de minute. Gratuit. Fără angajament. La final știi exact ce poate fi automatizat în afacerea ta și cât costă — indiferent dacă mergem mai departe sau nu.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onOpenCalendly}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary-foreground text-primary px-10 py-4 rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Programează o sesiune de diagnosticare <ArrowRight size={16} />
              </button>
              <a
                href="https://wa.me/?text=Salut%20Daniel!%20Sunt%20agent%20imobiliar%20și%20vreau%20să%20automatizez..."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-primary-foreground/30 px-8 py-4 rounded-lg font-medium text-sm text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              >
                <MessageCircle size={16} className="text-success" />
                Scrie-mi pe WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
