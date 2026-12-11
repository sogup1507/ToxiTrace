import { useState } from 'react';
import { ChevronDown, Inbox } from 'lucide-react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import ProgressBar from '../ui/ProgressBar';
import { useAppState } from '../../context/AppStateContext';
import { SEVERITY_META } from '../../config/thresholds';

function renderHighlightedText(text) {
  if (!text) return null;

  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    const isHighlighted =
      part.startsWith('**') && part.endsWith('**');

    if (isHighlighted) {
      return (
        <mark
          key={index}
          className="rounded bg-toxic-500 px-1 text-white"
        >
          {part.slice(2, -2)}
        </mark>
      );
    }

    return <span key={index}>{part}</span>;
  });
}

export default function HistoryPanel() {
  const { history } = useAppState();
  const [expandedId, setExpandedId] = useState(null);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-primary sm:text-2xl">History</h2>
        <p className="mt-1.5 text-sm text-secondary">Comments analyzed during this session.</p>
      </div>

      {history.length === 0 ? (
        <Card className="flex flex-col items-center gap-3 p-10 text-center">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-muted">
            <Inbox size={19} />
          </div>
          <p className="text-sm text-secondary">Nothing analyzed yet this session.</p>
        </Card>
      ) : (
        <ul className="space-y-2.5">
          {history.map((item) => {
            const isOpen = expandedId === item.id;
            const meta = SEVERITY_META[item.severity] ?? SEVERITY_META.Neutral;
            return (
              <Card key={item.id} className="overflow-hidden">
                <button
                  onClick={() => setExpandedId(isOpen ? null : item.id)}
                  className="focus-ring flex w-full items-center justify-between gap-4 p-4 text-left"
                >
                  <p className="min-w-0 flex-1 truncate text-sm text-primary">{item.text}</p>
                  <div className="flex shrink-0 items-center gap-3">
                    <Badge tone={meta.color}>{meta.label}</Badge>
                    <ChevronDown
                      size={16}
                      className={`text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="overflow-hidden">
                    <div className="space-y-4 border-t border-hair p-4">
                      <p className="text-sm leading-relaxed text-primary">{item.text}</p>
                      <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Classification</p>
                          <p className="font-medium text-primary">{item.classification}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Severity</p>
                          <p className="font-medium text-primary">{item.severity}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted">Toxicity Score</p>
                          <p className="font-mono font-medium text-primary">{item.toxicity_score.toFixed(2)}%</p>
                        </div>
                      </div>
                      {item.highlighted_text && item.highlighted_text !== item.text && (
                        <div>
                          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                            Highlighted comment
                          </p>

                          <p className="rounded-lg bg-surface-2 p-3 text-sm leading-relaxed text-primary">
                            {renderHighlightedText(item.highlighted_text)}
                          </p>
                        </div>
                      )}
                      {item.explanations?.length > 0 ? (
                        <div>
                          <p className="mb-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                            Important terms
                          </p>
                          <ul className="space-y-2">
                            {item.explanations.map((exp, i) => (
                              <li key={exp.term + i} className="flex items-center gap-3">
                                <span className="w-24 shrink-0 truncate text-xs text-primary">{exp.term}</span>
                                <ProgressBar value={exp.importance_percent} tone="toxic" height={6} />
                                <span className="w-14 shrink-0 text-right font-mono text-[11px] text-secondary">
                                  {exp.importance_percent.toFixed(2)}%
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : (
                        <p className="text-xs text-muted">No explanation available for this result.</p>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            );
          })}
        </ul>
      )}

      <p className="pt-2 text-center text-xs text-muted">
        History is stored only for this session and is cleared when the dashboard is closed.
      </p>
    </div>
  );
}
