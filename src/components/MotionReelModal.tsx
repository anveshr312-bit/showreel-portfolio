import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import { THEME_PALETTES } from '../data/themePalette';
import { MotionShowcaseItem } from '../types/portfolio';
import { MotionCanvasPreview } from './MotionCanvasPreview';

interface MotionReelModalProps {
  isOpen: boolean;
  initialIndex?: number;
  onClose: () => void;
}

export const MotionReelModal: React.FC<MotionReelModalProps> = ({
  isOpen,
  initialIndex = 0,
  onClose,
}) => {
  const [selectedIdx, setSelectedIdx] = useState(initialIndex);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const modalStageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const stage = THEME_PALETTES.dark;

  useEffect(() => {
    if (isOpen) {
      setSelectedIdx(initialIndex);
      setProgress(0);
      setIsPlaying(true);
    }
  }, [isOpen, initialIndex]);

  const activeItem: MotionShowcaseItem =
    portfolioConfig.motionShowcase[selectedIdx] ?? portfolioConfig.motionShowcase[0];

  const handleClose = useCallback(() => {
    setIsPlaying(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, handleClose]);

  useEffect(() => {
    if (!isOpen || !activeItem?.videoUrl || !videoRef.current) return;
    if (isPlaying) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
  }, [isOpen, isPlaying, activeItem]);

  const handleFullscreen = () => {
    const el = modalStageRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Motion reel archive player"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={handleClose}
    >
      <div
        ref={modalStageRef}
        onClick={(e) => e.stopPropagation()}
        style={{ backgroundColor: stage.canvas, color: stage.textPrimary }}
        className="flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[var(--line-strong)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-6 py-3">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-[#4BDAA9]">
              {activeItem.projectContext} ({activeItem.durationLabel})
            </p>
            <p className="truncate text-base font-semibold text-[#EAF2F2]">{activeItem.title}</p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close video player"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-[#EAF2F2] hover:border-[#4BDAA9] hover:bg-[#4BDAA9] hover:text-[#091114] cursor-pointer"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Reel Selector Bar */}
        <div className="flex flex-wrap gap-2 border-b border-white/10 px-6 py-2.5">
          {portfolioConfig.motionShowcase.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => {
                setSelectedIdx(idx);
                setProgress(0);
                setIsPlaying(true);
              }}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                idx === selectedIdx
                  ? 'bg-[#4BDAA9] font-medium text-[#091114]'
                  : 'text-[#889395] hover:text-[#EAF2F2]'
              }`}
            >
              {reel.title}
            </button>
          ))}
        </div>

        <div className="relative flex max-h-[62vh] items-center justify-center bg-[#050A0C]">
          {activeItem.videoUrl ? (
            <video
              ref={videoRef}
              src={activeItem.videoUrl}
              muted={isMuted}
              autoPlay
              playsInline
              onTimeUpdate={(e) => {
                const v = e.currentTarget;
                if (v.duration) setProgress(v.currentTime / v.duration);
              }}
              onEnded={() => setIsPlaying(false)}
              className={`max-h-[62vh] w-full ${
                activeItem.orientation === 'vertical' ? 'max-w-sm' : 'w-full'
              }`}
            />
          ) : (
            <div
              className={
                activeItem.orientation === 'vertical'
                  ? 'aspect-[9/16] h-[56vh]'
                  : 'aspect-video w-full'
              }
            >
              <MotionCanvasPreview
                item={{
                  ...activeItem,
                  palette: {
                    bg: stage.canvas,
                    fg: stage.textPrimary,
                    accent: stage.accent,
                  },
                }}
                isPlaying={isPlaying}
                progress={progress}
                onProgressTick={setProgress}
              />
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 px-6 py-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-white/20 px-3 font-mono text-xs text-[#EAF2F2] hover:border-[#4BDAA9] hover:bg-[#4BDAA9] hover:text-[#091114] cursor-pointer"
            >
              {isPlaying ? <Pause size={14} strokeWidth={1.5} /> : <Play size={14} strokeWidth={1.5} />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMuted((prev) => !prev)}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
              className="inline-flex h-9 items-center gap-2 rounded-md border border-white/15 px-3 font-mono text-xs text-[#EAF2F2]/85 hover:text-[#EAF2F2] cursor-pointer"
            >
              {isMuted ? <VolumeX size={14} strokeWidth={1.5} /> : <Volume2 size={14} strokeWidth={1.5} />}
              <span>{isMuted ? 'Muted' : 'Audio on'}</span>
            </button>
          </div>

          <div className="flex min-w-[160px] flex-1 items-center gap-3">
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(progress * 100)}
              aria-label="Seek video timeline"
              onChange={(e) => {
                const nextRatio = Number(e.target.value) / 100;
                setProgress(nextRatio);
                if (videoRef.current && videoRef.current.duration) {
                  videoRef.current.currentTime = nextRatio * videoRef.current.duration;
                }
              }}
              className="h-1 w-full cursor-pointer accent-[#4BDAA9]"
            />
            <span className="font-mono text-xs tabular-nums text-[#889395]">
              {activeItem.durationLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleFullscreen}
            aria-label="Toggle fullscreen"
            className="inline-flex h-9 items-center gap-2 rounded-md border border-white/15 px-3 font-mono text-xs text-[#EAF2F2]/85 hover:border-[#4BDAA9] cursor-pointer"
          >
            <Maximize2 size={14} strokeWidth={1.5} />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>
    </div>
  );
};
