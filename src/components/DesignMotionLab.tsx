import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  Maximize2,
  Sparkles,
  ArrowUpRight,
  Film,
  Layers,
  Monitor,
  Palette,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import DynamicWeight from './originkit/DynamicWeight';
import DirectionHover from './originkit/DirectionHover';
import ScrambleText from './originkit/ScrambleText';
import SpotlightText from './originkit/SpotlightText';
import TiltedCard from './reactbits/TiltedCard';
import DitherVeil from './reactbits/DitherVeil';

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
  const [isMainReelPlaying, setIsMainReelPlaying] = useState(false);
  const [isMainReelMuted, setIsMainReelMuted] = useState(true);
  const [mainReelProgress, setMainReelProgress] = useState(0);

  const mainVideoRef = useRef<HTMLVideoElement>(null);
  const card2VideoRef = useRef<HTMLVideoElement>(null);
  const card3VideoRef = useRef<HTMLVideoElement>(null);

  const toggleMainReel = () => {
    if (!mainVideoRef.current) return;
    if (isMainReelPlaying) {
      mainVideoRef.current.pause();
      setIsMainReelPlaying(false);
    } else {
      mainVideoRef.current.play().catch(() => {});
      setIsMainReelPlaying(true);
    }
  };

  const toggleMainMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!mainVideoRef.current) return;
    mainVideoRef.current.muted = !isMainReelMuted;
    setIsMainReelMuted(!isMainReelMuted);
  };

  return (
    <section
      id="motion"
      aria-label="Design and Motion Laboratory"
      className="relative z-10 w-full overflow-hidden border-t border-[var(--line)] bg-[#09090b] py-20 px-4 sm:px-6 sm:py-28 lg:px-8 text-white selection:bg-[#c6ff33] selection:text-black"
    >
      {/* Vengeance UI ambient background glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-[#c6ff33]/10 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 h-[450px] w-[600px] rounded-full bg-[#7d39eb]/15 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1400px]">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#c6ff33]/30 bg-[#c6ff33]/10 px-3.5 py-1 text-xs font-mono uppercase tracking-widest text-[#c6ff33] backdrop-blur-md">
              <Sparkles size={13} className="text-[#c6ff33]" />
              <span>02 / 06 &middot; Showreel &amp; Visual Lab</span>
            </div>

            <h2 className="mt-3 text-3xl font-black tracking-[-0.04em] sm:text-5xl lg:text-6xl text-white">
              <DynamicWeight text="Craft in motion & code." baseWeight={700} hoverWeight={900} />
            </h2>

            <p className="mt-3 max-w-2xl text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
              High-octane 3D kinetic reels, architectural brand identity systems, and WebGL shader
              experiments engineered with sub-second performance.
            </p>
          </div>

          {/* Vengeance UI filter pill switches */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Works', icon: Layers },
              { id: 'motion', label: 'Motion & Films', icon: Film },
              { id: 'brand', label: '3D & Brand', icon: Palette },
              { id: 'web', label: 'Web Systems', icon: Monitor },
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

        {/* Master Bento Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {/* Card 1: Large Featured Cinema Motion Reel (0108 Kinetic Anthem) */}
          {(activeFilter === 'all' || activeFilter === 'motion') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-8 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-2.5 w-2.5 rounded-full bg-[#c6ff33] animate-pulse" />
                    <span className="font-mono text-xs uppercase tracking-wider text-neutral-300 font-semibold">
                      Featured 16:9 Motion Reel &middot; 0108 Anthem
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-[#c6ff33]">
                      4K 60FPS ProRes Master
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

                {/* Video Container (Preload None + Poster for Fast Load) */}
                <div
                  className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer shadow-inner"
                  onClick={toggleMainReel}
                >
                  <video
                    ref={mainVideoRef}
                    src="/showreel/reel-main.mp4"
                    poster="/showreel/reel-main-poster.webp"
                    preload="none"
                    muted={isMainReelMuted}
                    loop
                    playsInline
                    onTimeUpdate={(e) => {
                      const v = e.currentTarget;
                      if (v.duration) setMainReelProgress(v.currentTime / v.duration);
                    }}
                    className="h-full w-full object-cover"
                  />

                  {/* Play Overlay if paused */}
                  {!isMainReelPlaying && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[2px] transition-opacity">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#c6ff33] text-black shadow-[0_0_30px_rgba(198,255,51,0.5)] transition-transform hover:scale-110">
                        <Play size={24} fill="currentColor" className="ml-1" />
                      </div>
                    </div>
                  )}

                  {/* Floating Video Control Bar */}
                  <div
                    className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-lg bg-black/80 px-3 py-2 backdrop-blur-md"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={toggleMainReel}
                        className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-[#c6ff33] transition-colors cursor-pointer"
                      >
                        {isMainReelPlaying ? <Pause size={14} /> : <Play size={14} />}
                        <span>{isMainReelPlaying ? 'Pause' : 'Play 4K'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={toggleMainMute}
                        className="text-neutral-400 hover:text-white transition-colors cursor-pointer"
                        aria-label={isMainReelMuted ? 'Unmute' : 'Mute'}
                      >
                        {isMainReelMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
                      </button>
                    </div>

                    <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-neutral-400">
                      <span>00:{Math.floor(mainReelProgress * 26).toString().padStart(2, '0')}</span>
                      <div className="h-1 w-28 overflow-hidden rounded-full bg-white/20">
                        <div
                          className="h-full bg-[#c6ff33] transition-all"
                          style={{ width: `${mainReelProgress * 100}%` }}
                        />
                      </div>
                      <span>00:26</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenReelModal(0)}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer"
                    >
                      <span>Full Cinema</span>
                      <ArrowUpRight size={13} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-white/10">
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                    0108 Kinetic Motion Anthem
                  </h3>
                  <p className="mt-1 text-xs text-neutral-400">
                    High-octane 3D title reveal and kinetic sequencing engineered for widescreen stage screens.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenReelModal(0)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#c6ff33] hover:text-black transition-all cursor-pointer whitespace-nowrap"
                >
                  <Play size={13} fill="currentColor" />
                  <span>Launch Cinema Player (3 Reels)</span>
                </button>
              </div>
            </div>
          )}

          {/* Card 2: Shobhit Gour 9:16 Vertical Reel */}
          {(activeFilter === 'all' || activeFilter === 'motion') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-4 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Vertical Motion Reel
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    9:16 Feed
                  </span>
                </div>

                <h3 className="text-xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  Shobhit Gour Digital Film
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Rhythmic motion cuts, rapid typography, and platform-adapted framing.
                </p>
              </div>

              {/* Vertical Video Element */}
              <div
                className="relative my-4 aspect-[9/16] max-h-[300px] w-full mx-auto overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer group/vid"
                onClick={() => onOpenReelModal(2)}
              >
                <video
                  ref={card3VideoRef}
                  src="/showreel/reel-shobhit.mp4"
                  poster="/showreel/reel-shobhit-poster.webp"
                  preload="none"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover"
                />

                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover/vid:opacity-0 transition-opacity">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c6ff33] text-black shadow-lg">
                    <Play size={18} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>

                <div className="absolute bottom-2 left-2 right-2 rounded bg-black/80 px-2 py-1 text-[10px] font-mono text-center text-white/90">
                  Hover to Preview &middot; Click for Cinema
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">00:15 &middot; Social Cut</span>
                <button
                  type="button"
                  onClick={() => onOpenReelModal(2)}
                  className="inline-flex items-center gap-1 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer"
                >
                  <span>Play Vertical Film</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 3: CyberTalks 4.0 Stage Visuals (TiltedCard) */}
          {(activeFilter === 'all' || activeFilter === 'brand') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    3D Stage &amp; Keynote Identity
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Cyberknox
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  <DirectionHover text="CyberTalks 4.0 Stage Identity" />
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Dimensional typography, vector grid aesthetics, and spatial stage visual system for national tech forum.
                </p>
              </div>

              <div className="my-5 overflow-hidden rounded-xl border border-white/10">
                <TiltedCard
                  imageSrc="/showreel/cybertalks.webp"
                  altText="CyberTalks 4.0 Keynote Identity"
                  containerHeight="240px"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={10}
                  scaleOnHover={1.03}
                  glare={0.25}
                  radius={8}
                  showTooltip={false}
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">Auditorium Keynote &middot; High DPI</span>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Request stage identity</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 4: Cyberknox 3D Brand Mark (DitherVeil Shader Card) */}
          {(activeFilter === 'all' || activeFilter === 'brand') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    3D Brand Mark &amp; Vector System
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Cyberknox
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  Cyberknox 3D Brand Mark
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Neon-lit dimensional mark. Hover image below to trigger real-time WebGL Bayer dither shader.
                </p>
              </div>

              <div className="relative my-5 h-60 w-full overflow-hidden rounded-xl border border-white/10 bg-neutral-950">
                <img
                  src="/showreel/cyberknox-logo.webp"
                  alt="Cyberknox 3D Brand Logo"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <DitherVeil
                    src="/showreel/cyberknox-logo.webp"
                    fit="cover"
                    pattern="bayer"
                    palette="rgb"
                    pixelSize={2}
                    revealRadius={240}
                  />
                </div>
                <div className="absolute bottom-3 left-3 rounded-md bg-black/80 px-2.5 py-1 text-[11px] font-mono text-white/90 backdrop-blur-md">
                  WebGL Bayer Dither &middot; Interactive
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">3D Vector &middot; Digital &middot; Print</span>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Brand commission</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 5: Video Project 07 — Cinematic Direction */}
          {(activeFilter === 'all' || activeFilter === 'motion') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Cinematic Commercial Film
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Video Project 07
                  </span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-[#c6ff33] transition-colors">
                  Video Project 07 &mdash; Cinematic Direction
                </h3>
                <p className="mt-1 text-xs text-neutral-400">
                  Atmospheric visual FX, narrative camera pacing, and color grading.
                </p>
              </div>

              <div
                className="relative my-4 aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black cursor-pointer group/v2"
                onClick={() => onOpenReelModal(1)}
              >
                <video
                  ref={card2VideoRef}
                  src="/showreel/reel-project7.mp4"
                  poster="/showreel/reel-project7-poster.webp"
                  preload="none"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play().catch(() => {})}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover/v2:opacity-0 transition-opacity">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c6ff33] text-black shadow-lg">
                    <Play size={18} fill="currentColor" className="ml-0.5" />
                  </div>
                </div>
                <div className="absolute bottom-2 left-2 rounded bg-black/80 px-2 py-1 text-[10px] font-mono text-white/90">
                  00:35 &middot; Hover to preview
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">2.39:1 Anamorphic &middot; Commercial</span>
                <button
                  type="button"
                  onClick={() => onOpenReelModal(1)}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Play film</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}

          {/* Card 6: Typographic Philosophy & Spatial Posters */}
          {(activeFilter === 'all' || activeFilter === 'brand' || activeFilter === 'web') && (
            <div className="group relative overflow-hidden rounded-2xl border border-white/15 bg-neutral-900/90 p-5 sm:p-7 transition-all duration-500 hover:border-[#c6ff33]/50 md:col-span-12 lg:col-span-6 flex flex-col justify-between shadow-2xl">
              <div>
                <div className="flex items-center justify-between pb-3">
                  <span className="font-mono text-xs uppercase tracking-wider text-[#c6ff33]">
                    Editorial &amp; Typographic Philosophy
                  </span>
                  <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-neutral-400">
                    Spatial Print
                  </span>
                </div>

                <div className="text-2xl font-bold tracking-tight text-white">
                  <SpotlightText text="IF YOU ARE TIRED LEARN TO REST" />
                </div>
                <p className="mt-1 text-xs text-neutral-400">
                  Typographic architecture exploring monumental layout, spatial tension, and contrast.
                </p>
              </div>

              <div className="my-4 overflow-hidden rounded-xl border border-white/10">
                <TiltedCard
                  imageSrc="/showreel/if-you.webp"
                  altText="Typographic Philosophy Poster"
                  containerHeight="220px"
                  containerWidth="100%"
                  imageHeight="100%"
                  imageWidth="100%"
                  rotateAmplitude={8}
                  scaleOnHover={1.03}
                  glare={0.2}
                  radius={8}
                  showTooltip={false}
                />
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[11px] font-mono text-neutral-400">High-DPI WebP &middot; Spatial Print</span>
                <button
                  type="button"
                  onClick={onOpenEnquiry}
                  className="inline-flex items-center gap-1.5 font-mono text-xs text-[#c6ff33] hover:underline cursor-pointer font-medium"
                >
                  <span>Commission print art</span>
                  <ArrowUpRight size={13} />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Tysha-style Timeline Bar for All Showreels */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-neutral-900/70 p-6 backdrop-blur-md">
          <div className="flex items-center justify-between pb-4 border-b border-white/10 font-mono text-xs uppercase text-neutral-400">
            <span className="text-[#c6ff33]">03 / 06 &middot; SHOWREEL TIMELINE</span>
            <span>MEASURED AT 60FPS</span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { time: '00:00', title: '0108 Kinetic Anthem', type: 'Widescreen 4K', idx: 0 },
              { time: '00:15', title: 'Shobhit Gour Film', type: '9:16 Vertical', idx: 2 },
              { time: '00:26', title: 'Video Project 07', type: 'Cinematic Visuals', idx: 1 },
              { time: 'KEYNOTE', title: 'CyberTalks 4.0', type: 'Stage 3D Identity', idx: 0 },
            ].map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => onOpenReelModal(item.idx)}
                className="group flex flex-col items-start rounded-xl border border-white/5 bg-white/[0.02] p-3 text-left transition-all hover:border-[#c6ff33]/40 hover:bg-white/[0.06] cursor-pointer"
              >
                <span className="font-mono text-sm font-bold text-[#c6ff33]">{item.time}</span>
                <span className="mt-1 text-xs font-semibold text-white group-hover:text-[#c6ff33] transition-colors truncate w-full">
                  {item.title}
                </span>
                <span className="font-mono text-[10px] text-neutral-400">{item.type}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Quick Callout strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-neutral-900/90 via-neutral-900/70 to-neutral-900/90 p-6 sm:p-8 backdrop-blur-md">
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
