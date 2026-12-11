import { Menu, Home } from 'lucide-react';
import { useEffect, useState } from 'react';

import ThemeToggle from '../ui/ThemeToggle';
import { useAppState } from '../../context/AppStateContext';
import { API_BASE_URL } from '../../config/api';

const TITLES = {
  analyzer: 'Comment Analyzer',
  training: 'Model Training',
  history: 'History',
  youtube: 'YouTube Analyzer',
  about: 'About',
};

export default function TopBar({ onMenuClick, onHomeClick }) {
  const { section } = useAppState();
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    let cancelled = false;

    const checkBackend = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/health`);

        if (!response.ok) {
          throw new Error('Backend health check failed');
        }

        if (!cancelled) {
          setBackendStatus('connected');
        }
      } catch {
        if (!cancelled) {
          setBackendStatus('offline');
        }
      }
    };

    checkBackend();

    const interval = setInterval(checkBackend, 10000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  const statusConfig = {
    checking: {
      label: 'server: checking',
      dotClass: 'bg-caution-500',
      pingClass: 'bg-caution-400',
    },
    connected: {
      label: 'server: connected',
      dotClass: 'bg-success-500',
      pingClass: 'bg-success-400',
    },
    offline: {
      label: 'server: offline',
      dotClass: 'bg-toxic-500',
      pingClass: 'bg-toxic-400',
    },
  };

  const status = statusConfig[backendStatus];

  return (
    <header
      className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-hair
        bg-surface/85 px-4 backdrop-blur-md sm:px-6"
    >
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="focus-ring rounded-lg p-2 text-secondary hover:bg-surface-2 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu size={20} />
        </button>

        <button
          onClick={onHomeClick}
          className="focus-ring hidden items-center gap-2 rounded-lg py-1.5 pr-3 text-secondary
            transition-colors hover:text-primary lg:flex"
          title="Back to home"
        >
          <span className="font-display text-sm font-semibold tracking-tight text-primary">
            Home
          </span>
        </button>

        <span className="hidden h-5 w-px bg-hair lg:block" />

        <h1 className="font-display text-[15px] font-semibold text-primary">
          {TITLES[section]}
        </h1>
      </div>

      <div className="flex items-center gap-3 sm:gap-4">
        <div
          className="hidden items-center gap-2 rounded-full border border-hair bg-surface-2 px-3 py-1.5 text-xs
            text-secondary sm:flex"
        >
          <span className="relative flex h-2 w-2">
            {backendStatus === 'checking' && (
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full ${status.pingClass} opacity-60`}
              />
            )}

            <span
              className={`relative inline-flex h-2 w-2 rounded-full ${status.dotClass}`}
            />
          </span>

          <span className="font-mono">{status.label}</span>
        </div>

        <button
          onClick={onHomeClick}
          className="focus-ring inline-flex items-center gap-2 rounded-lg px-2 py-2 text-secondary hover:bg-surface-2 lg:hidden"
          aria-label="Back to home"
        >
          <Home size={18} />
          <span className="text-sm font-medium">Home</span>
        </button>

        <ThemeToggle />
      </div>
    </header>
  );
}