import { X } from "lucide-react";

export default function CalendlyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
      <div
        className="relative bg-card border border-border rounded-xl w-full max-w-2xl h-[80vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-lg border border-border bg-card flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X size={16} className="text-foreground" />
        </button>
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center p-8">
            <p className="text-base font-semibold text-foreground mb-2">Integrare Calendly</p>
            <p className="text-sm text-muted-foreground">Înlocuiește cu URL-ul tău de integrare Calendly</p>
          </div>
        </div>
      </div>
    </div>
  );
}
