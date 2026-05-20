'use client';

import { useEffect } from 'react';
import { AlertTriangle, RotateCcw, Terminal } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[PORTFOLIO-OS] Runtime error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4 font-mono">
      {/* Background noise */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-red-500/20 bg-black/80 shadow-[0_0_60px_rgba(239,68,68,0.08)] backdrop-blur-xl">
        {/* Header bar */}
        <div className="flex items-center gap-2 border-b border-red-500/15 bg-red-500/5 px-5 py-3">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/50" />
            <span className="h-3 w-3 rounded-full bg-neutral-700" />
          </div>
          <span className="ml-2 text-xs font-semibold tracking-wider text-red-400/80">
            PORTFOLIO-OS — KERNEL PANIC
          </span>
        </div>

        {/* Body */}
        <div className="space-y-6 p-8">
          {/* Icon + title */}
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-red-500/10 ring-1 ring-red-500/20">
              <AlertTriangle className="h-7 w-7 text-red-400" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">System Exception</h1>
              <p className="mt-1 text-sm text-neutral-500">
                A runtime error crashed this component tree.
              </p>
            </div>
          </div>

          {/* Error detail */}
          <div className="overflow-hidden rounded-xl border border-white/6 bg-white/2">
            <div className="flex items-center gap-2 border-b border-white/6 bg-white/2 px-4 py-2">
              <Terminal className="h-3.5 w-3.5 text-red-400" aria-hidden="true" />
              <span className="text-[11px] font-semibold tracking-wider text-neutral-500">
                STACK TRACE
              </span>
            </div>
            <div className="p-4">
              <p className="break-all text-sm leading-relaxed text-red-400">
                {error.message || 'Unknown error occurred'}
              </p>
              {error.digest && (
                <p className="mt-2 text-xs text-neutral-600">
                  Digest: {error.digest}
                </p>
              )}
            </div>
          </div>

          {/* Reboot button */}
          <button
            onClick={reset}
            className="group inline-flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-8 py-4 font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-400 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            <RotateCcw className="h-5 w-5 transition-transform group-hover:-rotate-180 duration-500" />
            Reboot System
          </button>

          {/* Footer hint */}
          <p className="text-center text-[11px] text-neutral-600">
            If this keeps happening, try a hard refresh (Ctrl + Shift + R).
          </p>
        </div>
      </div>
    </div>
  );
}
