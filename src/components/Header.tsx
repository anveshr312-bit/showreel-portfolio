import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import DirectionHover from './originkit/DirectionHover';
import { SakugaActionButton } from './sakuga/SakugaControls';

interface HeaderProps {
  currentPath: string;
  onNavigateHome: (sectionId?: string) => void;
  onOpenEnquiry: () => void;
}

const NAV_ITEMS = [
  { label: 'Overview', sectionId: 'overview' },
  { label: 'Work', sectionId: 'work' },
  { label: 'Motion', sectionId: 'motion' },
  { label: 'Contact', sectionId: 'contact' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigateHome,
  onOpenEnquiry,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--canvas)]/92 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 lg:px-8">
        {/* Zone 1: Clean Single-Element Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick();
          }}
          className="group flex items-center gap-3 text-base font-semibold tracking-[-0.01em] text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <img
            src="/favicon.png"
            alt="Anvesh Rathore brand symbol"
            className="h-7 w-7 rounded-lg object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="leading-tight">{portfolioConfig.owner.name}</span>
            <span className="hidden sm:inline font-mono text-[10px] text-[var(--text-muted)] tracking-wider uppercase">
              Creative Direction &middot; Motion
            </span>
          </div>
        </a>

        {/* Zone 2: Single-Line Navigation Links with Originkit DirectionHover */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.sectionId}
              href={`/#${item.sectionId}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(item.sectionId);
              }}
              className="py-1 text-sm font-medium text-[var(--text-secondary)] whitespace-nowrap shrink-0"
            >
              <DirectionHover text={item.label} />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <SakugaActionButton
              variant="primary"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenEnquiry();
              }}
            >
              {currentPath.startsWith('/work/') ? 'Discuss project' : 'Get in touch'}
            </SakugaActionButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text-primary)] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--line)] bg-[var(--canvas)] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col divide-y divide-[var(--line)]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.sectionId}
                href={`/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.sectionId);
                }}
                className="py-3 text-base font-medium text-[var(--text-primary)] hover:text-[var(--accent)]"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenEnquiry();
                }}
                className="w-full rounded-md bg-[var(--solid-bg)] px-4 py-3 text-sm font-medium text-[var(--solid-ink)] cursor-pointer"
              >
                Get in touch
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
};
