// ════════════════════════════════════════════════
// QR Tool — Shared Types, Constants & Styles
// ════════════════════════════════════════════════

import { Link, Type, Wifi, User } from 'lucide-react';

/* ── Types ── */

export type TabType = 'url' | 'text' | 'wifi' | 'vcard';
export type ECLevel = 'L' | 'M' | 'Q' | 'H';

/* ── Tab Definitions ── */

export const tabs: { id: TabType; label: string; icon: typeof Link }[] = [
  { id: 'url', label: 'URL', icon: Link },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'wifi', label: 'WiFi', icon: Wifi },
  { id: 'vcard', label: 'vCard', icon: User },
];

/* ── Error Correction Levels ── */

export const ecLevels: { level: ECLevel; label: string }[] = [
  { level: 'L', label: 'L (7%)' },
  { level: 'M', label: 'M (15%)' },
  { level: 'Q', label: 'Q (25%)' },
  { level: 'H', label: 'H (30%)' },
];

/* ── Shared Input Class ── */

export const inputClass =
  'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 transition-all focus:border-violet-500/50 focus:outline-none focus:ring-1 focus:ring-violet-500/30 dark:border-white/6 dark:bg-white/3 dark:text-white dark:placeholder-neutral-500';
