import { useState } from 'react';
import { X } from 'lucide-react';
import toxitraceMark from '../../assets/toxitrace-mark.png';
import TopBar from './TopBar';
import Sidebar from './Sidebar';
import { useAppState } from '../../context/AppStateContext';
import CommentAnalyzer from '../analyzer/CommentAnalyzer';
import ModelTraining from '../training/ModelTraining';
import HistoryPanel from '../history/HistoryPanel';
import YouTubeAnalyzer from '../youtube/YouTubeAnalyzer';
import About from '../about/About';

const SECTIONS = {
  analyzer: CommentAnalyzer,
  training: ModelTraining,
  history: HistoryPanel,
  youtube: YouTubeAnalyzer,
  about: About,
};

export default function DashboardShell({ onGoHome }) {
  const { section } = useAppState();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const Section = SECTIONS[section] ?? CommentAnalyzer;

  return (
    <div className="flex min-h-screen bg-app">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-hair bg-surface lg:block">
        <div className="sticky top-0 h-screen overflow-y-auto">
          <div className="flex h-16 items-center gap-2.5 border-b border-hair px-5">
            <img src={toxitraceMark} alt="" className="h-9 w-10 object-contain" />
            <span className="font-display text-base font-bold tracking-tight text-primary">ToxiTrace</span>
          </div>
          <Sidebar />
        </div>
      </aside>

      {/* Mobile drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileNavOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-72 animate-rise bg-surface shadow-elevated">
            <div className="flex h-16 items-center justify-between border-b border-hair px-4">
              <span className="flex items-center gap-2.5">
                <img src={toxitraceMark} alt="" className="h-9 w-10 object-contain" />
                <span className="font-display text-base font-bold tracking-tight text-primary">ToxiTrace</span>
              </span>
              <button
                onClick={() => setMobileNavOpen(false)}
                className="focus-ring rounded-lg p-2 text-secondary hover:bg-surface-2"
              >
                <X size={18} />
              </button>
            </div>
            <Sidebar onNavigate={() => setMobileNavOpen(false)} mobile />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onMenuClick={() => setMobileNavOpen(true)} onHomeClick={onGoHome} />
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-5xl animate-rise">
            <Section />
          </div>
        </main>
      </div>
    </div>
  );
}
