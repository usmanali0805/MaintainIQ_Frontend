import { Loader2, Inbox } from 'lucide-react';

export const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-accent text-base hover:bg-accent-dim font-semibold',
    secondary: 'bg-raised text-ink border border-hairline hover:border-accent/40',
    ghost: 'text-muted hover:text-ink hover:bg-raised',
    danger: 'bg-led-critical/10 text-led-critical border border-led-critical/30 hover:bg-led-critical/20',
  };
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
};

export const Card = ({ children, className = '' }) => (
  <div className={`rounded-md border border-hairline bg-panel shadow-plate ${className}`}>{children}</div>
);

export const Loader = ({ label = 'Loading' }) => (
  <div className="flex items-center gap-2 text-muted text-sm py-10 justify-center font-mono">
    <Loader2 size={16} className="animate-spin" /> {label}...
  </div>
);

export const EmptyState = ({ title, description }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center">
    <Inbox size={32} className="text-faint mb-3" />
    <p className="text-ink font-medium">{title}</p>
    {description && <p className="text-muted text-sm mt-1 max-w-sm">{description}</p>}
  </div>
);

export const Field = ({ label, children }) => (
  <label className="block">
    <span className="block text-xs font-mono uppercase tracking-wide text-muted mb-1.5">{label}</span>
    {children}
  </label>
);

export const inputClass =
  'w-full bg-raised border border-hairline rounded px-3 py-2.5 text-sm text-ink placeholder:text-faint focus:outline-none focus:border-accent/60 focus:ring-1 focus:ring-accent/30 transition-colors';
