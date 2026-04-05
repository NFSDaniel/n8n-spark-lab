import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-nav/95 backdrop-blur-md shadow-lg">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <a href="#" className="text-nav-foreground font-bold text-lg tracking-tight">
          Daniel Tofan
        </a>
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-nav-foreground/70 hover:text-nav-foreground text-sm font-medium transition-colors"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={onOpenCalendly}
            className="bg-primary text-primary-foreground px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            Book a Call
          </button>
        </div>
        <button
          className="md:hidden text-nav-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden bg-nav border-t border-nav-foreground/10 px-4 pb-4">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-nav-foreground/70 hover:text-nav-foreground text-sm font-medium"
            >
              {l.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCalendly(); setOpen(false); }}
            className="mt-2 w-full bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-semibold"
          >
            Book a Call
          </button>
        </div>
      )}
    </nav>
  );
}
