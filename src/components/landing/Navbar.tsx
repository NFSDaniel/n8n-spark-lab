import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { label: "Despre", href: "#about" },
  { label: "Servicii", href: "#services" },
  { label: "Tehnologii", href: "#stack" },
  { label: "ROI", href: "#roi" },
  { label: "Prețuri", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "glass border-b border-white/40 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-foreground flex items-center justify-center text-xs font-bold text-background shadow-md group-hover:scale-105 transition-transform">
            DT
          </div>
          <span className="hidden sm:block text-foreground font-semibold text-sm tracking-tight">
            Daniel Tofan
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors duration-200 relative group"
            >
              {l.label}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
            </a>
          ))}
          <button
            onClick={onOpenCalendly}
            className="btn-glow inline-flex items-center gap-1.5 bg-foreground text-background px-5 py-2.5 rounded-xl text-sm font-semibold shadow-[0_0_30px_rgba(0,0,0,0.15)] hover:scale-105 transition-transform"
          >
            Programează Apel
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-foreground p-1.5 rounded-lg glass"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-white/40 px-4 pb-5 pt-3 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors px-2 rounded-lg hover:bg-white/30"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCalendly(); setOpen(false); }}
            className="mt-2 w-full bg-foreground text-background px-5 py-3 rounded-xl text-sm font-semibold btn-glow"
          >
            Programează Apel
          </button>
        </div>
      )}
    </nav>
  );
}
