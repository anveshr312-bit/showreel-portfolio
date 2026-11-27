/** Shared color values for canvas effects and theme controls. */

export interface ThemePaletteSpec {
  id: 'dark' | 'light';
  name: string;
  canvas: string;
  surfaceSubtle: string;
  surfaceRaised: string;
  surfaceTrack: string;
  dockBg: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accent: string;
  accentInk: string;
  accentRgba: (alpha: number) => string;
  line: string;
  lineStrong: string;
  wordmarkShade: string;
  ditherInk: string;
  ditherPaper: string;
}

export const THEME_PALETTES: Record<'dark' | 'light', ThemePaletteSpec> = {
  dark: {
    id: 'dark',
    name: 'Black / Violet / Lime',
    canvas: '#0b0b0b',
    surfaceSubtle: '#19151f',
    surfaceRaised: '#251c31',
    surfaceTrack: '#30283b',
    dockBg: 'rgba(16, 13, 20, 0.83)',
    textPrimary: '#ffffff',
    textSecondary: '#d4cde0',
    textMuted: '#aaa2b8',
    accent: '#c6ff33',
    accentInk: '#0b0b0b',
    accentRgba: (alpha: number) => `rgba(198, 255, 51, ${alpha})`,
    line: 'rgba(234, 242, 242, 0.10)',
    lineStrong: 'rgba(234, 242, 242, 0.24)',
    wordmarkShade: '#3e304f',
    ditherInk: '#0b0b0b',
    ditherPaper: '#ffffff',
  },
  light: {
    id: 'light',
    name: 'White / Violet / Lime',
    canvas: '#ffffff',
    surfaceSubtle: '#f2f0f8',
    surfaceRaised: '#ffffff',
    surfaceTrack: '#e7e2ee',
    dockBg: 'rgba(255, 255, 255, 0.84)',
    textPrimary: '#0b0b0b',
    textSecondary: '#34303e',
    textMuted: '#625d6b',
    accent: '#6924ce',
    accentInk: '#ffffff',
    accentRgba: (alpha: number) => `rgba(105, 36, 206, ${alpha})`,
    line: 'rgba(8, 21, 24, 0.10)',
    lineStrong: 'rgba(8, 21, 24, 0.24)',
    wordmarkShade: '#aa9aba',
    ditherInk: '#0b0b0b',
    ditherPaper: '#ffffff',
  },
};

export function getThemePalette(isDark: boolean): ThemePaletteSpec {
  return isDark ? THEME_PALETTES.dark : THEME_PALETTES.light;
}

