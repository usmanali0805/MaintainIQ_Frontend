import StatusLED from './StatusLED';

const StatusBadge = ({ status, ledStatus, className = '' }) => (
  <span
    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-hairline bg-raised/60 text-xs font-mono tracking-tight text-ink/90 ${className}`}
  >
    <StatusLED status={ledStatus} size="sm" />
    {status}
  </span>
);

export default StatusBadge;
