'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ──────────────────────────────────────────────────────────
   Circular Theme Toggle — View Transitions API + SVG morph
   Hardware-accelerated clip-path circle from click coords.
   Fallback: instant swap for unsupported browsers / reduced
   motion preference.
   ────────────────────────────────────────────────────────── */

// Extend Document for the View Transitions API
interface ViewTransition {
  ready: Promise<void>;
  finished: Promise<void>;
  updateCallbackDone: Promise<void>;
}
interface DocumentWithVT {
  startViewTransition?: (cb: () => void | Promise<void>) => ViewTransition;
}

// Spring physics for the icon morph
const SPRING = { type: 'spring' as const, stiffness: 200, damping: 20 };

// SVG constants
const SUN_CENTER = { cx: 12, cy: 12, r: 5 };
const MOON_MASK = { cx: 18, cy: 8, r: 8 };
const RAYS = [
  'M12 1v2',
  'M12 21v2',
  'M4.22 4.22l1.42 1.42',
  'M18.36 18.36l1.42 1.42',
  'M1 12h2',
  'M21 12h2',
  'M4.22 19.78l1.42-1.42',
  'M18.36 5.64l1.42-1.42',
];

export default function ThemeToggle() {
  const [isLight, setIsLight] = useState(false);
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useRef(false);

  /* ── Hydration-safe init ── */
  useEffect(() => {
    setMounted(true);
    prefersReducedMotion.current = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (localStorage.getItem('theme') === 'light') {
      document.body.classList.add('light');
      document.documentElement.classList.remove('dark');
      setIsLight(true);
    }
  }, []);

  /* ── Core: apply the theme change on <body> ── */
  const applyTheme = useCallback((toLight: boolean) => {
    if (toLight) {
      document.body.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.body.classList.remove('light');
      document.documentElement.classList.add('dark');
    }
  }, []);

  /* ── Toggle handler — captures clientX / clientY ── */
  const toggle = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const next = !isLight;
      const x = e.clientX;
      const y = e.clientY;

      // Pythagorean theorem: furthest corner distance = circle radius
      const maxX = Math.max(x, window.innerWidth - x);
      const maxY = Math.max(y, window.innerHeight - y);
      const maxRadius = Math.hypot(maxX, maxY);

      // Persist immediately
      setIsLight(next);
      localStorage.setItem('theme', next ? 'light' : 'dark');

      const doc = document as unknown as DocumentWithVT;
      const supportsVT =
        typeof doc.startViewTransition === 'function' &&
        !prefersReducedMotion.current;

      if (!supportsVT) {
        // Fallback: instant swap (no animation)
        applyTheme(next);
        return;
      }

      // Inject click coordinates as CSS custom properties on :root
      // so the @keyframes in globals.css can read them.
      document.documentElement.style.setProperty('--vt-x', `${x}px`);
      document.documentElement.style.setProperty('--vt-y', `${y}px`);
      document.documentElement.style.setProperty(
        '--vt-radius',
        `${maxRadius}px`,
      );

      // Start the View Transition
      const transition = doc.startViewTransition!(() => {
        applyTheme(next);
      });

      // After the browser has captured the old & new snapshots,
      // apply the clip-path animation class so the CSS @keyframes fire.
      transition.ready.then(() => {
        document.documentElement.classList.add('vt-circle-expanding');

        transition.finished.then(() => {
          document.documentElement.classList.remove('vt-circle-expanding');
          // Clean up custom properties
          document.documentElement.style.removeProperty('--vt-x');
          document.documentElement.style.removeProperty('--vt-y');
          document.documentElement.style.removeProperty('--vt-radius');
        });
      });
    },
    [isLight, applyTheme],
  );

  /* ── Pre-mount placeholder (prevents hydration flash) ── */
  if (!mounted) {
    return (
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full"
        aria-hidden="true"
      />
    );
  }

  return (
    <button
      onClick={toggle}
      className="theme-toggle-pill group relative flex h-10 w-10 items-center justify-center rounded-full"
      aria-label="Toggle Dark Mode"
      title={isLight ? 'Switch to dark mode' : 'Switch to light mode'}
    >
      {/* Glassmorphism pill */}
      <span className="absolute inset-0 rounded-full border border-white/10 bg-white/5 shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] backdrop-blur-xl transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/10" />

      {/* Animated Sun / Moon SVG morph */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.svg
          key={isLight ? 'sun' : 'moon'}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="relative z-10 h-4.5 w-4.5"
          initial={{ opacity: 0, rotate: -45, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 45, scale: 0.5 }}
          transition={SPRING}
        >
          {isLight ? (
            <>
              <motion.circle
                cx={SUN_CENTER.cx}
                cy={SUN_CENTER.cy}
                r={SUN_CENTER.r}
                initial={{ r: 3 }}
                animate={{ r: SUN_CENTER.r }}
                transition={SPRING}
              />
              {RAYS.map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ ...SPRING, delay: 0.03 * i }}
                />
              ))}
            </>
          ) : (
            <>
              <defs>
                <mask id="moon-mask">
                  <rect x="0" y="0" width="24" height="24" fill="white" />
                  <motion.circle
                    cx={MOON_MASK.cx}
                    cy={MOON_MASK.cy}
                    r={MOON_MASK.r}
                    fill="black"
                    initial={{ cx: 12, r: 0 }}
                    animate={{ cx: MOON_MASK.cx, r: MOON_MASK.r }}
                    transition={SPRING}
                  />
                </mask>
              </defs>
              <motion.circle
                cx={12}
                cy={12}
                r={9}
                fill="currentColor"
                stroke="none"
                mask="url(#moon-mask)"
                className="text-neutral-400"
                initial={{ rotate: -15 }}
                animate={{ rotate: 0 }}
                transition={SPRING}
              />
            </>
          )}
        </motion.svg>
      </AnimatePresence>
    </button>
  );
}
