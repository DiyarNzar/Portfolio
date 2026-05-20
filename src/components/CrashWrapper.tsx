'use client';

import { type ReactNode } from 'react';
import { useCrash } from './CrashContext';
import CrashScreen from './CrashScreen';

/* ═══════════════════════════════════════════════
   CrashWrapper — Applies visual crash effects
   to all children and renders the BSOD overlay.
   ═══════════════════════════════════════════════ */

export default function CrashWrapper({ children }: { children: ReactNode }) {
  const { status } = useCrash();

  const wrapperClass = [
    status === 'crashing' ? 'crash-shaking crash-distort' : '',
    status === 'rebooting' ? 'crash-rebooting' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <div className={wrapperClass || undefined}>
        {children}
      </div>
      <CrashScreen />
    </>
  );
}
