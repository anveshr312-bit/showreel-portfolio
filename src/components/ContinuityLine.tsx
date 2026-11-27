import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export default function ContinuityLine() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  // Draw from 8% → 100% as user scrolls
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.08, 1]);
  // Map scroll progress to a clean percentage for telemetry
  const scrollPct = useTransform(scrollYProgress, (v) => `${Math.round(v * 100)}%`);

  return (
    <>
      {/* Tysha-style Right Rail Architectural Telemetry (pinned to right edge) */}
      <div
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-30 pointer-events-none hidden lg:flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <div className="w-[1px] h-12 bg-white/15" />
        <div className="flex flex-col items-center gap-2 rounded-full border border-white/15 bg-black/80 px-2 py-3.5 backdrop-blur-md shadow-2xl font-mono text-[10px] text-neutral-400">
          <span className="text-[#c6ff33] font-bold">4K</span>
          <div className="w-1.5 h-1.5 rounded-full bg-[#c6ff33] animate-pulse" />
          <motion.span className="text-white font-mono text-[9px]">
            {scrollPct}
          </motion.span>
        </div>
        <div className="w-[1px] h-12 bg-white/15" />
      </div>

      {/* Ambient Scroll-Driven Bézier Energy Line */}
      <div
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMaxYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="cl-grad" x1="0%" y1="0%" x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0%" stopColor="#c6ff33" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#c6ff33" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#7d39eb" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="cl-grad2" x1="0%" y1="0%" x2="1" y2="1" gradientUnits="objectBoundingBox">
              <stop offset="0%" stopColor="#c6ff33" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#7d39eb" stopOpacity="0.12" />
            </linearGradient>
          </defs>

          {/* Primary decorative arc pinned along the right 45% margin */}
          <motion.path
            d="
              M 1150 -30
              C 1300 60, 1550 20, 1720 160
              C 1880 290, 1820 480, 1640 540
              C 1450 595, 1260 500, 1220 640
              C 1180 770, 1340 840, 1430 960
              C 1500 1050, 1620 1070, 1720 1120
            "
            stroke="url(#cl-grad)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            style={{
              pathLength: (reducedMotion ? 1 : pathLength) as any,
            }}
          />

          {/* Ghost echo line for depth */}
          <motion.path
            d="
              M 1200 -30
              C 1340 70, 1580 30, 1750 170
              C 1900 300, 1840 490, 1670 550
              C 1490 610, 1290 520, 1260 650
              C 1220 780, 1380 850, 1470 970
            "
            stroke="url(#cl-grad2)"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            style={{
              pathLength: (reducedMotion ? 1 : pathLength) as any,
            }}
          />
        </svg>
      </div>
    </>
  );
}
