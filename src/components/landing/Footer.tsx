import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center text-xs font-bold text-background">
                DT
              </div>
              <span className="text-foreground font-medium text-sm">Daniel Tofan</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Automation Expert. 16 Years Old. 50+ Projects.
            </p>
            <p className="text-muted-foreground/60 text-xs mt-2">© 2025 Daniel Tofan</p>
          </div>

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
                className="w-9 h-9 rounded-lg border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:border-foreground/20 transition-colors"
              >
                <s.icon size={16} strokeWidth={1.5} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
