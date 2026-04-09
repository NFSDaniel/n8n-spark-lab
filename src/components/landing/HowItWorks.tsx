import { CalendarDays, Wrench, Rocket } from "lucide-react";
import { useFadeIn } from "@/hooks/useFadeIn";

const steps = [
  { icon: CalendarDays, num: "1", title: "15-Min Discovery Call", desc: "We discuss your workflow pain points and goals. No commitment required." },
  { icon: Wrench, num: "2", title: "Custom Automation Build", desc: "I design & implement your system in n8n. 3-7 days typical turnaround." },
  { icon: Rocket, num: "3", title: "Launch & Support", desc: "Deploy your automation + full documentation + 30-day priority support." },
];

export default function HowItWorks() {
  const ref = useFadeIn();

  return (
    <section className="py-32">
      <div ref={ref} className="fade-in-section container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Simple Process. Powerful Results.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-3xl mx-auto relative">
          <div className="hidden md:block absolute top-5 left-[20%] right-[20%] h-px border-t border-dashed border-border" />

          {steps.map((s) => (
            <div key={s.num} className="text-center relative">
              <div className="mx-auto w-10 h-10 rounded-full bg-foreground flex items-center justify-center mb-6 relative z-10">
                <span className="text-sm font-bold text-background">{s.num}</span>
              </div>
              <s.icon size={20} className="text-muted-foreground mx-auto mb-3" strokeWidth={1.5} />
              <h3 className="text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
