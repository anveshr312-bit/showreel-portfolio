import React, { useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';
import { ShowreelCategory, ShowreelItem } from '../types/portfolio';

type FilterTab = 'all' | ShowreelCategory;

const FILTER_TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'motion', label: 'Motion Reels' },
  { id: 'events', label: 'Event Visuals' },
  { id: 'brand', label: 'Brand & Print' },
];

interface ShowreelCardProps {
  item: ShowreelItem;
  index: number;
}

const ShowreelVideoCard: React.FC<ShowreelCardProps> = ({ item, index }) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = async () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      try {
        await video.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  };

  const isVertical = item.orientation === 'vertical';
  const tiltClass = index % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]';
  const tapeColor = index % 2 === 0 ? 'bg-[var(--color-3-accent)]' : 'bg-[var(--color-2-mood)]';

  return (
    <article
      className={`group relative flex flex-col border border-[var(--line-dark)] bg-[#141418] pt-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-0 ${tiltClass}`}
    >
      <div
        aria-hidden="true"
        className={`ripped-tape pointer-events-none mx-auto -mt-4 h-4 w-20 ${tapeColor} opacity-90`}
      />

      <div className="mt-2 px-3">
        <div className="relative flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#08080A]">
          <video
            ref={videoRef}
            src={item.src}
            poster={item.posterSrc}
            preload="metadata"
            playsInline
            muted={isMuted}
            loop
            onClick={togglePlay}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onVolumeChange={() => {
              if (videoRef.current) {
                setIsMuted(videoRef.current.muted);
              }
            }}
            aria-label={item.title}
            className={
              isVertical
                ? 'h-full w-auto max-w-full cursor-pointer object-contain'
                : 'h-full w-full cursor-pointer object-contain'
            }
          />
        </div>

        {/* Direct On-Card Inline Video Controls */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border border-[var(--line-dark)] bg-[#0E0E11] px-2.5 py-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={togglePlay}
              aria-pressed={isPlaying}
              aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-bold transition-colors ${
                isPlaying
                  ? 'bg-[var(--color-2-mood)] text-white'
                  : 'bg-[var(--color-3-accent)] text-[var(--ink-dark)] hover:bg-[#d8ff66]'
              }`}
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-pressed={!isMuted}
              aria-label={isMuted ? `Unmute ${item.title}` : `Mute ${item.title}`}
              className="inline-flex items-center gap-1.5 border border-[var(--line-dark)] bg-[#16161B] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--ink-light)] transition-colors hover:border-[var(--color-3-accent)]"
            >
              {isMuted ? (
                <VolumeX className="h-3.5 w-3.5 text-[var(--ink-muted)]" strokeWidth={1.75} aria-hidden="true" />
              ) : (
                <Volume2 className="h-3.5 w-3.5 text-[var(--color-3-accent)]" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>{isMuted ? 'Muted' : 'Sound On'}</span>
            </button>
          </div>

          {item.durationLabel && (
            <span className="font-mono text-[11px] tabular-nums text-[var(--ink-muted)]">
              {item.durationLabel}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-[var(--color-2-mood)] px-2 py-0.5 font-mono text-[10px] font-bold text-white uppercase">
            {item.frameworkTag}
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {item.roleTag}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[var(--ink-light)]">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {item.caption}
        </p>
      </div>
    </article>
  );
};

const ShowreelImageCard: React.FC<ShowreelCardProps> = ({ item, index }) => {
  const tiltClass = index % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]';
  const tapeColor = index % 2 === 0 ? 'bg-[var(--color-2-mood)]' : 'bg-[var(--color-3-accent)]';

  return (
    <article
      className={`group relative flex flex-col border border-[var(--line-dark)] bg-[#141418] pt-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:rotate-0 ${tiltClass}`}
    >
      <div
        aria-hidden="true"
        className={`ripped-tape pointer-events-none mx-auto -mt-4 h-4 w-20 ${tapeColor} opacity-90`}
      />

      <div className="mt-2 px-3">
        {item.cropBottom ? (
          <div className="aspect-[4/5] w-full overflow-hidden bg-[#08080A]">
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="poster-crop-bottom h-[107%] w-full object-cover object-top"
            />
          </div>
        ) : (
          <div className="flex aspect-[4/5] w-full items-center justify-center overflow-hidden bg-[#08080A] p-8">
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              className="max-h-full max-w-full object-contain"
            />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4 pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="border border-[var(--color-3-accent)]/60 bg-[var(--color-1-mood)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--color-3-accent)] uppercase">
            {item.frameworkTag}
          </span>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            {item.roleTag}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-[var(--ink-light)]">
          {item.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
          {item.caption}
        </p>
      </div>
    </article>
  );
};

export const CreativeMotionSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterTab>('all');

  const filteredItems =
    activeFilter === 'all'
      ? portfolioData.showreel
      : portfolioData.showreel.filter((item) => item.category === activeFilter);

  return (
    <section
      id="motion"
      aria-labelledby="motion-showcase-heading"
      className="mx-auto max-w-6xl border-t border-[var(--line-dark)] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-lg xl:max-w-xl">
          <p className="font-marker text-lg text-[var(--color-2-mood)]">
            Direct On-Page Showreel
          </p>
          <h2
            id="motion-showcase-heading"
            className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[var(--ink-light)] sm:text-5xl"
          >
            Creative Work &amp; Motion
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--ink-muted)]">
            Event visuals, stage backdrops, editorial layouts, and kinetic motion reels built for
            campus communities and creative experiments.
          </p>
        </div>

        {/* Streetwear Category Filter Tabs */}
        <div
          role="group"
          aria-label="Filter creative work by category"
          className="flex flex-wrap gap-2 lg:shrink-0"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFilter(tab.id)}
                aria-pressed={isActive}
                className={`px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                  isActive
                    ? 'bg-[var(--color-3-accent)] font-bold text-[var(--ink-dark)]'
                    : 'border border-[var(--line-dark)] bg-[#141418] text-[var(--ink-muted)] hover:border-[var(--color-2-mood)] hover:text-[var(--ink-light)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Showreel Cards Grid */}
      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) =>
          item.mediaType === 'video' ? (
            <ShowreelVideoCard key={item.id} item={item} index={index} />
          ) : (
            <ShowreelImageCard key={item.id} item={item} index={index} />
          ),
        )}
      </div>
    </section>
  );
};

