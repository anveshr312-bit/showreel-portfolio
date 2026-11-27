"use client";

import React, { useRef, useState } from 'react';

export interface SpotlightTextProps {
  text: string;
  radius?: number;
  className?: string;
}

/**
 * Spotlight Text — Originkit pattern
 * Renders legible secondary ink at rest and illuminates crisp primary + accent ink inside a cursor spotlight.
 */
export const SpotlightText: React.FC<SpotlightTextProps> = ({
  text,
  radius = 220,
  className = '',
}) => {
  const hostRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = hostRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const mask = pos.active
    ? `radial-gradient(${radius}px circle at ${pos.x}px ${pos.y}px, #000 0%, rgba(0, 0, 0, 0.72) 45%, transparent 100%)`
    : 'radial-gradient(0px circle at -999px -999px, transparent, transparent)';

  return (
    <div
      ref={hostRef}
      onPointerMove={handleMove}
      onPointerLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative select-text ${className}`}
    >
      <span className="block text-[var(--text-secondary)] transition-colors duration-200">
        {text}
      </span>

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 block text-[var(--text-primary)] motion-reduce:hidden"
        style={{
          WebkitMaskImage: mask,
          maskImage: mask,
          textDecorationColor: 'var(--accent)',
        }}
      >
        {text}
      </span>
    </div>
  );
};

export default SpotlightText;
