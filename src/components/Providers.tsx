'use client';

import { type ReactNode } from 'react';
import { HackerModeProvider } from './HackerModeContext';
import { KurdishThemeProvider } from './KurdishThemeContext';
import { GravityProvider } from './GravityContext';
import { SystemStateProvider } from './CrashContext';
import CrashWrapper from './CrashWrapper';
import KurdishModal from './KurdishModal';

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <SystemStateProvider>
      <HackerModeProvider>
        <KurdishThemeProvider>
          <GravityProvider>
            <CrashWrapper>{children}</CrashWrapper>
            <KurdishModal />
          </GravityProvider>
        </KurdishThemeProvider>
      </HackerModeProvider>
    </SystemStateProvider>
  );
}
