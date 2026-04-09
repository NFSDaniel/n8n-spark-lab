import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/?text=Hi%20Daniel!%20I%20want%20to%20automate..."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-xl bg-foreground flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform duration-300"
    >
      <MessageCircle size={22} className="text-background" strokeWidth={1.5} />
    </a>
  );
}
