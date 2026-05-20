import Link from 'next/link';

/* ═══════════════════════════════════════════════
   Custom 404 — Terminal-Themed Not Found Page
   ═══════════════════════════════════════════════ */

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/6 bg-black/80 backdrop-blur-xl">
        {/* Terminal header */}
        <div className="flex items-center gap-2 border-b border-white/6 bg-white/2 px-4 py-3">
          <div className="flex gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-red-500" />
            <span className="h-3 w-3 rounded-full bg-yellow-500" />
            <span className="h-3 w-3 rounded-full bg-green-500" />
          </div>
          <span className="ml-2 font-mono text-sm text-neutral-500">
            diyar@portfolio:~
          </span>
        </div>

        {/* Terminal body */}
        <div className="space-y-2 p-6 font-mono text-sm">
          <p className="text-neutral-500">$ cd /requested-page</p>
          <p className="text-red-400">
            bash: cd: /requested-page: No such file or directory
          </p>
          <p className="text-neutral-500">$ find / -name &quot;page&quot; -type f</p>
          <p className="text-neutral-400">find: nothing found</p>
          <div className="pt-4" />

          <div className="rounded-xl border border-white/6 bg-white/2 p-5">
            <p className="mb-1 text-6xl font-black text-white">
              4<span className="text-cyan-400">0</span>4
            </p>
            <p className="text-neutral-400">
              The page you&apos;re looking for doesn&apos;t exist or has been moved.
            </p>
          </div>

          <div className="pt-4" />
          <p className="text-neutral-500">$ echo &quot;Let&apos;s go home&quot;</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-6 py-3 font-sans text-sm font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-400 hover:shadow-lg hover:shadow-cyan-500/25"
          >
            ← Back to Portfolio
          </Link>
          <p className="mt-2 text-[10px] text-neutral-600">
            Hint: try the terminal in the About section for more commands
          </p>
        </div>
      </div>
    </div>
  );
}
