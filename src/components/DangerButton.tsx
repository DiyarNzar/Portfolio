'use client';

import { AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCrash } from './CrashContext';

/* ═══════════════════════════════════════════════
   Danger Button — "DO NOT CLICK" crash trigger
   ═══════════════════════════════════════════════ */

export default function DangerButton() {
  const { status, triggerCrash } = useCrash();

  if (status !== 'normal') return null;

  return (
    <motion.button
      onClick={triggerCrash}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="group mt-4 inline-flex items-center gap-2 rounded-lg border border-red-500/30 bg-red-500/8 px-4 py-2 text-xs font-mono text-red-400 transition-all hover:border-red-500/60 hover:bg-red-500/15 hover:text-red-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.15)]"
      aria-label="Trigger crash simulator easter egg"
    >
      <AlertTriangle className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
      <span>Danger: DO NOT CLICK</span>
    </motion.button>
  );
}
