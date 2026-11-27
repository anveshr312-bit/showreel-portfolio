import React from 'react';
import { ArrowUpRight, Play, Sparkles, Film, Compass } from 'lucide-react';
import TiltedCard from './reactbits/TiltedCard';
import DynamicWeight from './originkit/DynamicWeight';
import SpotlightText from './originkit/SpotlightText';

interface HeroProps {
  isDark: boolean;
  onToggleTheme: (dark: boolean) => void;
  onExploreWork: () => void;
  onOpenReelModal: () => void;
  onNavigateProject: (slug: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreWork, onOpenReelModal }) => {
  return (
    <section
      id="overview"
      aria-label="Introduction and Creative Practice"
      className="relative z-10 w-full overflow-hidden border-b border-[var(--line)] bg-[#09090b] text-white selection:bg-[#c6ff33] selection:text-black"
    >
      {/* Architectural Background Subtle Grid */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"
        aria-hidden="true"
      />

      {/* Ambient glow accent */}
      <div
        className="pointer-events-none absolute top-12 left-1/4 h-[350px] w-[500px] -translate-x-1/2 rounded-full bg-[#c6ff33]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px] px-6 py-8 sm:px-8 lg:px-12">
        {/* Top Telemetry Bar (Tysha style) */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          <div className="flex items-center gap-2.5">
            <span className="flex h-2 w-2 rounded-full bg-[#c6ff33] animate-pulse" />
            <span className="text-neutral-200">Available for founding design & creative roles</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5 text-neutral-400">
              <Compass size={13} className="text-[#c6ff33]" />
              Indore, IN &middot; 22.7196&deg; N, 75.8577&deg; E
            </span>
            <span className="text-white/20">|</span>
            <span className="text-neutral-400">4K Motion &middot; Brand &middot; Web Systems</span>
          </div>
          <div className="font-mono text-neutral-400">
            01 / 06 &middot; DIRECTION
          </div>
        </div>

        {/* Main Editorial Grid */}
        <div className="grid grid-cols-1 gap-12 py-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left Column: Monumental Editorial Statement */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-[#c6ff33]">
              <Sparkles size={12} className="text-[#c6ff33]" />
              <span>Independent Creative & Technologist</span>
            </div>

            <h1 className="mt-6 text-5xl font-black tracking-[-0.04em] sm:text-7xl lg:text-[5.5rem] leading-[0.92] text-white">
              I MAKE <br />
              <span className="text-[#c6ff33]">IDEAS</span> <br />
              <span className="font-editorial italic font-normal text-neutral-200">HAPPEN.</span>
            </h1>

            <p className="mt-6 max-w-xl text-base sm:text-lg text-neutral-300 leading-relaxed font-light">
              I bring together visual direction, 3D motion graphics, and full-stack web engineering
              to translate ambitious concepts into visceral digital experiences.
            </p>

            {/* Tysha-style Metrics Table */}
            <div className="mt-8 grid grid-cols-3 gap-4 border-y border-white/10 py-5">
              <div>
                <p className="font-mono text-2xl sm:text-3xl font-extrabold text-[#c6ff33]">4K 60P</p>
                <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase text-neutral-400">Motion Master</p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="font-mono text-2xl sm:text-3xl font-extrabold text-white">14+ Assets</p>
                <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase text-neutral-400">Identity Systems</p>
              </div>
              <div className="border-l border-white/10 pl-4">
                <p className="font-mono text-2xl sm:text-3xl font-extrabold text-white">99/100</p>
                <p className="mt-0.5 font-mono text-[10px] sm:text-xs uppercase text-neutral-400">Web Performance</p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 rounded-xl bg-[#c6ff33] px-6 py-3.5 text-xs sm:text-sm font-bold text-black transition-all hover:bg-[#b0eb20] shadow-[0_0_24px_rgba(198,255,51,0.3)] cursor-pointer"
              >
                <span>Explore selected work</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={onOpenReelModal}
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-5 py-3.5 text-xs sm:text-sm font-medium text-white transition-all hover:bg-white/10 hover:border-white/40 cursor-pointer"
              >
                <Play size={14} className="text-[#c6ff33]" fill="#c6ff33" />
                <span>Watch 2026 Showreel</span>
                <span className="font-mono text-[10px] text-neutral-400">(00:26)</span>
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Portrait Card with Telemetry */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Outer Architectural Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-4 shadow-2xl backdrop-blur-md">
                <div className="flex items-center justify-between pb-3 font-mono text-[11px] text-neutral-400">
                  <span className="text-[#c6ff33]">ARCHIVE // 01</span>
                  <span>INDORE STUDIO</span>
                </div>

                <div className="relative overflow-hidden rounded-xl bg-neutral-950 aspect-[4/5]">
                  <TiltedCard
                    imageSrc="/showreel/portrait-shot.webp"
                    altText="Anvesh Rathore - Digital Creative and Technologist"
                    containerHeight="100%"
                    containerWidth="100%"
                    imageHeight="100%"
                    imageWidth="100%"
                    rotateAmplitude={8}
                    scaleOnHover={1.02}
                    glare={0.2}
                    radius={12}
                    showTooltip={false}
                  />

                  {/* Corner Watermark */}
                  <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-black/75 px-3 py-2 backdrop-blur-md text-[11px] font-mono">
                    <span className="text-white font-semibold">ANVESH RATHORE</span>
                    <span className="text-[#c6ff33]">CREATIVE TECH</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-white/10 font-mono text-[10px] text-neutral-400">
                  <span>SPEC: VISUAL DIRECTION</span>
                  <span>STATUS: ACTIVE &middot; 2026</span>
                </div>
              </div>

              {/* Decorative side accent pill */}
              <div className="absolute -bottom-4 -right-4 hidden sm:flex items-center gap-2 rounded-lg border border-white/15 bg-black/90 px-3 py-1.5 font-mono text-[11px] text-[#c6ff33] backdrop-blur-md shadow-xl">
                <Film size={12} />
                <span>Showreel Loaded</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Continuity Ticker Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
          <div className="flex flex-wrap items-center gap-6 text-neutral-300">
            <span className="text-[#c6ff33]">&bull; 01 MOTION GRAPHICS</span>
            <span>&bull; 02 3D BRAND SYSTEMS</span>
            <span>&bull; 03 WEB ARCHITECTURE</span>
            <span className="hidden sm:inline">&bull; 04 GROWTH & SEO</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-400">
            <span>SCROLL TO EXPLORE ARCHIVE</span>
            <span className="text-[#c6ff33]">&darr;</span>
          </div>
        </div>
      </div>
    </section>
  );
};
