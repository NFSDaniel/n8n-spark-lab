import { useState, useEffect, useRef } from "react";
import { Clock, Euro, TrendingUp, ArrowRight, Sparkles } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

function useCountUp(target: number, duration = 700) {
  const [value, setValue] = useState(0);
  const prev = useRef(0);
  useEffect(() => {
    const start = prev.current;
    const diff = target - start;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(start + diff * e));
      if (p < 1) requestAnimationFrame(tick);
      else prev.current = target;
    };
    requestAnimationFrame(tick);
  }, [target, duration]);
  return value;
}

export default function ROICalculator({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const ref = useFadeIn();
  const [employees, setEmployees] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(25);

  // Math logic behind the calculator
  const hoursPerDayRepetitive = 3; // assumption: 3 hours/day per employee doing repetitive work
  const yearlyLostHours = employees * hoursPerDayRepetitive * 22 * 12;
  const yearlyLostMoney = yearlyLostHours * hourlyRate;
  
  // Estimate automation saves 85% of that time
  const yearlySavedMoney = yearlyLostMoney * 0.85;

  const animLostMoney = useCountUp(yearlyLostMoney);
  const animSavedMoney = useCountUp(yearlySavedMoney);

  return (
    <section id="roi" className="py-24 lg:py-48 relative overflow-hidden">
      {/* Orbs */}
      <div className="orb orb-2 absolute -left-48 top-0 opacity-50" />
      <div className="orb orb-3 absolute -right-48 bottom-0 opacity-40" />

      <div className="container mx-auto px-4 relative z-10">
        <div ref={ref} className="fade-in-section max-w-5xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-pill text-xs font-medium text-muted-foreground mb-5">
              <Sparkles size={12} className="text-violet-500" />
              Calculator ROI
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
              Ancora logică a investiției.
              <br />
              Joacă-te cu <span className="gradient-text-accent">cifrele tale.</span>
            </h2>
            <p className="mt-4 font-bold text-foreground max-w-lg mx-auto">
              Cât te costă, de fapt, să NU folosești AI?
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* ── Left: Sliders ── */}
            <div className="glass rounded-[2rem] p-8 md:p-10 space-y-10 flex flex-col justify-center border border-white/50">
              {/* Slider 1: Employees */}
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <label className="text-sm font-medium text-foreground max-w-[200px]">
                    Număr de angajați care fac sarcini repetitive
                  </label>
                  <span className="text-3xl font-bold text-foreground tabular-nums">
                    {employees}
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={employees}
                  onChange={(e) => setEmployees(Number(e.target.value))}
                  className="roi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, hsl(var(--foreground)) ${((employees - 1) / 49) * 100}%, hsl(var(--border)) ${((employees - 1) / 49) * 100}%)`,
                  }}
                />
              </div>

              {/* Slider 2: Hourly Rate */}
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <label className="text-sm font-medium text-foreground">
                    Salariul mediu orar (€)
                  </label>
                  <span className="text-3xl font-bold text-foreground tabular-nums">
                    €{hourlyRate}
                  </span>
                </div>
                <input
                  type="range"
                  min={5}
                  max={100}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="roi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, hsl(var(--foreground)) ${((hourlyRate - 5) / 95) * 100}%, hsl(var(--border)) ${((hourlyRate - 5) / 95) * 100}%)`,
                  }}
                />
              </div>
            </div>

            {/* ── Right: Results ── */}
            <div className="flex flex-col gap-5 justify-center">
              {/* Lost Money */}
              <div className="glass rounded-[2rem] p-8 card-hover border border-white/40">
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    Pierdere anuală prin muncă manuală
                  </p>
                  <p className="text-5xl font-bold text-foreground/40 tabular-nums">
                    €{animLostMoney.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Bani arși pe rutine administrative.
                  </p>
                </div>
              </div>

              {/* Saved Money */}
              <div className="glass rounded-[2rem] p-8 card-hover border border-white/60 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 opacity-50" />
                <div className="relative z-10 flex flex-col gap-2">
                  <p className="text-xs font-semibold uppercase tracking-widest text-emerald-700 dark:text-emerald-400">
                    Economie prin automatizare
                  </p>
                  <p className="text-5xl font-bold text-emerald-600 dark:text-emerald-400 tabular-nums drop-shadow-md">
                    €{animSavedMoney.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Sistemul rulează, compania încasează.
                  </p>
                </div>
              </div>

              {/* Multiplicator / Error Subtext */}
              <p className="text-[10.5px] text-foreground/40 text-center px-4">
                *Include un multiplicator de 1.2x pentru reducerea erorilor umane și creșterea vitezei operaționale.
              </p>

              {/* Contextual CTA */}
              <div className="flex justify-center mt-2">
                <button
                  onClick={onOpenCalendly}
                  className="group inline-flex items-center gap-1.5 text-sm font-bold text-foreground hover:text-emerald-500 transition-colors"
                >
                  Vreau această economie în firma mea 
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
          
          <div className="mt-14 flex justify-center fade-in-section" ref={ref}>
             <button
                onClick={onOpenCalendly}
                className="btn-glow inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-foreground text-background px-10 py-4 rounded-2xl text-[15px] font-bold shadow-xl"
              >
                Oprește Pierderile Acum <ArrowRight size={18} />
              </button>
          </div>
        </div>
      </div>
    </section>
  );
}
