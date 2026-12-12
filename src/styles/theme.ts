/**
 * Design tokens, following IBM's Carbon Design System (carbondesignsystem.com):
 * IBM Plex type, Carbon's type scale, its 2x spacing grid and its White / Gray 100
 * colour themes. See DESIGN.md for how they are used.
 */

// Colour tokens are CSS variables so the theme can change at runtime.
// Values for each theme are in GlobalStyles.ts.
export const colors = {
  background: 'var(--cds-background)',
  layer: 'var(--cds-layer-01)',
  layerHover: 'var(--cds-layer-hover-01)',
  borderSubtle: 'var(--cds-border-subtle-01)',
  borderStrong: 'var(--cds-border-strong-01)',
  textPrimary: 'var(--cds-text-primary)',
  textSecondary: 'var(--cds-text-secondary)',
  textHelper: 'var(--cds-text-helper)',
  textOnColor: 'var(--cds-text-on-color)',
  linkPrimary: 'var(--cds-link-primary)',
  linkHover: 'var(--cds-link-primary-hover)',
  interactive: 'var(--cds-interactive)',
  buttonPrimary: 'var(--cds-button-primary)',
  buttonPrimaryHover: 'var(--cds-button-primary-hover)',
  focus: 'var(--cds-focus)',
  supportSuccess: 'var(--cds-support-success)',
  tagGrayBg: 'var(--cds-tag-background-gray)',
  tagGray: 'var(--cds-tag-color-gray)',
  tagBlueBg: 'var(--cds-tag-background-blue)',
  tagBlue: 'var(--cds-tag-color-blue)',
  shadow: 'var(--cds-shadow)',
  heroGlow: 'var(--cds-hero-glow)',
};

/** Corner radius. Buttons stay square as in Carbon; tiles, images and tags are softened. */
export const radius = {
  tile: '8px',
  image: '12px',
  tag: '24px',
};

export const fonts = {
  sans: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif",
  mono: "'IBM Plex Mono', Menlo, 'DejaVu Sans Mono', Courier, monospace",
};

/** Carbon type tokens: [font-size, line-height, weight, letter-spacing]. */
const t = (size: number, line: number, weight: number, tracking = 0) => `
  font-size: ${size / 16}rem;
  line-height: ${line / 16}rem;
  font-weight: ${weight};
  letter-spacing: ${tracking}px;
`;

export const type = {
  label01: t(12, 16, 400, 0.32),
  helperText01: t(12, 16, 400, 0.32),
  code01: t(12, 16, 400, 0.32),
  bodyCompact01: t(14, 18, 400, 0.16),
  body01: t(14, 20, 400, 0.16),
  body02: t(16, 24, 400),
  headingCompact01: t(14, 18, 600, 0.16),
  heading02: t(16, 24, 600),
  heading03: t(20, 28, 400),
  heading04: t(28, 36, 400),
  heading05: t(32, 40, 400),
  heading06: t(42, 50, 300),
};

/** Carbon spacing scale ($spacing-01 … $spacing-12), in px. */
export const spacing = {
  s01: '2px',
  s02: '4px',
  s03: '8px',
  s04: '12px',
  s05: '16px',
  s06: '24px',
  s07: '32px',
  s08: '40px',
  s09: '48px',
  s10: '64px',
  s11: '80px',
  s12: '96px',
};

/** Carbon breakpoints. */
export const breakpoints = {
  sm: '320px',
  md: '672px',
  lg: '1056px',
  xlg: '1312px',
};

export const media = {
  belowMd: `@media (max-width: 671px)`,
  belowLg: `@media (max-width: 1055px)`,
  print: `@media print`,
};

/** Page width: Carbon's lg breakpoint. */
export const pageWidth = breakpoints.lg;

/** Width of the left label column in each resume section (4 of 16 columns). */
export const labelColumn = '25%';

export const zIndices = { header: 30 };

export const motion = {
  // Carbon "productive" motion: quick and functional.
  fast: '110ms cubic-bezier(0.2, 0, 0.38, 0.9)',
  moderate: '150ms cubic-bezier(0.2, 0, 0.38, 0.9)',
};

const theme = { colors, fonts, type, spacing, breakpoints, pageWidth, motion };
export default theme;
