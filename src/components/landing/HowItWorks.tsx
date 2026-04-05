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
    <section className="py-24 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] rounded-full bg-secondary/8 blur-[100px] blob-float-delayed" />

      <div ref={ref} className="fade-in-section container mx-auto px-4 relative z-10">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Simple Process. Powerful Results.</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto relative">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-[20%] right-[20%] h-px border-t border-dashed border-primary/30" />

          {steps.map((s) => (
            <div key={s.num} className="text-center relative">
              {/* Number badge */}
              <div className="mx-auto w-20 h-20 rounded-full gradient-blue-purple flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-primary/20">
                <span className="text-2xl font-bold text-primary-foreground">{s.num}</span>
              </div>

              {/* Card */}
              <div className="glass-card rounded-2xl p-6">
                <s.icon size={24} className="text-primary mx-auto mb-3" />
                <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
                <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
