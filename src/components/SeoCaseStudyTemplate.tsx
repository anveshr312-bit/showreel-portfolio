import React, { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { SeoAuditCaseStudyData } from '../types/portfolio';

interface SeoCaseStudyTemplateProps {
  data: SeoAuditCaseStudyData;
}

export const SeoCaseStudyTemplate: React.FC<SeoCaseStudyTemplateProps> = ({ data }) => {
  const [editMode, setEditMode] = useState(false);
  const [scores, setScores] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    data.lighthouseMetrics.forEach((m) => {
      initial[m.id] = m.score !== null ? String(m.score) : '';
    });
    return initial;
  });

  const handleScoreChange = (id: string, val: string) => {
    const sanitized = val.replace(/[^0-9]/g, '');
    if (sanitized === '') {
      setScores((prev) => ({ ...prev, [id]: '' }));
      return;
    }
    const num = Math.min(100, Math.max(0, Number(sanitized)));
    setScores((prev) => ({ ...prev, [id]: String(num) }));
  };

  return (
    <div className="space-y-16 border-t border-[var(--line)] pt-12">
      {/* Website Overview and Transparency */}
      <section aria-labelledby="seo-overview-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-6 lg:flex-row lg:items-end">
          <h2
            id="seo-overview-heading"
            className="text-2xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-3xl"
          >
            Website overview and diagnostic scope
          </h2>
          <p className="text-xs text-[var(--text-muted)]">{data.auditScope}</p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs text-[var(--text-muted)]">Audit subject</p>
            <p className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
              {data.targetSubject}
            </p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs text-[var(--text-muted)]">Data integrity standard</p>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
              {data.dataNotice}
            </p>
          </div>
        </div>
      </section>

      {/* Editable Lighthouse Performance Data */}
      <section aria-labelledby="lighthouse-heading">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h3
                id="lighthouse-heading"
                className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
              >
                Lighthouse performance data (editable fields)
              </h3>
              <sakuga-tooltip
                text="Toggle editable fields to enter live Lighthouse scores or update portfolioConfig.ts."
                label="About editable Lighthouse fields"
              />
            </div>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              No synthetic scores are pre-filled. Toggle input mode to preview measured scores.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setEditMode((prev) => !prev)}
            className={`inline-flex items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
              editMode
                ? 'border-[var(--text-primary)] bg-[var(--solid-bg)] font-semibold text-[var(--solid-ink)]'
                : 'border-[var(--line-strong)] bg-transparent text-[var(--text-primary)] hover:border-[var(--text-primary)]'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span>{editMode ? 'Lock preview fields' : 'Test editable fields'}</span>
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.lighthouseMetrics.map((metric) => {
            const currentVal = scores[metric.id];
            return (
              <div
                key={metric.id}
                className="flex flex-col justify-between border-t border-[var(--line)] pt-5"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                    <span>{metric.category}</span>
                    <span>{metric.targetThreshold}</span>
                  </div>

                  {editMode ? (
                    <div className="mt-4">
                      <label htmlFor={`lh-${metric.id}`} className="sr-only">
                        {metric.category} score
                      </label>
                      <input
                        id={`lh-${metric.id}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={3}
                        placeholder="0 to 100"
                        value={currentVal}
                        onChange={(e) => handleScoreChange(metric.id, e.target.value)}
                        className="w-full border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3 py-2 font-mono text-2xl font-medium tabular-nums text-[var(--text-primary)] focus:border-[var(--text-primary)] focus:outline-none"
                      />
                    </div>
                  ) : (
                    <p className="mt-4 font-mono text-2xl font-medium tabular-nums text-[var(--text-primary)]">
                      {currentVal ? `${currentVal} / 100` : 'Pending run'}
                    </p>
                  )}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
                  {metric.notes}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Metadata Analysis (Swiss Hairline Table) */}
      <section aria-labelledby="metadata-audit-heading">
        <h3
          id="metadata-audit-heading"
          className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Metadata and canonical analysis
        </h3>
        <div className="mt-5 overflow-x-auto border-b border-[var(--line)]">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-t border-b border-[var(--line)] text-xs text-[var(--text-muted)]">
                <th className="py-3.5 pr-4 font-medium">Route</th>
                <th className="px-4 py-3.5 font-medium">Baseline pattern</th>
                <th className="px-4 py-3.5 font-medium">Recommended pattern</th>
                <th className="py-3.5 pl-4 font-medium">Description and canonical check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {data.metadataAnalysis.map((row) => (
                <tr key={row.page} className="align-top">
                  <td className="py-4 pr-4 font-mono text-xs font-medium text-[var(--text-primary)]">
                    {row.page}
                  </td>
                  <td className="px-4 py-4 text-[var(--text-muted)]">{row.currentTitle}</td>
                  <td className="px-4 py-4 font-medium text-[var(--text-primary)]">
                    {row.recommendedTitle}
                  </td>
                  <td className="py-4 pl-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    <div className="text-[var(--text-primary)]">{row.metaDescriptionStatus}</div>
                    <div className="mt-1">{row.canonicalStatus}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Keyword Research & Competitor Analysis */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <section aria-labelledby="keyword-heading" className="lg:col-span-7">
          <h3
            id="keyword-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Keyword and intent architecture
          </h3>
          <div className="mt-5 overflow-x-auto border-b border-[var(--line)]">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-t border-b border-[var(--line)] text-xs text-[var(--text-muted)]">
                  <th className="py-3 pr-3 font-medium">Cluster</th>
                  <th className="px-3 py-3 font-medium">Query pattern</th>
                  <th className="px-3 py-3 font-medium">Intent</th>
                  <th className="py-3 pl-3 font-medium">Target page</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {data.keywordResearch.map((kw) => (
                  <tr key={kw.cluster} className="align-top">
                    <td className="py-3.5 pr-3 font-medium text-[var(--text-primary)]">
                      {kw.cluster}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-[var(--text-muted)]">
                      {kw.primaryKeyword}
                    </td>
                    <td className="px-3 py-3.5 text-xs text-[var(--text-muted)]">
                      {kw.searchIntent}, {kw.priority}
                    </td>
                    <td className="py-3.5 pl-3 text-xs text-[var(--text-primary)]">
                      {kw.targetPage}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section aria-labelledby="competitor-heading" className="lg:col-span-5">
          <h3
            id="competitor-heading"
            className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
          >
            Competitor structural benchmark
          </h3>
          <div className="mt-5 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {data.competitorAnalysis.map((comp) => (
              <div key={comp.competitor} className="py-5">
                <p className="text-base font-semibold text-[var(--text-primary)]">
                  {comp.competitor}
                </p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Focus: {comp.positioningFocus}
                </p>
                <dl className="mt-3 space-y-2 text-xs">
                  <div>
                    <dt className="text-[var(--text-muted)]">Strength</dt>
                    <dd className="mt-0.5 text-[var(--text-primary)]">{comp.structuralStrength}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--text-muted)]">Exploitable gap</dt>
                    <dd className="mt-0.5 text-[var(--text-primary)]">{comp.identifiedGap}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Identified Issues & Recommendations (Zero left border bars) */}
      <section aria-labelledby="issues-heading">
        <h3
          id="issues-heading"
          className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Identified technical issues and prioritized recommendations
        </h3>
        <div className="mt-5 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
          {data.identifiedIssues.map((issue) => (
            <div key={issue.id} className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="text-base font-semibold text-[var(--text-primary)]">{issue.area}</p>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  Severity: {issue.severity}
                </p>
              </div>

              <div className="space-y-2 text-sm lg:col-span-5">
                <p className="font-medium text-[var(--text-primary)]">{issue.finding}</p>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  Impact: {issue.impact}
                </p>
              </div>

              <div className="text-sm lg:col-span-4">
                <p className="text-xs text-[var(--text-muted)]">Recommended fix</p>
                <p className="mt-1 text-sm leading-relaxed text-[var(--text-primary)]">
                  {issue.recommendation}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Proposed Implementation Roadmap */}
      <section aria-labelledby="roadmap-heading">
        <h3
          id="roadmap-heading"
          className="text-xl font-semibold tracking-tight text-[var(--text-primary)]"
        >
          Proposed implementation roadmap
        </h3>
        <div className="mt-5 grid grid-cols-1 gap-8 md:grid-cols-3">
          {data.roadmap.map((step) => (
            <div key={step.phase} className="border-t border-[var(--line)] pt-5">
              <p className="text-xs text-[var(--text-muted)]">{step.timeframe}</p>
              <h4 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">{step.phase}</h4>
              <p className="mt-1 text-xs text-[var(--text-muted)]">{step.focus}</p>
              <ul className="mt-4 space-y-2 border-t border-[var(--line)] pt-4 text-sm text-[var(--text-primary)]">
                {step.actions.map((action) => (
                  <li key={action}>{action}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
