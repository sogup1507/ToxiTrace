import { useRef, useState } from 'react';
import { ScanLine, Eraser, Loader2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import ExampleChips from './ExampleChips';
import ResultCard from './ResultCard';
import { analyzeComment } from '../../services/analyzeService';
import { useAppState } from '../../context/AppStateContext';

export default function CommentAnalyzer() {
  const [text, setText] = useState('');
  const resultRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const { addToHistory } = useAppState();

  const handleAnalyze = async () => {
  if (!text.trim() || loading) return;

  setLoading(true);
  setResult(null);
  setError('');

  try {
    const res = await analyzeComment(text.trim());

    setResult(res);
    addToHistory(res);

    setTimeout(() => {
      resultRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 100);
  } catch (err) {
    setError(
      'Unable to analyze the comment. Please check the backend connection and try again.'
    );
  } finally {
    setLoading(false);
  }
};

  const handleClear = () => {
    setText('');
    setResult(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-primary sm:text-2xl">Comment Analyzer</h2>
        <p className="mt-1.5 text-sm text-secondary">
          Enter a comment in English, Hindi, or Hindi-English code-mixed text to classify its toxicity.
        </p>
      </div>

      <Card className="p-5 sm:p-6">
        <label htmlFor="comment-input" className="mb-2 block text-sm font-medium text-primary">
          Enter a comment to analyze
        </label>
        <textarea
          id="comment-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
          placeholder="Type or paste a comment here…"
          className="focus-ring w-full resize-none rounded-xl border border-hair bg-surface-2 p-4 text-[15px]
            leading-relaxed text-primary placeholder:text-muted"
        />

        <div className="mt-4">
          <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-muted">Try an example</p>
          <ExampleChips onPick={(sample) => setText(sample)} />
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Button onClick={handleAnalyze} disabled={!text.trim() || loading}>
            <span className="flex items-center gap-2">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ScanLine size={16} />}
              {loading ? 'Analyzing…' : 'Analyze'}
            </span>
          </Button>
          <Button variant="secondary" onClick={handleClear} disabled={loading}>
            <span className="flex items-center gap-2">
              <Eraser size={16} />
              Clear
            </span>
          </Button>
        </div>
      </Card>

      {loading && (
        <Card className="flex items-center gap-4 p-6">
          <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-signal-500/12">
            <Loader2 size={18} className="animate-spin text-signal-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-primary">Running classification…</p>
            <p className="text-xs text-muted">Tokenizing text and scoring toxicity signals.</p>
          </div>
        </Card>
      )}

      {result && !loading && (
        <div ref={resultRef}>
          <ResultCard result={result} />
        </div>
      )}

      {error && !loading && (
        <Card className="border border-toxic/30 bg-toxic/5 p-4">
          <p className="text-sm text-toxic">{error}</p>
        </Card>
      )}

      <p className="pt-2 text-center text-xs text-muted">
        AI can make mistakes. Please review results before relying on them.
      </p>
    </div>
  );
}
