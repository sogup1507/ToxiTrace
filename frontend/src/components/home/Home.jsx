import { ArrowRight, Languages, Brain, Gauge, Sparkles, Database, ScanSearch } from 'lucide-react';
import HeroBackground from './HeroBackground';
import Button from '../ui/Button';
import Card from '../ui/Card';
import { PROJECT_FACTS } from '../../data/mockData';
import toxitraceMark from '../../assets/toxitrace-mark.png';

const INFO_CARDS = [
  {
    icon: Sparkles,
    title: 'What is this project?',
    body: 'A system that reads a comment and tells you whether it is likely to be toxic, across several languages and mixed-language text — the kind people actually type online.',
  },
  {
    icon: ScanSearch,
    title: 'What does it do?',
    body: 'Given a single comment, it returns a classification, a severity level, a toxicity score, and an indication of which words contribute to the model’s toxicity probability.',
  },
  {
    icon: Brain,
    title: 'How does it work?',
    body: 'A transformer language model reads the comment and produces a toxicity probability. That probability is mapped to a severity band, while word-occlusion signals are surfaced to indicate which terms affect the result.',
  },
  {
    icon: Languages,
    title: 'Model',
    body: `Built on ${PROJECT_FACTS.model}, a transformer pretrained across dozens of languages — well suited to code-mixed, multi-script text.`,
  },
  {
    icon: Database,
    title: 'Dataset',
    body: `Trained and evaluated on ${PROJECT_FACTS.dataset}, spanning ${PROJECT_FACTS.languages.toLowerCase()}.`,
  },
  {
    icon: Gauge,
    title: 'Severity Classification',
    body: 'Results fall into three bands — Neutral, Caution, and Toxic — based on the model’s toxicity probability. Caution represents an uncertain probability range rather than a separately learned toxicity class.',
  },
];

export default function Home({ onOpenDashboard }) {
  return (
    <div className="min-h-screen bg-app">
      <section className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 text-center">
        <HeroBackground />
        <div className="relative z-10 mx-auto max-w-3xl">
          <div className="mb-8 flex items-center justify-center gap-3 sm:mb-10">
            <img
              src={toxitraceMark}
              alt="ToxiTrace logo"
              className="h-14 w-[4.5rem] object-contain sm:h-16 sm:w-20"
            />
            <span className="font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl">
              ToxiTrace
            </span>
          </div>
          <span
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-hair bg-surface/70 px-3.5 py-1.5
              text-xs text-secondary backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-signal-500" />
            Multilingual · Code-mixed · Explainable
          </span>
          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-primary sm:text-5xl md:text-6xl">
            Multilingual Toxic Comment Classification
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-balance text-base text-secondary sm:text-lg">
            An AI-powered system for detecting toxic comments across multilingual and code-mixed text.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" onClick={onOpenDashboard} className="group">
              <span className="flex items-center gap-2">
                Analyze Comments
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </span>
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() =>
                document.getElementById('learn-more')?.scrollIntoView({ behavior: 'smooth' })
              }
            >
              More Info
            </Button>
          </div>
        </div>
      </section>

      <section id="learn-more" className="relative mx-auto max-w-6xl px-6 pb-28 pt-4 sm:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-primary sm:text-3xl">
            How the system understands a comment
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-secondary">
            A short walk through the model, the data behind it, and how results are presented.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {INFO_CARDS.map(({ icon: Icon, title, body }) => (
            <Card key={title} hover className="p-6">
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-signal-500/12 text-signal-400">
                <Icon size={19} />
              </div>
              <h3 className="mb-2 font-display text-[15px] font-semibold text-primary">{title}</h3>
              <p className="text-sm leading-relaxed text-secondary">{body}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
