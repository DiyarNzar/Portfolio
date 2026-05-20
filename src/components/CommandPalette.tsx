'use client';

import { useState, useEffect, useRef, useCallback, useMemo, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, Home, User, Code2, Briefcase, QrCode, Mail,
  Sun, Moon, Download, Terminal, Zap, Flag, Sword, HelpCircle,
  MessageSquare, ArrowRight,
} from 'lucide-react';

/* ═══════════════════════════════════════════════
   Command Palette — ⌘K / Ctrl+K
   Professional search + action launcher.
   ═══════════════════════════════════════════════ */

interface Command {
  id: string;
  label: string;
  category: 'navigate' | 'action' | 'easter';
  icon: typeof Home;
  keywords: string;
  action: () => void;
}

const SPRING = { type: 'spring' as const, stiffness: 500, damping: 35 };

function buildCommands(): Command[] {
  return [
    // Navigation
    { id: 'home', label: 'Go to Home', category: 'navigate', icon: Home, keywords: 'home top hero landing', action: () => scrollTo('#home') },
    { id: 'about', label: 'Go to About', category: 'navigate', icon: User, keywords: 'about me bio info terminal', action: () => scrollTo('#about') },
    { id: 'skills', label: 'Go to Skills', category: 'navigate', icon: Code2, keywords: 'skills tech stack bento grid', action: () => scrollTo('#skills') },
    { id: 'projects', label: 'Go to Projects', category: 'navigate', icon: Briefcase, keywords: 'projects work portfolio', action: () => scrollTo('#projects') },
    { id: 'qr', label: 'Go to QR Tool', category: 'navigate', icon: QrCode, keywords: 'qr code generator tool', action: () => scrollTo('#qr-tool') },
    { id: 'contact', label: 'Go to Contact', category: 'navigate', icon: Mail, keywords: 'contact email form reach', action: () => scrollTo('#contact') },

    // Actions
    { id: 'theme', label: 'Toggle Theme', category: 'action', icon: Sun, keywords: 'theme dark light mode toggle switch', action: () => {
      const btn = document.querySelector<HTMLButtonElement>('[aria-label*="theme" i], [aria-label*="Theme" i]');
      btn?.click();
    }},
    { id: 'resume', label: 'Download Resume', category: 'action', icon: Download, keywords: 'resume cv pdf download', action: () => {
      const link = document.querySelector<HTMLAnchorElement>('a[href*="resume"], a[download]');
      if (link) link.click();
      else window.open('/resume.pdf', '_blank');
    }},
    { id: 'shortcuts', label: 'Keyboard Shortcuts', category: 'action', icon: HelpCircle, keywords: 'keyboard shortcuts help keys', action: () => {
      window.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }));
    }},

    // Easter Eggs
    { id: 'hacker', label: 'Hacker Mode', category: 'easter', icon: Terminal, keywords: 'hacker kali linux sudo root terminal', action: () => {
      const section = document.getElementById('about');
      if (section) { section.scrollIntoView({ behavior: 'smooth' }); }
    }},
    { id: 'kurdish', label: 'Kurdish Pride Theme', category: 'easter', icon: Flag, keywords: 'kurdish kurd flag theme pride', action: () => {
      window.dispatchEvent(new CustomEvent('toggle-kurdish-theme'));
    }},
    { id: 'clash', label: 'Clash Raid Attack', category: 'easter', icon: Sword, keywords: 'clash raid attack troops game', action: () => {
      window.dispatchEvent(new CustomEvent('start-clash-raid'));
    }},
    { id: 'gravity', label: 'Gravity Disruption', category: 'easter', icon: Zap, keywords: 'gravity physics matter fall cards', action: () => {
      window.dispatchEvent(new CustomEvent('toggle-gravity'));
    }},
    { id: 'chat', label: 'Subconscious Engine Chat', category: 'easter', icon: MessageSquare, keywords: 'chat ai subconscious engine hidden bot', action: () => {
      window.dispatchEvent(new CustomEvent('toggle-subchat'));
    }},
  ];
}

function scrollTo(hash: string) {
  const el = document.querySelector(hash);
  el?.scrollIntoView({ behavior: 'smooth' });
}

const categoryLabels: Record<string, string> = {
  navigate: 'Navigation',
  action: 'Actions',
  easter: 'Easter Eggs',
};

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const commands = useMemo(() => buildCommands(), []);

  /* ── Filtered results ── */
  const filtered = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q),
    );
  }, [query, commands]);

  /* ── Open / close with Ctrl+K ── */
  useEffect(() => {
    const handleKey = (e: globalThis.KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
        setQuery('');
        setActiveIdx(0);
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  /* ── Focus input on open ── */
  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 50);
  }, [isOpen]);

  /* ── Reset active index on filter change ── */
  useEffect(() => { setActiveIdx(0); }, [filtered]);

  /* ── Execute command ── */
  const execute = useCallback((cmd: Command) => {
    setIsOpen(false);
    setQuery('');
    // Small delay so modal closes first
    setTimeout(() => cmd.action(), 150);
  }, []);

  /* ── Keyboard navigation in list ── */
  const handleInputKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, filtered.length - 1));
      scrollActiveIntoView(activeIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, 0));
      scrollActiveIntoView(activeIdx - 1);
    } else if (e.key === 'Enter' && filtered[activeIdx]) {
      execute(filtered[activeIdx]);
    }
  };

  const scrollActiveIntoView = (idx: number) => {
    requestAnimationFrame(() => {
      const item = listRef.current?.querySelector(`[data-idx="${idx}"]`);
      item?.scrollIntoView({ block: 'nearest' });
    });
  };

  /* ── Group by category ── */
  const grouped = useMemo(() => {
    const groups: { category: string; items: (Command & { globalIdx: number })[] }[] = [];
    const categoryOrder = ['navigate', 'action', 'easter'];
    let globalIdx = 0;

    for (const cat of categoryOrder) {
      const items = filtered
        .filter((c) => c.category === cat)
        .map((c) => ({ ...c, globalIdx: globalIdx++ }));
      if (items.length > 0) groups.push({ category: cat, items });
    }
    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="cmd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[9999] bg-black/50 backdrop-blur-sm"
          />

          {/* Palette */}
          <motion.div
            key="cmd-palette"
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.96 }}
            transition={SPRING}
            className="fixed left-1/2 top-[15%] z-[10000] w-full max-w-lg -translate-x-1/2 overflow-hidden rounded-2xl border border-white/10 bg-[#0c0c0c]/95 shadow-2xl backdrop-blur-2xl"
            role="dialog"
            aria-label="Command palette"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/6 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-neutral-500" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKey}
                placeholder="Search commands…"
                className="flex-1 bg-transparent text-sm text-white placeholder-neutral-500 outline-none"
                spellCheck={false}
                autoComplete="off"
                aria-label="Search commands"
              />
              <kbd className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5 font-mono text-[10px] text-neutral-500">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[360px] overflow-y-auto p-2 subchat-scroll">
              {grouped.length === 0 ? (
                <div className="px-4 py-8 text-center text-sm text-neutral-500">
                  No commands found for &quot;{query}&quot;
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.category} className="mb-1">
                    <p className="px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-600">
                      {categoryLabels[group.category]}
                    </p>
                    {group.items.map((cmd) => (
                      <button
                        key={cmd.id}
                        data-idx={cmd.globalIdx}
                        onClick={() => execute(cmd)}
                        onMouseEnter={() => setActiveIdx(cmd.globalIdx)}
                        className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                          activeIdx === cmd.globalIdx
                            ? 'bg-white/8 text-white'
                            : 'text-neutral-400 hover:text-white'
                        }`}
                      >
                        <cmd.icon className={`h-4 w-4 shrink-0 ${
                          activeIdx === cmd.globalIdx ? 'text-cyan-400' : 'text-neutral-600'
                        }`} />
                        <span className="flex-1">{cmd.label}</span>
                        {activeIdx === cmd.globalIdx && (
                          <ArrowRight className="h-3 w-3 text-cyan-400" />
                        )}
                      </button>
                    ))}
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/6 px-4 py-2">
              <div className="flex items-center gap-3 text-[10px] text-neutral-600">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span>esc close</span>
              </div>
              <div className="flex items-center gap-1 text-[10px] text-neutral-600">
                <kbd className="rounded border border-white/8 bg-white/4 px-1 font-mono">⌘</kbd>
                <kbd className="rounded border border-white/8 bg-white/4 px-1 font-mono">K</kbd>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
