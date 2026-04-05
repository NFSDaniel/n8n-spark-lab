import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "glass-strong shadow-lg" : "glass"}`}>
      {/* Bottom gradient border */}
      <div className="absolute bottom-0 left-0 right-0 h-px gradient-blue-purple opacity-30" />

      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-blue-purple flex items-center justify-center font-bold text-sm text-primary-foreground">
            DT
          </div>
          <span className="hidden sm:block text-foreground font-semibold text-sm">Daniel Tofan</span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors relative group"
            >
              {l.label}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full rounded-full" />
            </a>
          ))}
          <button
            onClick={onOpenCalendly}
            className="gradient-blue-purple text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-all hover:shadow-lg hover:shadow-primary/20"
          >
            Book Call
          </button>
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass-strong border-t border-border/50 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCalendly(); setOpen(false); }}
            className="mt-2 w-full gradient-blue-purple text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold"
          >
            Book Call
          </button>
        </div>
      )}
    </nav>
  );
}
