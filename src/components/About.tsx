'use client';

import { motion } from 'framer-motion';
import { GraduationCap, Target } from 'lucide-react';
import Terminal from './Terminal';

export default function About() {
  return (
    <section id="about" className="relative py-24">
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
            About Me
          </p>
          <h2 className="text-4xl font-bold gradient-text sm:text-5xl">
            Who Am I?
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Interactive Terminal */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
          >
            <Terminal />
          </motion.div>

          {/* Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Education Card */}
            <div className="noise relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-xl transition-all hover:border-slate-300 hover:bg-white/90 dark:border-white/6 dark:bg-white/2 dark:hover:border-white/12 dark:hover:bg-white/4">
              <div className="relative z-10 mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-cyan-500/20 to-blue-500/20 ring-1 ring-white/6">
                  <GraduationCap
                    className="h-6 w-6 text-cyan-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Education</h3>
                  <p className="text-sm text-slate-500 dark:text-neutral-500">Currently Studying</p>
                </div>
              </div>
              <p className="relative z-10 leading-relaxed text-slate-600 dark:text-neutral-400">
                3rd Year{' '}
                <span className="font-medium text-teal-600 dark:text-cyan-400">
                  Information Systems Engineering
                </span>{' '}
                student at{' '}
                <span className="font-medium text-blue-600 dark:text-blue-400">
                  Erbil Technical Engineering College
                </span>
                . Focused on building practical skills in software development
                and IT infrastructure.
              </p>
            </div>

            {/* Mission Card */}
            <div className="noise relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-6 backdrop-blur-xl transition-all hover:border-slate-300 hover:bg-white/90 dark:border-white/6 dark:bg-white/2 dark:hover:border-white/12 dark:hover:bg-white/4">
              <div className="relative z-10 mb-4 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-emerald-500/20 to-cyan-500/20 ring-1 ring-white/6">
                  <Target
                    className="h-6 w-6 text-emerald-400"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">My Mission</h3>
                  <p className="text-sm text-slate-500 dark:text-neutral-500">What Drives Me</p>
                </div>
              </div>
              <p className="relative z-10 leading-relaxed text-slate-600 dark:text-neutral-400">
                Bridging the gap between{' '}
                <span className="font-medium text-emerald-600 dark:text-emerald-400">
                  theory and practice
                </span>
                . I believe in learning by doing, constantly exploring new
                technologies, and solving real-world problems through code.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
