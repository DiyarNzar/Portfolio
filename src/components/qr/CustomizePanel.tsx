import { Palette } from 'lucide-react';
import { type ECLevel, ecLevels } from './types';

/* ═══════════════════════════════════════════════
   Customization Panel
   ═══════════════════════════════════════════════ */

interface CustomizePanelProps {
  fgColor: string;
  setFgColor: (v: string) => void;
  bgColor: string;
  setBgColor: (v: string) => void;
  size: number;
  setSize: (v: number) => void;
  ecLevel: ECLevel;
  setEcLevel: (v: ECLevel) => void;
}

export default function CustomizePanel({
  fgColor, setFgColor,
  bgColor, setBgColor,
  size, setSize,
  ecLevel, setEcLevel,
}: CustomizePanelProps) {
  return (
    <div className="mt-8 border-t border-slate-200 pt-8 dark:border-white/6">
      <h4 className="mb-5 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
        <Palette className="h-5 w-5 text-violet-600 dark:text-violet-400" aria-hidden="true" />{' '}
        Customize
      </h4>

      <div className="mb-4 grid grid-cols-2 gap-4">
        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-neutral-400">
            Foreground
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={fgColor}
              onChange={(e) => setFgColor(e.target.value)}
              className="h-10 w-10 cursor-pointer rounded-lg border-2 border-slate-200 bg-transparent dark:border-white/6"
              aria-label="Foreground color"
            />
            <span className="font-mono text-sm text-slate-500 dark:text-neutral-400">
              {fgColor}
            </span>
          </div>
        </div>
        <div>
          <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-neutral-400">
            Background
          </label>
          <div className="flex items-center gap-3">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
              className="h-10 w-10 cursor-pointer rounded-lg border-2 border-slate-200 bg-transparent dark:border-white/6"
              aria-label="Background color"
            />
            <span className="font-mono text-sm text-slate-500 dark:text-neutral-400">
              {bgColor}
            </span>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-neutral-400">
          Size: {size}px
        </label>
        <input
          type="range"
          min={128}
          max={512}
          step={16}
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          className="w-full accent-violet-500"
          aria-label="QR code size"
        />
      </div>

      <div>
        <label className="mb-2 block text-xs font-medium text-slate-500 dark:text-neutral-400">
          Error Correction
        </label>
        <div className="flex flex-wrap gap-2">
          {ecLevels.map((ec) => (
            <button
              key={ec.level}
              onClick={() => setEcLevel(ec.level)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                ecLevel === ec.level
                  ? 'border border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400'
                  : 'bg-slate-100 text-slate-500 hover:text-slate-900 dark:bg-white/3 dark:text-neutral-400 dark:hover:text-white'
              }`}
              aria-label={`Error correction level ${ec.label}`}
            >
              {ec.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
