"use client";

import React, { useRef, useState } from 'react';

export interface DirectionHoverProps {
  text: string;
  className?: string;
  accentClassName?: string;
}

/**
 * Direction Hover — Originkit pattern
 * Detects top/bottom cursor entry and exit edge to slide an accent-colored duplicate in.
 */
export const DirectionHover: React.FC<DirectionHoverProps> = ({
  text,
  className = '',
  accentClassName = 'text-[var(--accent)]',
}) => {
  const hostRef = useRef<HTMLSpanElement>(null);
  const [hovered, setHovered] = useState(false);
  const [fromTop, setFromTop] = useState(true);

  const detectTopEdge = (clientY: number) => {
    const el = hostRef.current;
    if (!el) return true;
    const rect = el.getBoundingClientRect();
    return clientY - rect.top < rect.height / 2;
  };

  return (
    <span
      ref={hostRef}
      onMouseEnter={(e) => {
        setFromTop(detectTopEdge(e.clientY));
        setHovered(true);
      }}
      onMouseLeave={(e) => {
        setFromTop(detectTopEdge(e.clientY));
        setHovered(false);
      }}
      className={`relative inline-flex overflow-hidden align-middle leading-[1.35] ${className}`}
    >
      <span
        className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          transform: hovered
            ? `translate3d(0, ${fromTop ? '115%' : '-115%'}, 0)`
            : 'translate3d(0, 0, 0)',
        }}
      >
        {text}
      </span>

      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:hidden ${accentClassName}`}
        style={{
          transform: hovered
            ? 'translate3d(0, 0, 0)'
            : `translate3d(0, ${fromTop ? '-115%' : '115%'}, 0)`,
        }}
      >
        {text}
      </span>
    </span>
  );
};

export default DirectionHover;
