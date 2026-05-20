'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface HackerModeContextValue {
  isHackerMode: boolean;
  activateHackerMode: () => void;
  deactivateHackerMode: () => void;
}

const HackerModeContext = createContext<HackerModeContextValue | null>(null);

export function useHackerMode(): HackerModeContextValue {
  const ctx = useContext(HackerModeContext);
  if (!ctx) throw new Error('useHackerMode must be used within HackerModeProvider');
  return ctx;
}

export function HackerModeProvider({ children }: { children: ReactNode }) {
  const [isHackerMode, setIsHackerMode] = useState(false);

  const activateHackerMode = useCallback(() => {
    setIsHackerMode(true);
    document.body.classList.add('hacker-theme');
  }, []);

  const deactivateHackerMode = useCallback(() => {
    setIsHackerMode(false);
    document.body.classList.remove('hacker-theme');
  }, []);

  return (
    <HackerModeContext.Provider value={{ isHackerMode, activateHackerMode, deactivateHackerMode }}>
      {children}
    </HackerModeContext.Provider>
  );
}
