import { prisma } from '@/lib/prisma';
import { FolderKanban, Clock, Cpu, Mail } from 'lucide-react';

export default async function AdminDashboardPage() {
  const [projectCount, timelineCount, skillCount, messageCount, unreadCount] =
    await Promise.all([
      prisma.project.count(),
      prisma.timelineEvent.count(),
      prisma.skill.count(),
      prisma.message.count(),
      prisma.message.count({ where: { read: false } }),
    ]);

  const stats = [
    { label: 'Projects', value: projectCount, icon: FolderKanban, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { label: 'Timeline Events', value: timelineCount, icon: Clock, color: 'text-violet-400', bg: 'bg-violet-500/10' },
    { label: 'Skills', value: skillCount, icon: Cpu, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { label: 'Messages', value: messageCount, icon: Mail, color: 'text-amber-400', bg: 'bg-amber-500/10', badge: unreadCount > 0 ? `${unreadCount} unread` : undefined },
  ];

  return (
    <div>
      <h1 className="mb-8 text-3xl font-bold text-white">Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-2xl border border-white/6 bg-white/2 p-6 backdrop-blur-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
              </div>
              {stat.badge && (
                <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-400">
                  {stat.badge}
                </span>
              )}
            </div>
            <div className="text-3xl font-bold text-white">{stat.value}</div>
            <p className="mt-1 text-sm text-neutral-500">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-white/6 bg-white/2 p-6 backdrop-blur-xl">
        <h2 className="mb-4 text-lg font-semibold text-white">Quick Start</h2>
        <div className="space-y-3 text-sm text-neutral-400">
          <p>Welcome to your portfolio CMS. Use the sidebar to manage your content:</p>
          <ul className="list-inside list-disc space-y-2">
            <li><strong className="text-white">Projects</strong> — Add, edit, or remove portfolio projects</li>
            <li><strong className="text-white">Timeline</strong> — Manage your career/education timeline</li>
            <li><strong className="text-white">Skills</strong> — Update your skills and proficiency levels</li>
            <li><strong className="text-white">Messages</strong> — View contact form submissions</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
