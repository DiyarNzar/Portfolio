'use client';

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';

/* ═══════════════════════════════════════════════
   Gravity Disruption Context
   Trigger: press "G" anywhere on the page
   ═══════════════════════════════════════════════ */

interface GravityContextValue {
  isGravityActive: boolean;
  activateGravity: () => void;
  deactivateGravity: () => void;
}

const GravityContext = createContext<GravityContextValue | null>(null);

export function useGravity(): GravityContextValue {
  const ctx = useContext(GravityContext);
  if (!ctx) throw new Error('useGravity must be used within GravityProvider');
  return ctx;
}

export function GravityProvider({ children }: { children: ReactNode }) {
  const [isGravityActive, setIsGravityActive] = useState(false);

  const activateGravity = useCallback(() => setIsGravityActive(true), []);
  const deactivateGravity = useCallback(() => setIsGravityActive(false), []);

  /* ── Global key listener: press "G" to toggle ── */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key.toLowerCase() === 'g') {
        setIsGravityActive((prev) => !prev);
      }
    };

    const handleCustom = () => setIsGravityActive((prev) => !prev);

    window.addEventListener('keydown', handleKey);
    window.addEventListener('toggle-gravity', handleCustom);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('toggle-gravity', handleCustom);
    };
  }, []);

  return (
    <GravityContext.Provider value={{ isGravityActive, activateGravity, deactivateGravity }}>
      {children}
    </GravityContext.Provider>
  );
}
