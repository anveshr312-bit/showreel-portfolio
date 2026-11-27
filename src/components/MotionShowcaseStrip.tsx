import React, { useState } from 'react';
import { Maximize2, Pause, Play } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { getThemePalette, THEME_PALETTES } from '../data/themePalette';
import { MotionCanvasPreview } from './MotionCanvasPreview';
import DynamicWeight from './originkit/DynamicWeight';
import ScrambleText from './originkit/ScrambleText';
import { SakugaActionButton } from './sakuga/SakugaControls';

interface MotionShowcaseStripProps {
  isDark: boolean;
  onOpenReelAtIndex: (index: number) => void;
}

export const MotionShowcaseStrip: React.FC<MotionShowcaseStripProps> = ({
  isDark,
  onOpenReelAtIndex,
}) => {
  const [playingId, setPlayingId] = useState<string | null>(
    portfolioConfig.motionShowcase[0]?.id ?? null
  );
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});
  const palette = getThemePalette(isDark);
  const stagePalette = THEME_PALETTES.dark;

  return (
    <section
      id="motion"
      aria-label="Motion and video showcase"
      className="scroll-mt-20 border-t border-[var(--line)] bg-[var(--surface-subtle)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[var(--line)] pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs text-[var(--accent)]">
              Promotional teasers and short-form reels
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.02em] text-[var(--text-primary)] sm:text-4xl">
              <DynamicWeight text="Motion showcase" baseWeight={600} hoverWeight={800} />
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
              Kinetic typography sequences, vertical reels, and widescreen event openers designed
              for immediate visual clarity across feeds and auditorium screens
            </p>
          </div>

          <SakugaActionButton variant="primary" onClick={() => onOpenReelAtIndex(0)}>
            Launch cinema player
          </SakugaActionButton>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {portfolioConfig.motionShowcase.slice(0, 2).map((item, idx) => {
            const isPlaying = playingId === item.id;
            const currentProgress = progressMap[item.id] ?? 0.15;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setPlayingId(item.id)}
                className="flex flex-col justify-between border-t border-[var(--line)] pt-5"
              >
                <div>
                  <div
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--line)]"
                    style={{ backgroundColor: stagePalette.canvas }}
                  >
                    <MotionCanvasPreview
                      item={{
                        ...item,
                        palette: {
                          bg: stagePalette.canvas,
                          fg: stagePalette.textPrimary,
                          accent: stagePalette.accent,
                        },
                      }}
                      isPlaying={isPlaying}
                      progress={currentProgress}
                      onProgressTick={(next) =>
                        setProgressMap((prev) => ({ ...prev, [item.id]: next }))
                      }
                    />

                    <div className="absolute right-3 bottom-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPlayingId(isPlaying ? null : item.id)}
                        aria-label={isPlaying ? `Pause ${item.title}` : `Play ${item.title}`}
                        style={{
                          backgroundColor: 'rgba(9, 17, 20, 0.88)',
                          color: stagePalette.textPrimary,
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/20 transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        {isPlaying ? (
                          <Pause size={14} strokeWidth={1.5} />
                        ) : (
                          <Play size={14} strokeWidth={1.5} />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenReelAtIndex(idx)}
                        aria-label={`Expand ${item.title} in full reel player`}
                        style={{
                          backgroundColor: 'rgba(9, 17, 20, 0.88)',
                          color: stagePalette.textPrimary,
                          borderColor: palette.lineStrong,
                        }}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
                      >
                        <Maximize2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between font-mono text-xs tabular-nums">
                    <span className="text-[var(--accent)]">{item.category}</span>
                    <span className="text-[var(--text-muted)]">
                      {item.orientation === 'vertical' ? '9:16' : '16:9'}, {item.durationLabel}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-semibold text-[var(--text-primary)]">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {item.motionNotes}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenReelAtIndex(idx)}
                  className="mt-4 self-start text-xs font-medium text-[var(--text-primary)] underline decoration-[var(--line-strong)] underline-offset-4 transition-colors duration-150 hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer"
                >
                  <ScrambleText text="Open in player" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
