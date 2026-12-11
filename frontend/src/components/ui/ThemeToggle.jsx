import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="focus-ring relative flex h-9 w-16 items-center rounded-full border border-hair
        bg-surface-2 transition-colors duration-300 hover:border-signal-500/40"
    >
      <span
        className={`absolute top-1 flex h-7 w-7 items-center justify-center rounded-full
          bg-surface shadow-elevated transition-transform duration-300 ease-out
          ${isDark ? 'translate-x-8' : 'translate-x-1'}`}
      >
        {isDark ? <Moon size={14} className="text-signal-300" /> : <Sun size={14} className="text-caution-500" />}
      </span>
    </button>
  );
}
