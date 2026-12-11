import { useEffect, useState } from 'react';
import { Check, Loader2, Play, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';
import { TRAINING_STAGES } from '../../data/mockData';

export default function TrainingStages({ onStageChange, onComplete, onReset }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;

    if (activeIndex >= TRAINING_STAGES.length - 1) {
      setRunning(false);
      onComplete?.();
      return;
    }

    const t = setTimeout(() => {
      setActiveIndex((i) => i + 1);
    }, 650);

    return () => clearTimeout(t);
  }, [running, activeIndex, onComplete]);

  useEffect(() => {
    if (activeIndex >= 0) {
      onStageChange?.(activeIndex);
    }
  }, [activeIndex, onStageChange]);

  const start = () => {
    setActiveIndex(-1);
    setRunning(true);
    onReset?.();

    setTimeout(() => setActiveIndex(0), 100);
  };

  const reset = () => {
    setRunning(false);
    setActiveIndex(-1);
    onReset?.();
  };

  const done = activeIndex >= TRAINING_STAGES.length - 1 && !running;

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <p className="text-sm text-secondary">
          Step through the pipeline used to produce the deployed model.
        </p>

        <div className="flex gap-2">
          <Button
            size="sm"
            variant="secondary"
            onClick={reset}
            disabled={activeIndex === -1 && !running}
          >
            <span className="flex items-center gap-1.5">
              <RotateCcw size={14} /> Reset
            </span>
          </Button>

          <Button size="sm" onClick={start} disabled={running}>
            <span className="flex items-center gap-1.5">
              <Play size={14} /> Run visualization
            </span>
          </Button>
        </div>
      </div>

      <ol className="space-y-2">
        {TRAINING_STAGES.map((stage, i) => {
          const isDone = i < activeIndex || done;
          const isActive = i === activeIndex && !done;

          return (
            <li
              key={stage.id}
              id={`training-stage-${i}`}
              className={`flex items-start gap-3 rounded-xl border px-4 py-3 transition-all duration-300
                ${isActive ? 'border-signal-500/40 bg-signal-500/[0.06]' : 'border-hair'}
                ${isDone || isActive ? 'opacity-100' : 'opacity-50'}`}
            >
              <div
                className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs
                  ${
                    isDone
                      ? 'bg-success-500/15 text-success-500'
                      : isActive
                        ? 'bg-signal-500/15 text-signal-400'
                        : 'bg-surface-3 text-muted'
                  }`}
              >
                {isDone ? (
                  <Check size={13} />
                ) : isActive ? (
                  <Loader2 size={13} className="animate-spin" />
                ) : (
                  i + 1
                )}
              </div>

              <div className="min-w-0">
                <p className="text-sm font-medium text-primary">
                  {stage.label}
                </p>
                <p className="text-xs text-muted">{stage.detail}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}