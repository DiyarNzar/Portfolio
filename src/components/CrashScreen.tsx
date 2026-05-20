'use client';

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCrash } from './CrashContext';

/* ── Types ── */

interface BsodLine {
  text: string;
  type: 'info' | 'error' | 'success' | 'prompt';
}

/* ── Boot / diagnostic sequences ── */

const CRASH_LOG: BsodLine[] = [
  { text: '*** STOP: 0x0000007E (SYSTEM_THREAD_EXCEPTION_NOT_HANDLED)', type: 'error' },
  { text: '', type: 'info' },
  { text: 'A problem has been detected and the system has been shut down', type: 'info' },
  { text: 'to prevent damage to your portfolio.', type: 'info' },
  { text: '', type: 'info' },
  { text: 'KERNEL_DATA_INPAGE_ERROR', type: 'error' },
  { text: '', type: 'info' },
  { text: 'Technical information:', type: 'info' },
  { text: '*** portfolio.sys — Address 0xFFFFF802`1A3B7C00 base at 0xFFFFF802`1A2F0000', type: 'info' },
  { text: '', type: 'info' },
  { text: 'Collecting error data............................... OK', type: 'info' },
  { text: 'Dumping physical memory to disk: 100%', type: 'info' },
  { text: '', type: 'info' },
  { text: 'FATAL ERROR: System overloaded. IT Support intervention required.', type: 'error' },
  { text: '', type: 'info' },
  { text: 'Type "fix --all" to initiate diagnostics & repair.', type: 'prompt' },
];

const FIX_SEQUENCE: BsodLine[] = [
  { text: '', type: 'info' },
  { text: '[*] Initiating system diagnostics...', type: 'info' },
  { text: '[*] Scanning memory............... OK', type: 'info' },
  { text: '[*] Checking disk integrity....... OK', type: 'info' },
  { text: '[*] Repairing file system......... OK', type: 'info' },
  { text: '[*] Restoring portfolio.sys....... OK', type: 'info' },
  { text: '[*] Rebuilding UI kernel.......... OK', type: 'info' },
  { text: '', type: 'info' },
  { text: '✓ All systems nominal. Rebooting...', type: 'success' },
];

/* ═══════════════════════════════════════════════
   Crash Screen — BSOD / Kernel Panic UI
   ═══════════════════════════════════════════════ */

export default function CrashScreen() {
  const { status, triggerFix } = useCrash();
  const [lines, setLines] = useState<BsodLine[]>([]);
  const [input, setInput] = useState('');
  const [fixStarted, setFixStarted] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Auto-scroll */
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    });
  }, []);

  useEffect(() => { scrollToBottom(); }, [lines, scrollToBottom]);

  /* Print crash log line by line when crashed */
  useEffect(() => {
    if (status !== 'crashed') {
      setLines([]);
      setFixStarted(false);
      setShowInput(false);
      setInput('');
      return;
    }

    let current: BsodLine[] = [];
    const timers: ReturnType<typeof setTimeout>[] = [];

    CRASH_LOG.forEach((line, i) => {
      timers.push(
        setTimeout(() => {
          current = [...current, line];
          setLines(current);
          if (i === CRASH_LOG.length - 1) {
            setTimeout(() => {
              setShowInput(true);
              inputRef.current?.focus();
            }, 300);
          }
        }, (i + 1) * 100),
      );
    });

    return () => timers.forEach(clearTimeout);
  }, [status]);

  /* Handle fix command */
  const handleSubmit = () => {
    const trimmed = input.trim().toLowerCase();
    if (fixStarted) return;

    if (trimmed === 'fix --all') {
      setFixStarted(true);
      setShowInput(false);

      let current = [...lines, { text: `> ${input}`, type: 'info' as const }];
      setLines(current);
      setInput('');

      FIX_SEQUENCE.forEach((line, i) => {
        setTimeout(() => {
          current = [...current, line];
          setLines(current);
          if (i === FIX_SEQUENCE.length - 1) {
            setTimeout(() => triggerFix(), 800);
          }
        }, (i + 1) * 200);
      });
    } else if (trimmed) {
      setLines((prev) => [
        ...prev,
        { text: `> ${input}`, type: 'info' },
        { text: `  command not found: ${trimmed}. Type "fix --all" to repair.`, type: 'error' },
      ]);
      setInput('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  if (status !== 'crashed') return null;

  return (
    <AnimatePresence>
      <motion.div
        key="crash-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-9999 flex items-center justify-center bg-[#0c1470] p-4 font-mono"
        role="alertdialog"
        aria-label="System crash screen — type fix --all to repair"
        onClick={() => inputRef.current?.focus()}
      >
        {/* Scanline overlay */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.02) 2px, rgba(255,255,255,0.02) 4px)',
          }}
          aria-hidden="true"
        />

        <div className="relative w-full max-w-3xl">
          {/* BSOD Header */}
          <div className="mb-6 text-center">
            <span className="inline-block bg-white px-3 py-1 text-sm font-bold text-[#0c1470]">
              Portfolio OS
            </span>
          </div>

          {/* Terminal output */}
          <div
            ref={scrollRef}
            className="crash-terminal max-h-[70vh] overflow-y-auto text-sm leading-relaxed text-white/90 sm:text-base"
          >
            {lines.map((line, i) => (
              <div
                key={i}
                className={
                  line.type === 'error'
                    ? 'text-red-300 font-bold'
                    : line.type === 'success'
                      ? 'text-green-300 font-bold'
                      : line.type === 'prompt'
                        ? 'text-yellow-300'
                        : 'text-white/80'
                }
              >
                {line.text || '\u00A0'}
              </div>
            ))}

            {/* Command input */}
            {showInput && !fixStarted && (
              <div className="mt-2 flex items-center">
                <span className="text-yellow-300 mr-2">{'>'}</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent text-white caret-white outline-none"
                  spellCheck={false}
                  autoComplete="off"
                  aria-label="Repair command input — type fix --all"
                />
                <span className="ml-1 inline-block h-4 w-2 animate-pulse bg-white" aria-hidden="true" />
              </div>
            )}
          </div>

          {/* Hint */}
          {showInput && !fixStarted && (
            <p className="mt-6 text-center text-xs text-white/40">
              Hint: type <span className="text-yellow-300/60">fix --all</span> and press Enter
            </p>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
