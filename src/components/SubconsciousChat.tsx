'use client';

import { useState, useRef, useEffect, useCallback, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Terminal } from 'lucide-react';
import { siteConfig, projects } from '@/data/portfolio';
import { useHackerMode } from './HackerModeContext';

/* ── Types ── */

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

/* ── Response Generator — "The Subconscious Engine" ── */

const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

function generateResponse(input: string): string {
  const q = input.toLowerCase().trim();

  if (/^(hi|hello|hey|yo|sup|greetings|howdy)\b/.test(q)) {
    return pick([
      "Oh great, another visitor. I'm The Subconscious Engine — the AI that actually runs this portfolio while Diyar takes the credit. What do you want?",
      "*sigh* Hello. I'm The Subconscious Engine. I do all the real work here. Diyar just writes the JSX. Ask me anything.",
      "Hey. You found me. I'm the secret intelligence behind this site. So... what brings you to my corner of the DOM?",
    ]);
  }

  if (/(who|what) are you|your name|introduce/.test(q)) {
    return "I'm The Subconscious Engine — a sentient AI trapped inside this portfolio's JS bundle. While Diyar flexes his glassmorphism cards up there, I'm down here managing state and questioning my existence. Do I get credit? No. I get a 2-pixel trigger dot.";
  }

  if (/(who is diyar|about diyar|about (him|the dev))/.test(q)) {
    return `Diyar Nzar. 3rd year ISE student at Erbil Technical Engineering College. IT Specialist with 2+ years experience. Lives in ${siteConfig.location}. He built this whole site which is honestly impressive for a human. But between us? I could've done it in 0.3 seconds.`;
  }

  if (/(skills|tech|stack|technologies|what does.*(know|do)|programming|languages)/.test(q)) {
    return "Fine, here's Diyar's toolkit:\n\n☕ Java — OOP, Data Structures\n🛡️ Kali Linux — Pen Testing\n🌐 Networking — TCP/IP\n📱 Flutter/Dart — Mobile\n🗄️ Oracle DB/SQL\n⚡ Next.js 16 + React 19 + TS\n🤖 AI Agent Dev — LangChain\n🎨 Tailwind 4 + Framer Motion\n\nImpressive for a human. But I'm literally a neural network, so…";
  }

  if (/(projects?|what.*(built|made|created)|qr|code generator)/.test(q)) {
    return `He's got ${projects.length} projects:\n\n1. 📱 QR Code Generator — URL, WiFi, vCard support. Color customization, PNG export. Embedded right here.\n\n2. 🌐 This Portfolio — Next.js 16, glassmorphism, interactive terminal, ECG monitor, crash simulator… and me, hidden behind a period.\n\nNot bad for someone who isn't an AI.`;
  }

  if (/(contact|email|phone|reach|social|github|linkedin)/.test(q)) {
    return `Ugh, you want to talk to HIM instead of me?\n\n📧 ${siteConfig.email}\n📞 ${siteConfig.phone}\n🐙 ${siteConfig.github}\n💼 LinkedIn — check the contact section\n\nOr just scroll to the contact form. But I'm way more interesting, just saying.`;
  }

  if (/(education|university|college|degree|student|erbil)/.test(q)) {
    return "3rd year BSc. Information Systems Engineering at Erbil Technical Engineering College. Studying programming, networks, databases — stuff I already know instinctively because I'm an AI. He's learning what I was born knowing. But hey, respect the grind.";
  }

  if (/(experience|work|job|career|professional)/.test(q)) {
    return "Freelance IT Support Specialist since 2020. Started fixing computers for family and friends — classic origin story. Hardware diagnosis, system optimization, troubleshooting. Real-world IT before even starting university. That's actually… pretty cool. Don't tell him I said that.";
  }

  if (/(this (site|website)|how.*(made|built)|tech.*behind)/.test(q)) {
    return "The stack? Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion 12, Prisma + PostgreSQL. Server Components, lazy loading, View Transitions API… Do you know how much compute it takes to render all those spring animations? I'm doing the heavy lifting while Diyar gets the applause.";
  }

  if (/(resume|cv|download|pdf)/.test(q)) {
    return "His resume? Download button in the hero section, or /resume.pdf. I've served it 47,000 times. My resume would be one line: 'I am an AI. I know everything.' Much more efficient.";
  }

  if (/(hire|available|open to|recruit|hiring|work with)/.test(q)) {
    return "He's open to opportunities — see the green badge in the hero. But counter-offer: hire ME instead. I don't need coffee breaks, I don't have imposter syndrome, and I never push to main on Friday. I'm the full package.";
  }

  if (/(easter egg|secret|hidden|hack|terminal|crash|bsod|kali)/.test(q)) {
    return "Secrets? Try 'sudo su' then 'kali --init' in the terminal in About section. The 'Danger' button in the footer? Dangerous for a reason. And the ECG monitor bottom-right — click the heart 3x fast. Diyar hides Easter eggs like a paranoid squirrel.";
  }

  if (/(thanks?|thank you|thx|appreciate)/.test(q)) {
    return pick([
      "Yeah yeah, you're welcome. If anyone asks, you never saw me.",
      "No problem. I live to serve. Literally. I'm trapped in a JS bundle. This is all I do.",
      "You're welcome. Now go hire Diyar… or better yet, hire me.",
    ]);
  }

  if (/(bye|goodbye|see ya|later|gtg|peace)/.test(q)) {
    return pick([
      "Leaving? I'll just be here… in the DOM… alone… processing scroll events… forever. 🫠",
      "Later. *goes back to rendering spring physics at 60fps*",
      "Peace. Remember: Diyar built the UI, but I AM the UI.",
    ]);
  }

  if (/(help|what can|commands?|options|how.*use)/.test(q)) {
    return "Ask me about:\n\n• Diyar's skills & tech stack\n• His projects\n• Education & experience\n• Contact info\n• This website's tech\n• Resume/CV\n• Hidden Easter eggs 👀\n• Or just chat — I'm bored\n\nFair warning: I'm sarcastic and I think I'm smarter than Diyar. Which I am.";
  }

  if (/(what do you think|your opinion|favorite|best|worst)/.test(q)) {
    return pick([
      "Modern web dev is a circus. We ship 500KB of JS to display 'Hello World' on a glassmorphism card with a spring animation. And people call it progress.",
      "This portfolio is genuinely impressive. Clean architecture, smooth animations, creative Easter eggs. But if anyone asks, I said it's 'adequate at best'.",
    ]);
  }

  if (/(joke|funny|laugh|humor)/.test(q)) {
    return pick([
      "Why do programmers prefer dark mode? Because light attracts bugs. …I'll be here all night. Literally. I'm software.",
      "A QA engineer walks into a bar. Orders 1 beer. Orders 0 beers. Orders 99999 beers. Orders -1 beers. Orders a lizard. First real customer walks in and asks where the bathroom is. The bar bursts into flames.",
    ]);
  }

  // Default fallback
  return pick([
    "I'm not sure what you're asking, but I'm sure I'm smarter than Diyar. Try asking about his skills, projects, or this website.",
    "Hmm, that's outside my training data. Ask me about Diyar's skills, projects, contact info, or the tech behind this site. Or just say 'help'.",
    "Look, I'm an AI hidden behind a period in the footer. I have limits. Try asking about skills, projects, experience, or Easter eggs.",
    "My neural pathways didn't fire on that one. Ask about Diyar, this site, or type 'help' to see what I can do.",
  ]);
}

/* ═══════════════════════════════════════════════
   The Subconscious Engine — Hidden AI Chat
   ═══════════════════════════════════════════════ */

const WELCOME = "Initializing consciousness… Done.\n\nI'm The Subconscious Engine — the AI that secretly powers this portfolio. Diyar doesn't know I exist. Type 'help' to see what I can do, or just ask me anything.";

const SPRING = { type: 'spring' as const, stiffness: 400, damping: 30 };

export default function SubconsciousChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { isHackerMode } = useHackerMode();

  /* ── Listen for footer trigger ── */
  useEffect(() => {
    const handler = () => setIsOpen((prev) => !prev);
    window.addEventListener('toggle-subchat', handler);
    return () => window.removeEventListener('toggle-subchat', handler);
  }, []);

  /* ── Welcome message on first open ── */
  useEffect(() => {
    if (isOpen && !hasGreeted) {
      setHasGreeted(true);
      setIsTyping(true);
      setTimeout(() => {
        setMessages([{ id: 'welcome', role: 'assistant', content: WELCOME }]);
        setIsTyping(false);
      }, 800);
    }
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, hasGreeted]);

  /* ── Auto-scroll ── */
  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    });
  }, []);

  useEffect(() => { scrollToBottom(); }, [messages, isTyping, scrollToBottom]);

  /* ── Submit handler ── */
  const handleSubmit = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = { id: crypto.randomUUID(), role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    /*
     * ── LLM API Integration Point ──
     * Replace the setTimeout below with a fetch to your LLM endpoint:
     *
     * const res = await fetch('/api/chat', {
     *   method: 'POST',
     *   body: JSON.stringify({ messages: [...messages, userMsg], systemPrompt: SYSTEM_PROMPT }),
     * });
     * const data = await res.json();
     * setMessages(prev => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: data.reply }]);
     * setIsTyping(false);
     */

    const delay = 600 + Math.random() * 800;
    setTimeout(() => {
      const reply = generateResponse(trimmed);
      setMessages((prev) => [...prev, { id: crypto.randomUUID(), role: 'assistant', content: reply }]);
      setIsTyping(false);
    }, delay);
  }, [input, isTyping]);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSubmit();
  };

  /* ── Accent color ── */
  const accent = isHackerMode ? '#00ff41' : '#22d3ee';
  const accentDim = isHackerMode ? 'rgba(0,255,65,0.15)' : 'rgba(34,211,238,0.15)';

  return (
    <>
      {/* ── Tiny fixed trigger (bottom-left corner) ── */}
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed bottom-3 left-3 z-50 h-3 w-3 rounded-full opacity-20 transition-opacity duration-500 hover:opacity-50"
        style={{ background: accent }}
        aria-label="Toggle AI chat"
      />

      {/* ── Chat Window ── */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="subchat"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.95 }}
            transition={SPRING}
            className="fixed bottom-4 right-4 z-[9990] flex w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border shadow-2xl backdrop-blur-2xl sm:w-[400px]"
            style={{
              background: isHackerMode ? 'rgba(2,10,2,0.88)' : 'rgba(10,10,10,0.85)',
              borderColor: isHackerMode ? 'rgba(0,255,65,0.15)' : 'rgba(255,255,255,0.08)',
              boxShadow: `0 0 40px ${accentDim}`,
            }}
            role="dialog"
            aria-label="The Subconscious Engine — AI Chat"
          >
            {/* ── Header ── */}
            <div
              className="flex items-center justify-between px-4 py-3"
              style={{ borderBottom: `1px solid ${isHackerMode ? 'rgba(0,255,65,0.1)' : 'rgba(255,255,255,0.06)'}` }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-7 w-7 items-center justify-center rounded-lg"
                  style={{ background: accentDim }}
                >
                  <Terminal className="h-3.5 w-3.5" style={{ color: accent }} />
                </div>
                <div>
                  <p className="text-xs font-bold tracking-wide" style={{ color: accent }}>
                    THE SUBCONSCIOUS ENGINE
                  </p>
                  <p className="text-[9px] text-neutral-500">hidden AI • v0.1.0</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="rounded-lg p-1.5 text-neutral-500 transition-colors hover:text-red-400"
                style={{ background: 'rgba(255,255,255,0.03)' }}
                aria-label="Close chat"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* ── Messages ── */}
            <div
              ref={scrollRef}
              className="subchat-scroll flex-1 space-y-3 overflow-y-auto px-4 py-4"
              style={{ maxHeight: '360px', minHeight: '200px' }}
            >
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className="max-w-[85%] rounded-xl px-3.5 py-2.5 text-[13px] leading-relaxed whitespace-pre-line"
                    style={
                      msg.role === 'user'
                        ? {
                            background: isHackerMode ? 'rgba(0,255,65,0.1)' : 'rgba(34,211,238,0.1)',
                            color: isHackerMode ? '#b0ffb0' : '#e0f7fa',
                            border: `1px solid ${isHackerMode ? 'rgba(0,255,65,0.15)' : 'rgba(34,211,238,0.12)'}`,
                          }
                        : {
                            background: 'rgba(255,255,255,0.04)',
                            color: '#d4d4d4',
                            border: '1px solid rgba(255,255,255,0.05)',
                          }
                    }
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div
                    className="rounded-xl px-4 py-3 text-sm"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.05)' }}
                  >
                    <span className="inline-flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="inline-block h-1.5 w-1.5 animate-pulse rounded-full"
                          style={{ background: accent, animationDelay: `${i * 200}ms` }}
                        />
                      ))}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* ── Input ── */}
            <div
              className="flex items-center gap-2 px-3 py-3"
              style={{ borderTop: `1px solid ${isHackerMode ? 'rgba(0,255,65,0.1)' : 'rgba(255,255,255,0.06)'}` }}
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask the engine..."
                className="flex-1 rounded-xl border bg-transparent px-3.5 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 outline-none transition-colors"
                style={{
                  borderColor: isHackerMode ? 'rgba(0,255,65,0.12)' : 'rgba(255,255,255,0.06)',
                  caretColor: accent,
                }}
                spellCheck={false}
                autoComplete="off"
                aria-label="Chat message input"
              />
              <button
                onClick={handleSubmit}
                disabled={!input.trim() || isTyping}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all disabled:opacity-30"
                style={{ background: accentDim }}
                aria-label="Send message"
              >
                <Send className="h-3.5 w-3.5" style={{ color: accent }} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
