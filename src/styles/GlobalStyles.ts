import { createGlobalStyle } from 'styled-components';
import { colors, fonts, type, media } from './theme';

const GlobalStyles = createGlobalStyle`
  /* Carbon White theme (default) */
  :root, [data-theme='light'] {
    --cds-background: #ffffff;
    --cds-layer-01: #f4f4f4;
    --cds-layer-hover-01: #e8e8e8;
    --cds-border-subtle-01: #e0e0e0;
    --cds-border-strong-01: #8d8d8d;
    --cds-text-primary: #161616;
    --cds-text-secondary: #525252;
    --cds-text-helper: #6f6f6f;
    --cds-text-on-color: #ffffff;
    --cds-link-primary: #0f62fe;
    --cds-link-primary-hover: #0043ce;
    --cds-interactive: #0f62fe;
    --cds-button-primary: #0f62fe;
    --cds-button-primary-hover: #0050e6;
    --cds-focus: #0f62fe;
    --cds-support-success: #24a148;
    --cds-tag-background-gray: #e0e0e0;
    --cds-tag-color-gray: #161616;
    --cds-tag-background-blue: #d0e2ff;
    --cds-tag-color-blue: #0043ce;
    --cds-shadow: rgba(0, 0, 0, 0.08);
    --cds-hero-glow: rgba(15, 98, 254, 0.08);
    color-scheme: light;
  }

  /* Carbon Gray 100 theme */
  [data-theme='dark'] {
    --cds-background: #161616;
    --cds-layer-01: #262626;
    --cds-layer-hover-01: #333333;
    --cds-border-subtle-01: #393939;
    --cds-border-strong-01: #6f6f6f;
    --cds-text-primary: #f4f4f4;
    --cds-text-secondary: #c6c6c6;
    --cds-text-helper: #a8a8a8;
    --cds-text-on-color: #ffffff;
    --cds-link-primary: #78a9ff;
    --cds-link-primary-hover: #a6c8ff;
    --cds-interactive: #4589ff;
    --cds-button-primary: #0f62fe;
    --cds-button-primary-hover: #0050e6;
    --cds-focus: #ffffff;
    --cds-support-success: #42be65;
    --cds-tag-background-gray: #393939;
    --cds-tag-color-gray: #e0e0e0;
    --cds-tag-background-blue: #002d9c;
    --cds-tag-color-blue: #d0e2ff;
    --cds-shadow: rgba(0, 0, 0, 0.5);
    --cds-hero-glow: rgba(69, 137, 255, 0.14);
    color-scheme: dark;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 72px;

    @media (max-width: 671px) { scroll-padding-top: 104px; }
    -webkit-text-size-adjust: 100%;
  }

  body {
    transition: background-color 150ms ease, color 150ms ease;
    font-family: ${fonts.sans};
    ${type.body02}
    background: ${colors.background};
    color: ${colors.textPrimary};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main { flex: 1; }

  a {
    color: ${colors.linkPrimary};
    text-decoration: none;

    &:hover {
      color: ${colors.linkHover};
      text-decoration: underline;
    }
  }

  ul, ol { list-style: none; }
  img { max-width: 100%; display: block; }

  button, input, textarea {
    font: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
    border: none;
    background: none;
  }

  /* Carbon focus: a 2px inset outline. */
  :focus-visible {
    outline: 2px solid ${colors.focus};
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after { transition-duration: 0.01ms !important; }
  }

  /* Printing (or "Save as PDF") produces a clean one-column resume. */
  ${media.print} {
    :root, [data-theme] {
      --cds-background: #ffffff;
      --cds-text-primary: #000000;
      --cds-text-secondary: #333333;
      --cds-text-helper: #555555;
      --cds-border-subtle-01: #cccccc;
      --cds-link-primary: #000000;
      --cds-layer-01: #ffffff;
      --cds-tag-background-gray: transparent;
      --cds-tag-background-blue: transparent;
      --cds-tag-color-gray: #333333;
      --cds-tag-color-blue: #333333;
      --cds-hero-glow: transparent;
    }

    @page { margin: 14mm 14mm; }

    html { scroll-padding-top: 0; }
    body { font-size: 10.5pt; line-height: 1.4; }
    a { text-decoration: none; }
    .no-print { display: none !important; }
  }
`;

export default GlobalStyles;
