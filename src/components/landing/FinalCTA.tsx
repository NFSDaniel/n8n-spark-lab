import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function FinalCTA({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();

  return (
    <section className="py-24 lg:py-48 relative overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-1 absolute -left-40 top-0 opacity-50" />
      <div className="orb orb-2 absolute -right-40 bottom-0 opacity-40" />
      <div className="orb orb-3 absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <div ref={ref} className="fade-in-section max-w-2xl mx-auto">
          {/* Glass panel */}
          <div className="glass rounded-3xl p-12 text-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/8 via-transparent to-blue-500/8 rounded-3xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-8">
                <Sparkles size={12} className="text-violet-500" />
                Apel gratuit de 15 minute · Fără angajament
              </span>

              <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight">
                Ești gata să economisești{" "}
                <span className="gradient-text-accent">10 Ore</span>
                <br />
                săptămâna asta?
              </h2>

              <p className="mt-5 text-muted-foreground text-base max-w-md mx-auto leading-relaxed">
                Programează un apel gratuit. Spune-mi problema ta. Îți voi spune exact cum să o automatizezi — fără promisiuni false, fără tehnici de vânzare.
              </p>

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={onOpenCalendly}
                  className="btn-glow w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-foreground text-background px-10 py-4 rounded-2xl font-bold text-sm shadow-lg"
                >
                  Programează Apel Gratuit <ArrowRight size={16} />
                </button>
                <a
                  href="https://wa.me/?text=Salut%20Daniel!%20Vreau%20să%20automatizez..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 glass px-8 py-4 rounded-2xl font-medium text-sm text-foreground card-hover"
                >
                  <MessageCircle size={16} className="text-emerald-600" />
                  Scrie-mi pe WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
