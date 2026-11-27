import React, { useEffect, useRef } from 'react';
import { MotionShowcaseItem } from '../types/portfolio';

interface MotionCanvasPreviewProps {
  item: MotionShowcaseItem;
  isPlaying: boolean;
  progress: number;
  onProgressTick?: (nextProgress: number) => void;
  className?: string;
}

/**
 * Interactive HTML5 Canvas kinetic motion renderer used when a local/external
 * .mp4 file is not yet configured in portfolioConfig.ts.
 */
export const MotionCanvasPreview: React.FC<MotionCanvasPreviewProps> = ({
  item,
  isPlaying,
  progress,
  onProgressTick,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let lastTime = performance.now();

    const drawFrame = (p: number) => {
      const w = canvas.width;
      const h = canvas.height;
      const { bg, fg, accent } = item.palette;

      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(244, 244, 245, 0.08)';
      ctx.lineWidth = 1;
      const cols = item.orientation === 'vertical' ? 4 : 6;
      const rows = item.orientation === 'vertical' ? 6 : 4;
      for (let i = 1; i < cols; i++) {
        ctx.beginPath();
        ctx.moveTo((w / cols) * i, 0);
        ctx.lineTo((w / cols) * i, h);
        ctx.stroke();
      }
      for (let j = 1; j < rows; j++) {
        ctx.beginPath();
        ctx.moveTo(0, (h / rows) * j);
        ctx.lineTo(w, (h / rows) * j);
        ctx.stroke();
      }

      const sweep = Math.sin(p * Math.PI * 2) * 0.5 + 0.5;
      ctx.fillStyle = accent;
      if (item.orientation === 'vertical') {
        const barH = 12;
        ctx.fillRect(28, h * (0.2 + sweep * 0.55), w - 56, barH);
      } else {
        const barW = w * 0.42;
        ctx.fillRect(36 + sweep * (w - barW - 72), h * 0.48, barW, 10);
      }

      ctx.fillStyle = 'rgba(244, 244, 245, 0.14)';
      const blocks = 5;
      for (let b = 0; b < blocks; b++) {
        const phase = (p * 2 + b * 0.18) % 1;
        const ease = Math.sin(phase * Math.PI);
        const bw = (w - 72) / blocks - 8;
        const bh = 28 + ease * (h * 0.24);
        ctx.fillRect(36 + b * (bw + 8), h - 42 - bh, bw, bh);
      }

      ctx.fillStyle = fg;
      ctx.font = '500 13px "IBM Plex Mono", monospace';
      ctx.fillText(item.category.toUpperCase(), 36, 44);

      ctx.font = `600 ${item.orientation === 'vertical' ? 24 : 30}px "Bricolage Grotesque", sans-serif`;
      const words = item.title.split(' ');
      let line = '';
      let y = item.orientation === 'vertical' ? 105 : 108;
      for (const word of words) {
        const testLine = line + word + ' ';
        if (ctx.measureText(testLine).width > w - 72) {
          ctx.fillText(line.trim(), 36, y);
          line = word + ' ';
          y += 34;
        } else {
          line = testLine;
        }
      }
      if (line) {
        ctx.fillText(line.trim(), 36, y);
      }

      ctx.fillStyle = 'rgba(244, 244, 245, 0.65)';
      ctx.font = '400 12px "IBM Plex Mono", monospace';
      const pct = Math.round(p * 100);
      ctx.fillText(`MOTION STUDY PREVIEW ${String(pct).padStart(2, '0')}%`, 36, h - 20);
    };

    drawFrame(progressRef.current);

    if (!isPlaying) return;

    const tick = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      const next = (progressRef.current + dt / 8) % 1;
      progressRef.current = next;
      drawFrame(next);
      onProgressTick?.(next);
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, item, onProgressTick]);

  useEffect(() => {
    if (isPlaying) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const { bg, fg, accent } = item.palette;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = accent;
    const sweep = Math.sin(progress * Math.PI * 2) * 0.5 + 0.5;
    if (item.orientation === 'vertical') {
      ctx.fillRect(28, h * (0.2 + sweep * 0.55), w - 56, 12);
    } else {
      const barW = w * 0.42;
      ctx.fillRect(36 + sweep * (w - barW - 72), h * 0.48, barW, 10);
    }
    ctx.fillStyle = fg;
    ctx.font = '500 13px "IBM Plex Mono", monospace';
    ctx.fillText(item.category.toUpperCase(), 36, 44);
    ctx.font = `600 ${item.orientation === 'vertical' ? 24 : 30}px "Bricolage Grotesque", sans-serif`;
    ctx.fillText(item.title, 36, 108, w - 72);
    ctx.fillStyle = 'rgba(244, 244, 245, 0.65)';
    ctx.font = '400 12px "IBM Plex Mono", monospace';
    ctx.fillText(
      `MOTION STUDY PREVIEW ${String(Math.round(progress * 100)).padStart(2, '0')}%`,
      36,
      h - 20
    );
  }, [progress, isPlaying, item]);

  const width = item.orientation === 'vertical' ? 420 : 800;
  const height = item.orientation === 'vertical' ? 746 : 450;

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      aria-label={`${item.title} interactive motion preview`}
      className={`h-full w-full object-cover ${className}`}
    />
  );
};
