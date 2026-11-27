import React, { useState } from 'react';
import { StrategyCaseStudyData } from '../types/portfolio';
import { ImageFrame } from './ImageFrame';

interface StrategyCaseStudyTemplateProps {
  data: StrategyCaseStudyData;
}

export const StrategyCaseStudyTemplate: React.FC<StrategyCaseStudyTemplateProps> = ({ data }) => {
  const [selectedWeek, setSelectedWeek] = useState<'all' | 1 | 2 | 3 | 4>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('all');

  const platforms = ['all', 'LinkedIn', 'Instagram', 'X / Threads', 'YouTube Shorts'];

  const filteredCalendar = data.calendar30Day.filter((entry) => {
    const matchesWeek = selectedWeek === 'all' || entry.week === selectedWeek;
    const matchesPlatform = selectedPlatform === 'all' || entry.platform === selectedPlatform;
    return matchesWeek && matchesPlatform;
  });

  return (
    <div className="space-y-16 border-t border-[var(--line)] pt-12">
      {/* Transparent Concept Demonstration Notice */}
      <div className="border-b border-[var(--line)] pb-6">
        <p className="text-xs text-[var(--text-muted)]">Strategy demonstration notice</p>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-[var(--text-primary)]">
          {data.conceptDisclaimer}
        </p>
      </div>

      {/* Brand Overview & Objectives */}
      <section className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs text-[var(--text-muted)]">Concept brand overview</p>
          <h3 className="mt-2 text-2xl font-semibold text-[var(--text-primary)]">
            {data.brandOverview.name}
          </h3>
          <p className="mt-1 text-xs text-[var(--text-muted)]">
            {data.brandOverview.category}, {data.brandOverview.stage}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
            {data.brandOverview.summary}
          </p>
        </div>

        <div className="lg:col-span-6">
          <p className="text-xs text-[var(--text-muted)]">Campaign objectives</p>
          <ul className="mt-3 divide-y divide-[var(--line)] border-t border-b border-[var(--line)] text-sm leading-relaxed text-[var(--text-primary)]">
            {data.campaignObjectives.map((obj) => (
              <li key={obj} className="py-3.5">
                {obj}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Target Audience & Market Positioning */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Target audience segments
          </h3>
          <div className="mt-5 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {data.targetAudience.map((aud) => (
              <div key={aud.segment} className="py-5">
                <p className="text-base font-semibold text-[var(--text-primary)]">{aud.segment}</p>
                <div className="mt-3 grid grid-cols-1 gap-4 text-xs sm:grid-cols-2">
                  <div>
                    <span className="text-[var(--text-muted)]">Core friction</span>
                    <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                      {aud.painPoints}
                    </p>
                  </div>
                  <div>
                    <span className="text-[var(--text-muted)]">Decision triggers</span>
                    <p className="mt-1 leading-relaxed text-[var(--text-primary)]">
                      {aud.decisionTriggers}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Market positioning
          </h3>
          <div className="mt-5 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {data.marketPositioning.map((pos) => (
              <div key={pos.axis} className="py-4">
                <p className="text-xs text-[var(--text-muted)]">{pos.axis}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                  {pos.insight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content Pillars & Platform Strategy */}
      <section>
        <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          Content pillars
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {data.contentPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col justify-between border-t border-[var(--line)] pt-5"
            >
              <div>
                <h4 className="text-lg font-semibold text-[var(--text-primary)]">{pillar.title}</h4>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {pillar.purpose}
                </p>
              </div>
              <p className="mt-4 border-t border-[var(--line)] pt-3 text-xs text-[var(--text-muted)]">
                {pillar.formats.join(', ')}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          Platform distribution strategy
        </h3>
        <div className="mt-5 overflow-x-auto border-b border-[var(--line)]">
          <table className="w-full min-w-[620px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-t border-b border-[var(--line)] text-xs text-[var(--text-muted)]">
                <th className="py-3.5 pr-4 font-medium">Platform</th>
                <th className="px-4 py-3.5 font-medium">Strategic role</th>
                <th className="px-4 py-3.5 font-medium">Cadence</th>
                <th className="py-3.5 pl-4 font-medium">Creative execution</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {data.platformStrategy.map((p) => (
                <tr key={p.platform} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-[var(--text-primary)]">{p.platform}</td>
                  <td className="px-4 py-4 text-[var(--text-primary)]">{p.role}</td>
                  <td className="px-4 py-4 font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">
                    {p.cadence}
                  </td>
                  <td className="py-4 pl-4 text-xs leading-relaxed text-[var(--text-muted)]">
                    {p.creativeApproach}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive 30-Day Content Calendar */}
      <section aria-labelledby="calendar-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-[var(--line)] pb-5 lg:flex-row lg:items-end">
          <div>
            <h3
              id="calendar-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]"
            >
              Thirty-day content calendar
            </h3>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Filterable execution schedule across weeks and distribution channels.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              {(['all', 1, 2, 3, 4] as const).map((w) => (
                <button
                  key={String(w)}
                  type="button"
                  onClick={() => setSelectedWeek(w)}
                  className={`py-1 text-xs cursor-pointer whitespace-nowrap ${
                    selectedWeek === w
                      ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {w === 'all' ? 'All weeks' : `Week ${w}`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {platforms.map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setSelectedPlatform(plat)}
                  className={`py-1 text-xs cursor-pointer whitespace-nowrap ${
                    selectedPlatform === plat
                      ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {plat === 'all' ? 'All channels' : plat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto border-b border-[var(--line)]">
          <table className="w-full min-w-[700px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-t border-b border-[var(--line)] text-xs text-[var(--text-muted)]">
                <th className="py-3 pr-3 font-medium">Day</th>
                <th className="px-3 py-3 font-medium">Channel</th>
                <th className="px-3 py-3 font-medium">Pillar and format</th>
                <th className="px-3 py-3 font-medium">Topic</th>
                <th className="py-3 pl-3 font-medium">Call to action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {filteredCalendar.map((item) => (
                <tr key={`${item.day}-${item.platform}`} className="align-top">
                  <td className="py-3.5 pr-3 font-mono text-xs tabular-nums text-[var(--text-muted)] whitespace-nowrap">
                    Day {item.day}
                  </td>
                  <td className="px-3 py-3.5 font-medium text-[var(--text-primary)] whitespace-nowrap">
                    {item.platform}
                  </td>
                  <td className="px-3 py-3.5 text-xs text-[var(--text-muted)]">
                    <div className="text-[var(--text-primary)]">{item.pillar}</div>
                    <div>{item.format}</div>
                  </td>
                  <td className="px-3 py-3.5 text-sm text-[var(--text-primary)]">{item.topic}</td>
                  <td className="py-3.5 pl-3 text-xs text-[var(--text-muted)]">{item.cta}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Sample Creatives & Reel Concepts */}
      <section className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Sample campaign creatives
          </h3>
          <div className="mt-5 grid grid-cols-1 gap-8 sm:grid-cols-2">
            {data.sampleCreatives.map((creative) => (
              <div key={creative.title}>
                <ImageFrame
                  src={creative.image}
                  alt={creative.title}
                  aspectClassName="aspect-[4/3]"
                />
                <p className="mt-3 text-xs text-[var(--text-muted)]">{creative.format}</p>
                <h4 className="mt-1 text-base font-semibold text-[var(--text-primary)]">
                  {creative.title}
                </h4>
                <p className="mt-2 text-base leading-snug text-[var(--text-primary)]">
                  &ldquo;{creative.headline}&rdquo;
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {creative.visualNote}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
            Short-form reel concepts
          </h3>
          <div className="mt-5 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
            {data.reelConcepts.map((reel) => (
              <div key={reel.id} className="py-5">
                <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
                  <span>{reel.title}</span>
                  <span>{reel.duration}</span>
                </div>
                <p className="mt-2 text-sm text-[var(--text-primary)]">
                  <strong className="font-medium">Hook:</strong> {reel.hook}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {reel.visualStructure}
                </p>
                <p className="mt-3 text-xs text-[var(--text-primary)]">
                  Objective: {reel.objective}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KPI Framework */}
      <section>
        <h3 className="text-xl font-semibold tracking-tight text-[var(--text-primary)]">
          KPI and measurement framework
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
          {data.kpiFramework.map((kpi) => (
            <div key={kpi.funnelStage} className="border-t border-[var(--line)] pt-5">
              <p className="text-xs text-[var(--text-muted)]">{kpi.funnelStage}</p>
              <p className="mt-2 text-base font-semibold text-[var(--text-primary)]">
                {kpi.primaryMetric}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                {kpi.measurementMethod}
              </p>
              <p className="mt-3 text-xs text-[var(--text-primary)]">
                Review cadence: {kpi.reviewCadence}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
