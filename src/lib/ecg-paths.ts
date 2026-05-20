/* ════════════════════════════════════════════════
   ECG Path Data & Helpers — Extracted from SystemVitals
   Pure utility module, no React dependencies.
   ════════════════════════════════════════════════ */

/* ── Types ── */

export type VitalStatus = 'normal' | 'elevated' | 'critical' | 'flatline' | 'defib';

export interface VitalReadings {
  heartRate: number;
  systolic: number;
  diastolic: number;
  rhythm: string;
  status: VitalStatus;
}

/* ═══════════════════════════════════════════════
   ECG SVG Path — Realistic QRS complex
   P wave → QRS complex → T wave → baseline
   Viewbox: 0 0 600 100, baseline at y=50
   ═══════════════════════════════════════════════ */

// A single cardiac cycle drawn across x=0..300
const ECG_CYCLE = [
  'M 0 50',           // start at baseline
  'L 30 50',          // baseline lead-in
  'Q 40 50, 45 44',   // P wave up
  'Q 50 38, 55 44',   // P wave peak
  'Q 60 50, 68 50',   // P wave down, back to baseline
  'L 78 50',          // PR segment
  'L 82 48',          // small Q dip
  'L 86 12',          // R wave spike UP (QRS)
  'L 92 72',          // S wave dip DOWN (QRS)
  'L 98 50',          // back to baseline (end QRS)
  'L 120 50',         // ST segment
  'Q 135 50, 145 38', // T wave rise
  'Q 155 26, 165 38', // T wave peak
  'Q 175 50, 185 50', // T wave fall
  'L 300 50',         // baseline until next cycle
].join(' ');

// Build the full double-cycle path properly
function buildDoubleCyclePath(): string {
  const c1 = ECG_CYCLE;

  // Manually build second cycle offset by +300 on x
  const secondCycle = [
    'L 330 50',
    'Q 340 50, 345 44',
    'Q 350 38, 355 44',
    'Q 360 50, 368 50',
    'L 378 50',
    'L 382 48',
    'L 386 12',
    'L 392 72',
    'L 398 50',
    'L 420 50',
    'Q 435 50, 445 38',
    'Q 455 26, 465 38',
    'Q 475 50, 485 50',
    'L 600 50',
  ].join(' ');

  return c1 + ' ' + secondCycle;
}

/** Full double-cycle ECG SVG path (600-wide viewbox) */
export const FULL_ECG_PATH = buildDoubleCyclePath();

/** Flatline SVG path */
export const FLATLINE_PATH = 'M 0 50 L 600 50';

/** Defibrillation shock SVG path */
export const DEFIB_PATH = 'M 250 50 L 270 50 L 280 10 L 290 90 L 300 10 L 310 90 L 320 50 L 340 50';

/* ═══════════════════════════════════════════════
   Helpers
   ═══════════════════════════════════════════════ */

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function getStatusColor(status: VitalStatus): string {
  switch (status) {
    case 'normal':
      return '#00FF41';
    case 'elevated':
      return '#FFD700';
    case 'critical':
    case 'flatline':
      return '#FF3B30';
    case 'defib':
      return '#00BFFF';
  }
}

export function getStatusLabel(status: VitalStatus): string {
  switch (status) {
    case 'normal':
      return 'Normal Sinus Rhythm';
    case 'elevated':
      return 'Sinus Tachycardia';
    case 'critical':
      return '⚠ Myocardial Infarction Detected';
    case 'flatline':
      return '━━━ ASYSTOLE ━━━';
    case 'defib':
      return '⚡ DEFIBRILLATING…';
  }
}

/** Default/resting vital readings */
export const DEFAULT_READINGS: VitalReadings = {
  heartRate: 72,
  systolic: 120,
  diastolic: 80,
  rhythm: 'Normal Sinus Rhythm',
  status: 'normal',
};
