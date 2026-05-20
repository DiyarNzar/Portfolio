'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Keyboard } from 'lucide-react';

/* ═══════════════════════════════════════════════
   Keyboard Shortcuts Modal — Press "?" to open
   ═══════════════════════════════════════════════ */

const shortcuts = [
  { key: '?', label: 'Show this help' },
  { key: 'G', label: 'Toggle gravity disruption' },
  { key: 'T', label: 'Toggle theme (via button)' },
  { key: '↑ ↓', label: 'Terminal history navigation' },
  { key: 'Esc', label: 'Close open modals' },
];

const easterEggs = [
  { key: 'Type "kurd"', label: 'Activate Kurdish Pride theme' },
  { key: 'Type "attack"', label: 'Trigger Clash Raid mini-game' },
  { key: 'Terminal: kali --init', label: 'Hacker mode (need sudo su first)' },
  { key: 'Terminal: kurd --init', label: 'Kurdish theme from terminal' },
  { key: 'Footer period (.)', label: 'Toggle Subconscious Engine AI chat' },
  { key: 'Bottom-left dot', label: 'Toggle AI chat (alternate)' },
];

const SPRING = { type: 'spring' as const, stiffness: 400, damping: 30 };

export default function KeyboardShortcuts() {
  const [isOpen, setIsOpen] = useState(false);

  const handleKey = useCallback((e: KeyboardEvent) => {
    const tag = (e.target as HTMLElement).tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
    if (e.key === 'Escape' && isOpen) setIsOpen(false);
  }, [isOpen]);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="shortcuts-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[9997] bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            key="shortcuts-modal"
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.96 }}
            transition={SPRING}
            className="fixed inset-4 z-[9998] m-auto flex max-h-[80vh] max-w-md flex-col overflow-hidden rounded-2xl border border-white/8 bg-[#0c0c0c]/95 shadow-2xl backdrop-blur-2xl sm:inset-8"
            role="dialog"
            aria-label="Keyboard shortcuts"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/6 px-5 py-4">
              <div className="flex items-center gap-2.5">
                <Keyboard className="h-4 w-4 text-cyan-400" />
                <h2 className="text-sm font-bold text-white">Keyboard Shortcuts</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:text-white"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4 subchat-scroll">
              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                Navigation
              </p>
              <div className="space-y-2">
                {shortcuts.map((s) => (
                  <div key={s.key} className="flex items-center justify-between">
                    <span className="text-sm text-neutral-400">{s.label}</span>
                    <kbd className="rounded-md border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-xs text-neutral-300">
                      {s.key}
                    </kbd>
                  </div>
                ))}
              </div>

              <div className="my-4 border-t border-white/6" />

              <p className="mb-3 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                Easter Eggs 🥚
              </p>
              <div className="space-y-2">
                {easterEggs.map((s) => (
                  <div key={s.key} className="flex items-center justify-between gap-4">
                    <span className="text-sm text-neutral-400">{s.label}</span>
                    <span className="shrink-0 rounded-md border border-white/8 bg-white/4 px-2 py-0.5 font-mono text-[10px] text-neutral-300">
                      {s.key}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-white/6 px-5 py-3">
              <p className="text-center text-[10px] text-neutral-600">
                Press <kbd className="rounded border border-white/10 bg-white/4 px-1 font-mono">?</kbd> to toggle this modal
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
