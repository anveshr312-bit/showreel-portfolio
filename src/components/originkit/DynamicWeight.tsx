"use client";

import React, { useEffect, useMemo, useRef } from 'react';

export interface DynamicWeightProps {
  text: string;
  baseWeight?: number;
  hoverWeight?: number;
  radius?: number;
  className?: string;
}

/**
 * Dynamic Weight — Originkit pattern
 * Morphs each character along the variable font weight axis based on pointer proximity.
 */
export const DynamicWeight: React.FC<DynamicWeightProps> = ({
  text,
  baseWeight = 520,
  hoverWeight = 800,
  radius = 160,
  className = '',
}) => {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const words = useMemo(() => text.split(' '), [text]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let raf = 0;
    const pointer = { x: -1e4, y: -1e4, active: false };
    const currentWeights = new Float32Array(text.length);
    currentWeights.fill(baseWeight);

    const step = () => {
      raf = 0;
      let moving = false;

      charRefs.current.forEach((el, idx) => {
        if (!el) return;
        let target = baseWeight;
        if (pointer.active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(pointer.x - cx, pointer.y - cy);
          if (dist < radius) {
            const t = 1 - dist / radius;
            const eased = t * t * (3 - 2 * t);
            target = baseWeight + (hoverWeight - baseWeight) * eased;
          }
        }

        const curr = currentWeights[idx] ?? baseWeight;
        const next = curr + (target - curr) * 0.22;
        if (Math.abs(next - target) > 0.4) {
          moving = true;
        }
        currentWeights[idx] = Math.abs(next - target) <= 0.4 ? target : next;
        const w = Math.round(currentWeights[idx]);
        el.style.fontVariationSettings = `"wght" ${w}`;
        el.style.fontWeight = String(w);
      });

      if (moving || pointer.active) {
        raf = requestAnimationFrame(step);
      }
    };

    const ensureLoop = () => {
      if (!raf) {
        raf = requestAnimationFrame(step);
      }
    };

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
      ensureLoop();
    };

    const onLeave = () => {
      pointer.active = false;
      ensureLoop();
    };

    container.addEventListener('pointermove', onMove, { passive: true });
    container.addEventListener('pointerleave', onLeave);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      container.removeEventListener('pointermove', onMove);
      container.removeEventListener('pointerleave', onLeave);
    };
  }, [text, baseWeight, hoverWeight, radius]);

  let charCursor = 0;

  return (
    <span ref={containerRef} aria-label={text} className={`inline-block cursor-default ${className}`}>
      {words.map((word, wordIdx) => {
        const letters = word.split('');
        return (
          <React.Fragment key={`${word}-${wordIdx}`}>
            <span aria-hidden="true" className="inline-block whitespace-nowrap">
              {letters.map((char) => {
                const idx = charCursor++;
                return (
                  <span
                    key={idx}
                    ref={(el) => {
                      charRefs.current[idx] = el;
                    }}
                    style={{ fontVariationSettings: `"wght" ${baseWeight}`, fontWeight: baseWeight }}
                    className="inline-block"
                  >
                    {char}
                  </span>
                );
              })}
            </span>
            {wordIdx < words.length - 1 ? ' ' : ''}
          </React.Fragment>
        );
      })}
    </span>
  );
};

export default DynamicWeight;
