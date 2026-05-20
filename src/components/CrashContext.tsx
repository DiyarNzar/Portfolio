'use client';

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  type ReactNode,
} from 'react';

/* ── Types ── */

type SystemStatus = 'normal' | 'crashing' | 'crashed' | 'rebooting';

interface CrashContextValue {
  status: SystemStatus;
  triggerCrash: () => void;
  triggerFix: () => void;
}

/* ── Context ── */

const CrashContext = createContext<CrashContextValue | null>(null);

export function useCrash(): CrashContextValue {
  const ctx = useContext(CrashContext);
  if (!ctx) throw new Error('useCrash must be used within SystemStateProvider');
  return ctx;
}

/* ── Provider ── */

export function SystemStateProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<SystemStatus>('normal');

  /* crashing → crashed after 2.5s */
  useEffect(() => {
    if (status !== 'crashing') return;
    const id = setTimeout(() => setStatus('crashed'), 2500);
    return () => clearTimeout(id);
  }, [status]);

  /* rebooting → normal after 2.5s */
  useEffect(() => {
    if (status !== 'rebooting') return;
    const id = setTimeout(() => setStatus('normal'), 2500);
    return () => clearTimeout(id);
  }, [status]);

  const triggerCrash = useCallback(() => {
    if (status === 'normal') setStatus('crashing');
  }, [status]);

  const triggerFix = useCallback(() => {
    if (status === 'crashed') setStatus('rebooting');
  }, [status]);

  return (
    <CrashContext.Provider value={{ status, triggerCrash, triggerFix }}>
      {children}
    </CrashContext.Provider>
  );
}
