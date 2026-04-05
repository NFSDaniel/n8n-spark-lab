import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/50 relative">
      {/* Top gradient line */}
      <div className="absolute top-0 left-0 right-0 h-px gradient-blue-purple opacity-40" />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Left */}
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl gradient-blue-purple flex items-center justify-center font-bold text-sm text-primary-foreground">
                DT
              </div>
              <span className="text-foreground font-semibold">Daniel Tofan</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Automation Expert. 16 Years Old. 50+ Projects.
            </p>
            <p className="text-muted-foreground/60 text-xs mt-2">© 2025 Daniel Tofan</p>
          </div>

          {/* Center */}
          <div className="flex flex-wrap gap-6 justify-start md:justify-center">
            {[
              { label: "Portfolio", href: "#portfolio" },
              { label: "Pricing", href: "#pricing" },
              { label: "FAQ", href: "#faq" },
            ].map((l) => (
              <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          {/* Right */}
          <div className="flex gap-3 justify-start md:justify-end">
            {[
              { icon: Instagram, href: "#", label: "Instagram" },
              { icon: Linkedin, href: "#", label: "LinkedIn" },
              { icon: MessageCircle, href: "https://wa.me/?text=Hi%20Daniel!", label: "WhatsApp" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-muted-foreground hover:text-primary hover:glow-blue transition-all duration-300"
              >
                <s.icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
