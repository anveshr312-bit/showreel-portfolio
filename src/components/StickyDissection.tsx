import React, { useEffect, useRef, useState } from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import DynamicWeight from './originkit/DynamicWeight';
import LinkPreview from './originkit/LinkPreview';

interface StickyDissectionProps {
  onNavigateProject: (slug: string) => void;
}

export const StickyDissection: React.FC<StickyDissectionProps> = ({ onNavigateProject }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    chapterRefs.current.forEach((node, idx) => {
      if (!node) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActiveIndex(idx);
          }
        },
        {
          rootMargin: '-32% 0px -45% 0px',
          threshold: 0.1,
        }
      );
      obs.observe(node);
      observers.push(obs);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  const disciplines = portfolioConfig.expertise;
  const activeDiscipline = disciplines[activeIndex] ?? disciplines[0];

  return (
    <section
      id="expertise"
      aria-label="Core capabilities"
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end">
          <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
            <DynamicWeight text="Multidisciplinary capabilities" baseWeight={600} hoverWeight={800} />
          </h2>
          <p className="max-w-md text-sm text-[var(--text-secondary)]">
            Four interconnected disciplines executed under one creative and technical standard
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[55fr_45fr] lg:items-start lg:gap-16">
          {/* 55% Sticky Visual Plate */}
          <div className="lg:sticky lg:top-24">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)]">
              <img
                src={activeDiscipline.previewImage}
                alt={activeDiscipline.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] pt-4">
              <p className="font-mono text-xs text-[var(--text-secondary)]">
                {activeDiscipline.capabilities.join(' / ')}
              </p>
              <LinkPreview
                imageSrc={activeDiscipline.previewImage}
                imageAlt={activeDiscipline.title}
                title={activeDiscipline.featuredProjectLabel}
                subtitle={activeDiscipline.title}
              >
                <button
                  type="button"
                  onClick={() => onNavigateProject(activeDiscipline.featuredProjectSlug)}
                  className="text-sm font-medium text-[var(--accent)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-80 whitespace-nowrap cursor-pointer"
                >
                  Inspect {activeDiscipline.featuredProjectLabel}
                </button>
              </LinkPreview>
            </div>
          </div>

          {/* 45% Scrolling Chapters across all 4 disciplines */}
          <div className="space-y-12 lg:space-y-16">
            {disciplines.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={item.title}
                  ref={(el) => {
                    chapterRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer"
                >
                  <div
                    aria-hidden="true"
                    className={`h-[2px] w-full transition-colors duration-200 ${
                      isActive ? 'bg-[var(--accent)]' : 'bg-[var(--line)]'
                    }`}
                  />
                  <p
                    className={`mt-5 font-mono text-xs tabular-nums ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.number}
                  </p>
                  <h3
                    className={`mt-2 text-2xl font-semibold leading-snug tracking-[-0.015em] sm:text-3xl ${
                      isActive ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
                    {item.summary}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
