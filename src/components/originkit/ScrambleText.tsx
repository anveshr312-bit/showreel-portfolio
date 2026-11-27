"use client";

import React, { useEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#+-';

export interface ScrambleTextProps {
  text: string;
  className?: string;
}

/**
 * Scramble Text — Originkit pattern
 * Runs a crisp progressive glyph decode on pointer enter or focus while preserving text width.
 */
export const ScrambleText: React.FC<ScrambleTextProps> = ({ text, className = '' }) => {
  const [display, setDisplay] = useState(text);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    setDisplay(text);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text]);

  const trigger = () => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);

    const start = performance.now();
    const duration = 340;

    const frame = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const locked = Math.floor(progress * text.length);

      let out = '';
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (ch === ' ' || i < locked) {
          out += ch;
        } else {
          out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }
      setDisplay(out);

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        setDisplay(text);
        rafRef.current = 0;
      }
    };

    rafRef.current = requestAnimationFrame(frame);
  };

  return (
    <span onMouseEnter={trigger} onFocus={trigger} className={`inline-block ${className}`}>
      {display}
    </span>
  );
};

export default ScrambleText;
