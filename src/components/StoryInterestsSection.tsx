import React from 'react';
import { portfolioData } from '../data/portfolioConfig';

export const StoryInterestsSection: React.FC = () => {
  const { storytelling } = portfolioData;

  return (
    <section
      id="interests"
      aria-labelledby="storytelling-heading"
      className="mx-auto max-w-6xl border-t border-[var(--line-dark)] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
        <div className="min-w-0 lg:col-span-5">
          <p className="font-marker text-lg text-[var(--color-2-mood)]">
            Worlds That Do Not Exist Yet
          </p>
          <h2
            id="storytelling-heading"
            className="mt-2 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-[var(--ink-light)] sm:text-4xl"
          >
            {storytelling.headline}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
            {storytelling.intro}
          </p>
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="border border-[var(--line-dark)] bg-[#141418] p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold tracking-wide text-[var(--color-3-accent)] uppercase">
              Narrative Architecture Pillars
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              {storytelling.pillars.map((pillar, index) => {
                const isPink = index % 2 === 0;
                return (
                  <span
                    key={pillar}
                    className={`inline-block px-3.5 py-2 text-sm font-medium ${
                      isPink
                        ? 'border border-[var(--color-2-mood)]/70 bg-[#1B1217] text-[var(--ink-light)]'
                        : 'border border-[var(--color-3-accent)]/60 bg-[#141910] text-[var(--ink-light)]'
                    }`}
                  >
                    {pillar}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
