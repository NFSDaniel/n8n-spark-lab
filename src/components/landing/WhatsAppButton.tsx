import { MessageCircle } from "lucide-react";

export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/?text=Hi%20Daniel!%20I%20want%20to%20automate..."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-300 whatsapp-pulse"
      style={{ backgroundColor: "#25D366" }}
    >
      <MessageCircle size={26} className="text-primary-foreground" />
    </a>
  );
}
