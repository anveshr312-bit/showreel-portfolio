import React from 'react';
import { portfolioConfig } from '../data/portfolioConfig';
import DitherVeil from './reactbits/DitherVeil';
import ParticleText from './reactbits/ParticleText';

interface PracticeBentoSectionProps {
  isDark: boolean;
  onNavigateProject: (slug: string) => void;
  onNavigateSection: (sectionId: string) => void;
}

export const PracticeBentoSection: React.FC<PracticeBentoSectionProps> = ({ onNavigateProject }) => (
  <section id="overview" aria-label="Creative practice" className="scroll-mt-20 bg-[var(--canvas)] px-6 py-24 lg:px-10 lg:py-36">
    <div className="mx-auto max-w-[1440px]">
      <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <h2 className="max-w-[900px] text-[clamp(2.7rem,6vw,6rem)] font-bold leading-[1.02] tracking-[-.055em]">Ideas that hold up in design, motion, and code.</h2>
        <p className="max-w-md text-base leading-relaxed text-[var(--text-secondary)]">{portfolioConfig.owner.supportingCopy}</p>
      </div>
      <div className="mt-14 grid gap-5 md:grid-cols-[1.4fr_1fr]">
        <button type="button" onClick={() => onNavigateProject('elevara')} className="group relative min-h-[340px] overflow-hidden bg-[var(--surface-subtle)] text-left md:min-h-[540px] cursor-pointer">
          <img src="/showreel/cybertalks.webp" alt="CyberTalks 4.0 Stage Visuals & Keynote Identity" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"><DitherVeil src="/showreel/cybertalks.webp" fit="cover" pattern="bayer" palette="rgb" pixelSize={2} revealRadius={210} /></div>
          <span className="absolute bottom-5 left-5 z-10 bg-black/75 px-4 py-2 text-sm font-semibold text-white">Brand systems & 3D visual craft</span>
        </button>
        <div className="grid gap-5">
          <button type="button" onClick={() => onNavigateProject('edc-aitr')} className="group relative min-h-[250px] overflow-hidden bg-[var(--surface-subtle)] text-left cursor-pointer">
            <img src="/showreel/cyberknox-logo.webp" alt="Cyberknox 3D dimensional brand logo" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <span className="absolute bottom-5 left-5 bg-black/75 px-4 py-2 text-sm font-semibold text-white">Cyberknox 3D Brand Mark</span>
          </button>
          <div className="flex min-h-[250px] flex-col justify-between bg-[#7d39eb] p-7 text-white">
            <div className="relative h-24 w-full"><span className="absolute inset-0 text-[clamp(3.5rem,7vw,6rem)] font-black leading-none tracking-[-.07em]">MAKE</span><ParticleText text="MAKE" color="#ffffff" highlightColor="#c6ff33" fontSize="clamp(3.5rem,7vw,6rem)" fontWeight={800} density={5} intro="gather" trigger="mount" /></div>
            <p className="max-w-[280px] text-lg leading-snug">A small set of disciplines, working together from first sketch to final build.</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
