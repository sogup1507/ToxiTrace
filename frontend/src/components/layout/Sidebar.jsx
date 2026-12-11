import { MessageSquareWarning, Cpu, History, SquarePlay, Info } from 'lucide-react';
import { useAppState } from '../../context/AppStateContext';

const NAV_ITEMS = [
  { id: 'analyzer', label: 'Comment Analyzer', icon: MessageSquareWarning },
  { id: 'training', label: 'Model Training', icon: Cpu },
  { id: 'history', label: 'History', icon: History },
  { id: 'youtube', label: 'YouTube Analyzer', icon: SquarePlay },
  { id: 'about', label: 'About', icon: Info },
];

export default function Sidebar({ onNavigate, mobile = false }) {
  const { section, setSection } = useAppState();

  const go = (id) => {
    setSection(id);
    onNavigate?.();
  };

  return (
    <nav className={`flex flex-col gap-1 ${mobile ? 'p-3' : 'p-3'}`}>
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
        const active = section === id;
        return (
          <button
            key={id}
            onClick={() => go(id)}
            className={`focus-ring group relative flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm
              transition-all duration-200 ease-out
              ${active ? 'bg-signal-500/12 text-signal-300' : 'text-secondary hover:bg-surface-2 hover:text-primary'}`}
          >
            {active && (
              <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-signal-500" />
            )}
            <Icon size={17} strokeWidth={2} className={active ? 'text-signal-400' : ''} />
            <span className="font-medium">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
