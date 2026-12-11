import { CircleSlash } from 'lucide-react';
import ProgressBar from '../ui/ProgressBar';

function renderHighlighted(highlightedText) {
  const parts = highlightedText.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      const word = part.slice(2, -2);
      return (
        <mark
          key={i}
          className="rounded-md bg-toxic-500 px-1 py-0.5 font-medium text-white no-underline"
        >
          {word}
        </mark>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function Explainability({ highlightedText, explanations }) {
  const hasExplanations = explanations && explanations.length > 0;

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Original comment</p>
        <p className="rounded-xl border border-hair bg-surface-2 p-4 text-[15px] leading-relaxed text-primary">
          {renderHighlighted(highlightedText)}
        </p>
      </div>

      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">Important terms</p>
        {hasExplanations ? (
          <ul className="space-y-3">
            {explanations.map((exp, i) => (
              <li key={exp.term + i} className="flex items-center gap-3">
                <span className="w-28 shrink-0 truncate text-sm font-medium text-primary" title={exp.term}>
                  {exp.term}
                </span>
                <div className="flex-1">
                  <ProgressBar value={exp.importance_percent} tone="toxic" delay={i * 90} height={7} />
                </div>
                <span className="w-16 shrink-0 text-right font-mono text-xs text-secondary">
                  {exp.importance_percent.toFixed(2)}%
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="flex items-center gap-2 rounded-xl border border-dashed border-hair px-4 py-5 text-sm text-muted">
            <CircleSlash size={16} />
            No explanation available for this result.
          </div>
        )}
      </div>
    </div>
  );
}
