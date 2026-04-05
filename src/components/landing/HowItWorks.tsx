import { CalendarDays, Wrench, Rocket } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const steps = [
  { icon: CalendarDays, num: "1", title: "15-Min Discovery Call", desc: "We chat about your business, pain points, and goals. No commitment." },
  { icon: Wrench, num: "2", title: "Custom Workflow Build", desc: "I design and build your automation in n8n. You get updates along the way." },
  { icon: Rocket, num: "3", title: "Launch & Support", desc: "Your workflow goes live. I provide documentation, training, and 30-day support." },
];

export default function HowItWorks() {
  const ref = useFadeIn();

  return (
    <section className="py-24 bg-background">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground">How It Works</h2>
        <div className="mt-14 grid md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-[20%] right-[20%] h-px bg-border" />
          {steps.map((s) => (
            <div key={s.num} className="text-center relative">
              <div className="mx-auto w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 relative z-10">
                <s.icon size={28} className="text-primary" />
              </div>
              <span className="inline-block mb-2 text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                Step {s.num}
              </span>
              <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm max-w-xs mx-auto">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
