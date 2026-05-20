'use client';

import { useCallback, type MouseEvent } from 'react';

import { motion } from 'framer-motion';
import {
  Shield,
  Wifi,
  Code2,
  BrainCircuit,
  Wrench,
  Database,
  Sparkles,
  Blocks,
  Workflow,
  HardDrive,
  Globe,
  TreePine,
  Smile,
  Terminal as TerminalIcon,
  type LucideIcon,
} from 'lucide-react';
import { useHackerMode } from './HackerModeContext';
import {
  securitySkills,
  coreStackSkills,
  aiAgentSkills,
  tools,
} from '@/data/portfolio';

/* ── Icon Lookup ── */

const iconMap: Record<string, LucideIcon> = {
  Shield,
  Wifi,
  Code2,
  BrainCircuit,
  Database,
  Sparkles,
  Blocks,
  Workflow,
  HardDrive,
  Globe,
  TreePine,
  Smile,
  Terminal: TerminalIcon,
  Wrench,
};

/* ── Animation Variants ── */

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const cardVariant = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] as const },
  },
};

/* ── Sub-components ── */

function SkillDots({ level, max = 4 }: { level: number; max?: number }) {
  return (
    <div className="flex gap-1.5" aria-label={`Skill level ${level} out of ${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const filled = i < Math.floor(level);
        const half = !filled && i < level;
        return (
          <span
            key={i}
            className={`h-2 w-2 rounded-full transition-colors ${
              filled
                ? 'bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.4)]'
                : half
                  ? 'bg-cyan-400/50'
                  : 'bg-white/10'
            }`}
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
}

const tile =
  'noise gravity-node relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 backdrop-blur-xl p-7 transition-all duration-500 hover:bg-white/90 dark:border-white/6 dark:bg-white/[0.02] dark:hover:bg-white/[0.04] group';

/* ── Skill row component ── */
function SkillRow({
  icon,
  emoji,
  iconColor,
  name,
  detail,
  level,
}: {
  icon?: LucideIcon;
  emoji?: string;
  iconColor?: string;
  name: string;
  detail: string;
  level: number;
}) {
  const Icon = icon;
  return (
    <div className="flex items-center justify-between rounded-xl bg-slate-50 p-3.5 ring-1 ring-slate-200 transition-colors hover:bg-slate-100 dark:bg-white/[0.03] dark:ring-white/[0.04] dark:hover:bg-white/[0.06]">
      <div className="flex items-center gap-3">
        {Icon ? (
          <Icon
            className={`h-5 w-5 shrink-0 ${iconColor ?? 'text-neutral-400'}`}
            aria-hidden="true"
          />
        ) : emoji ? (
          <span className="text-lg leading-none" aria-hidden="true">
            {emoji}
          </span>
        ) : null}
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-900 dark:text-white">{name}</p>
          <p className="text-[11px] text-slate-500 dark:text-gray-400">{detail}</p>
        </div>
      </div>
      <SkillDots level={level} />
    </div>
  );
}

/* ═══════════════════════════════════════════════
   BentoSkills — 4-Card Bento Grid
   ═══════════════════════════════════════════════ */

export default function BentoSkills() {
  const { isHackerMode } = useHackerMode();

  /* Track mouse position on cards for radial glow effect */
  const handleMouseMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <section id="skills" className="relative py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-600 dark:text-cyan-400">
            Experience &amp; Skills
          </p>
          <h2 className="text-4xl font-bold leading-snug sm:text-5xl">
            <span className="gradient-text">What I Bring</span>
          </h2>
        </motion.div>

        {/* ── Bento Grid ── */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5"
        >
          {/* ━━━ Card 1: Security ━━━ */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleMouseMove}
            className={`${tile} hover:border-red-500/20${isHackerMode ? ' hacker-security-pulse' : ''}`}
          >
            <div className="relative z-10">
              {/* Header */}
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-red-500/10 ring-1 ring-red-500/20">
                  <Shield className="h-5 w-5 text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Security</h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    Offensive &amp; Defensive
                  </p>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-2.5">
                {securitySkills.map((skill) => {
                  const Icon = skill.iconName ? iconMap[skill.iconName] : undefined;
                  return (
                    <SkillRow
                      key={skill.name}
                      icon={Icon}
                      iconColor={skill.color}
                      name={skill.name}
                      detail={skill.detail}
                      level={skill.level}
                    />
                  );
                })}
              </div>
            </div>

            {/* Hover glow */}
            <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(239,68,68,0.06), transparent 60%)',
              }}
              aria-hidden="true"
            />
          </motion.div>

          {/* ━━━ Card 2: Core Stack ━━━ */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleMouseMove}
            className={`${tile} hover:border-cyan-500/20`}
          >
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 ring-1 ring-cyan-500/20">
                  <Code2 className="h-5 w-5 text-cyan-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Core Stack</h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    Languages &amp; Frameworks
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {coreStackSkills.map((skill) => (
                  <SkillRow
                    key={skill.name}
                    emoji={skill.emoji}
                    name={skill.name}
                    detail={skill.detail}
                    level={skill.level}
                  />
                ))}
              </div>
            </div>

            <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(34,211,238,0.06), transparent 60%)',
              }}
              aria-hidden="true"
            />
          </motion.div>

          {/* ━━━ Card 3: AI Agent Developer ━━━ */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleMouseMove}
            className={`${tile} hover:border-violet-500/20`}
          >
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 ring-1 ring-violet-500/20">
                  <BrainCircuit className="h-5 w-5 text-violet-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    AI Agent Developer
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-gray-400">
                    LLMs &amp; Agentic Systems
                  </p>
                </div>
              </div>

              <div className="space-y-2.5">
                {aiAgentSkills.map((skill) => {
                  const Icon = skill.iconName ? iconMap[skill.iconName] : undefined;
                  return (
                    <SkillRow
                      key={skill.name}
                      icon={Icon}
                      iconColor={skill.color}
                      name={skill.name}
                      detail={skill.detail}
                      level={skill.level}
                    />
                  );
                })}
              </div>
            </div>

            <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139,92,246,0.06), transparent 60%)',
              }}
              aria-hidden="true"
            />
          </motion.div>

          {/* ━━━ Card 4: Tools & Technologies ━━━ */}
          <motion.div
            variants={cardVariant}
            onMouseMove={handleMouseMove}
            className={`${tile} hover:border-purple-500/20`}
          >
            <div className="relative z-10">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-500/10 ring-1 ring-purple-500/20">
                  <Wrench className="h-5 w-5 text-purple-400" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Tools &amp; Technologies
                  </h3>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {tools.map((tool) => {
                  const Icon = iconMap[tool.iconName];
                  return (
                    <div
                      key={tool.name}
                      className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 transition-all duration-300 hover:border-slate-300 hover:bg-slate-100 dark:border-white/[0.06] dark:bg-white/[0.03] dark:hover:border-white/15 dark:hover:bg-white/[0.06]"
                    >
                      {Icon && (
                        <Icon
                          className={`h-3.5 w-3.5 ${tool.color}`}
                          aria-hidden="true"
                        />
                      )}
                      <span className="text-sm font-medium text-slate-700 dark:text-neutral-300">
                        {tool.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  'radial-gradient(400px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(168,85,247,0.06), transparent 60%)',
              }}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
