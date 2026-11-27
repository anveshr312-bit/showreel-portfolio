"use client";

import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'motion/react';

export interface LinkPreviewProps {
  children: React.ReactNode;
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  className?: string;
}

/**
 * Link Preview — Originkit pattern
 * Reveals a floating thumbnail preview leaning smoothly toward cursor movement on hover.
 */
export const LinkPreview: React.FC<LinkPreviewProps> = ({
  children,
  imageSrc,
  imageAlt,
  title,
  subtitle,
  className = '',
}) => {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const prefersReduced = useReducedMotion();

  const springCfg = { stiffness: 260, damping: 22, mass: 0.55 };
  const offsetX = useSpring(0, springCfg);
  const tilt = useSpring(0, springCfg);

  const handlePointerMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (prefersReduced || !wrapperRef.current) return;
    const rect = wrapperRef.current.getBoundingClientRect();
    const rel = (e.clientX - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2);
    const clamped = Math.max(-1, Math.min(1, rel));
    offsetX.set(clamped * 22);
    tilt.set(clamped * 3.5);
  };

  const handleLeave = () => {
    setOpen(false);
    offsetX.set(0);
    tilt.set(0);
  };

  return (
    <span
      ref={wrapperRef}
      onPointerEnter={() => setOpen(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handleLeave}
      onFocus={() => setOpen(true)}
      onBlur={handleLeave}
      className={`relative inline-flex items-center ${className}`}
    >
      {children}

      {open && !prefersReduced && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0, y: 10, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          style={{ x: offsetX, rotate: tilt }}
          className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 hidden w-56 -translate-x-1/2 overflow-hidden rounded-xl border border-[var(--line-strong)] bg-[var(--surface-raised)] p-1.5 shadow-2xl sm:block"
        >
          <span className="block aspect-[16/10] w-full overflow-hidden rounded-lg bg-[var(--surface-subtle)]">
            <img
              src={imageSrc}
              alt={imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="mt-1.5 block px-1 pb-0.5 text-left">
            <span className="block truncate text-xs font-semibold text-[var(--text-primary)]">
              {title}
            </span>
            {subtitle && (
              <span className="block truncate font-mono text-[10px] text-[var(--accent)]">
                {subtitle}
              </span>
            )}
          </span>
        </motion.span>
      )}
    </span>
  );
};

export default LinkPreview;
