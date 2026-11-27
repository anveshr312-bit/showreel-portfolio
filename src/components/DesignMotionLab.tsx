import React, { useState } from 'react';
import { Play, Pause, Maximize2, Sparkles, ArrowUpRight, Film, Layers, Monitor, Palette } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import DynamicWeight from './originkit/DynamicWeight';
import DirectionHover from './originkit/DirectionHover';
import ScrambleText from './originkit/ScrambleText';
import SpotlightText from './originkit/SpotlightText';
import TiltedCard from './reactbits/TiltedCard';
import DitherVeil from './reactbits/DitherVeil';
import { MotionCanvasPreview } from './MotionCanvasPreview';
import { THEME_PALETTES } from '../data/themePalette';

interface DesignMotionLabProps {
  onNavigateProject: (slug: string) => void;
  onOpenReelModal: (index: number) => void;
  onOpenEnquiry: () => void;
}

type FilterCategory = 'all' | 'brand' | 'web' | 'motion';

export const DesignMotionLab: React.FC<DesignMotionLabProps> = ({
  onNavigateProject,
  onOpenReelModal,
  onOpenEnquiry,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [isPlayingMotion, setIsPlayingMotion] = useState(true);
  const [motionProgress, setMotionProgress] = useState(0.25);

  const featuredReel = portfolioConfig.motionShowcase[0] || {
    id: 'legacy-opener',
    title: 'Legacy and Leadership Opener',
    format: '16:9 4K',
    durationSeconds: 28,
  };

  const stagePalette = THEME_PALETTES.dark;

  return (
    <section
      id="motion"
      aria-label="Design and Motion Laboratory"
      className="relative z-10 w-full overflow-hidden border-t border-[var(--line)] bg-[#0c0d0e] py-20 px-4 sm:px-6 sm:py-28 lg:px-8 text-white selection:bg-[#c6ff33] selection:text-black"
    >
      {/* Vengeance UI ambient background glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[450px] w-[700px] -translate-x-1/2 rounded-full bg-[#c6ff33]/10 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-[#7d39eb]/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c6ff33]/30 bg-[#c6ff33]/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-[#c6ff33] backdrop-blur-md">
              <Sparkles size={13} className="text-[#c6ff33]" />
              <span>Design & Motion Lab</span>
            </div>

            <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.04em] sm:text-5xl lg:text-6xl text-white">
              <DynamicWeight text="Craft in motion & code." baseWeight={700} hoverWeight={900} />
            </h2>

            <p className="mt-3 max-w-2xl text-sm sm:text-base text-neutral-400 leading-relaxed">
              Curated experiments spanning brand identity systems, high-performance web architecture,
              and kinetic typography reels built for modern screens.
            </p>
          </div>

          {/* Vengeance UI filter pill switches */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Works', icon: Layers },
              { id: 'brand', label: 'Brand & Visuals', icon: Palette },
              { id: 'web', label: 'Web Systems', icon: Monitor },
              { id: 'motion', label: 'Motion Reels', icon: Film },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveFilter(id as FilterCategory)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all duration-300 cursor-pointer ${
                  activeFilter === id
                    ? 'bg-[#c6ff33] text-black font-semibold shadow-[0_0_20px_rgba(198,255,51,0.35)]'
                    : 'border border-white/15 bg-white/5 text-neutral-300 hover:border-white/30 hover:bg-white/10'
                }`}
              >
                <Icon size={13} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Master Showcase Grid (ReactBits + Vengeance UI + OriginKit Bento) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1: Large Cinema Motion Reel (Vengeance UI Video Canvas) */}
          {(activeFilter === 'all' || activeFilter === 'motion') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-7 flex flex-col justify-between shadow-2xl">
              <div className="flex items-center justify-between pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-[#c6ff33] animate-pulse" />
                  <span className="font-mono text-xs uppercase tracking-wider text-neutral-400">
                    Featured 16:9 Motion Reel
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-neutral-300">
                    ProRes 4K &middot; 60fps
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenReelModal(0)}
                    aria-label="Open fullscreen cinema player"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:border-[#c6ff33] hover:text-[#c6ff33] cursor-pointer"
                  >
                    <Maximize2 size={14} />
                  </button>
                </div>
              </div>

              {/* Interactive Motion Canvas Frame */}
              <div
                className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 shadow-inner"
                style={{ backgroundColor: stagePalette.canvas }}
              >
                <MotionCanvasPreview
                  item={{
                    ...featuredReel,
                    palette: {
                      bg: stagePalette.canvas,
                      fg: stagePalette.textPrimary,
                      accent: stagePalette.accent,
                    },
                  }}
                  isPlaying={isPlayingMotion}
                  progress={motionProgress}
                  onProgressTick={setMotionProgress}
                />

                {/* Floating controls overlay */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-black/75 px-3 py-2 backdrop-blur-md">
                  <button
                    type="button"
                    onClick={() => setIsPlayingMotion(!isPlayingMotion)}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#c6ff33] transition-colors cursor-pointer"
                  >
                    {isPlayingMotion ? <Pause size={14} /> : <Play size={14} />}
                    <span>{isPlayingMotion ? 'Pause sequence' : 'Play sequence'}</span>
                  </button>

                  <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-neutral-400">
                    <span>00:{Math.floor(motionProgress * 28).toString().padStart(2, '0')}</span>
                    <div className="h-1 w-24 overflow-hidden rounded-full bg-white/20">
                      <div
                        className="h-full bg-[#c6ff33] transition-all"
                        style={{ width: `${motionProgress * 100}%` }}
                      />
                    </div>
                    <span>00:28</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenReelModal(0)}
                    className="inline-flex items-center gap-1 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer"
                  >
                    <span>Launch Reel</span>
                    <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                    {featuredReel.title}
                  </h3>
                  <p className="mt-1 text-xs text-neutral-400">
                    Kinetic title reveal timed to percussive audio cues, engineered for stage screen openers.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenReelModal(0)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#c6ff33] hover:text-black transition-all cursor-pointer whitespace-nowrap"
                >
                  <Play size={13} />
                  <span>Play all 4 reels</span>
                </button>
              </div>
            </div>
          )}

          {/* Card 2: Brand Identity 3D Tilt Card (ReactBits TiltedCard) */}
          {(activeFilter === 'all' || activeFilter === 'brand') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-5 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Visual Systems & Print
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Elevara Brand
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  <DirectionHover text="Elevara Identity System" />
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Custom typographic hierarchy, high-contrast palette rules, and modular layout guides.
                </p>
              </div>

              <div className="my-5 overflow-hidden rounded-xl border border-white/10">
                <TiltedCard
                  imageSrc="/portfolio/brand-study.webp"
                  altText="Elevara brand identity design sheet"
                  containerHeight="220px"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={12}
                  scaleOnHover={1.03}
                  glare={0.25}
                  radius={8}
                  showTooltip={false}
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-neutral-400">14 Assets · 6 Templates</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateProject('elevara')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Explore case study</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 3: Web Systems Shader Card (ReactBits DitherVeil + OriginKit DynamicWeight) */}
          {(activeFilter === 'all' || activeFilter === 'web') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Web Architecture
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    EDC AITR
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  EDC AITR Digital Platform
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Engineered with Next.js & Tailwind CSS. Hover image below to trigger real-time WebGL dither shader.
                </p>
              </div>

              <div className="relative my-5 h-56 w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
                <img
                  src="/portfolio/systems-study.webp"
                  alt="EDC AITR web interface preview"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <DitherVeil
                    src="/portfolio/systems-study.webp"
                    fit="cover"
                    pattern="bayer"
                    palette="rgb"
                    pixelSize={2}
                    revealRadius={220}
                  />
                </div>
                <div className="absolute bottom-3 left-3 rounded-md bg-black/80 px-2.5 py-1 text-[11px] font-mono text-white/90 backdrop-blur-md">
                  WebGL Bayer Dither · Interactive
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <div className="flex items-center gap-3 font-mono text-xs text-neutral-400">
                  <span>99/100 Lighthouse</span>
                  <span>·</span>
                  <span>42% Sign-up uplift</span>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateProject('edc-aitr')}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Read technical build</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 4: Macro Craft & Interactive Spotlight (OriginKit SpotlightText + TiltedCard) */}
          {(activeFilter === 'all' || activeFilter === 'brand' || activeFilter === 'motion') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Macro Craft & Aesthetics
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Art Direction
                  </span>
                </div>

                <div className="text-2xl font-bold tracking-tight text-white">
                  <SpotlightText text="Modular Design Systems" />
                </div>
                <p className="mt-1 text-xs text-neutral-400">
                  Translating complex branding into frictionless multi-device component design.
                </p>
              </div>

              <div className="my-5 overflow-hidden rounded-xl border border-white/10">
                <TiltedCard
                  imageSrc="/portfolio/craft-study.webp"
                  altText="Macro craft details of portfolio projects"
                  containerHeight="220px"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.03}
                  glare={0.2}
                  radius={8}
                  showTooltip={false}
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">High-DPI WebP Assets</span>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Commission a project</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Quick Callout strip */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-neutral-900/90 via-neutral-900/70 to-neutral-900/90 p-6 sm:p-8 backdrop-blur-md">
          <div>
            <div className="text-lg sm:text-xl font-bold tracking-tight text-white">
              <ScrambleText text="Have a project in design, motion, or code?" />
            </div>
            <p className="mt-1 text-xs sm:text-sm text-neutral-400">
              Open to founding design engineer, digital growth, and creative technologist roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="rounded-xl bg-[#c6ff33] px-5 py-3 text-xs sm:text-sm font-bold text-black transition-all hover:bg-[#b0eb20] shadow-[0_0_24px_rgba(198,255,51,0.35)] cursor-pointer"
            >
              Start a conversation
            </button>
            <a
              href="https://github.com/anveshr312-bit"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-xs sm:text-sm font-medium text-white hover:bg-white/10 transition-colors"
            >
              GitHub (@anveshr312-bit)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesignMotionLab;
