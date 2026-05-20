'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { projects, siteConfig } from '@/data/portfolio';
import { GithubIcon } from './icons';
import ProjectCard from './ProjectCard';
import { useHackerMode } from './HackerModeContext';

/* ═══════════════════════════════════════════════
   Projects Section — Featured Projects Grid
   ═══════════════════════════════════════════════ */

export default function Projects() {
  const { isHackerMode } = useHackerMode();
  const visibleProjects = isHackerMode
    ? projects
    : projects.filter((p) => !p.hidden);

  return (
    <section id="projects" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-teal-600 dark:text-cyan-400">
            Portfolio
          </p>
          <h2 className="text-4xl font-bold gradient-text sm:text-5xl">
            Featured Projects
          </h2>
        </motion.div>

        {/* Project Grid */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <a
            href={siteConfig.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-100 px-6 py-3 font-medium text-slate-500 transition-all hover:bg-slate-200 hover:text-teal-600 dark:border-white/6 dark:bg-white/3 dark:text-neutral-400 dark:hover:bg-white/6 dark:hover:text-cyan-400"
            aria-label="View all projects on GitHub"
          >
            <GithubIcon className="h-5 w-5" />
            <span>View all projects on GitHub</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
