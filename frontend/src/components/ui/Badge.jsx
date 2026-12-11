const TONES = {
  success: 'text-success-500 bg-success-500/10 border-success-500/25',
  caution: 'text-caution-500 bg-caution-500/10 border-caution-500/25',
  toxic: 'text-toxic-500 bg-toxic-500/10 border-toxic-500/25',
  signal: 'text-signal-400 bg-signal-500/10 border-signal-500/25',
  neutral: 'text-secondary bg-surface-2 border-hair',
};

export default function Badge({ children, tone = 'neutral', pulse = false, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium
        ${TONES[tone]} ${className}`}
    >
      {pulse && <span className={`h-1.5 w-1.5 rounded-full bg-current animate-pulseSoft`} />}
      {children}
    </span>
  );
}
