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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-background/80 backdrop-blur-md border-b border-border" : "bg-transparent"}`}>
      <div className="container mx-auto flex items-center justify-between h-14 px-4">
        <a href="#" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center text-xs font-bold text-background">
            DT
          </div>
          <span className="hidden sm:block text-foreground font-medium text-sm">Daniel Tofan</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={onOpenCalendly}
            className="bg-foreground text-background px-5 py-2 rounded-lg text-sm font-medium hover:opacity-80 transition-opacity"
          >
            Book Call
          </button>
        </div>

        <button className="md:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Toggle menu">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-muted-foreground hover:text-foreground text-sm transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCalendly(); setOpen(false); }}
            className="mt-2 w-full bg-foreground text-background px-5 py-2.5 rounded-lg text-sm font-medium"
          >
            Book Call
          </button>
        </div>
      )}
    </nav>
  );
}
