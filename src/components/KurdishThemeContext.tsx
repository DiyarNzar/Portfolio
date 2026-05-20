'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from 'react';

/* ═══════════════════════════════════════════════
   Kurdish Theme Context
   Activated by: typing "kurd" anywhere on the page,
   or running `kurd --init` in the Terminal.
   ═══════════════════════════════════════════════ */

interface KurdishThemeContextValue {
  isKurdishTheme: boolean;
  activateKurdishTheme: () => void;
  deactivateKurdishTheme: () => void;
  showModal: boolean;
  setShowModal: (v: boolean) => void;
}

const KurdishThemeContext = createContext<KurdishThemeContextValue | null>(null);

export function useKurdishTheme(): KurdishThemeContextValue {
  const ctx = useContext(KurdishThemeContext);
  if (!ctx) throw new Error('useKurdishTheme must be used within KurdishThemeProvider');
  return ctx;
}

export function KurdishThemeProvider({ children }: { children: ReactNode }) {
  const [isKurdishTheme, setIsKurdishTheme] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const activateKurdishTheme = useCallback(() => {
    setIsKurdishTheme(true);
    setShowModal(true);
    document.body.classList.add('kurdish-theme');
  }, []);

  const deactivateKurdishTheme = useCallback(() => {
    setIsKurdishTheme(false);
    setShowModal(false);
    document.body.classList.remove('kurdish-theme');
  }, []);

  /* ── Global key-sequence listener: "k-u-r-d" ── */
  useEffect(() => {
    const target = 'kurd';
    let buffer = '';
    let timer: ReturnType<typeof setTimeout>;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Skip if user is typing in an input/textarea
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      buffer += e.key.toLowerCase();
      clearTimeout(timer);
      timer = setTimeout(() => { buffer = ''; }, 1500);

      if (buffer.includes(target)) {
        buffer = '';
        if (!isKurdishTheme) {
          activateKurdishTheme();
        } else {
          deactivateKurdishTheme();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(timer);
    };
  }, [isKurdishTheme, activateKurdishTheme, deactivateKurdishTheme]);

  /* ── Listen for Terminal custom event ── */
  useEffect(() => {
    const handler = () => {
      if (!isKurdishTheme) activateKurdishTheme();
      else deactivateKurdishTheme();
    };
    window.addEventListener('toggle-kurdish-theme', handler);
    return () => window.removeEventListener('toggle-kurdish-theme', handler);
  }, [isKurdishTheme, activateKurdishTheme, deactivateKurdishTheme]);

  return (
    <KurdishThemeContext.Provider
      value={{ isKurdishTheme, activateKurdishTheme, deactivateKurdishTheme, showModal, setShowModal }}
    >
      {children}
    </KurdishThemeContext.Provider>
  );
}
