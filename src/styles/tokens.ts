/**
 * Design tokens — single source of truth for the portfolio palette & type.
 * Palette: "Monochrome + Electric Blue" (Linear/Vercel vibe).
 * Import these instead of hardcoding hex values in components.
 */

export const color = {
  // Surfaces
  bg: '#09090B',
  bgAlt: '#0B0B0F',
  surface: '#131316',
  surfaceHi: '#1A1A20',

  // Borders
  border: 'rgba(255, 255, 255, 0.08)',
  borderSoft: 'rgba(255, 255, 255, 0.05)',
  accentBorder: 'rgba(59, 130, 246, 0.32)',

  // Text
  text: '#E4E4E7',
  textMuted: '#A1A1AA',
  textDim: '#71717A',

  // Accent (electric blue)
  accent: '#3B82F6',
  accentHi: '#60A5FA',
  accentSoft: 'rgba(59, 130, 246, 0.10)',
  accentGlow: 'rgba(59, 130, 246, 0.28)',
} as const;

export const font = {
  display: '"Space Grotesk", "Inter", sans-serif',
  body: '"Inter", system-ui, -apple-system, sans-serif',
  mono: '"Fira Code", monospace',
} as const;

export const layout = {
  maxWidth: '1140px',
  gutter: '24px',
  navHeight: '70px',
} as const;
