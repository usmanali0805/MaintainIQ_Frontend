const LED_COLORS = {
  operational: 'bg-led-operational shadow-[0_0_8px_2px_rgba(62,213,152,0.55)]',
  warning: 'bg-led-warning shadow-[0_0_8px_2px_rgba(242,183,5,0.55)]',
  critical: 'bg-led-critical shadow-[0_0_8px_2px_rgba(239,75,75,0.6)] animate-pulse',
  info: 'bg-led-info shadow-[0_0_8px_2px_rgba(75,158,242,0.55)]',
  off: 'bg-led-off',
};

// A small glowing LED dot, like the status light on physical equipment.
const StatusLED = ({ status = 'off', size = 'md' }) => {
  const dim = size === 'sm' ? 'w-2 h-2' : size === 'lg' ? 'w-3.5 h-3.5' : 'w-2.5 h-2.5';
  return <span className={`inline-block rounded-full ${dim} ${LED_COLORS[status] || LED_COLORS.off}`} />;
};

export default StatusLED;
