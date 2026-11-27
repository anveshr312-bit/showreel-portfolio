import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import DynamicWeight from './originkit/DynamicWeight';

interface SpecRow {
  label: string;
  value: string;
  detail: string;
}

const SPEC_ROWS: SpecRow[] = [
  {
    label: 'Practice focus',
    value: 'Brand communication, motion graphics, frontend engineering, and technical SEO',
    detail:
      'Structured to carry early-stage campaigns from positioning and visual systems directly into live web delivery.',
  },
  {
    label: 'Design and motion',
    value: 'Figma, Adobe Illustrator, Photoshop, After Effects, Premiere Pro, DaVinci Resolve',
    detail:
      'Modular social templates, event identity kits, 9:16 vertical promotional reels, and 16:9 keynote openers.',
  },
  {
    label: 'Frontend stack',
    value: 'React 19, TypeScript, Tailwind CSS, semantic HTML, 12-column responsive grids',
    detail:
      'Accessible keyboard navigation, clean DOM hierarchy, and component systems built without external handoff friction.',
  },
  {
    label: 'Search and analytics',
    value: 'Google Search Console, Screaming Frog, Lighthouse diagnostics, JSON-LD schema',
    detail:
      'Crawl parity audits, per-route metadata specifications, Core Web Vitals optimization, and UTM funnel attribution.',
  },
  {
    label: 'Growth systems',
    value: 'Thirty-day multi-channel calendars, ICP positioning, workflow automation logic',
    detail:
      'Documented distribution cadences across LinkedIn, Instagram, X, and YouTube Shorts with funnel KPI governance.',
  },
  {
    label: 'Location and roles',
    value: portfolioConfig.owner.locationLabel,
    detail:
      'Open to full-time multidisciplinary marketing, creative technologist, or founding growth roles with startup teams.',
  },
];

export const SwissSpecTable: React.FC = () => {
  return (
    <section
      id="specs"
      aria-label="Capabilities and technical specifications"
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              <DynamicWeight
                text="Technical specifications and capabilities"
                baseWeight={600}
                hoverWeight={800}
              />
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)]">
              Tools, engineering standards, and campaign frameworks organized across design, motion,
              web technology, and organic search
            </p>
          </div>
        </div>

        <div className="mt-12 border-b border-[var(--line)]">
          {SPEC_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 gap-4 border-t border-[var(--line)] py-6 lg:grid-cols-12 lg:gap-8"
            >
              <div className="lg:col-span-4">
                <span className="font-mono text-xs font-medium text-[var(--accent)]">
                  {row.label}
                </span>
              </div>
              <div className="lg:col-span-8">
                <p className="text-base font-medium text-[var(--text-primary)] sm:text-lg">
                  {row.value}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {row.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[var(--text-muted)]">
          Measurement integrity note: this portfolio distinguishes live organizational builds from
          self-initiated concept studies and leaves numerical Lighthouse or campaign metrics empty
          until verified test data is recorded.
        </p>
      </div>
    </section>
  );
};
