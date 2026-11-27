/**
 * 2 Mood + 1 Accent + Cool Xerox Newsprint Palette
 * MOOD: #0C0C0E (Matte Zine Black) + #FF1E6E (Streetwear Neon Pink)
 * ACCENT: #C6FF33 (Acid Lime)
 * NEWSPRINT SPREAD: #DFDED8 (Cool Xerox Newsprint Gray)
 */

export const ZINE_PALETTE = {
  moodBlack: '#0C0C0E',
  moodPink: '#FF1E6E',
  accentLime: '#C6FF33',
  surfaceNewsprint: '#DFDED8',
  paperPolaroid: '#EEEEEC',
  inkLight: '#F4F4F0',
  inkMuted: '#A8A8A2',
  inkDark: '#0C0C0E',
  inkDarkMuted: '#3A3A38',
} as const;

export type ZinePalette = typeof ZINE_PALETTE;
