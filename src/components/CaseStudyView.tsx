import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { ProjectCaseStudy } from '../types/portfolio';
import { ImageFrame } from './ImageFrame';
import { SeoCaseStudyTemplate } from './SeoCaseStudyTemplate';
import { StrategyCaseStudyTemplate } from './StrategyCaseStudyTemplate';

interface CaseStudyViewProps {
  project: ProjectCaseStudy;
  onBackHome: () => void;
  onNavigateProject: (slug: string) => void;
}

export const CaseStudyView: React.FC<CaseStudyViewProps> = ({
  project,
  onBackHome,
  onNavigateProject,
}) => {
  const [comparisonRatio, setComparisonRatio] = useState(50);

  const currentIdx = portfolioConfig.projects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0
      ? portfolioConfig.projects[currentIdx - 1]
      : portfolioConfig.projects[portfolioConfig.projects.length - 1];
  const nextProject =
    currentIdx < portfolioConfig.projects.length - 1
      ? portfolioConfig.projects[currentIdx + 1]
      : portfolioConfig.projects[0];

  return (
    <article className="bg-[var(--canvas)] pt-8 pb-24 sm:pt-12">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Back Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <button
            type="button"
            onClick={onBackHome}
            className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--text-muted)] cursor-pointer"
          >
            Back to selected work
          </button>

          <span className="text-sm text-[var(--text-muted)]">
            {project.engagementType}, {project.year}
          </span>
        </div>

        {/* Asymmetric 12-Column Case Study Header */}
        <header className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-6xl">
              {project.title}
            </h1>
            <p className="mt-3 text-xl font-medium text-[var(--text-muted)] sm:text-2xl">
              {project.category}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm lg:col-span-4 lg:items-end lg:text-right">
            <span className="text-[var(--text-muted)]">
              Role: <strong className="font-medium text-[var(--text-primary)]">{project.role}</strong>
            </span>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--accent)] underline underline-offset-4 hover:opacity-80"
              >
                <span>Live project link</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </header>

        {/* Primary Visual Plate */}
        <div className="mt-10">
          <ImageFrame
            src={project.heroImage.src}
            alt={project.heroImage.alt}
            priority
            aspectClassName="aspect-[16/9]"
            caption={project.heroImage.caption}
          />
        </div>

        {/* Overview, Objective, Research & Sidebar */}
        <section className="mt-16 grid grid-cols-1 gap-12 border-t border-[var(--line)] pt-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="text-lg font-semibold text-[var(--accent)]">
                Overview and context
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-primary)] sm:text-lg">
                {project.overview}
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)]">
                {project.context}
              </p>
            </div>

            <div className="border-t border-[var(--line)] pt-8">
              <h2 className="text-lg font-semibold text-[var(--accent)]">Objective</h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                {project.objective}
              </p>
            </div>

            <div className="border-t border-[var(--line)] pt-8">
              <h2 className="text-lg font-semibold text-[var(--accent)]">
                Research and approach
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-muted)]">
                {project.researchAndApproach}
              </p>
            </div>
          </div>

          <aside className="space-y-8 border-t border-[var(--line)] pt-8 lg:col-span-5 lg:border-t-0 lg:pt-0">
            <div>
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Contribution
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {project.myContribution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--line)] pt-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Final deliverables
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-[var(--text-muted)]">
                {project.deliverables.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--line)] pt-6">
              <h3 className="text-base font-semibold text-[var(--text-primary)]">
                Tools and execution stack
              </h3>
              <p className="mt-2.5 font-mono text-xs leading-relaxed text-[var(--text-muted)]">
                {project.toolsAndStack.join(', ')}
              </p>
            </div>
          </aside>
        </section>

        {/* Creative and Technical Execution */}
        <section className="mt-16 border-t border-[var(--line)] pt-12">
          <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
            Creative and technical execution
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            {project.execution.map((step) => (
              <div key={step.phase} className="border-t border-[var(--line)] pt-5">
                <h3 className="text-lg font-semibold text-[var(--text-primary)]">{step.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Optional Interactive Image Comparison Study */}
        {project.comparison && (
          <section className="mt-16 border-t border-[var(--line)] pt-12">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2 className="text-2xl font-semibold text-[var(--text-primary)]">
                  {project.comparison.title}
                </h2>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  {project.comparison.subtitle}
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs text-[var(--text-primary)]">
                <span>{project.comparison.leftLabel}</span>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={comparisonRatio}
                  aria-label="Adjust visual comparison split"
                  onChange={(e) => setComparisonRatio(Number(e.target.value))}
                  className="w-32 cursor-pointer accent-[var(--accent)]"
                />
                <span>{project.comparison.rightLabel}</span>
              </div>
            </div>

            <div className="relative mt-6 aspect-[16/9] w-full overflow-hidden border border-[var(--line)] bg-[var(--surface-subtle)]">
              <img
                src={project.comparison.rightImage}
                alt={project.comparison.rightLabel}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - comparisonRatio}% 0 0)` }}
              >
                <img
                  src={project.comparison.leftImage}
                  alt={project.comparison.leftLabel}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-[var(--accent)]"
                style={{ left: `${comparisonRatio}%` }}
              />
            </div>
          </section>
        )}

        {/* Secondary Gallery Plates */}
        {project.galleryImages.length > 0 && (
          <section className="mt-16 border-t border-[var(--line)] pt-12">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              Supporting visual plates
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
              {project.galleryImages.map((img) => (
                <ImageFrame
                  key={img.alt}
                  src={img.src}
                  alt={img.alt}
                  aspectClassName="aspect-[4/3]"
                  caption={img.caption}
                />
              ))}
            </div>
          </section>
        )}

        {/* Specialized Templates */}
        {project.templateType === 'seo-audit' && project.seoData && (
          <div className="mt-16">
            <SeoCaseStudyTemplate data={project.seoData} />
          </div>
        )}

        {project.templateType === 'growth-strategy' && project.strategyData && (
          <div className="mt-16">
            <StrategyCaseStudyTemplate data={project.strategyData} />
          </div>
        )}

        {/* Outcomes & Learnings */}
        <section className="mt-16 grid grid-cols-1 gap-10 border-t border-[var(--line)] pt-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">
              {project.verifiedOutcomes.hasVerifiedMetrics
                ? 'Measured outcomes'
                : 'Delivered value and decision rationale'}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.verifiedOutcomes.statement}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[var(--text-primary)]">
              {project.verifiedOutcomes.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6">
            <h2 className="text-xl font-semibold text-[var(--text-primary)]">Key takeaways</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-muted)]">
              {project.learnings.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Previous / Next Case Study Pagination (Zero arrows, zero numbers) */}
        <nav
          aria-label="Case study pagination"
          className="mt-16 grid grid-cols-1 gap-8 border-t border-[var(--line)] pt-8 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => onNavigateProject(prevProject.slug)}
            className="flex flex-col items-start text-left transition-opacity hover:opacity-75 cursor-pointer"
          >
            <span className="text-xs text-[var(--text-muted)]">Previous case study</span>
            <span className="mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
              {prevProject.title}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateProject(nextProject.slug)}
            className="flex flex-col items-start text-left transition-opacity hover:opacity-75 sm:items-end sm:text-right cursor-pointer"
          >
            <span className="text-xs text-[var(--text-muted)]">Next case study</span>
            <span className="mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
              {nextProject.title}
            </span>
          </button>
        </nav>
      </div>
    </article>
  );
};
