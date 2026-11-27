/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import ContinuityLine from './components/ContinuityLine';
import { DesignMotionLab } from './components/DesignMotionLab';
import React, { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AsymmetricWorkSplits } from './components/AsymmetricWorkSplits';
import { CaseStudyView } from './components/CaseStudyView';
import { ConversionFooter } from './components/ConversionFooter';
import { EnquiryModal } from './components/EnquiryModal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { MotionReelModal } from './components/MotionReelModal';
import { PracticeBentoSection } from './components/PracticeBentoSection';
import { SakugaToastProvider, useSakugaToast } from './components/sakuga/SakugaControls';
import { portfolioConfig } from './data/portfolioConfig';

const DEFAULT_TITLE = 'Anvesh Rathore — Digital Creative & Technologist';
const DEFAULT_DESC =
  'Multidisciplinary portfolio of Anvesh Rathore spanning visual design, web development, motion graphics, technical SEO, and growth strategy.';

const PortfolioShell: React.FC = () => {
  const { showToast } = useSakugaToast();
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname || '/');
  const [isDark, setIsDark] = useState<boolean>(true);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState<boolean>(false);
  const [isReelModalOpen, setIsReelModalOpen] = useState<boolean>(false);
  const [reelIndex, setReelIndex] = useState<number>(0);
  const [selectedScope, setSelectedScope] = useState<string>(
    portfolioConfig.contact.enquiryScopeOptions[0]
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (window.location.pathname === '/' && window.location.hash) {
      const targetId = window.location.hash.replace('#', '');
      setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  }, []);

  const activeSlug = currentPath.startsWith('/work/')
    ? currentPath.replace('/work/', '').replace(/\/+$/, '')
    : null;

  const activeProject = activeSlug
    ? portfolioConfig.projects.find((p) => p.slug === activeSlug) ?? null
    : null;

  useEffect(() => {
    const metaDesc = document.querySelector('meta[name="description"]');
    if (activeProject) {
      document.title = `${activeProject.title} — ${portfolioConfig.owner.name}`;
      if (metaDesc) {
        metaDesc.setAttribute('content', activeProject.summary);
      }
    } else {
      document.title = DEFAULT_TITLE;
      if (metaDesc) {
        metaDesc.setAttribute('content', DEFAULT_DESC);
      }
    }
  }, [activeProject]);

  const navigateToHome = useCallback(
    (sectionId?: string) => {
      if (currentPath !== '/') {
        window.history.pushState({}, '', sectionId ? `/#${sectionId}` : '/');
        setCurrentPath('/');
        if (sectionId) {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (sectionId) {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath]
  );

  const navigateToProject = useCallback((slug: string) => {
    const targetPath = `/work/${slug}`;
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const openReelAt = useCallback((idx: number) => {
    setReelIndex(idx);
    setIsReelModalOpen(true);
  }, []);

  const handleDownloadProfile = useCallback(() => {
    if (portfolioConfig.contact.resumePdfUrl) {
      const link = document.createElement('a');
      link.href = portfolioConfig.contact.resumePdfUrl;
      link.download = 'Anvesh-Rathore-Resume.pdf';
      link.click();
      showToast('Resume downloaded');
      return;
    }

    const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Anvesh Rathore — Multidisciplinary Digital Profile</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #081518; background: #F1F7F8; max-width: 780px; margin: 48px auto; padding: 0 24px; line-height: 1.55; }
  h1 { font-size: 28px; margin-bottom: 4px; }
  .meta { color: #5F6A6C; font-size: 13px; margin-bottom: 24px; border-bottom: 1px solid #CCD9DB; padding-bottom: 16px; }
  h2 { font-size: 14px; font-weight: 600; color: #046E50; margin-top: 28px; }
  ul { padding-left: 18px; }
  li { margin-bottom: 6px; }
</style>
</head>
<body>
  <h1>${portfolioConfig.owner.name}</h1>
  <div class="meta">${portfolioConfig.owner.eyebrow}, ${portfolioConfig.contact.email}, ${portfolioConfig.contact.instagramHandle}, ${portfolioConfig.contact.githubHandle}</div>
  <p>${portfolioConfig.about.statement}</p>
  <h2>Core Capabilities</h2>
  <ul>
    ${portfolioConfig.expertise.map((e) => `<li><strong>${e.title}:</strong> ${e.capabilities.join(', ')}</li>`).join('')}
  </ul>
  <h2>Selected Work</h2>
  <ul>
    ${portfolioConfig.projects.map((p) => `<li><strong>${p.title}</strong> (${p.engagementType}, ${p.category}): ${p.summary}</li>`).join('')}
  </ul>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Anvesh-Rathore-Profile-Summary.html';
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast('Profile sheet downloaded');
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, [showToast]);

  return (
    <div className="relative min-h-screen bg-[var(--canvas)] text-[var(--text-primary)] selection:bg-[var(--solid-bg)] selection:text-[var(--solid-ink)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-[var(--solid-bg)] focus:px-4 focus:py-2 focus:text-xs focus:font-medium focus:text-[var(--solid-ink)]"
      >
        Skip to main content
      </a>


      {!activeSlug && <ContinuityLine />}
      <Header
        currentPath={currentPath}
        onNavigateHome={navigateToHome}
        onOpenEnquiry={() => setIsEnquiryOpen(true)}
      />

      <main id="main-content">
        {activeSlug ? (
          activeProject ? (
            <CaseStudyView
              key={activeProject.slug}
              project={activeProject}
              onBackHome={() => navigateToHome('work')}
              onNavigateProject={navigateToProject}
            />
          ) : (
            <section className="mx-auto max-w-[1440px] px-6 py-28 lg:px-8">
              <p className="font-mono text-xs text-[var(--accent)]">Route not found</p>
              <h1 className="mt-3 text-3xl font-semibold text-[var(--text-primary)]">
                This case study path does not exist
              </h1>
              <button
                type="button"
                onClick={() => navigateToHome()}
                className="mt-6 rounded-md bg-[var(--solid-bg)] px-5 py-3 text-sm font-medium text-[var(--solid-ink)] hover:opacity-90 cursor-pointer"
              >
                Return to portfolio
              </button>
            </section>
          )
        ) : (
          <div>
            <Hero
              isDark={isDark}
              onToggleTheme={setIsDark}
              onExploreWork={() => navigateToHome('work')}
              onOpenReelModal={() => openReelAt(0)}
              onNavigateProject={navigateToProject}
            />
            <PracticeBentoSection
              isDark={isDark}
              onNavigateProject={navigateToProject}
              onNavigateSection={navigateToHome}
            />
            <AsymmetricWorkSplits
              onNavigateProject={navigateToProject}
              onOpenReelModal={() => openReelAt(0)}
            />
            <DesignMotionLab
              onNavigateProject={navigateToProject}
              onOpenReelModal={openReelAt}
              onOpenEnquiry={() => setIsEnquiryOpen(true)}
            />
          </div>
        )}
      </main>

      <ConversionFooter
        isDark={isDark}
        onToggleTheme={setIsDark}
        selectedScope={selectedScope}
        onSelectScope={setSelectedScope}
        onOpenEnquiry={() => setIsEnquiryOpen(true)}
        onDownloadProfile={handleDownloadProfile}
      />

      <MotionReelModal
        isOpen={isReelModalOpen}
        initialIndex={reelIndex}
        onClose={() => setIsReelModalOpen(false)}
      />

      <EnquiryModal
        isOpen={isEnquiryOpen}
        initialScope={selectedScope}
        onClose={() => setIsEnquiryOpen(false)}
        onDownloadProfile={handleDownloadProfile}
      />
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SakugaToastProvider>
        <PortfolioShell />
      </SakugaToastProvider>
    </MotionConfig>
  );
}
