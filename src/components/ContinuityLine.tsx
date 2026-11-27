// ContinuityLine — ambient scroll-driven stroke decoration
// Scroll-stroke inspired by Skiper UI's Skiper 19 example (skiperui.com)
// Adapted from an original concept by @gurvinder-singh02 / https://gxuri.me
// Independent creative rebuild — not affiliated with Skiper UI.
import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';

export default function ContinuityLine() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  // Draw from 10% → 100% as user scrolls (start partially drawn so it's
  // already visible when the page loads)
  const pathLength = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full"
        // The viewBox matches a 1920×1080 frame; scaled to any viewport.
        // xMaxYMin so the path (which lives in the right 60% of the frame)
        // is pinned to the right edge on wide screens.
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMaxYMid meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="cl-grad" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%"   stopColor="#c6ff33" stopOpacity="0.9" />
            <stop offset="45%"  stopColor="#c6ff33" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#7d39eb" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="cl-grad2" x1="0" y1="0" x2="1" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%"   stopColor="#c6ff33" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#7d39eb" stopOpacity="0.15" />
          </linearGradient>
        </defs>

        {/*
          Primary decorative arc — lives in the right 55% of the 1920-wide
          frame, so it never overlaps the left-side text column.
          Starts top-center, swoops right, loops back through mid-frame.
        */}
        <motion.path
          d="
            M 1050 -30
            C 1200 60, 1500 20, 1700 160
            C 1880 290, 1820 480, 1620 540
            C 1430 595, 1200 500, 1150 640
            C 1100 770, 1300 840, 1400 960
            C 1480 1050, 1600 1070, 1700 1120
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

        {/* Secondary ghost echo, slightly offset for depth */}
        <motion.path
          d="
            M 1120 -30
            C 1260 80, 1540 40, 1740 180
            C 1900 300, 1850 500, 1660 560
            C 1480 615, 1250 520, 1210 660
            C 1160 790, 1360 860, 1450 980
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
  );
}
