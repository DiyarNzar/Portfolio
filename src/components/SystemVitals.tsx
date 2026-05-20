'use client';

import {
  useState,
  useEffect,
  useRef,
  useCallback,
  useMemo,
  type MouseEvent as ReactMouseEvent,
} from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'framer-motion';
import { Activity, Heart, Zap, X, Minimize2, Maximize2 } from 'lucide-react';
import {
  type VitalStatus,
  type VitalReadings,
  FULL_ECG_PATH,
  FLATLINE_PATH,
  DEFIB_PATH,
  DEFAULT_READINGS,
  clamp,
  getStatusColor,
  getStatusLabel,
} from '@/lib/ecg-paths';

/* ═══════════════════════════════════════════════
   SystemVitals — ECG Monitor Widget
   ═══════════════════════════════════════════════ */

export default function SystemVitals() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: '-50px' });
  const prefersReduced = useReducedMotion();

  /* ── State ── */
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [scrollSpeed, setScrollSpeed] = useState(0);
  const [readings, setReadings] = useState<VitalReadings>(DEFAULT_READINGS);

  /* ── Scroll-speed tracker ── */
  const lastScrollY = useRef(0);
  const lastScrollTime = useRef(Date.now());
  const speedDecayTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    function handleScroll() {
      const now = Date.now();
      const dt = now - lastScrollTime.current;
      if (dt < 16) return; // throttle to ~60fps

      const dy = Math.abs(window.scrollY - lastScrollY.current);
      const speed = clamp((dy / Math.max(dt, 1)) * 1000, 0, 3000); // px/s

      lastScrollY.current = window.scrollY;
      lastScrollTime.current = now;
      setScrollSpeed(speed);

      if (speedDecayTimer.current) clearTimeout(speedDecayTimer.current);
      speedDecayTimer.current = setTimeout(() => setScrollSpeed(0), 300);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (speedDecayTimer.current) clearTimeout(speedDecayTimer.current);
    };
  }, []);

  /* ── Map scroll → readings ── */
  useEffect(() => {
    if (readings.status === 'critical' || readings.status === 'flatline' || readings.status === 'defib') return;

    const bpm = Math.round(clamp(65 + scrollSpeed * 0.06, 60, 180));
    const sys = Math.round(clamp(115 + scrollSpeed * 0.015, 110, 180));
    const dia = Math.round(clamp(75 + scrollSpeed * 0.008, 70, 110));
    const status: VitalStatus = bpm > 130 ? 'elevated' : 'normal';
    const rhythm = bpm > 130 ? 'Sinus Tachycardia' : 'Normal Sinus Rhythm';

    setReadings({ heartRate: bpm, systolic: sys, diastolic: dia, rhythm, status });
  }, [scrollSpeed, readings.status]);

  /* ── Easter egg: MI trigger (click the heart icon 3× fast) ── */
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleHeartClick = useCallback((e: ReactMouseEvent) => {
    e.stopPropagation();
    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);

    if (clickCount.current >= 3) {
      clickCount.current = 0;
      triggerMI();
    } else {
      clickTimer.current = setTimeout(() => { clickCount.current = 0; }, 800);
    }
  }, []);

  const triggerMI = useCallback(() => {
    // MI detected → flatline → defib → recovery
    setReadings((r) => ({ ...r, status: 'critical', rhythm: '⚠ ST-Elevation MI', heartRate: 28 }));

    setTimeout(() => {
      setReadings((r) => ({ ...r, status: 'flatline', rhythm: '━━━ ASYSTOLE ━━━', heartRate: 0 }));
    }, 2000);

    setTimeout(() => {
      setReadings((r) => ({ ...r, status: 'defib', rhythm: '⚡ DEFIBRILLATING…', heartRate: 0 }));
    }, 4000);

    setTimeout(() => {
      setReadings(DEFAULT_READINGS);
    }, 5500);
  }, []);

  /* ── Animation duration tied to HR ── */
  const animDuration = useMemo(() => {
    if (readings.status === 'flatline' || readings.status === 'defib') return 0;
    // 60bpm → 2.5s, 180bpm → 0.6s
    return clamp(3.5 - readings.heartRate * 0.016, 0.6, 2.5);
  }, [readings.heartRate, readings.status]);

  const statusColor = getStatusColor(readings.status);

  /* ── Reduced-motion static view ── */
  if (prefersReduced) {
    return (
      <div
        ref={containerRef}
        className="fixed bottom-4 right-4 z-50 rounded-xl border border-white/10 bg-black/60 px-4 py-3 font-mono text-xs text-[#00FF41] backdrop-blur-md"
        aria-label="System Vitals — animation paused for reduced motion"
      >
        <span className="flex items-center gap-2">
          <Activity className="h-3.5 w-3.5" />
          SYS VITALS: {readings.heartRate} BPM — {readings.rhythm}
        </span>
      </div>
    );
  }

  /* ── Collapsed pill ── */
  if (!isOpen) {
    return (
      <div ref={containerRef} className="fixed bottom-4 right-4 z-50">
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5, ease: [0.25, 0.1, 0.25, 1] as const }}
          className="flex items-center gap-2 rounded-full border border-[#00FF41]/20 bg-black/70 px-4 py-2.5 font-mono text-xs text-[#00FF41] shadow-[0_0_15px_rgba(0,255,65,0.08)] backdrop-blur-md transition-all hover:border-[#00FF41]/40 hover:shadow-[0_0_25px_rgba(0,255,65,0.15)]"
          aria-label="Open System Vitals Monitor"
        >
          <Activity className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">SYS VITALS</span>
          <span
            className="inline-block h-2 w-2 rounded-full bg-[#00FF41]"
            style={{ animation: 'ecg-blink 1.2s ease-in-out infinite' }}
            aria-hidden="true"
          />
        </motion.button>
      </div>
    );
  }

  /* ── Expanded monitor ── */
  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        key="vitals-panel"
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 30 }}
        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] as const }}
        className="fixed bottom-4 right-4 z-50 w-80 overflow-hidden rounded-2xl border border-[#00FF41]/15 bg-black/80 font-mono shadow-[0_0_30px_rgba(0,255,65,0.06)] backdrop-blur-xl"
        role="region"
        aria-label="Live System Vitals Monitor"
      >
        {/* ── Header ── */}
        <div className="flex items-center justify-between border-b border-[#00FF41]/10 px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: statusColor, boxShadow: `0 0 6px ${statusColor}` }}
              aria-hidden="true"
            />
            <span className="text-[11px] font-semibold tracking-wider text-[#00FF41]/80">
              SYS VITALS v1.0
            </span>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setIsMinimized((m) => !m)}
              className="rounded p-1 text-[#00FF41]/50 transition-colors hover:bg-[#00FF41]/10 hover:text-[#00FF41]"
              aria-label={isMinimized ? 'Expand vitals' : 'Minimize vitals'}
            >
              {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
            </button>
            <button
              onClick={() => setIsOpen(false)}
              className="rounded p-1 text-[#00FF41]/50 transition-colors hover:bg-red-500/20 hover:text-red-400"
              aria-label="Close vitals"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {!isMinimized && (
            <motion.div
              key="vitals-body"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {/* ── ECG Waveform ── */}
              <div className="relative h-24 overflow-hidden border-b border-[#00FF41]/10 bg-black/40 px-2">
                {/* Grid lines */}
                <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
                  <defs>
                    <pattern id="ecg-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,255,65,0.06)" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#ecg-grid)" />
                </svg>

                {/* ECG trace */}
                <svg
                  viewBox="0 0 600 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 h-full w-full"
                  aria-hidden="true"
                >
                  {readings.status === 'flatline' ? (
                    <motion.path
                      d={FLATLINE_PATH}
                      fill="none"
                      stroke="#FF3B30"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  ) : readings.status === 'defib' ? (
                    <>
                      <motion.path
                        d={FLATLINE_PATH}
                        fill="none"
                        stroke="#00BFFF"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <motion.path
                        d={DEFIB_PATH}
                        fill="none"
                        stroke="#00BFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 1, 0, 1, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
                      />
                    </>
                  ) : (
                    <motion.path
                      d={FULL_ECG_PATH}
                      fill="none"
                      stroke={statusColor}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        filter: `drop-shadow(0 0 4px ${statusColor})`,
                      }}
                      initial={false}
                      animate={
                        isInView
                          ? { x: [0, -300] }
                          : { x: 0 }
                      }
                      transition={
                        isInView
                          ? {
                              x: {
                                duration: animDuration,
                                repeat: Infinity,
                                ease: 'linear',
                              },
                            }
                          : undefined
                      }
                    />
                  )}
                </svg>

                {/* BPM overlay */}
                <div className="absolute right-3 top-2 text-right">
                  <div
                    className="text-2xl font-bold tabular-nums"
                    style={{ color: statusColor, textShadow: `0 0 8px ${statusColor}` }}
                  >
                    {readings.heartRate}
                  </div>
                  <div className="text-[9px] tracking-wider" style={{ color: `${statusColor}99` }}>
                    BPM
                  </div>
                </div>
              </div>

              {/* ── Readings Grid ── */}
              <div className="grid grid-cols-2 gap-px bg-[#00FF41]/5">
                {/* Heart Rate */}
                <div className="bg-black/60 p-3">
                  <div className="mb-1 flex items-center gap-1.5">
                    <button
                      onClick={handleHeartClick}
                      className="text-red-400 transition-transform hover:scale-125 active:scale-95"
                      aria-label="Heart rate indicator — click rapidly for Easter egg"
                      title="Try clicking me rapidly..."
                    >
                      <Heart className="h-3 w-3" fill="currentColor" />
                    </button>
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500">
                      Heart Rate
                    </span>
                  </div>
                  <div className="text-sm tabular-nums" style={{ color: statusColor }}>
                    {readings.heartRate}<span className="text-[9px] text-neutral-500"> BPM</span>
                  </div>
                  <div className="text-[9px] text-neutral-600">
                    {readings.heartRate < 80 ? '(Normal)' : readings.heartRate < 130 ? '(Elevated)' : '(Tachycardic)'}
                  </div>
                </div>

                {/* Blood Pressure / Rendering */}
                <div className="bg-black/60 p-3">
                  <div className="mb-1 flex items-center gap-1.5">
                    <Activity className="h-3 w-3 text-blue-400" aria-hidden="true" />
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500">
                      BP / Render
                    </span>
                  </div>
                  <div className="text-sm tabular-nums" style={{ color: statusColor }}>
                    {readings.systolic}/{readings.diastolic}
                  </div>
                  <div className="text-[9px] text-neutral-600">
                    {readings.systolic <= 130 ? 'Optimal Rendering' : 'High Frame Load'}
                  </div>
                </div>

                {/* Rhythm */}
                <div className="col-span-2 bg-black/60 px-3 py-2.5">
                  <div className="mb-1 flex items-center gap-1.5">
                    <Zap className="h-3 w-3 text-yellow-400" aria-hidden="true" />
                    <span className="text-[9px] uppercase tracking-widest text-neutral-500">
                      Rhythm Analysis
                    </span>
                  </div>
                  <div
                    className="text-xs font-semibold"
                    style={{ color: statusColor }}
                  >
                    {getStatusLabel(readings.status)}
                  </div>
                </div>
              </div>

              {/* ── Footer bar ── */}
              <div className="flex items-center justify-between border-t border-[#00FF41]/10 px-3 py-2">
                <span className="text-[8px] tracking-widest text-neutral-600">
                  PORTFOLIO-OS CARDIO v1.0.3
                </span>
                <span
                  className="text-[8px] tabular-nums text-neutral-600"
                  style={{
                    animation: readings.status === 'normal' ? 'ecg-blink 2s ease-in-out infinite' : undefined,
                  }}
                >
                  {readings.status === 'flatline'
                    ? 'NO SIGNAL'
                    : readings.status === 'defib'
                      ? 'CHARGING 200J'
                      : 'MONITORING'}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </AnimatePresence>
  );
}
