import { X } from 'lucide-react';

const Modal = ({ title, onClose, children, eyebrow }) => (
  <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
    <div className="w-full max-w-lg relative rounded-md border border-hairline bg-panel shadow-plate p-6 pt-7 max-h-[90vh] overflow-y-auto">
      <span className="rivet top-2 left-2" />
      <span className="rivet top-2 right-2" />

      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-faint hover:text-ink transition-colors"
      >
        <X size={18} />
      </button>

      {eyebrow && <p className="font-mono text-[11px] tracking-widest text-accent mb-1">{eyebrow}</p>}
      <h2 className="font-display font-semibold text-lg text-ink mb-5">{title}</h2>

      {children}
    </div>
  </div>
);

export default Modal;
