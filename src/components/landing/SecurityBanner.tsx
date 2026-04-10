import { ShieldCheck } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function SecurityBanner() {
  const ref = useFadeIn();

  return (
    <section className="py-12 relative overflow-hidden border-t border-white/20 bg-background/50">
      <div className="container mx-auto px-4 relative z-10">
        <div ref={ref} className="fade-in-section max-w-4xl mx-auto glass rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
            <ShieldCheck size={24} className="text-emerald-600" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground mb-1 uppercase tracking-widest">
              Enterprise-Grade Security
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Folosim standarde de criptare AES-256 și suntem aliniați cu politicile GDPR și SOC2. Datele companiei tale nu sunt folosite pentru antrenarea modelelor publice.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
