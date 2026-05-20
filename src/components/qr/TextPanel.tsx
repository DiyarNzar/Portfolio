import { inputClass } from './types';

/* ═══════════════════════════════════════════════
   Text Tab Panel
   ═══════════════════════════════════════════════ */

interface TextPanelProps {
  text: string;
  setText: (v: string) => void;
}

export default function TextPanel({ text, setText }: TextPanelProps) {
  return (
    <div role="tabpanel" id="tabpanel-text" aria-labelledby="tab-text" className="space-y-4">
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
        Your Text
      </label>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Enter any text, message, or note..."
        className={`${inputClass} resize-none`}
        aria-label="Text input"
      />
    </div>
  );
}
