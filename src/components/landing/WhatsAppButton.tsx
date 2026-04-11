import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/?text=Salut%20Daniel!%20Sunt%20agent%20imobiliar%20și%20vreau%20să%20automatizez..."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat pe WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-lg bg-primary flex items-center justify-center shadow-lg hover:-translate-y-1 transition-transform duration-300"
    >
      <MessageCircle size={22} className="text-primary-foreground" strokeWidth={1.5} />
    </a>
  );
}
