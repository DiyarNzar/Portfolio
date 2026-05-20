/* Footer — React Server Component
   DangerButton (client component) is imported as a client island. */

import {
  Heart,
  MapPin,
  FileDown,
  Github,
  Mail,
  Instagram,
} from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { LinkedInIcon } from './icons';
import DangerButton from './DangerButton';
import ChatTrigger from './ChatTrigger';

/* ═══════════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════════ */

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 py-12 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <span className="text-2xl font-bold gradient-text">
              Diyar Nzar
            </span>
            <p className="mt-3 max-w-xs text-sm text-slate-500 dark:text-neutral-400">
              ISE Student & IT Specialist building real-world solutions from
              Kurdistan.
            </p>
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-500 dark:text-neutral-500">
              <MapPin className="h-4 w-4 text-teal-600 dark:text-cyan-400" aria-hidden="true" />
              {siteConfig.location}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Quick Links</h4>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-2">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About', href: '#about' },
                { label: 'Skills', href: '#skills' },
                { label: 'Projects', href: '#projects' },
                { label: 'QR Tool', href: '#qr-tool' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-teal-600 dark:text-neutral-400 dark:hover:text-cyan-400"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div>
            <h4 className="mb-4 font-semibold text-slate-900 dark:text-white">Connect</h4>
            <div className="flex gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-cyan-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                aria-label="GitHub"
              >
                <Github className="h-4 w-4 text-neutral-400" />
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-blue-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                aria-label="LinkedIn"
              >
                <LinkedInIcon className="h-4 w-4 text-neutral-400" />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-cyan-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                aria-label="Email"
              >
                <Mail className="h-4 w-4 text-neutral-400" />
              </a>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-pink-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4 text-neutral-400" />
              </a>
            </div>
            <a
              href="/Diyar_Nzar_CV.html"
              target="_blank"
              className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-emerald-600 dark:text-neutral-400 dark:hover:text-emerald-400"
            >
              <FileDown className="h-4 w-4" /> Download CV
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row dark:border-white/6">
          <p className="text-sm text-slate-500 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} Diyar Nzar. All rights reserved.
          </p>
          <DangerButton />
          <p className="flex items-center gap-1 text-sm text-slate-500 dark:text-neutral-500">
            Built with{' '}
            <Heart
              className="h-3.5 w-3.5 text-red-500"
              aria-hidden="true"
            />{' '}
            by Diyar Nzar<ChatTrigger />
          </p>
        </div>
      </div>
    </footer>
  );
}
