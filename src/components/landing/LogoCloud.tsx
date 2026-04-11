import { useFadeIn } from "@/hooks/useFadeIn";

const logos = [
  { name: "n8n", color: "text-[#FF6D5A]" },
  { name: "OpenAI", color: "text-[#10a37f]" },
  { name: "Make", color: "text-[#813BFF]" },
  { name: "Meta API", color: "text-[#0668E1]" },
  { name: "Twilio", color: "text-[#F22F46]" },
  { name: "Stripe", color: "text-[#635BFF]" },
];

export default function LogoCloud() {
  const ref = useFadeIn();

  return (
    <section className="py-12 border-y border-border/50 bg-background/30 backdrop-blur-sm overflow-hidden">
      <div className="container mx-auto px-4">
        <p className="text-center text-[10px] uppercase font-bold tracking-[0.2em] text-muted-foreground/60 mb-8">
          Powered by industry leading technologies
        </p>
        
        <div className="fade-mask-x overflow-hidden mt-4">
          <div className="flex w-fit items-center gap-12 animate-scroll-x whitespace-nowrap">
            {/* First set of logos */}
            {logos.map((logo) => (
              <div key={logo.name} className="flex items-center gap-2 group cursor-default">
                <span className={`text-xl md:text-2xl font-display font-bold ${logo.color} transition-transform duration-300 group-hover:scale-110`}>
                  {logo.name}
                </span>
              </div>
            ))}
            {/* Duplicated set for seamless loop */}
            {logos.map((logo) => (
              <div key={`${logo.name}-duplicate`} className="flex items-center gap-2 group cursor-default">
                <span className={`text-xl md:text-2xl font-display font-bold ${logo.color} transition-transform duration-300 group-hover:scale-110`}>
                  {logo.name}
                </span>
              </div>
            ))}
            {/* Second duplication to ensure coverage on large screens */}
            {logos.map((logo) => (
              <div key={`${logo.name}-triplicate`} className="flex items-center gap-2 group cursor-default">
                <span className={`text-xl md:text-2xl font-display font-bold ${logo.color} transition-transform duration-300 group-hover:scale-110`}>
                  {logo.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
