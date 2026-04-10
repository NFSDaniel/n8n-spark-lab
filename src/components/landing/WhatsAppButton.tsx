import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/?text=Salut%20Daniel!%20Vreau%20să%20automatizez..."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat pe WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-xl bg-foreground flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform duration-300"
    >
      <MessageCircle size={22} className="text-background" strokeWidth={1.5} />
    </a>
  );
}
