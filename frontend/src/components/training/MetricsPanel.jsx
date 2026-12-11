import Card from '../ui/Card';
import ProgressBar from '../ui/ProgressBar';
import { MODEL_METRICS, METRIC_EXPLANATIONS } from '../../data/mockData';

const ROWS = [
  { key: 'accuracy', label: 'Accuracy' },
  { key: 'precision', label: 'Precision' },
  { key: 'recall', label: 'Recall' },
  { key: 'f1', label: 'F1 Score' },
];

export default function MetricsPanel() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {ROWS.map(({ key, label }, i) => (
        <Card key={key} className="p-5">
          <div className="mb-1.5 flex items-baseline justify-between">
            <p className="text-sm font-medium text-primary">{label}</p>
            <p className="font-mono text-xl font-semibold tabular-nums text-primary">
              {MODEL_METRICS[key].toFixed(2)}%
            </p>
          </div>
          <ProgressBar
            value={MODEL_METRICS[key]}
            tone="signal"
            delay={i * 100}
            duration={1600}
          />
          <p className="mt-2.5 text-xs leading-relaxed text-muted">{METRIC_EXPLANATIONS[key]}</p>
        </Card>
      ))}
      <Card className="p-5 sm:col-span-2">
        <div className="flex items-baseline justify-between">
          <p className="text-sm font-medium text-primary">Test Loss</p>
          <p className="font-mono text-xl font-semibold tabular-nums text-primary">
            {MODEL_METRICS.testLoss.toFixed(4)}
          </p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          The average error the model made on the held-out test set — lower is better.
        </p>
      </Card>
    </div>
  );
}
