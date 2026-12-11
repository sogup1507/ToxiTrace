import Card from '../ui/Card';
import { PROJECT_FACTS } from '../../data/mockData';

const FACT_ROWS = [
  { label: 'Project', value: 'Multilingual Toxic Comment Classification' },
  { label: 'Model', value: PROJECT_FACTS.model },
  { label: 'Dataset', value: PROJECT_FACTS.dataset },
  { label: 'Languages', value: PROJECT_FACTS.languages },
];

const TOPICS = [
  {
    title: 'What toxicity detection is',
    body: 'Toxicity detection is the task of judging whether a piece of text is likely to be disrespectful, harassing, or otherwise harmful — so that platforms and moderators can act on it appropriately.',
  },
  {
    title: 'What the model does',
    body: 'The model reads a comment and produces a toxicity score. That score is then translated into a classification and a severity level so it is easy to act on.',
  },
  {
    title: 'Why multilingual support matters',
    body: 'Real comment sections mix languages and scripts freely. A model trained only on English text misses a large share of harmful content written in other languages or in code-mixed form.',
  },
  {
    title: 'How severity is presented',
    body: 'The model first produces a toxicity probability. That probability is then grouped into Neutral, Caution, and Toxic bands. Caution represents an uncertain probability range rather than a separately learned toxicity class.',
  },
  {
    title: 'How explainability works',
    body: 'Alongside a score, the system can highlight words whose removal changes the model’s toxicity probability. This word-occlusion approach provides an indication of which terms contributed to the result, rather than a definitive explanation of the model’s decision.',
  },
];

export default function About() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-xl font-semibold text-primary sm:text-2xl">About</h2>
        <p className="mt-1.5 text-sm text-secondary">Background on the project, the model, and the data.</p>
      </div>

      <Card className="p-5 sm:p-6">
        <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FACT_ROWS.map(({ label, value }) => (
            <div key={label}>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">{label}</dt>
              <dd className="mt-1 text-sm font-medium leading-relaxed text-primary">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>

      <div className="space-y-4">
        {TOPICS.map(({ title, body }) => (
          <Card key={title} className="p-5 sm:p-6">
            <h3 className="mb-1.5 font-display text-[15px] font-semibold text-primary">{title}</h3>
            <p className="text-sm leading-relaxed text-secondary">{body}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
