import { Instagram, Linkedin, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-section-dark py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-section-dark-foreground/60">
        <p>Daniel Tofan © 2025. Automation Expert.</p>
        <div className="flex gap-6">
          <a href="#services" className="hover:text-section-dark-foreground transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-section-dark-foreground transition-colors">Portfolio</a>
          <a href="#pricing" className="hover:text-section-dark-foreground transition-colors">Pricing</a>
        </div>
        <div className="flex gap-4">
          <a href="#" aria-label="Instagram" className="hover:text-section-dark-foreground transition-colors"><Instagram size={18} /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-section-dark-foreground transition-colors"><Linkedin size={18} /></a>
          <a href="https://wa.me/?text=Hi%20Daniel!" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="hover:text-section-dark-foreground transition-colors"><MessageCircle size={18} /></a>
        </div>
      </div>
    </footer>
  );
}
