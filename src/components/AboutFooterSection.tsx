import React from 'react';
import { ChevronUp, Globe, Github, Instagram, Mail, MessageSquare } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';
import { SocialLink } from '../types/portfolio';
import { BrandMark } from './collage/BrandMark';
import {
  AboutBarcode,
  AboutCollarGraffiti,
  AboutCrosshair,
  AboutGraffitiTag,
} from './collage/AboutDoodles';

interface AboutFooterSectionProps {
  onOpenConnect: () => void;
}

function getSocialIcon(id: SocialLink['id']) {
  switch (id) {
    case 'email':
      return <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
    case 'instagram':
      return <Instagram className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
    case 'edc':
    default:
      return <Globe className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />;
  }
}

export const AboutFooterSection: React.FC<AboutFooterSectionProps> = ({ onOpenConnect }) => {
  const { identity, aboutResume } = portfolioData;

  return (
    <section
      id="about"
      className="newsprint-xerox-bg overflow-hidden border-t border-[var(--line-light)] pt-14 pb-12 text-[#0C0C0E] sm:pt-20 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Top Spread: Graffiti + Ripped Lime Tape Nameplate on Left, Giant ABOUT ME + Halftone Portrait on Right */}
        <div className="grid grid-cols-1 items-center gap-10 border-b border-[var(--line-light)] pb-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Nameplate */}
          <div className="flex flex-col items-start lg:col-span-5">
            <div className="relative inline-block pt-4 pb-6">
              <AboutGraffitiTag className="h-32 w-56 opacity-90 sm:h-40 sm:w-72" />
              <div className="ripped-tape relative z-10 -mt-10 ml-3 inline-block -rotate-3 bg-[#C6FF33] px-5 py-2.5 shadow-sm sm:px-6 sm:py-3">
                <span className="font-display text-xl font-extrabold tracking-tight text-[#0C0C0E] sm:text-2xl">
                  {identity.name}
                </span>
              </div>
            </div>

            <p className="mt-2 max-w-md font-mono text-xs leading-relaxed text-[#3A3A38] sm:text-sm">
              {identity.tagline}
            </p>
          </div>

          {/* Right: Monumental ABOUT ME backdrop + Halftone Portrait Cutout */}
          <div className="relative flex min-h-[260px] items-center justify-center sm:min-h-[320px] lg:col-span-7 lg:justify-end">
            {/* Decorative ABOUT / ME display layer with xerox echo */}
            <div
              className="pointer-events-none absolute inset-0 flex flex-col justify-center overflow-hidden select-none lg:items-end lg:pr-2"
              aria-hidden="true"
            >
              <div className="relative">
                <span className="block font-display text-[3.4rem] leading-[0.85] font-extrabold tracking-tighter text-[#0C0C0E]/15 translate-x-1.5 translate-y-0.5 uppercase sm:text-[5rem] xl:text-[6rem]">
                  ABOUT
                </span>
                <span className="absolute inset-0 block font-display text-[3.4rem] leading-[0.85] font-extrabold tracking-tighter text-[#0C0C0E] uppercase sm:text-[5rem] xl:text-[6rem]">
                  ABOUT
                </span>
              </div>
              <div className="relative mt-1">
                <span className="block font-display text-[3.4rem] leading-[0.85] font-extrabold tracking-tighter text-[#0C0C0E]/15 translate-x-1.5 translate-y-0.5 uppercase sm:text-[5rem] xl:text-[6rem]">
                  ME
                </span>
                <span className="absolute inset-0 block font-display text-[3.4rem] leading-[0.85] font-extrabold tracking-tighter text-[#0C0C0E] uppercase sm:text-[5rem] xl:text-[6rem]">
                  ME
                </span>
              </div>
            </div>

            {/* Accessible section heading */}
            <h2 className="sr-only">About Me</h2>

            {/* Halftone Portrait Cutout Composition */}
            <div className="relative z-10 mr-4 flex flex-col items-center sm:mr-14 lg:mr-44">
              {/* Tiny lime A* sticker above head */}
              <div className="mb-1.5 inline-flex h-7 w-7 items-center justify-center rounded-[2px] bg-[#C6FF33] shadow-sm">
                <BrandMark className="h-5 w-5" variant="dark" title="A* mark" />
              </div>

              <div className="relative w-48 sm:w-60">
                <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[2px] bg-[#C8C7C0]">
                  <img
                    src="/showreel/footer-profile.webp"
                    alt="Anvesh Rathore - Creative Technologist"
                    className="h-full w-full object-cover object-top grayscale contrast-[1.32] brightness-[1.03]"
                  />
                  {/* Halftone dot screen */}
                  <div
                    className="halftone-screen pointer-events-none absolute inset-0 opacity-75 mix-blend-multiply"
                    aria-hidden="true"
                  />
                  {/* Torn/feathered bottom vignette into newsprint */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#DFDED8] via-[#DFDED8]/80 to-transparent"
                    aria-hidden="true"
                  />
                </div>

                {/* Lime graffiti collar accent */}
                <div className="pointer-events-none absolute -right-8 bottom-8 z-20 sm:-right-10 sm:bottom-10">
                  <AboutCollarGraffiti className="h-14 w-32 sm:h-16 sm:w-36" />
                </div>
              </div>
            </div>

            {/* Mini barcode + metadata & crosshair at right margin */}
            <div className="absolute right-0 bottom-0 z-10 flex flex-col items-end gap-1">
              <AboutBarcode className="h-6 w-24 sm:h-7 sm:w-28" />
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#0C0C0E] uppercase">
                INDORE — PORT-02
              </span>
            </div>

            <div className="pointer-events-none absolute top-4 right-0 hidden sm:block">
              <AboutCrosshair className="h-5 w-5 opacity-70" />
            </div>
          </div>
        </div>

        {/* Lower 2-Column Layout: Narrative Bio & Skills on Left, Dark Zine Let's Connect Card on Right */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Bio Narrative, Defining Traits, and Soft Skills */}
          <div className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              {aboutResume.bioParagraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-[#1a1a1c]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Defining Traits */}
            <div className="pt-2">
              <h3 className="font-display text-base font-extrabold text-[#0C0C0E] uppercase tracking-wide">
                What Defines My Work
              </h3>
              <ul className="mt-3.5 flex flex-wrap gap-2.5">
                {aboutResume.traits.map((trait) => (
                  <li
                    key={trait.title}
                    title={trait.description}
                    className="rounded-[3px] border border-[#0C0C0E]/25 bg-[#EEEEEC] px-3.5 py-1.5 font-mono text-xs font-semibold text-[#0C0C0E] shadow-sm"
                  >
                    {trait.title}
                  </li>
                ))}
              </ul>
            </div>

            {/* Soft Skills */}
            <div className="pt-2">
              <h3 className="font-display text-base font-extrabold text-[#0C0C0E] uppercase tracking-wide">
                Core Strengths &amp; Mindset
              </h3>
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {aboutResume.softSkills.map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center gap-2.5 rounded-[3px] border border-[#0C0C0E]/15 bg-white/50 px-3 py-2 text-sm font-medium text-[#0C0C0E]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C6FF33]" />
                    <span>{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Dark Zine "my socials / Let's Connect" Footer Block */}
          <footer
            id="contact"
            className="zine-grunge-bg rounded-[8px] border border-[#0C0C0E] p-6 sm:p-8 text-[#F4F4F0] shadow-[8px_8px_0_#0C0C0E] lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-marker text-2xl text-[#C6FF33] sm:text-3xl">
                {aboutResume.socialsLabel}
              </h3>
              <span className="font-mono text-[10px] tracking-wider text-[#A8A8A2] uppercase">
                Available 2026
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#A8A8A2]">
              {aboutResume.contactInvite}
            </p>

            {/* Direct Connect Action Button */}
            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenConnect}
                className="w-full flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#d4ff4d] to-[#a6f01c] px-6 py-3.5 font-mono text-xs font-black uppercase tracking-wider text-[#0c0c0e] shadow-[0_4px_20px_rgba(198,255,51,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_6px_25px_rgba(198,255,51,0.5)] cursor-pointer"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Say Hello &middot; Open Connect Form</span>
              </button>
            </div>

            <ul className="mt-6 space-y-3">
              {aboutResume.socialLinks.map((social) => {
                const isEmail = social.id === 'email';
                return (
                  <li key={social.id}>
                    {isEmail ? (
                      <button
                        type="button"
                        onClick={onOpenConnect}
                        className="group w-full flex items-center gap-3 rounded-[4px] border border-transparent p-1.5 -mx-1.5 text-left transition-colors hover:border-[var(--line-dark)] hover:bg-white/[0.03] cursor-pointer"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] bg-[#C6FF33] text-[#0C0C0E] transition-colors group-hover:bg-[#d6ff66]">
                          {getSocialIcon(social.id)}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] text-[#A8A8A2]">
                            {social.label} (Click to compose)
                          </span>
                          <span className="block break-all text-sm font-medium text-[#F4F4F0] transition-colors group-hover:text-[#C6FF33]">
                            {social.value}
                          </span>
                        </div>
                      </button>
                    ) : (
                      <a
                        href={social.href}
                        target={social.isExternal ? '_blank' : undefined}
                        rel={social.isExternal ? 'noopener noreferrer' : undefined}
                        className="group flex items-center gap-3 rounded-[4px] border border-transparent p-1.5 -mx-1.5 transition-colors hover:border-[var(--line-dark)] hover:bg-white/[0.03]"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] bg-[#C6FF33] text-[#0C0C0E] transition-colors group-hover:bg-[#d6ff66]">
                          {getSocialIcon(social.id)}
                        </span>
                        <div className="min-w-0">
                          <span className="block font-mono text-[11px] text-[#A8A8A2]">
                            {social.label}
                          </span>
                          <span className="block break-all text-sm font-medium text-[#F4F4F0] transition-colors group-hover:text-[#C6FF33]">
                            {social.value}
                          </span>
                        </div>
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line-dark)] pt-5">
              <span className="font-mono text-xs text-[#A8A8A2]">
                {identity.name} — {identity.location}
              </span>
              <a
                href="#hero"
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[var(--line-dark)] px-3 py-1.5 font-mono text-xs font-semibold text-[#F4F4F0] transition-colors hover:border-[#C6FF33] hover:text-[#C6FF33]"
              >
                <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Back to top</span>
              </a>
            </div>
          </footer>
        </div>
      </div>
    </section>
  );
};
