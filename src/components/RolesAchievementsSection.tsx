import React from 'react';
import { Award, ExternalLink } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';

export const RolesAchievementsSection: React.FC = () => {
  const { roles, achievements, achievementIntro, chapters } = portfolioData;

  return (
    <section
      id="roles"
      aria-labelledby="roles-heading"
      className="mx-auto max-w-6xl border-t border-[var(--line-dark)] px-4 py-16 sm:px-6 sm:py-24"
    >
      {/* Part 1: Roles & Communities */}
      <div>
        <p className="font-marker text-lg text-[var(--color-3-accent)]">
          Campus &amp; Community Leadership
        </p>
        <h2
          id="roles-heading"
          className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--ink-light)] sm:text-5xl"
        >
          Roles &amp; Communities
        </h2>

        <div className="mt-10 grid min-w-0 gap-8 md:grid-cols-2">
          {roles.map((role, index) => {
            const isEdc = role.id === 'role-edc';
            const badgeStyle = isEdc
              ? 'bg-[var(--color-2-mood)] text-white'
              : 'bg-[var(--color-3-accent)] text-[var(--ink-dark)]';
            const tapeStyle =
              index % 2 === 0
                ? 'bg-[var(--color-3-accent)]'
                : 'bg-[var(--color-2-mood)]';

            return (
              <article
                key={role.id}
                className="relative flex min-w-0 flex-col border border-[var(--line-dark)] bg-[#141418] p-6 pt-8 shadow-[0_16px_40px_rgba(0,0,0,0.45)] sm:p-8 sm:pt-9"
              >
                <div
                  aria-hidden="true"
                  className={`ripped-tape pointer-events-none absolute -top-2.5 left-6 h-5 w-24 -rotate-2 ${tapeStyle} opacity-90`}
                />

                <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3">
                  <div className="min-w-0 self-center lg:self-start">
                    <span
                      className={`inline-block px-3 py-1 font-mono text-xs font-bold uppercase ${badgeStyle}`}
                    >
                      {role.role}
                    </span>
                  </div>

                  {role.logoSrc && (
                    <div className="h-14 w-14 shrink-0 overflow-hidden border border-[var(--line-dark)] bg-[#09090B] sm:h-16 sm:w-16 lg:row-span-2">
                      {isEdc ? (
                        <img
                          src={role.logoSrc}
                          alt={`${role.org} poster preview`}
                          loading="lazy"
                          className="poster-crop-bottom h-[108%] w-full object-cover object-top"
                        />
                      ) : (
                        <img
                          src={role.logoSrc}
                          alt={`${role.org} emblem`}
                          loading="lazy"
                          className="h-full w-full object-contain p-1.5"
                        />
                      )}
                    </div>
                  )}

                  <h3 className="col-span-2 min-w-0 font-display text-xl font-extrabold leading-tight text-[var(--ink-light)] [overflow-wrap:anywhere] md:text-[1.15rem] lg:col-span-1 lg:text-[1.35rem] xl:text-2xl">
                    {role.org}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {role.summary}
                </p>

                <ul
                  className="mt-5 space-y-2.5"
                  aria-label={`${role.org} key contributions`}
                >
                  {role.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-light)]/90"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--color-2-mood)]"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <blockquote className="mt-6 border-t border-[var(--line-dark)] pt-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {role.takeaway}
                </blockquote>

                {role.externalUrl && (
                  <div className="mt-6 pt-1">
                    <a
                      href={role.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[var(--color-3-accent)] px-4 py-2.5 font-mono text-xs font-bold text-[var(--ink-dark)] transition-colors hover:bg-[#d8ff66]"
                    >
                      <span>Visit Live Site — edcaitr.vercel.app</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Part 2: Achievements & Hackathons (Ticket-Stub / Stamp Cards) */}
      <div className="mt-20 border-t border-[var(--line-dark)] pt-14">
        <div className="max-w-3xl">
          <p className="font-marker text-lg text-[var(--color-2-mood)]">
            Shipping Under Constraints
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[var(--ink-light)] sm:text-4xl">
            Achievements &amp; Hackathons
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            {achievementIntro}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => {
            const isLime = index % 2 === 0;
            return (
              <article
                key={item.id}
                className="relative flex flex-col border border-[var(--line-dark)] bg-[#131317]"
              >
                {/* Ticket Stub Top Band */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-dashed border-[var(--line-dark)] bg-[#0E0E11] px-5 py-4">
                  <div className="flex items-center gap-2.5">
                    <Award
                      className={`h-4 w-4 shrink-0 ${
                        isLime
                          ? 'text-[var(--color-3-accent)]'
                          : 'text-[var(--color-2-mood)]'
                      }`}
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h4 className="font-display text-xl font-extrabold text-[var(--ink-light)]">
                      {item.title}
                    </h4>
                  </div>

                  <span
                    className={`inline-block -rotate-1 px-2.5 py-1 font-mono text-[11px] font-bold uppercase ${
                      isLime
                        ? 'bg-[var(--color-3-accent)] text-[var(--ink-dark)]'
                        : 'bg-[var(--color-2-mood)] text-white'
                    }`}
                  >
                    {item.award}
                  </span>
                </div>

                {/* Ticket Body */}
                <div className="p-5">
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Part 3: Flexible Undated Chapters */}
      <div className="mt-20 border-t border-[var(--line-dark)] pt-14">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-marker text-lg text-[var(--color-3-accent)]">
              Work In Progress
            </p>
            <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[var(--ink-light)] sm:text-3xl">
              Chapters
            </h3>
          </div>
          <p className="font-mono text-xs text-[var(--ink-muted)]">
            Flexible timeline without arbitrary dates
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {chapters.map((chapter, index) => (
            <div
              key={chapter.id}
              className="relative flex flex-col justify-between border border-[var(--line-dark)] bg-[#141418] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-lg font-bold text-[var(--ink-light)]">
                    {chapter.label}
                  </h4>
                  <span
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 shrink-0 ${
                      index % 2 === 0
                        ? 'bg-[var(--color-3-accent)]'
                        : 'bg-[var(--color-2-mood)]'
                    }`}
                  />
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {chapter.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

