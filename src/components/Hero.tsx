'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  FileDown,
  FileText,
  Send,
  MapPin,
  ChevronDown,
} from 'lucide-react';
import Image from 'next/image';
import InitialsAvatar from './InitialsAvatar';
import { siteConfig } from '@/data/portfolio';
import { useHackerMode } from './HackerModeContext';

const hackerRoles = ['Root User', 'Penetration Tester', 'System Administrator', 'Ethical Hacker'] as const;

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);
  const { isHackerMode } = useHackerMode();

  const roles = isHackerMode ? hackerRoles : siteConfig.roles;

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center pt-16"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:gap-16">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="order-2 flex-1 text-center lg:order-1 lg:text-left"
          >
            {/* Status Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-100 px-4 py-2 backdrop-blur-sm dark:border-white/6 dark:bg-white/3">
              <span
                className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-400"
                aria-hidden="true"
              />
              <span className="text-sm text-slate-600 dark:text-neutral-400">
                Open to Opportunities
              </span>
            </div>

            <h1 className={`mb-6 text-5xl font-black tracking-tight text-slate-900 dark:text-white sm:text-6xl md:text-7xl lg:text-8xl${isHackerMode ? ' hacker-glitch' : ''}`}>
              <span className="block">Hi, I&apos;m</span>
              <span className="bg-gradient-to-r from-blue-700 to-purple-700 bg-clip-text text-transparent dark:from-cyan-400 dark:to-purple-400">Diyar Nzar</span>
            </h1>

            <p className="mx-auto mb-4 max-w-xl text-lg font-medium text-slate-700 dark:text-neutral-400 sm:text-xl md:text-2xl lg:mx-0">
              3rd Year{' '}
              <span className="text-teal-600 dark:text-cyan-400">
                Information Systems Engineering
              </span>
              <br className="hidden sm:block" />
              <span className="text-blue-600 dark:text-blue-400"> &amp; </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={`${isHackerMode}-${roleIndex}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className={`inline-block min-w-40 font-semibold ${isHackerMode ? 'text-green-400' : 'text-slate-900 dark:text-white'}`}
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </p>

            <p className="mb-10 flex items-center justify-center gap-2 text-slate-500 dark:text-neutral-500 lg:justify-start">
              <MapPin className="h-4 w-4 text-teal-600 dark:text-cyan-400" aria-hidden="true" />
              <span>{siteConfig.location}</span>
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center gap-4 sm:flex-row lg:justify-start">
              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-2xl bg-linear-to-r from-cyan-500 to-blue-500 px-8 py-4 font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-400 hover:shadow-xl hover:shadow-cyan-500/25"
              >
                <span>View My Work</span>
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="/Diyar_Nzar_CV.html"
                target="_blank"
                className="group inline-flex items-center gap-3 rounded-2xl bg-linear-to-r from-emerald-500 to-cyan-500 px-8 py-4 font-bold text-white transition-all hover:from-emerald-400 hover:to-cyan-400 hover:shadow-xl hover:shadow-emerald-500/25"
              >
                <FileDown className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                <span>View CV</span>
              </a>
              <a
                href="/resume.pdf"
                download="Diyar_Nzar_Resume.pdf"
                className="group inline-flex items-center gap-3 rounded-2xl bg-linear-to-r from-violet-500 to-purple-500 px-8 py-4 font-bold text-white transition-all hover:from-violet-400 hover:to-purple-400 hover:shadow-xl hover:shadow-violet-500/25"
              >
                <FileText className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
                <span>Resume</span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 px-8 py-4 font-semibold text-slate-900 backdrop-blur-sm transition-all hover:bg-slate-200 dark:border-white/6 dark:bg-white/3 dark:text-white dark:hover:bg-white/6"
              >
                <Send className="h-5 w-5 text-teal-600 dark:text-cyan-400" aria-hidden="true" />
                <span>Get In Touch</span>
              </a>
            </div>
          </motion.div>

          {/* Profile Image with next/image + fallback */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.7,
              delay: 0.2,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            className="order-1 shrink-0 lg:order-2"
          >
            <div className="group relative">
              {/* Outer glow */}
              <div
                className={`absolute -inset-1 animate-pulse rounded-full opacity-75 blur-md transition-opacity group-hover:opacity-100 ${isHackerMode ? 'bg-linear-to-r from-green-500 to-emerald-600' : 'bg-linear-to-r from-cyan-500 to-blue-600'}`}
                aria-hidden="true"
              />
              {/* Gradient ring */}
              <div className={`relative rounded-full p-1 ${isHackerMode ? 'bg-linear-to-r from-green-500 to-emerald-600 shadow-[0_0_30px_rgba(0,255,65,0.4)]' : 'bg-linear-to-r from-cyan-500 to-blue-600 shadow-[0_0_30px_rgba(6,182,212,0.4)]'}`}>
                <div className="h-48 w-48 overflow-hidden rounded-full bg-neutral-900 lg:h-64 lg:w-64">
                  {imgError ? (
                    <InitialsAvatar
                      name="Diyar Nzar"
                      className="h-full w-full text-4xl lg:text-5xl"
                    />
                  ) : (
                    <Image
                      src="/profile.jpg"
                      alt="Diyar Nzar — ISE Student & IT Specialist"
                      width={256}
                      height={256}
                      priority
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAQABADASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAn/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCwAB//2Q=="
                      className={`h-full w-full rounded-full object-cover transition-transform duration-300 hover:scale-105${isHackerMode ? ' hacker-img-green' : ''}`}
                      onError={() => setImgError(true)}
                    />
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <a
            href="#about"
            className="flex flex-col items-center gap-2 text-neutral-500 transition-colors hover:text-cyan-400"
            aria-label="Scroll down to About section"
          >
            <span className="text-xs font-medium uppercase tracking-wider">
              Scroll
            </span>
            <ChevronDown className="h-5 w-5 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}
