import { X } from "lucide-react";

export default function CalendlyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" />
      <div
        className="relative glass-strong rounded-3xl w-full max-w-2xl h-[80vh] overflow-hidden shadow-2xl glow-blue"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-muted flex items-center justify-center hover:bg-destructive/20 transition-colors"
          aria-label="Close"
        >
          <X size={18} className="text-foreground" />
        </button>
        <div className="w-full h-full flex items-center justify-center">
          <div className="text-center p-8">
            <p className="text-lg font-semibold text-foreground mb-2">Calendly Embed</p>
            <p className="text-sm text-muted-foreground">Replace this with your Calendly embed URL</p>
          </div>
        </div>
      </div>
    </div>
  );
}
