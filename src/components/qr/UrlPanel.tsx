import { inputClass } from './types';

/* ═══════════════════════════════════════════════
   URL Tab Panel
   ═══════════════════════════════════════════════ */

interface UrlPanelProps {
  url: string;
  setUrl: (v: string) => void;
}

export default function UrlPanel({ url, setUrl }: UrlPanelProps) {
  return (
    <div role="tabpanel" id="tabpanel-url" aria-labelledby="tab-url" className="space-y-4">
      <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300">
        Website URL
      </label>
      <div className="flex">
        <span className="inline-flex items-center rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 px-4 font-mono text-sm text-slate-500 dark:border-white/6 dark:bg-white/4 dark:text-neutral-400">
          https://
        </span>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="github.com/DiyarNzar"
          className={`${inputClass} rounded-l-none`}
          aria-label="URL input"
        />
      </div>
    </div>
  );
}
