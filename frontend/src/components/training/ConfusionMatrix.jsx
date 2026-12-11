import { Fragment } from 'react';
import Card from '../ui/Card';
import { CONFUSION_MATRIX } from '../../data/mockData';

export default function ConfusionMatrix() {
  const { labels, matrix } = CONFUSION_MATRIX;
  const max = Math.max(...matrix.flat());

  return (
    <Card className="p-5 sm:p-6">
      <p className="mb-4 text-sm font-medium text-primary">
        Confusion Matrix
      </p>

      <div className="mx-auto max-w-[320px]">
        <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-[10px] sm:gap-2 sm:text-xs">
          <div />

          <div className="text-center font-mono uppercase tracking-wider text-muted">
            Pred. {labels[0]}
          </div>

          <div className="text-center font-mono uppercase tracking-wider text-muted">
            Pred. {labels[1]}
          </div>

          {matrix.map((row, r) => (
            <Fragment key={`row-${r}`}>
              <div className="flex items-center font-mono text-[10px] uppercase tracking-wider text-muted sm:text-xs">
                Actual {labels[r]}
              </div>

              {row.map((value, c) => {
                const isCorrect = r === c;
                const intensity = 0.15 + (value / max) * 0.55;

                return (
                  <div
                    key={`${r}-${c}`}
                    className="grid aspect-square place-items-center rounded-lg font-mono text-base font-semibold sm:text-lg"
                    style={{
                      backgroundColor: isCorrect
                        ? `rgba(47,166,106,${intensity})`
                        : `rgba(229,72,77,${intensity})`,
                      color: 'var(--text-primary)',
                    }}
                  >
                    {value}
                  </div>
                );
              })}
            </Fragment>
          ))}
        </div>
      </div>
    </Card>
  );
}