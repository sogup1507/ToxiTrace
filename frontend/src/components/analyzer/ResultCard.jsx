import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ToxicityGauge from './ToxicityGauge';
import Explainability from './Explainability';
import { SEVERITY_META } from '../../config/thresholds';

export default function ResultCard({ result }) {
  const { classification, severity, toxicity_score, highlighted_text, explanations } = result;
  const meta = SEVERITY_META[severity] ?? SEVERITY_META.Neutral;

  return (
    <Card className="animate-rise p-6 sm:p-7">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">Classification</p>
          <p className="font-display text-2xl font-semibold text-primary">{classification}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <Badge tone={meta.color} pulse>
            {meta.label}
          </Badge>
          <p className="font-mono text-3xl font-semibold tabular-nums text-primary">
            {toxicity_score.toFixed(2)}
            <span className="text-base text-muted">%</span>
          </p>
        </div>
      </div>

      <div className="mb-7">
        <ToxicityGauge score={toxicity_score} />
      </div>

      <div className="border-t border-hair pt-6">
        <Explainability highlightedText={highlighted_text} explanations={explanations} />
      </div>
    </Card>
  );
}
