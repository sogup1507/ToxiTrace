import { useEffect, useState } from 'react';
import { SEVERITY_THRESHOLDS } from '../../config/thresholds';

export default function ToxicityGauge({ score }) {
  const [pos, setPos] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setPos(score), 80);
    return () => clearTimeout(t);
  }, [score]);

  return (
    <div className="w-full">
      <div className="relative h-3 w-full rounded-full bg-surface-3">
        <div
          className="absolute inset-0 rounded-full opacity-90"
          style={{
            background:
              `linear-gradient(to right, #2fa66a 0%, #2fa66a ${SEVERITY_THRESHOLDS.cautionAt}%, ` +
              `#e0982f ${SEVERITY_THRESHOLDS.cautionAt}%, #e0982f ${SEVERITY_THRESHOLDS.toxicAt}%, ` +
              `#e5484d ${SEVERITY_THRESHOLDS.toxicAt}%, #e5484d 100%)`,
            opacity: 0.35,
          }}
        />
        <div
          className="absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-surface bg-primary
            shadow-elevated transition-[left] duration-[1800ms] ease-out"
          style={{ left: `calc(${Math.min(100, Math.max(0, pos))}% - 8px)`, backgroundColor: 'var(--text-primary)' }}
        />
      </div>
      <div className="mt-2 flex justify-between font-mono text-[10px] uppercase tracking-wider text-muted">
        <span>Neutral</span>
        <span>Caution</span>
        <span>Toxic</span>
      </div>
    </div>
  );
}
