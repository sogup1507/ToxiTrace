import { createContext, useContext, useState } from 'react';

const AppStateContext = createContext(null);

const HISTORY_STORAGE_KEY = 'sentra-history';

export function AppStateProvider({ children }) {
  const [section, setSection] = useState('analyzer');

  const [history, setHistory] = useState(() => {
    try {
      const storedHistory = sessionStorage.getItem(HISTORY_STORAGE_KEY);
      return storedHistory ? JSON.parse(storedHistory) : [];
    } catch {
      return [];
    }
  });

  const addToHistory = (result) => {
    const newEntry = {
      ...result,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };

    setHistory((prev) => {
      const updatedHistory = [newEntry, ...prev];

      try {
        sessionStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify(updatedHistory)
        );
      } catch {
        // Ignore storage errors and keep the in-memory history working.
      }

      return updatedHistory;
    });
  };

  return (
    <AppStateContext.Provider
      value={{ section, setSection, history, addToHistory }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);

  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }

  return ctx;
}