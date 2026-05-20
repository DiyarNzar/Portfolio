import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import AdminSidebar from './_components/AdminSidebar';
import { Toaster } from 'sonner';

export const metadata = { title: 'Admin Dashboard' };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  const adminEmail = process.env.ADMIN_EMAIL;

  if (
    !session?.user?.email ||
    !adminEmail ||
    session.user.email.toLowerCase() !== adminEmail.toLowerCase()
  ) {
    redirect('/admin/login');
  }

  return (
    <div className="flex h-screen bg-[#050505] text-neutral-300">
      <AdminSidebar user={session.user} />
      <main className="flex-1 overflow-y-auto p-6 lg:p-8">
        {children}
      </main>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15,15,15,0.9)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e5e5e5',
            backdropFilter: 'blur(12px)',
          },
        }}
      />
    </div>
  );
}
