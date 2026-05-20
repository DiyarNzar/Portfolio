import { Suspense } from 'react';
import dynamic from 'next/dynamic';
import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import BentoSkills from '@/components/BentoSkills';
import Timeline from '@/components/Timeline';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

/* Lazy-load heavy client widgets — reduces initial JS bundle */
const QrTool = dynamic(() => import('@/components/QrTool'));
const SystemVitals = dynamic(() => import('@/components/SystemVitals'));
const SubconsciousChat = dynamic(() => import('@/components/SubconsciousChat'));
const ClashRaid = dynamic(() => import('@/components/ClashRaid'));
const GravityEngine = dynamic(() => import('@/components/GravityEngine'));
const KeyboardShortcuts = dynamic(() => import('@/components/KeyboardShortcuts'));
const CommandPalette = dynamic(() => import('@/components/CommandPalette'));

/*
   Home — Server Component Assembly
   Providers are in layout.tsx via <Providers> wrapper.
   This file is a pure Server Component shell.
*/

export default function Home() {
  return (
    <>
      {/* Animated Background Blobs (CSS-only, no JS) */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <Navigation />

      <main id="main-content" className="space-y-32">
        <Hero />
        <About />
        <BentoSkills />
        <Timeline />
        <Projects />
        <Suspense fallback={<div className="py-24" />}>
          <QrTool />
        </Suspense>
        <Contact />
      </main>

      <Footer />
      <Suspense fallback={null}>
        <SystemVitals />
      </Suspense>
      <Suspense fallback={null}>
        <SubconsciousChat />
      </Suspense>
      <Suspense fallback={null}>
        <ClashRaid />
      </Suspense>
      <Suspense fallback={null}>
        <GravityEngine />
      </Suspense>
      <Suspense fallback={null}>
        <KeyboardShortcuts />
      </Suspense>
      <Suspense fallback={null}>
        <CommandPalette />
      </Suspense>
    </>
  );
}
