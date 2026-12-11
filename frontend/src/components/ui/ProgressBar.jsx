import { useEffect, useState } from 'react';

const TONES = {
  signal: 'bg-signal-500',
  success: 'bg-success-500',
  caution: 'bg-caution-500',
  toxic: 'bg-toxic-500',
};

export default function ProgressBar({
  value,
  tone = 'signal',
  height = 8,
  delay = 0,
  duration = 900,
}) {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 60);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div className="w-full overflow-hidden rounded-full bg-surface-3" style={{ height }}>
      <div
        className={`h-full rounded-full ${TONES[tone]} transition-[width] ease-out`}
        style={{
          width: `${Math.min(100, Math.max(0, width))}%`,
          transitionDelay: `${delay}ms`,
          transitionDuration: `${duration}ms`,
        }}
      />
    </div>
  );
}
