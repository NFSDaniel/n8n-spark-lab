import { X } from "lucide-react";

export default function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/50 backdrop-blur-sm" />
      <div
        className="relative bg-section-dark rounded-2xl w-full max-w-3xl aspect-video overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-section-dark-foreground/10 flex items-center justify-center hover:bg-section-dark-foreground/20 transition-colors"
          aria-label="Close"
        >
          <X size={18} className="text-section-dark-foreground" />
        </button>
        <div className="w-full h-full flex items-center justify-center text-section-dark-foreground/60">
          <p className="text-sm">Video embed placeholder — YouTube / Loom</p>
        </div>
      </div>
    </div>
  );
}
