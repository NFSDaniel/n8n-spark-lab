import { MessageCircle, ArrowRight } from "lucide-react";

export default function MobileStickyBar({ onOpenCalendly }: { onOpenCalendly: () => void }) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur-md border-t border-border px-4 py-3 flex gap-2">
      <button
        onClick={onOpenCalendly}
        className="flex-1 btn-glow inline-flex items-center justify-center gap-1.5 bg-primary text-primary-foreground py-3 rounded-lg text-sm font-semibold"
      >
        Programează Apel <ArrowRight size={14} />
      </button>
      <a
        href="https://wa.me/?text=Salut%20Daniel!%20Sunt%20agent%20imobiliar..."
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-lg border border-border flex items-center justify-center text-foreground hover:bg-muted transition-colors shrink-0"
      >
        <MessageCircle size={18} strokeWidth={1.5} />
      </a>
    </div>
  );
}
