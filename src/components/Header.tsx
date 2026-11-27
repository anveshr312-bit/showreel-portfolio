import React, { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';
import { BrandMark } from './collage/BrandMark';

const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Showreel', href: '#motion' },
  { label: 'Roles', href: '#roles' },
  { label: 'Storytelling', href: '#interests' },
  { label: 'About', href: '#about' },
];

interface HeaderProps {
  onOpenConnect: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenConnect }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleButtonRef.current?.focus({ preventScroll: true });
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line-dark)] bg-[#0C0C0E]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-[var(--ink-light)] transition-colors hover:text-[var(--color-3-accent)]"
          onClick={() => setMenuOpen(false)}
        >
          <BrandMark className="h-8 w-8 shrink-0" variant="lime" title="A* Brand Mark" />
          <span className="font-display text-sm font-extrabold tracking-tight sm:text-base">
            {portfolioData.identity.name}
          </span>
        </a>

        {/* Mobile menu toggle */}
        <button
          ref={toggleButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-[var(--line-dark)] text-[var(--ink-light)] transition-colors hover:border-[var(--color-3-accent)] hover:text-[var(--color-3-accent)] md:hidden cursor-pointer"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--color-3-accent)]"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenConnect}
            className="rounded-[4px] bg-[var(--color-3-accent)] px-4 py-2 font-mono text-xs font-bold text-[var(--ink-dark)] transition-colors hover:bg-[#d6ff66] cursor-pointer"
          >
            Say Hello
          </button>
        </nav>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--line-dark)] bg-[#0C0C0E] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-[4px] px-3 py-2.5 font-mono text-sm font-medium text-[var(--ink-light)] transition-colors hover:bg-white/5 hover:text-[var(--color-3-accent)]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenConnect();
              }}
              className="mt-2 text-center rounded-[4px] bg-[var(--color-3-accent)] px-4 py-3 font-mono text-xs font-bold text-[var(--ink-dark)] transition-colors hover:bg-[#d6ff66] cursor-pointer"
            >
              Say Hello
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
