import { auth, signIn } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { Github } from 'lucide-react';

export const metadata = { title: 'Admin Login' };

export default async function AdminLoginPage() {
  const session = await auth();
  if (session?.user) redirect('/admin');

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] p-4">
      <div className="w-full max-w-sm rounded-2xl border border-white/6 bg-white/2 p-8 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold gradient-text">Admin Login</h1>
          <p className="mt-2 text-sm text-neutral-500">
            Sign in with your GitHub account to access the dashboard.
          </p>
        </div>

        <form
          action={async () => {
            'use server';
            await signIn('github', { redirectTo: '/admin' });
          }}
        >
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-white/6 px-4 py-3 text-sm font-semibold text-white ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-white/20"
          >
            <Github className="h-5 w-5" />
            Continue with GitHub
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-neutral-600">
          Only authorized administrators can access this panel.
        </p>
      </div>
    </div>
  );
}
