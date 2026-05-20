'use client';

import { motion } from 'framer-motion';
import { icons } from 'lucide-react';
import { timelineEvents } from '@/data/portfolio';

/* ── Color Map (safe static Tailwind classes) ── */

const colorMap: Record<
  string,
  { dot: string; ring: string; badge: string; badgeText: string }
> = {
  orange: {
    dot: 'bg-orange-400',
    ring: 'ring-orange-400/20',
    badge: 'bg-orange-500/10',
    badgeText: 'text-orange-400',
  },
  emerald: {
    dot: 'bg-emerald-400',
    ring: 'ring-emerald-400/20',
    badge: 'bg-emerald-500/10',
    badgeText: 'text-emerald-400',
  },
  cyan: {
    dot: 'bg-cyan-400',
    ring: 'ring-cyan-400/20',
    badge: 'bg-cyan-500/10',
    badgeText: 'text-cyan-400',
  },
  violet: {
    dot: 'bg-violet-400',
    ring: 'ring-violet-400/20',
    badge: 'bg-violet-500/10',
    badgeText: 'text-violet-400',
  },
};

/* ═══════════════════════════════════════════════
   Timeline — Career & Education Journey
   ═══════════════════════════════════════════════ */

export default function Timeline() {
  return (
    <section id="timeline" className="relative py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative z-20 mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-600 dark:text-cyan-400">
            Journey
          </p>
          <h2 className="text-4xl font-bold gradient-text sm:text-5xl">
            My Timeline
          </h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-4 top-0 bottom-0 z-10 w-px bg-linear-to-b from-cyan-500/50 via-blue-500/30 to-violet-500/50 md:left-1/2"
            aria-hidden="true"
          />

          {timelineEvents.map((event, i) => {
            const colors = colorMap[event.color] || colorMap.cyan;
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative mb-12 flex flex-col last:mb-0 md:flex-row md:justify-between"
              >
                {isLeft ? (
                  <>
                    <div className="relative z-0 pl-12 md:w-5/12 md:pl-0 md:pr-12">
                      <TimelineCard event={event} colors={colors} isLeft={true} />
                    </div>
                    <TimelineDot colors={colors} isCurrent={event.isCurrent} />
                    <div className="hidden md:block md:w-5/12 md:pl-12" />
                  </>
                ) : (
                  <>
                    <div className="hidden md:block md:w-5/12 md:pr-12" />
                    <TimelineDot colors={colors} isCurrent={event.isCurrent} />
                    <div className="relative z-0 pl-12 md:w-5/12 md:pl-12">
                      <TimelineCard event={event} colors={colors} isLeft={false} />
                    </div>
                  </>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ── Sub-components ── */

function TimelineCard({
  event,
  colors,
  isLeft,
}: {
  event: (typeof timelineEvents)[0];
  colors: (typeof colorMap)['cyan'];
  isLeft?: boolean;
}) {
  const Icon = event.iconName ? icons[event.iconName as keyof typeof icons] : null;

  return (
    <div
      className={`noise relative overflow-hidden rounded-2xl border bg-white/80 p-6 backdrop-blur-xl transition-all hover:bg-white/90 dark:bg-white/2 dark:hover:bg-white/4 flex flex-col ${
        event.isCurrent
          ? 'border-cyan-500/30'
          : 'border-slate-200 hover:border-slate-300 dark:border-white/6 dark:hover:border-white/12'
      }`}
    >
      <div className={`relative z-10 mb-4 flex flex-wrap items-center gap-3 justify-start`}>
        <span
          className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${
            event.isCurrent
              ? 'bg-linear-to-r from-cyan-500 to-blue-500 text-white'
              : `${colors.badge} ${colors.badgeText}`
          }`}
        >
          {event.year}
        </span>
        {Icon && (
          <div className={`rounded-full p-1.5 ${colors.badge} ${colors.badgeText}`}>
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
      <h3 className="relative z-10 mb-1 text-lg font-bold text-slate-900 dark:text-white">
        {event.title}
      </h3>
      {event.company && (
        <p className="relative z-10 mb-3 text-sm font-medium text-cyan-600 dark:text-cyan-400">
          {event.company}
        </p>
      )}
      <p className="relative z-10 text-sm leading-relaxed text-slate-600 dark:text-neutral-400">
        {event.description}
      </p>
    </div>
  );
}

function TimelineDot({
  colors,
  isCurrent,
}: {
  colors: (typeof colorMap)['cyan'];
  isCurrent?: boolean;
}) {
  return (
    <div
      className="absolute left-4 top-6 z-20 -translate-x-1/2 md:left-1/2"
      aria-hidden="true"
    >
      <div
        className={`rounded-full ring-4 transition-all group-hover:ring-opacity-40 ${
          isCurrent
            ? 'h-5 w-5 animate-pulse bg-linear-to-r from-cyan-400 to-blue-500 ring-cyan-400/30'
            : `h-4 w-4 ${colors.dot} ${colors.ring}`
        }`}
      />
    </div>
  );
}
