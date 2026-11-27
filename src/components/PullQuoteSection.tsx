import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import SpotlightText from './originkit/SpotlightText';

export const PullQuoteSection: React.FC = () => {
  return (
    <section
      id="about"
      aria-label="Practice statement and principles"
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--canvas)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <figure className="relative lg:col-span-10 lg:col-start-2">
            <span
              aria-hidden="true"
              className="hidden select-none text-[4rem] font-semibold leading-none text-[var(--accent)] md:absolute md:-left-10 md:-top-3 md:block"
            >
              &ldquo;
            </span>
            <blockquote className="text-[clamp(1.75rem,3vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.02em]">
              <SpotlightText text={portfolioConfig.about.statement} radius={260} />
            </blockquote>
            <figcaption className="mt-6 text-sm text-[var(--text-secondary)]">
              <strong className="font-semibold text-[var(--text-primary)]">
                {portfolioConfig.owner.name}
              </strong>{' '}
              — {portfolioConfig.owner.eyebrow}
            </figcaption>
          </figure>
        </div>

        {/* Operating Principles */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-12 md:grid-cols-3">
          {portfolioConfig.about.workingPrinciples.map((principle) => (
            <div key={principle.title}>
              <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                {principle.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
