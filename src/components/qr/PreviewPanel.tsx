import { QRCodeCanvas } from 'qrcode.react';
import { QrCode, Download, Copy, ShieldCheck } from 'lucide-react';
import type { ECLevel } from './types';

/* ═══════════════════════════════════════════════
   Preview Panel
   ═══════════════════════════════════════════════ */

interface PreviewPanelProps {
  qrData: string;
  size: number;
  fgColor: string;
  bgColor: string;
  ecLevel: ECLevel;
  canvasWrapperRef: React.RefObject<HTMLDivElement | null>;
  onDownload: () => void;
  onCopy: () => void;
  copied: boolean;
}

export default function PreviewPanel({
  qrData,
  size, fgColor, bgColor, ecLevel,
  canvasWrapperRef,
  onDownload, onCopy, copied,
}: PreviewPanelProps) {
  return (
    <div className="flex flex-col items-center gap-6">
      <div className="noise relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-10 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
        <div className="relative z-10 flex flex-col items-center">
          <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
            <QrCode
              className="h-6 w-6 text-violet-600 dark:text-violet-400"
              aria-hidden="true"
            />{' '}
            Preview
          </h3>

          <div
            ref={canvasWrapperRef}
            className="flex min-h-[200px] min-w-[200px] items-center justify-center rounded-2xl bg-white p-6"
          >
            {qrData ? (
              <QRCodeCanvas
                value={qrData}
                size={size}
                fgColor={fgColor}
                bgColor={bgColor}
                level={ecLevel}
              />
            ) : (
              <div className="py-8 text-center">
                <QrCode className="mx-auto mb-3 h-16 w-16 text-neutral-300" />
                <p className="text-sm font-medium text-neutral-400">
                  Enter data to generate
                </p>
              </div>
            )}
          </div>

          {qrData && (
            <div className="mt-4 w-full rounded-xl bg-slate-50 px-4 py-3 ring-1 ring-slate-200 dark:bg-white/3 dark:ring-white/4">
              <p className="mb-1 text-xs text-slate-400 dark:text-neutral-500">
                Encoded Data
              </p>
              <p className="break-all font-mono text-sm text-slate-700 dark:text-neutral-300">
                {qrData}
              </p>
            </div>
          )}

          <div className="mt-6 flex w-full flex-wrap justify-center gap-3">
            <button
              onClick={onDownload}
              disabled={!qrData}
              className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-violet-500 to-indigo-500 px-6 py-3 font-semibold text-white transition-all hover:from-violet-400 hover:to-indigo-400 hover:shadow-lg hover:shadow-violet-500/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Download className="h-4 w-4" /> Download PNG
            </button>
            <button
              onClick={onCopy}
              disabled={!qrData}
              className={`inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-6 py-3 font-semibold transition-all hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6 ${
                copied ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-700 dark:text-neutral-300'
              }`}
            >
              <Copy className="h-4 w-4" />
              {copied ? 'Copied!' : 'Copy Data'}
            </button>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="w-full rounded-2xl border border-slate-200 bg-white/80 px-6 py-4 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          <div>
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              100% Client-Side
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-neutral-400">
              All QR codes are generated locally in your browser. No
              data is sent to any server.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
