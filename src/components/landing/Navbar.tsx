import { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const links = [
  { label: "Servicii", href: "#services" },
  { label: "Portofoliu", href: "#portfolio" },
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
          ? "bg-background/70 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.1)] py-1"
          : "bg-transparent py-2"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground group-hover:scale-105 transition-transform">
            DT
          </div>
          <span className="hidden sm:block text-foreground font-semibold text-sm tracking-tight">
            Daniel Tofan
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground text-sm font-medium transition-colors duration-200"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={onOpenCalendly}
            className="btn-glow inline-flex items-center gap-1.5 bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-semibold"
          >
            Apel Gratuit
            <ArrowRight size={14} />
          </button>
        </div>

        <button
          className="md:hidden text-foreground p-1.5 rounded-lg border border-border"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border px-4 pb-5 pt-3 space-y-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2.5 text-muted-foreground hover:text-foreground text-sm font-medium transition-colors px-2 rounded-lg hover:bg-muted"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCalendly(); setOpen(false); }}
            className="mt-2 w-full bg-primary text-primary-foreground px-5 py-3 rounded-lg text-sm font-semibold btn-glow"
          >
            Apel Gratuit
          </button>
        </div>
      )}
    </nav>
  );
}
