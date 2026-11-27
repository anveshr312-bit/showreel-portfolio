import React, { useState } from 'react';
import { Play, Pause, Film, Image as ImageIcon, Sparkles, ArrowUpRight, Compass } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { MotionCanvasPreview } from './MotionCanvasPreview';
import DynamicWeight from './originkit/DynamicWeight';
import DirectionHover from './originkit/DirectionHover';
import ScrambleText from './originkit/ScrambleText';
import SpotlightText from './originkit/SpotlightText';
import DitherVeil from './reactbits/DitherVeil';
import TiltedCard from './reactbits/TiltedCard';

interface VisualMediaShowcaseProps {
  isDark: boolean;
  onOpenReelModal: (index: number) => void;
  onNavigateProject: (slug: string) => void;
}

type FilterCategory = 'all' | 'videos' | 'photos';

export const VisualMediaShowcase: React.FC<VisualMediaShowcaseProps> = ({
  isDark,
  onOpenReelModal,
  onNavigateProject,
}) => {
  const [activeFilter, setActiveFilter] = useState<FilterCategory>('all');
  const [activePlayingId, setActivePlayingId] = useState<string | null>(
    portfolioConfig.motionShowcase[0]?.id || null
  );

  const videoItems = portfolioConfig.motionShowcase;

  const designPhotos = [
    {
      id: 'photo-1',
      title: 'Elevara Brand Identity & Systems',
      category: 'Brand Architecture',
      slug: 'elevara',
      src: '/portfolio/brand-study.webp',
      aspect: 'aspect-[4/3]',
      tag: 'Brand & Print',
      description: 'Physical collateral, grid governance, and color theory systems designed for scalable digital launch.',
    },
    {
      id: 'photo-2',
      title: 'EDC AITR Digital Platform',
      category: 'Web Experience',
      slug: 'edc-aitr',
      src: '/portfolio/systems-study.webp',
      aspect: 'aspect-[16/10]',
      tag: 'Web & Systems',
      description: 'High-performance web architecture, tactile micro-interactions, and responsive layout hierarchies.',
    },
    {
      id: 'photo-3',
      title: 'Macro Motion & Visual Engineering',
      category: 'Creative Technology',
      slug: 'kinetic-foundry',
      src: '/portfolio/craft-study.webp',
      aspect: 'aspect-square',
      tag: 'Motion & Craft',
      description: 'Experimental typographic locks, custom GLSL shaders, and rhythmic editorial framing.',
    },
    {
      id: 'photo-4',
      title: 'Creative Technologist Portrait Study',
      category: 'Identity',
      slug: 'anvesh-identity',
      src: '/portfolio/portrait.webp',
      aspect: 'aspect-[4/5]',
      tag: 'Studio',
      description: 'Editorial direction combining Swiss-inspired layout discipline with kinetic motion thinking.',
    },
  ];

  return (
    <section
      id="gallery"
      aria-label="Design and Motion Media Gallery"
      className="relative z-10 scroll-mt-20 border-t border-[var(--line)] bg-[var(--canvas)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-[var(--line)] pb-8">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3 py-1 text-xs font-mono text-[var(--accent)]">
              <Sparkles size={12} className="text-[#8BC500]" />
              <span>REACTBITS &middot; VENGEANCE UI &middot; ORIGINKIT</span>
            </div>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
              <DynamicWeight text="Design & Motion Gallery" baseWeight={600} hoverWeight={850} />
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Explore videos, promotional reels, and design systems crafted with interactive motion, WebP imagery, and precision code.
            </p>
          </div>

          {/* Vengeance UI Pill Filter Switcher */}
          <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface-subtle)] p-1.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setActiveFilter('all')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeFilter === 'all'
                  ? 'bg-[var(--solid-bg)] text-[var(--solid-ink)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Compass size={14} />
              <span>All Work</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('videos')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeFilter === 'videos'
                  ? 'bg-[var(--solid-bg)] text-[var(--solid-ink)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Film size={14} />
              <span>Videos ({videoItems.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveFilter('photos')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                activeFilter === 'photos'
                  ? 'bg-[var(--solid-bg)] text-[var(--solid-ink)] font-semibold shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <ImageIcon size={14} />
              <span>Designs ({designPhotos.length})</span>
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Video Section Cards */}
          {(activeFilter === 'all' || activeFilter === 'videos') &&
            videoItems.map((reel, idx) => {
              const isPlaying = activePlayingId === reel.id;
              return (
                <div
                  key={reel.id}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-xl"
                >
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[#091114]">
                    <MotionCanvasPreview
                      item={reel}
                      isPlaying={isPlaying}
                      progress={isPlaying ? 0.45 : 0.15}
                    />
                    <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                      <span className="rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#c6ff33]">
                        {reel.aspectRatio} &middot; {reel.durationSeconds || 30}s
                      </span>
                    </div>

                    <div className="absolute right-3 bottom-3 z-10 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePlayingId(isPlaying ? null : reel.id);
                        }}
                        aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-black/85 text-white shadow-md transition-transform hover:scale-110 cursor-pointer"
                      >
                        {isPlaying ? <Pause size={14} /> : <Play size={14} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenReelModal(idx)}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--solid-bg)] text-[var(--solid-ink)] shadow-md transition-transform hover:scale-110 cursor-pointer"
                        title="Watch full cinema video"
                      >
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                        <span>{reel.tags?.[0] || 'Motion Graphic'}</span>
                        <ScrambleText text="PREVIEW READY" />
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                        <SpotlightText text={reel.title} />
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {reel.description}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                      <button
                        type="button"
                        onClick={() => onOpenReelModal(idx)}
                        className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <DirectionHover text="Launch video reel" />
                        <ArrowUpRight size={12} />
                      </button>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        4K 60FPS
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

          {/* Design Photos & Layouts Cards with ReactBits TiltedCard / DitherVeil */}
          {(activeFilter === 'all' || activeFilter === 'photos') &&
            designPhotos.map((photo) => (
              <div
                key={photo.id}
                onClick={() => onNavigateProject(photo.slug)}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--surface-subtle)] p-4 transition-all duration-300 hover:border-[var(--accent)] hover:shadow-xl cursor-pointer"
              >
                <div className={`relative ${photo.aspect} w-full overflow-hidden rounded-xl border border-[var(--line)] bg-[var(--canvas)]`}>
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* ReactBits DitherVeil on hover */}
                  <div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
                    <DitherVeil
                      src={photo.src}
                      fit="cover"
                      pattern="bayer"
                      palette="rgb"
                      pixelSize={2}
                      revealRadius={220}
                    />
                  </div>

                  <span className="absolute top-3 left-3 rounded-md bg-black/75 px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                    {photo.tag}
                  </span>
                </div>

                <div className="mt-4 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>{photo.category}</span>
                      <span className="text-[10px] text-[var(--text-muted)]">WEBP OPTIMIZED</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-[var(--text-primary)]">
                      <SpotlightText text={photo.title} />
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {photo.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--line)] pt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onNavigateProject(photo.slug);
                      }}
                      className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <DirectionHover text="View case study" />
                      <ArrowUpRight size={12} />
                    </button>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      Interactive Spec
                    </span>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>
    </section>
  );
};
