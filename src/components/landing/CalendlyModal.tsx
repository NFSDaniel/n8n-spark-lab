import { X } from "lucide-react";

export default function CalendlyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
      <div
        className="relative bg-card rounded-2xl w-full max-w-2xl h-[80vh] overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-secondary flex items-center justify-center hover:bg-muted transition-colors"
          aria-label="Close"
        >
          <X size={18} className="text-foreground" />
        </button>
        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
          <div className="text-center p-8">
            <p className="text-lg font-semibold text-foreground mb-2">Calendly Embed</p>
            <p className="text-sm">Replace this with your Calendly embed URL</p>
            {/* <iframe src="https://calendly.com/YOUR_LINK" className="w-full h-full border-0" /> */}
          </div>
        </div>
      </div>
    </div>
  );
}
