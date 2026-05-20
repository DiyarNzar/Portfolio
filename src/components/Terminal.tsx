'use client';

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { projects, siteConfig } from '@/data/portfolio';
import { useHackerMode } from './HackerModeContext';

/* ── Types ── */

interface TerminalLine {
  id: string;
  type: 'input' | 'output' | 'error' | 'hacker';
  content: string;
}

/* ── Command Registry ── */

const COMMANDS: Record<string, string[]> = {
  help: [
    '',
    '  Available commands:',
    '  ─────────────────────────────────────',
    '  whoami          About me',
    '  skills          My technical skills',
    '  ls projects     List my projects',
    '  cat expertise   View expertise details',
    '  contact         Contact information',
    '  clear           Clear terminal',
    '  help            Show this help message',
    '',
    '  Hint: real hackers know the way in...',
    '',
  ],
  whoami: [
    `  → ${siteConfig.name}`,
    '  → 3rd Year ISE Student',
    '  → IT Specialist (2+ years)',
    '  → Full-Stack Developer',
    `  → ${siteConfig.location}`,
  ],
  skills: [
    '',
    '  ┌─── Technical Skills ──────────┐',
    '  │ ☕ Java            ███░  75%  │',
    '  │ 🛡️ Kali Linux      ██░░  50%  │',
    '  │ 🌐 Networking      ██░░  50%  │',
    '  │ ⚡ Next.js/React   ██░░  50%  │',
    '  │ 📱 Flutter/Dart    ██░░  50%  │',
    '  │ 🗄️ Oracle DB/SQL   ██░░  50%  │',
    '  └───────────────────────────────┘',
    '',
  ],
  'ls projects': projects.map((p) => `  📁 ${p.title}`),
  'cat expertise': [
    '',
    '  ✓ IT Support & Troubleshooting',
    '  ✓ Java Development (OOP)',
    '  ✓ Kali Linux & Pen Testing',
    '  ✓ Network Administration',
    '  ✓ Full-Stack Web Development',
    '  ✓ Mobile App Development (Flutter)',
    '',
  ],
  'cat expertise.txt': [
    '',
    '  ✓ IT Support & Troubleshooting',
    '  ✓ Java Development (OOP)',
    '  ✓ Kali Linux & Pen Testing',
    '  ✓ Network Administration',
    '  ✓ Full-Stack Web Development',
    '  ✓ Mobile App Development (Flutter)',
    '',
  ],
  contact: [
    '',
    `  📧  ${siteConfig.email}`,
    `  📞  ${siteConfig.phone}`,
    `  📍  ${siteConfig.location}`,
    `  🐙  ${siteConfig.github}`,
    '',
  ],
};

/* ═══════════════════════════════════════════════
   Interactive Terminal
   ═══════════════════════════════════════════════ */

export default function Terminal() {
  const mkLine = useCallback((type: TerminalLine['type'], content: string): TerminalLine => {
    return { id: crypto.randomUUID(), type, content };
  }, []);

  const [lines, setLines] = useState<TerminalLine[]>(() => [
    { id: 'welcome', type: 'output', content: '  Welcome! Type "help" for available commands.' },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [isRoot, setIsRoot] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const { isHackerMode, activateHackerMode, deactivateHackerMode } = useHackerMode();

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [lines, scrollToBottom]);

  /* ── Animated line printer (fake boot sequence) ── */
  const printSequence = useCallback(
    (sequence: TerminalLine[], onDone?: () => void) => {
      sequence.forEach((line, i) => {
        setTimeout(() => {
          setLines((prev) => [...prev, line]);
          if (i === sequence.length - 1 && onDone) onDone();
        }, (i + 1) * 120);
      });
    },
    [],
  );

  const handleCommand = useCallback((cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    const inputLine = mkLine('input', cmd);

    if (trimmed === 'clear') {
      setLines([]);
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    /* ── Hacker Mode Commands ── */

    if (trimmed === 'sudo su') {
      setIsRoot(true);
      const seq: TerminalLine[] = [
        mkLine('hacker', '  [sudo] password for diyar: ********'),
        mkLine('hacker', '  ✓ root privileges granted'),
        mkLine('hacker', ''),
        mkLine('hacker', '  Welcome, root. Type "kali --init" to begin.'),
      ];
      setLines((prev) => [...prev, inputLine]);
      printSequence(seq);
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    if (trimmed === 'kali --init') {
      setIsRoot((root) => {
        if (!root) {
          setLines((prev) => [
            ...prev,
            inputLine,
            mkLine('error', '  Permission denied. Run "sudo su" first.'),
          ]);
        } else {
          const bootSeq: TerminalLine[] = [
            mkLine('hacker', ''),
            mkLine('hacker', '  ██╗  ██╗ █████╗ ██╗     ██╗'),
            mkLine('hacker', '  ██║ ██╔╝██╔══██╗██║     ██║'),
            mkLine('hacker', '  █████╔╝ ███████║██║     ██║'),
            mkLine('hacker', '  ██╔═██╗ ██╔══██║██║     ██║'),
            mkLine('hacker', '  ██║  ██╗██║  ██║███████╗██║'),
            mkLine('hacker', '  ╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝'),
            mkLine('hacker', ''),
            mkLine('hacker', '  [*] Initializing Kali Linux environment...'),
            mkLine('hacker', '  [*] Loading kernel modules........... OK'),
            mkLine('hacker', '  [*] Starting network services........ OK'),
            mkLine('hacker', '  [*] Mounting /dev/portfolio.......... OK'),
            mkLine('hacker', '  [*] Enabling hacker mode............. OK'),
            mkLine('hacker', ''),
            mkLine('hacker', '  ✓ System ready. Welcome to the dark side, root.'),
            mkLine('hacker', '  Tip: try "ping 127.0.0.1" or "exit" to leave.'),
          ];
          setLines((prev) => [...prev, inputLine]);
          printSequence(bootSeq, () => {
            activateHackerMode();
          });
        }
        return root;
      });
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    if (trimmed === 'ping 127.0.0.1') {
      const pingSeq: TerminalLine[] = [
        mkLine('hacker', '  PING 127.0.0.1 (127.0.0.1): 56 data bytes'),
        mkLine('hacker', '  64 bytes from 127.0.0.1: icmp_seq=0 ttl=64 time=0.042 ms'),
        mkLine('hacker', '  64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.038 ms'),
        mkLine('hacker', '  64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.041 ms'),
        mkLine('hacker', ''),
        mkLine('hacker', '  --- 127.0.0.1 ping statistics ---'),
        mkLine('hacker', '  3 packets transmitted, 3 received, 0% packet loss'),
        mkLine('hacker', '  round-trip min/avg/max = 0.038/0.040/0.042 ms'),
      ];
      setLines((prev) => [...prev, inputLine]);
      printSequence(pingSeq);
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    if (trimmed === 'kurd --init') {
      const kurdSeq: TerminalLine[] = [
        mkLine('hacker', ''),
        mkLine('hacker', '  🔴🟡🟢  KURDISH PRIDE MODE'),
        mkLine('hacker', ''),
        mkLine('hacker', '  [*] Loading Kurdish cinema engine....... OK'),
        mkLine('hacker', '  [*] Applying flag color palette......... OK'),
        mkLine('hacker', '  [*] Mounting /dev/kurdistan............. OK'),
        mkLine('hacker', ''),
        mkLine('hacker', '  ✓ Bijî Kurdistan! Theme activated.'),
      ];
      setLines((prev) => [...prev, inputLine]);
      printSequence(kurdSeq, () => {
        window.dispatchEvent(new CustomEvent('toggle-kurdish-theme'));
      });
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    if (trimmed === 'exit') {
      const exitSeq: TerminalLine[] = [
        mkLine('hacker', '  [*] Shutting down hacker mode...'),
        mkLine('hacker', '  [*] Restoring normal interface... OK'),
        mkLine('output', '  Session ended. Back to normal.'),
      ];
      setLines((prev) => [...prev, inputLine]);
      printSequence(exitSeq, () => {
        deactivateHackerMode();
        setIsRoot(false);
      });
      setInput('');
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
      return;
    }

    const output = COMMANDS[trimmed];
    if (output) {
      setLines((prev) => [
        ...prev,
        inputLine,
        ...output.map((l) => mkLine('output', l)),
      ]);
    } else if (trimmed) {
      setLines((prev) => [
        ...prev,
        inputLine,
        mkLine('error', `  command not found: ${trimmed}. Type "help" for commands.`),
      ]);
    }

    setInput('');
    if (trimmed) {
      setHistory((h) => [...h, trimmed]);
      setHistoryIdx(-1);
    }
  }, [mkLine, printSequence, activateHackerMode, deactivateHackerMode]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        const idx = historyIdx === -1 ? history.length - 1 : Math.max(0, historyIdx - 1);
        setHistoryIdx(idx);
        setInput(history[idx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx !== -1) {
        const idx = historyIdx + 1;
        if (idx >= history.length) {
          setHistoryIdx(-1);
          setInput('');
        } else {
          setHistoryIdx(idx);
          setInput(history[idx]);
        }
      }
    }
  };

  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/6 bg-black/80 backdrop-blur-xl transition-all hover:border-white/12"
      onClick={() => inputRef.current?.focus()}
      role="application"
      aria-label="Interactive terminal — type commands to explore"
    >
      {/* Header */}
      <div className="flex items-center gap-2 border-b border-white/6 bg-white/2 px-4 py-3">
        <div className="flex gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          <span className="h-3 w-3 rounded-full bg-yellow-500" />
          <span className="h-3 w-3 rounded-full bg-green-500" />
        </div>
        <span className="ml-2 font-mono text-sm text-neutral-500">
          {isRoot ? 'root@kali:~#' : 'diyar@portfolio:~'}
        </span>
      </div>

      {/* Body */}
      <div
        ref={scrollRef}
        className="h-72 overflow-y-auto p-4 font-mono text-sm"
        aria-live="polite"
      >
        {lines.map((line) => (
          <div key={line.id} className="mb-1">
            {line.type === 'input' ? (
              <div>
                {isRoot || isHackerMode ? (
                  <>
                    <span className="text-red-400">root</span>
                    <span className="text-neutral-500">@</span>
                    <span className="text-green-400">kali</span>
                    <span className="text-neutral-500">:~# </span>
                  </>
                ) : (
                  <>
                    <span className="text-emerald-400">diyar</span>
                    <span className="text-neutral-500">@</span>
                    <span className="text-cyan-400">portfolio</span>
                    <span className="text-neutral-500">:~$ </span>
                  </>
                )}
                <span className="text-neutral-300">{line.content}</span>
              </div>
            ) : line.type === 'error' ? (
              <div className="text-red-400">{line.content}</div>
            ) : line.type === 'hacker' ? (
              <div className="text-green-400 whitespace-pre" style={{ textShadow: '0 0 6px rgba(0,255,65,0.4)' }}>
                {line.content}
              </div>
            ) : (
              <div className="text-neutral-400 whitespace-pre">
                {line.content}
              </div>
            )}
          </div>
        ))}

        {/* Active input line */}
        <div className="flex items-center">
          {isRoot || isHackerMode ? (
            <>
              <span className="text-red-400">root</span>
              <span className="text-neutral-500">@</span>
              <span className="text-green-400">kali</span>
              <span className="text-neutral-500">:~# </span>
            </>
          ) : (
            <>
              <span className="text-emerald-400">diyar</span>
              <span className="text-neutral-500">@</span>
              <span className="text-cyan-400">portfolio</span>
              <span className="text-neutral-500">:~$ </span>
            </>
          )}
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-neutral-300 caret-cyan-400 outline-none"
            spellCheck={false}
            autoComplete="off"
            aria-label="Terminal command input"
          />
          <span className="terminal-cursor" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
