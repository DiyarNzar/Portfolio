'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Film, ExternalLink, Palette, Layout, Smartphone } from 'lucide-react';
import { useKurdishTheme } from './KurdishThemeContext';

/* ═══════════════════════════════════════════════
   Kurdish Movie Modal — Figma Showcase
   Triggered when the Kurdish theme activates.
   ═══════════════════════════════════════════════ */

const SPRING = { type: 'spring' as const, stiffness: 400, damping: 32 };

const designs = [
  {
    title: 'Home Screen',
    desc: 'Hero section with trending Kurdish films, golden ambient lighting, and a cinematic poster carousel.',
    icon: Layout,
    gradient: 'from-yellow-500/20 via-red-500/20 to-green-500/20',
    border: 'border-yellow-500/20',
  },
  {
    title: 'Movie Details',
    desc: 'Immersive detail page with backdrop blur, cast grid, trailer embed, and Kurdish subtitle toggle.',
    icon: Film,
    gradient: 'from-red-500/20 via-yellow-500/20 to-emerald-500/20',
    border: 'border-red-500/20',
  },
  {
    title: 'Mobile Experience',
    desc: 'Responsive mobile-first layout with bottom navigation, gesture-based interactions, and dark OLED mode.',
    icon: Smartphone,
    gradient: 'from-emerald-500/20 via-yellow-500/20 to-red-500/20',
    border: 'border-emerald-500/20',
  },
  {
    title: 'Design System',
    desc: 'Component library with Kurdish flag color tokens, glassmorphism cards, and animated micro-interactions.',
    icon: Palette,
    gradient: 'from-yellow-500/20 via-emerald-500/20 to-red-500/20',
    border: 'border-yellow-500/20',
  },
];

export default function KurdishModal() {
  const { isKurdishTheme, showModal, setShowModal, deactivateKurdishTheme } = useKurdishTheme();

  const handleClose = () => setShowModal(false);
  const handleExit = () => {
    setShowModal(false);
    deactivateKurdishTheme();
  };

  return (
    <>
      {/* Fixed flag badge — visible when theme active, modal closed */}
      <AnimatePresence>
        {isKurdishTheme && !showModal && (
          <motion.button
            key="kurd-flag-badge"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={() => setShowModal(true)}
            className="fixed right-4 top-20 z-[9990] overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
            style={{ boxShadow: '0 0 20px rgba(250, 204, 21, 0.12)' }}
            aria-label="Open Kurd Movie showcase"
          >
            <Image
              src="/kurdish-flag.png"
              alt="Kurdistan flag"
              width={56}
              height={36}
              className="block"
            />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
      {showModal && (
        <>
          {/* Backdrop */}
          <motion.div
            key="kurd-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-[9995] bg-black/60 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            key="kurd-modal"
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={SPRING}
            className="fixed inset-4 z-[9996] m-auto flex max-h-[85vh] max-w-2xl flex-col overflow-hidden rounded-3xl border border-yellow-500/10 bg-[#0a0d08]/95 shadow-2xl backdrop-blur-2xl sm:inset-8"
            role="dialog"
            aria-label="Kurd Movie — Project Showcase"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-yellow-500/10 px-6 py-4">
              <div className="flex items-center gap-3">
                {/* Kurdish flag tri-color dots */}
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400 shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-yellow-100">Kurd Movie</h2>
                  <p className="text-xs text-yellow-500/60">UI/UX Design Concept • Figma</p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="rounded-lg p-2 text-neutral-500 transition-colors hover:bg-white/5 hover:text-red-400"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 subchat-scroll">
              {/* Flag Banner */}
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <Image
                    src="/kurdish-flag.png"
                    alt="Flag of Kurdistan"
                    width={280}
                    height={180}
                    className="rounded-xl shadow-lg"
                    style={{ boxShadow: '0 0 40px rgba(250, 204, 21, 0.15), 0 8px 32px rgba(0,0,0,0.4)' }}
                    priority
                  />
                </div>
              </div>

              {/* Intro */}
              <div className="mb-6 rounded-2xl border border-yellow-500/10 bg-yellow-500/[0.03] p-5">
                <p className="text-sm leading-relaxed text-neutral-300">
                  <span className="font-semibold text-yellow-300">Kurd Movie</span> is a concept design for
                  a Kurdish cinema streaming platform — celebrating Kurdish film, culture, and storytelling
                  through a premium, modern interface designed in Figma.
                </p>
              </div>

              {/* Design Cards */}
              <div className="grid gap-4 sm:grid-cols-2">
                {designs.map((d, i) => (
                  <motion.div
                    key={d.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.08 }}
                    className={`group rounded-2xl border ${d.border} bg-gradient-to-br ${d.gradient} p-5 backdrop-blur-xl transition-all hover:border-yellow-500/30`}
                  >
                    <d.icon className="mb-3 h-5 w-5 text-yellow-400" aria-hidden="true" />
                    <h3 className="mb-1 text-sm font-bold text-yellow-100">{d.title}</h3>
                    <p className="text-xs leading-relaxed text-neutral-400">{d.desc}</p>
                  </motion.div>
                ))}
              </div>

              {/* Figma CTA */}
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="https://figma.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-yellow-500/15 to-red-500/15 px-5 py-3 text-sm font-semibold text-yellow-300 ring-1 ring-yellow-500/20 transition-all hover:ring-yellow-500/40"
                >
                  <ExternalLink className="h-4 w-4" />
                  View on Figma
                </a>
                <button
                  onClick={handleExit}
                  className="rounded-xl px-5 py-3 text-sm font-medium text-neutral-500 transition-colors hover:text-neutral-300"
                >
                  Exit Kurdish Theme
                </button>
              </div>
            </div>

            {/* Footer hint */}
            <div className="border-t border-yellow-500/10 px-6 py-3">
              <p className="text-center text-[10px] text-yellow-500/30">
                Type &quot;kurd&quot; anywhere or run <code className="text-yellow-500/50">kurd --init</code> in terminal to toggle
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
