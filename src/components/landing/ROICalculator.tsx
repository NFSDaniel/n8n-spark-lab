import { useState, useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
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
  const [hoursLost, setHoursLost] = useState(3);
  const [hourlyRate, setHourlyRate] = useState(30);

  const yearlyLostHours = hoursLost * 22 * 12;
  const yearlyLostMoney = yearlyLostHours * hourlyRate;
  const yearlySavedMoney = yearlyLostMoney * 0.85;

  const animLostMoney = useCountUp(yearlyLostMoney);
  const animSavedMoney = useCountUp(yearlySavedMoney);

  return (
    <section id="roi" className="py-24 lg:py-32 relative">
      <div className="container mx-auto px-4">
        <div ref={ref} className="fade-in-section max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border text-xs font-medium text-muted-foreground mb-5">
              📊 Calculator ROI
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight">
              Cât te costă să <span className="gradient-text-accent">NU automatizezi?</span>
            </h2>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              Calculează cât pierzi anual pe căutare manuală de proprietăți, răspunsuri la DM-uri și gestionare lead-uri.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Sliders */}
            <div className="border border-border rounded-xl p-8 md:p-10 space-y-10 bg-card">
              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <label className="text-sm font-medium text-foreground max-w-[220px]">
                    Ore pierdute zilnic pe sarcini repetitive (DM-uri, căutare proprietăți)
                  </label>
                  <span className="font-display text-3xl font-bold text-foreground tabular-nums">
                    {hoursLost}h
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={8}
                  step={1}
                  value={hoursLost}
                  onChange={(e) => setHoursLost(Number(e.target.value))}
                  className="roi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, hsl(var(--navy)) ${((hoursLost - 1) / 7) * 100}%, hsl(var(--border)) ${((hoursLost - 1) / 7) * 100}%)`,
                  }}
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-end justify-between">
                  <label className="text-sm font-medium text-foreground">
                    Valoarea unei ore de muncă (€)
                  </label>
                  <span className="font-display text-3xl font-bold text-foreground tabular-nums">
                    €{hourlyRate}
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={hourlyRate}
                  onChange={(e) => setHourlyRate(Number(e.target.value))}
                  className="roi-slider w-full"
                  style={{
                    background: `linear-gradient(to right, hsl(var(--navy)) ${((hourlyRate - 10) / 90) * 100}%, hsl(var(--border)) ${((hourlyRate - 10) / 90) * 100}%)`,
                  }}
                />
              </div>
            </div>

            {/* Results */}
            <div className="flex flex-col gap-5 justify-center">
              <div className="border border-border rounded-xl p-8 bg-card">
                <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-2">
                  Pierdere anuală — muncă manuală
                </p>
                <p className="font-display text-4xl font-bold text-foreground/40 tabular-nums">
                  €{animLostMoney.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-2">Bani pierduți pe sarcini pe care AI-ul le poate face.</p>
              </div>

              <div className="border border-success/30 rounded-xl p-8 bg-success/5">
                <p className="text-xs font-semibold uppercase tracking-widest text-success mb-2">
                  Economie prin automatizare
                </p>
                <p className="font-display text-4xl font-bold text-success tabular-nums">
                  €{animSavedMoney.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground mt-2">Sistemul lucrează, tu închei tranzacții.</p>
              </div>

              <div className="flex justify-center mt-2">
                <button
                  onClick={onOpenCalendly}
                  className="btn-glow inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-3.5 rounded-lg text-sm font-semibold w-full sm:w-auto"
                >
                  Vreau această economie <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
