import { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { AppStateProvider } from './context/AppStateContext';
import Home from './components/home/Home';
import DashboardShell from './components/layout/DashboardShell';

export default function App() {
  const [view, setView] = useState('home'); // 'home' | 'dashboard'

  return (
    <ThemeProvider>
      <AppStateProvider>
        {view === 'home' ? (
          <Home onOpenDashboard={() => setView('dashboard')} />
        ) : (
          <DashboardShell onGoHome={() => setView('home')} />
        )}
      </AppStateProvider>
    </ThemeProvider>
  );
}
