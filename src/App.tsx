import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { EdcShowcaseSection } from './components/EdcShowcaseSection';
import { CreativeMotionSection } from './components/CreativeMotionSection';
import { RolesAchievementsSection } from './components/RolesAchievementsSection';
import { StoryInterestsSection } from './components/StoryInterestsSection';
import { AboutFooterSection } from './components/AboutFooterSection';
import { ConnectModal } from './components/ConnectModal';

export default function App() {
  const [isConnectOpen, setIsConnectOpen] = useState(false);

  useEffect(() => {
    const rawHash = window.location.hash.slice(1);
    if (!rawHash) return;

    let targetId = rawHash;
    try {
      targetId = decodeURIComponent(rawHash);
    } catch {
      // Keep rawHash if percent-decoding fails
    }

    const rafId = window.requestAnimationFrame(() => {
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen zine-grunge-bg text-[var(--ink-light)] selection:bg-[var(--color-3-accent)] selection:text-[var(--ink-dark)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-sm focus:bg-[var(--color-3-accent)] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-[var(--ink-dark)]"
        >
          Skip to main content
        </a>

        <Header onOpenConnect={() => setIsConnectOpen(true)} />

        <main id="main-content">
          <Hero onOpenConnect={() => setIsConnectOpen(true)} />
          <EdcShowcaseSection />
          <CreativeMotionSection />
          <RolesAchievementsSection />
          <StoryInterestsSection />
          <AboutFooterSection onOpenConnect={() => setIsConnectOpen(true)} />
        </main>

        <ConnectModal
          isOpen={isConnectOpen}
          onClose={() => setIsConnectOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
