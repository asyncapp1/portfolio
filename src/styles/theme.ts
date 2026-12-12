// Colours are CSS custom properties so the light/dark toggle can swap them at
// runtime. Their values live in GlobalStyles.ts ([data-theme] blocks).
export const colors = {
  bg: 'var(--bg)',
  surface: 'var(--surface)',
  surfaceHover: 'var(--surface-hover)',
  border: 'var(--border)',
  text: 'var(--text)',
  muted: 'var(--muted)',
  subtle: 'var(--subtle)',
  accent: 'var(--accent)',
  accentSoft: 'var(--accent-soft)',
  onAccent: 'var(--on-accent)',
  success: 'var(--success)',
};

export const fonts = {
  display: "'Instrument Serif', Georgia, 'Times New Roman', serif",
  body: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
};

export const spacing = {
  xs: '0.25rem',
  sm: '0.5rem',
  md: '1rem',
  lg: '1.5rem',
  xl: '2rem',
  xxl: '3rem',
  section: 'clamp(4.5rem, 10vw, 8rem)',
};

export const breakpoints = {
  sm: '576px',
  md: '768px',
  lg: '992px',
  xl: '1200px',
};

export const media = {
  sm: `@media (max-width: ${breakpoints.sm})`,
  md: `@media (max-width: ${breakpoints.md})`,
  lg: `@media (max-width: ${breakpoints.lg})`,
};

export const radius = {
  sm: '6px',
  md: '10px',
  lg: '16px',
  full: '9999px',
};

export const zIndices = {
  base: 0,
  navigation: 30,
  overlay: 40,
};

export const maxWidth = '1120px';

const theme = { colors, fonts, spacing, breakpoints, radius, zIndices, maxWidth };
export default theme;
