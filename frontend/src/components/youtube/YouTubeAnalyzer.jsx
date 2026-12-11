import { SquarePlay, Construction } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';

export default function YouTubeAnalyzer() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-xl font-semibold text-primary sm:text-2xl">YouTube Analyzer</h2>
        <p className="mt-1.5 text-sm text-secondary">
          Classify toxicity across a YouTube video's comment section.
        </p>
      </div>

      <Card className="p-5 sm:p-6">
        <label htmlFor="yt-url" className="mb-2 block text-sm font-medium text-primary">
          YouTube video URL
        </label>
        <input
          id="yt-url"
          type="text"
          disabled
          placeholder="https://www.youtube.com/watch?v=…"
          className="w-full cursor-not-allowed rounded-xl border border-hair bg-surface-2 p-3.5 text-sm
            text-muted placeholder:text-muted"
        />
        <div className="mt-4 flex flex-wrap gap-3">
          <Button disabled title="YouTube analysis is currently under development.">
            Fetch Comments
          </Button>
          <Button variant="secondary" disabled title="YouTube analysis is currently under development.">
            Analyze Comments
          </Button>
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-dashed border-hair px-4 py-3 text-xs text-muted">
          <Construction size={14} />
          YouTube analysis is currently under development.
        </div>
      </Card>

      <div>
        <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-muted">Summary (preview)</p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {['Neutral', 'Caution', 'Toxic'].map((label) => (
            <Card key={label} className="p-5 opacity-50">
              <p className="text-sm text-secondary">{label}</p>
              <p className="mt-1 font-display text-2xl font-semibold text-primary">—</p>
            </Card>
          ))}
        </div>
      </div>

      <Card className="flex flex-col items-center gap-3 p-10 text-center opacity-60">
        <div className="grid h-11 w-11 place-items-center rounded-full bg-surface-2 text-muted">
          <SquarePlay size={19} />
        </div>
        <p className="text-sm text-secondary">
          Individual comment results — with classification, severity, score, and important terms — will
          appear here once connected to the YouTube Data API.
        </p>
      </Card>
    </div>
  );
}
