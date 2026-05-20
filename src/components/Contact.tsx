'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  Instagram,
  MapPin,
  CheckCircle,
  AlertCircle,
  Github,
} from 'lucide-react';
import { siteConfig } from '@/data/portfolio';
import { LinkedInIcon } from './icons';

/* ═══════════════════════════════════════════════
   Contact Section
   ═══════════════════════════════════════════════ */

export default function Contact() {
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const message = formData.get('message') as string;

    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      setErrors({
        ...(!name?.trim() ? { name: 'Name is required' } : {}),
        ...(!email?.trim() ? { email: 'Email is required' } : {}),
        ...(!message?.trim() ? { message: 'Message is required' } : {}),
      });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrors({ email: 'Please enter a valid email address' });
      return;
    }
    setErrors({});

    setStatus('sending');

    try {
      const res = await fetch(
        `https://formspree.io/f/${siteConfig.formspreeId}`,
        {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' },
        },
      );

      if (res.ok) {
        form.reset();
        setStatus('success');
      } else {
        throw new Error('Server error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-24">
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
            Contact
          </p>
          <h2 className="text-4xl font-bold gradient-text sm:text-5xl">
            Let&apos;s Connect
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600 dark:text-neutral-400">
            Have a question or want to work together? Feel free to reach out!
          </p>
        </motion.div>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5">
          {/* ── Contact Form ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3"
          >
            <div className="noise relative overflow-hidden rounded-2xl border border-slate-200 bg-white/80 p-8 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
              <div className="relative z-10">
                <h3 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900 dark:text-white">
                  <Send className="h-5 w-5 text-teal-600 dark:text-cyan-400" aria-hidden="true" />
                  Send a Message
                </h3>

                {status === 'success' ? (
                  <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                    <CheckCircle className="mx-auto mb-2 h-8 w-8 text-emerald-400" />
                    <p className="font-semibold text-emerald-400">
                      Message sent successfully!
                    </p>
                    <p className="mt-1 text-sm text-neutral-400">
                      I&apos;ll get back to you soon.
                    </p>
                  </div>
                ) : status === 'error' ? (
                  <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-6 text-center">
                    <AlertCircle className="mx-auto mb-2 h-8 w-8 text-red-400" />
                    <p className="font-semibold text-red-400">
                      Something went wrong.
                    </p>
                    <p className="mt-1 text-sm text-neutral-400">
                      Please try again or email me directly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-3 text-sm text-cyan-400 underline hover:no-underline"
                    >
                      Try again
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    {/* Honeypot */}
                    <input
                      type="text"
                      name="_gotcha"
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300"
                        >
                          Name *
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          name="name"
                          required
                          placeholder="Your name"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 transition-all focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 dark:border-white/6 dark:bg-white/3 dark:text-white dark:placeholder-neutral-500"
                        />
                        {errors.name && (
                          <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.name}</p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          name="email"
                          required
                          placeholder="you@example.com"
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 transition-all focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 dark:border-white/6 dark:bg-white/3 dark:text-white dark:placeholder-neutral-500"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300"
                      >
                        Subject
                      </label>
                      <input
                        type="text"
                        id="contact-subject"
                        name="_subject"
                        placeholder="Project Collaboration"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 transition-all focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 dark:border-white/6 dark:bg-white/3 dark:text-white dark:placeholder-neutral-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block text-sm font-medium text-slate-700 dark:text-neutral-300"
                      >
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell me about your idea..."
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder-slate-400 transition-all focus:border-cyan-500/50 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 dark:border-white/6 dark:bg-white/3 dark:text-white dark:placeholder-neutral-500"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-500 dark:text-red-400">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="inline-flex w-full items-center justify-center gap-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-500 px-8 py-4 font-bold text-white transition-all hover:from-cyan-400 hover:to-blue-400 hover:shadow-lg hover:shadow-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send className="h-5 w-5" />
                      {status === 'sending' ? 'Sending...' : 'Send Message'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>

          {/* ── Info Cards ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4 lg:col-span-2"
          >
            {/* Quick contact items */}
            {[
              {
                href: `mailto:${siteConfig.email}`,
                icon: Mail,
                label: 'Email',
                value: siteConfig.email,
                gradient: 'from-cyan-500/20 to-blue-500/20',
              },
              {
                href: `tel:${siteConfig.phone.replace(/\s/g, '')}`,
                icon: Phone,
                label: 'Phone',
                value: siteConfig.phone,
                gradient: 'from-green-500/20 to-emerald-500/20',
              },
              {
                href: siteConfig.instagram,
                icon: Instagram,
                label: 'Instagram',
                value: '@diyar.nzar.9',
                gradient: 'from-pink-500/20 to-purple-500/20',
                external: true,
              },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noopener noreferrer' : undefined}
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-xl transition-all hover:border-slate-300 hover:bg-white/90 dark:border-white/6 dark:bg-white/2 dark:hover:border-white/12 dark:hover:bg-white/4"
                aria-label={`${item.label}: ${item.value}`}
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br ${item.gradient} ring-1 ring-white/6 transition-transform group-hover:scale-110`}
                >
                  <item.icon className="h-5 w-5 text-slate-400 dark:text-neutral-300" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                    {item.label}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-neutral-400">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Location (non-link) */}
            <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-orange-500/20 to-red-500/20 ring-1 ring-white/6">
                <MapPin className="h-5 w-5 text-orange-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Location</h3>
                <p className="text-sm text-neutral-400">
                  {siteConfig.location}
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-5 backdrop-blur-xl dark:border-white/6 dark:bg-white/2">
              <h3 className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">
                Follow Me
              </h3>
              <div className="flex gap-3">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-cyan-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                  aria-label="Visit GitHub profile"
                  title="GitHub"
                >
                  <Github className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-blue-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                  aria-label="Visit LinkedIn profile"
                  title="LinkedIn"
                >
                  <LinkedInIcon className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-cyan-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                  aria-label="Send email"
                  title="Email"
                >
                  <Mail className="h-4 w-4 text-neutral-400" />
                </a>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 transition-all hover:border-pink-500/30 hover:bg-slate-100 dark:border-white/6 dark:bg-white/3 dark:hover:bg-white/6"
                  aria-label="Visit Instagram profile"
                  title="Instagram"
                >
                  <Instagram className="h-4 w-4 text-neutral-400" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
