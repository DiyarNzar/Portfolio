'use client';

import { motion } from 'framer-motion';
import {
  ExternalLink,
  PlayCircle,
  CheckSquare,
  QrCode,
  Wrench,
  BookOpen,
  Calculator,
  LayoutDashboard,
  Shield,
} from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { GithubIcon } from './icons';

/* ── Icon Map ── */

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  CheckSquare,
  QrCode,
  Wrench,
  BookOpen,
  Calculator,
  LayoutDashboard,
  Shield,
};

function ProjectIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name];
  return Icon ? <Icon className={className} aria-hidden="true" /> : null;
}

/* ── Tag Color Map ── */

const tagColors: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  orange: {
    bg: 'bg-orange-500/10',
    text: 'text-orange-400',
    border: 'border-orange-500/20',
  },
  purple: {
    bg: 'bg-purple-500/10',
    text: 'text-purple-400',
    border: 'border-purple-500/20',
  },
  cyan: {
    bg: 'bg-cyan-500/10',
    text: 'text-cyan-400',
    border: 'border-cyan-500/20',
  },
  blue: {
    bg: 'bg-blue-500/10',
    text: 'text-blue-400',
    border: 'border-blue-500/20',
  },
  sky: {
    bg: 'bg-sky-500/10',
    text: 'text-sky-400',
    border: 'border-sky-500/20',
  },
  slate: {
    bg: 'bg-neutral-500/10',
    text: 'text-neutral-300',
    border: 'border-neutral-500/20',
  },
  violet: {
    bg: 'bg-violet-500/10',
    text: 'text-violet-400',
    border: 'border-violet-500/20',
  },
  amber: {
    bg: 'bg-amber-500/10',
    text: 'text-amber-400',
    border: 'border-amber-500/20',
  },
  emerald: {
    bg: 'bg-emerald-500/10',
    text: 'text-emerald-400',
    border: 'border-emerald-500/20',
  },
  teal: {
    bg: 'bg-teal-500/10',
    text: 'text-teal-400',
    border: 'border-teal-500/20',
  },
  pink: {
    bg: 'bg-pink-500/10',
    text: 'text-pink-400',
    border: 'border-pink-500/20',
  },
  rose: {
    bg: 'bg-rose-500/10',
    text: 'text-rose-400',
    border: 'border-rose-500/20',
  },
};

/* ── Second Badge Color Map ── */

const badgeColors: Record<string, string> = {
  emerald:
    'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  rose: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  cyan: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  violet:
    'bg-violet-500/10 text-violet-400 border-violet-500/20',
};



/* ═══════════════════════════════════════════════
   ProjectCard — Main Component
   ═══════════════════════════════════════════════ */

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-xl transition-all duration-500 hover:border-slate-300 hover:bg-white/90 dark:border-white/6 dark:bg-white/2 dark:hover:border-white/12 dark:hover:bg-white/4"
    >
      {/* Noise overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.015]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='1'/%3E%3C/svg%3E")`,
        }}
        aria-hidden="true"
      />

      {/* ── Header / Code Preview ── */}
      <div
        className={`relative h-56 overflow-hidden bg-linear-to-br ${project.gradient}`}
      >
        {/* Decorative code lines */}
        <div className="absolute inset-0 p-6 opacity-20" aria-hidden="true">
          <pre className="font-mono text-xs leading-relaxed text-white/60">
            {project.codePreview.map((line, i) => (
              <div key={i}>{line || '\u00A0'}</div>
            ))}
          </pre>
        </div>

        {/* Central Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/8 ring-1 ring-white/10 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110">
            <ProjectIcon
              name={project.icon}
              className="h-10 w-10 text-white/80"
            />
          </div>
        </div>

        {/* Primary Badge */}
        <div className="absolute right-4 top-4">
          <span
            className={`rounded-full bg-linear-to-r ${project.badgeGradient} px-3 py-1 text-xs font-bold text-white`}
          >
            {project.badge}
          </span>
        </div>

        {/* Secondary Badge */}
        {project.secondBadge && (
          <div className="absolute left-4 top-4">
            <span
              className={`rounded-full border px-3 py-1 text-xs font-bold ${
                badgeColors[project.secondBadge.color] || badgeColors.cyan
              }`}
            >
              {project.secondBadge.label}
            </span>
          </div>
        )}
      </div>

      {/* ── Content ── */}
      <div className="relative z-10 p-7">
        <h3 className="mb-1 text-xl font-bold text-slate-900 transition-colors group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-400">
          {project.title}
        </h3>
        <p className="mb-4 text-xs text-slate-500 dark:text-neutral-500">{project.subtitle}</p>

        <p className="mb-6 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="mb-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => {
            const colors = tagColors[tag.color] || tagColors.slate;
            return (
              <span
                key={tag.label}
                className={`rounded-full border px-3 py-1 text-xs font-semibold ${colors.bg} ${colors.text} ${colors.border}`}
              >
                {tag.label}
              </span>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2.5 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-900 ring-1 ring-slate-200 transition-all hover:bg-slate-200 hover:ring-slate-300 dark:bg-white/5 dark:text-white dark:ring-white/8 dark:hover:bg-white/8 dark:hover:ring-white/15"
            aria-label={`View ${project.title} source code on GitHub`}
          >
            <GithubIcon className="h-4.5 w-4.5" />
            <span>Source Code</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-40 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
          </a>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:from-cyan-400 hover:to-blue-400 hover:shadow-lg hover:shadow-cyan-500/25"
              aria-label={`View ${project.title} live demo`}
            >
              <PlayCircle className="h-4.5 w-4.5" />
              <span>Live Demo</span>
            </a>
          )}

          {project.comingSoon && (
            <span
              className="inline-flex cursor-not-allowed items-center gap-2.5 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-400 opacity-60 dark:border-white/6 dark:text-neutral-500"
              aria-disabled="true"
            >
              <PlayCircle className="h-4.5 w-4.5" />
              <span>Coming Soon</span>
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}
