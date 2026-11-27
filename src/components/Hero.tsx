import React from 'react';
import { portfolioData } from '../data/portfolioConfig';
import { BrandMark } from './collage/BrandMark';
import {
  HeroAboutScript,
  HeroBracketL,
  HeroChibiMascot,
  HeroCircularStamp,
  HeroFlameDoodle,
  HeroPinkFlameTail,
  HeroPinkSmiley,
  HeroPixelCursor,
  HeroStarburst,
  HeroStarDivider,
} from './collage/HeroDoodles';

interface HeroProps {
  onOpenConnect: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenConnect }) => {
  const { identity, hero, contact } = portfolioData;

  const pillLinks = [
    {
      id: 'email',
      label: contact.email,
      onClick: onOpenConnect,
      external: false,
    },
    {
      id: 'instagram',
      label: contact.instagramHandle,
      href: contact.instagramUrl,
      external: true,
    },
    {
      id: 'github',
      label: contact.githubHandle,
      href: contact.githubUrl,
      external: true,
    },
    {
      id: 'edc',
      label: 'edcaitr.vercel.app',
      href: contact.edcUrl,
      external: true,
    },
  ];

  return (
    <section
      id="hero"
      className="zine-grunge-bg relative overflow-hidden border-b border-[var(--line-dark)] pt-8 pb-14 sm:pt-12 sm:pb-18 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Polaroid Collage Cluster */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center px-6 pt-16 pb-10 sm:px-10 sm:pt-20 sm:pb-12 lg:col-span-6 lg:max-w-none">
            {/* Top-left flame + brush "About ME" + neon-pink X X smiley */}
            <div className="pointer-events-none absolute top-0 left-2 z-20 flex items-start gap-1 sm:left-6">
              <HeroFlameDoodle className="h-11 w-9 shrink-0 sm:h-14 sm:w-12" />
              <div className="mt-1 sm:mt-2">
                <HeroAboutScript className="h-11 w-36 sm:h-14 sm:w-44" />
              </div>
            </div>

            <div className="pointer-events-none absolute top-11 left-0 z-20 sm:top-14 sm:left-1">
              <HeroPinkSmiley className="h-12 w-14 sm:h-16 sm:w-20" />
            </div>

            {/* Left-edge circular rotating stamp ring */}
            <div className="pointer-events-none absolute top-1/2 left-0 z-20 -translate-y-1/2 sm:-left-1">
              <HeroCircularStamp className="h-24 w-24 sm:h-32 sm:w-32" />
            </div>

            {/* Top-right chibi skull/mascot doodle */}
            <div className="pointer-events-none absolute top-2 right-1 z-20 sm:top-3 sm:right-4">
              <HeroChibiMascot className="h-20 w-20 sm:h-28 sm:w-28" />
            </div>

            {/* Right-edge starburst sticker */}
            <div className="pointer-events-none absolute top-1/2 right-1 z-20 -translate-y-8 sm:right-4">
              <HeroStarburst className="h-16 w-16 sm:h-20 sm:w-20" />
            </div>

            {/* Sweeping neon-pink flame/wave behind bottom-right of Polaroid */}
            <div className="pointer-events-none absolute right-3 bottom-1 z-0 sm:right-8 sm:bottom-2">
              <HeroPinkFlameTail className="h-36 w-32 sm:h-48 sm:w-44" />
            </div>

            {/* Tilted Polaroid Print */}
            <div className="tilt-polaroid group relative z-10 w-full max-w-[260px] bg-[#EEEEEC] p-3 pb-5 shadow-[0_24px_60px_rgba(0,0,0,0.72)] sm:max-w-[320px] sm:p-4 sm:pb-6">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#141416]">
                <img
                  src={hero.portraitSrc}
                  alt={hero.portraitAlt}
                  className="h-full w-full object-cover object-top grayscale contrast-[1.18] brightness-[0.98] transition-[filter] duration-500 group-hover:grayscale-0 group-hover:contrast-100"
                />
                <div
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-black/15"
                  aria-hidden="true"
                />
              </div>

              <div className="mt-3.5 flex items-end justify-between gap-2 px-1 text-[#0C0C0E] sm:mt-4">
                <span className="font-marker text-sm leading-none tracking-wide underline decoration-2 underline-offset-4 sm:text-lg">
                  ANVESH RATHORE
                </span>
                <span className="font-marker text-xs leading-none tracking-wider text-[#3A3A38] sm:text-sm">
                  INDORE, IN
                </span>
              </div>
            </div>
          </div>

          {/* Right Typography & Intro Cluster */}
          <div className="relative z-10 lg:col-span-6">
            <div className="flex items-start justify-between gap-4">
              <h1 className="font-display text-[4.25rem] leading-[0.86] font-extrabold tracking-tight text-[#F4F4F0] sm:text-[5.5rem] lg:text-[6.5rem]">
                HI!!
              </h1>
              <HeroBracketL className="mt-2 hidden h-10 w-10 shrink-0 opacity-90 sm:block lg:h-12 lg:w-12" />
            </div>

            <p className="mt-5 max-w-xl text-base leading-relaxed font-medium text-[#F4F4F0] sm:text-lg">
              {identity.introParagraph}
            </p>
            <p className="mt-2 max-w-xl font-mono text-xs text-[#A8A8A2] sm:text-sm">
              {identity.tagline}
            </p>

            {/* Staggered stepped collage lead-ins */}
            <div className="mt-7 space-y-5">
              {hero.leadIns[0] && (
                <div className="sm:pl-6">
                  <p className="max-w-lg text-sm leading-relaxed text-[#F4F4F0]/90 sm:text-base">
                    <span className="mr-2 inline-block border-b-2 border-[#C6FF33] bg-[#F4F4F0]/10 px-1.5 py-0.5 font-display text-base font-extrabold tracking-tight text-[#F4F4F0] sm:text-lg">
                      {identity.leadIns[0]}
                    </span>
                    {hero.leadIns[0]}
                  </p>
                </div>
              )}

              {hero.leadIns[1] && (
                <div className="sm:pl-14">
                  <p className="max-w-lg text-sm leading-relaxed text-[#F4F4F0]/90 sm:text-base">
                    <span className="mr-2 inline-block border-b-2 border-[#FF1E6E] bg-[#F4F4F0]/10 px-1.5 py-0.5 font-display text-base font-extrabold tracking-tight text-[#F4F4F0] sm:text-lg">
                      {identity.leadIns[1]}
                    </span>
                    {hero.leadIns[1]}
                  </p>
                </div>
              )}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-6 sm:pl-6">
              <a
                href="#work"
                className="inline-flex items-center rounded-[4px] bg-[#C6FF33] px-5 py-3 font-mono text-xs font-bold text-[#0C0C0E] transition-colors hover:bg-[#d6ff66] sm:text-sm"
              >
                See what I&apos;ve made
              </a>
              <a
                href="#motion"
                className="border-b-2 border-[#FF1E6E] pb-1 font-mono text-xs font-semibold text-[#F4F4F0] transition-colors hover:text-[#FF1E6E] sm:text-sm"
              >
                Watch reels
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Monogram & Contact Pill Bar */}
        <div className="mt-14 flex flex-col items-center gap-5 border-t border-[var(--line-dark)] pt-10 sm:mt-16">
          <div className="flex flex-col items-center gap-2 text-center">
            <BrandMark
              className="h-11 w-11"
              variant="lime"
              title="A* Anvesh Rathore Monogram"
            />
            <span className="font-display text-xs font-extrabold tracking-[0.2em] text-[#F4F4F0] uppercase sm:text-sm">
              ANVESH RATHORE
            </span>
          </div>

          <div className="relative flex w-full flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {pillLinks.map((pill, index) => (
              <React.Fragment key={pill.id}>
                {pill.onClick ? (
                  <button
                    type="button"
                    onClick={pill.onClick}
                    className="rounded-full border border-[#F4F4F0]/40 bg-[#0C0C0E]/80 px-4 py-1.5 font-mono text-xs text-[#F4F4F0] transition-colors hover:border-[#C6FF33] hover:text-[#C6FF33] sm:px-5 sm:py-2 cursor-pointer"
                  >
                    {pill.label}
                  </button>
                ) : (
                  <a
                    href={pill.href}
                    target={pill.external ? '_blank' : undefined}
                    rel={pill.external ? 'noopener noreferrer' : undefined}
                    className="rounded-full border border-[#F4F4F0]/40 bg-[#0C0C0E]/80 px-4 py-1.5 font-mono text-xs text-[#F4F4F0] transition-colors hover:border-[#C6FF33] hover:text-[#C6FF33] sm:px-5 sm:py-2"
                  >
                    {pill.label}
                  </a>
                )}
                {index < pillLinks.length - 1 && (
                  <HeroStarDivider className="h-3.5 w-3.5 shrink-0" />
                )}
              </React.Fragment>
            ))}

            <div className="pointer-events-none hidden translate-y-4 md:block">
              <HeroPixelCursor className="h-7 w-7" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
