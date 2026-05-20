export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-50 dark:bg-[#050505]">
      {/* Outer ring */}
      <div className="relative flex flex-col items-center gap-6">
        {/* Spinner */}
        <div className="relative h-16 w-16">
          <div
            className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-teal-500 dark:border-t-cyan-400"
            style={{ animationDuration: '0.8s' }}
          />
          <div
            className="absolute inset-1 animate-spin rounded-full border-2 border-transparent border-b-blue-500 dark:border-b-blue-400"
            style={{ animationDuration: '1.2s', animationDirection: 'reverse' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="h-2 w-2 animate-pulse rounded-full bg-teal-500 dark:bg-cyan-400" />
          </div>
        </div>

        {/* Terminal text */}
        <div className="flex items-center gap-1 font-mono text-xs tracking-wider">
          <span className="text-teal-600 dark:text-cyan-400">{'>'}</span>
          <span className="animate-pulse text-slate-500 dark:text-neutral-500">
            INITIALIZING_SYSTEM
          </span>
          <span className="inline-block w-4 animate-pulse text-teal-600 dark:text-cyan-400">
            ...
          </span>
        </div>
      </div>
    </div>
  );
}
