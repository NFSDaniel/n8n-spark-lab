import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/30">
      <div className="absolute inset-0 glass" />
      <div className="relative z-10 container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-foreground flex items-center justify-center text-xs font-bold text-background shadow-md">
                DT
              </div>
              <span className="text-foreground font-semibold text-sm">Daniel Tofan</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              Expert în Automatizare. 16 Ani. Construiesc sisteme inteligente care eliberează afacerile de munca manuală.
            </p>
            <p className="text-muted-foreground/40 text-xs mt-4">© 2025 Daniel Tofan. Toate drepturile rezervate.</p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2 justify-start md:justify-center items-start pt-1">
            {[
              { label: "Despre",    href: "#about" },
              { label: "Servicii", href: "#services" },
              { label: "Tehnologii",    href: "#stack" },
              { label: "ROI",      href: "#roi" },
              { label: "Portofoliu",href: "#portfolio" },
              { label: "Prețuri",  href: "#pricing" },
              { label: "Întrebări Frecvente",      href: "#faq" },
            ].map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex gap-3 justify-start md:justify-end">
            {[
              { icon: Instagram,     href: "#",                                             label: "Instagram" },
              { icon: Linkedin,      href: "#",                                             label: "LinkedIn" },
              { icon: MessageCircle, href: "https://wa.me/?text=Hi%20Daniel!",              label: "WhatsApp" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                aria-label={s.label}
                className="w-10 h-10 rounded-xl glass card-hover flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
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
