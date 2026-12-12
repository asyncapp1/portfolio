import { createGlobalStyle } from 'styled-components';
import { colors, fonts, media } from './theme';

const GlobalStyles = createGlobalStyle`
  /* Warm ink and paper, with the brick red from the illustrations as the one accent. */
  :root, [data-theme='dark'] {
    --bg: #12110f;
    --surface: #1b1a17;
    --surface-hover: #23211d;
    --border: #2e2b26;
    --text: #efe9df;
    --muted: #a8a093;
    --subtle: #7a7368;
    --accent: #e8684f;
    --accent-soft: rgba(232, 104, 79, 0.12);
    --on-accent: #1a0d09;
    --success: #7fc28a;
    color-scheme: dark;
  }

  [data-theme='light'] {
    --bg: #f6f1e8;
    --surface: #fffdf8;
    --surface-hover: #f1ebe0;
    --border: #e2d9ca;
    --text: #1d1b18;
    --muted: #5e574d;
    --subtle: #8a8174;
    --accent: #b8402b;
    --accent-soft: rgba(184, 64, 43, 0.09);
    --on-accent: #fffaf3;
    --success: #2f7d43;
    color-scheme: light;
  }

  *, *::before, *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    scroll-padding-top: 80px;
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: ${fonts.body};
    font-size: 16px;
    line-height: 1.65;
    background: ${colors.bg};
    color: ${colors.text};
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    transition: background-color 0.25s ease, color 0.25s ease;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  main { flex: 1; }

  a {
    color: inherit;
    text-decoration: none;
  }

  h1, h2, h3, h4 {
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: -0.01em;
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

  ::selection {
    background: ${colors.accent};
    color: ${colors.onAccent};
  }

  :focus-visible {
    outline: 2px solid ${colors.accent};
    outline-offset: 3px;
    border-radius: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    html { scroll-behavior: auto; }
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      transition-duration: 0.01ms !important;
    }
  }

  ${media.md} {
    body { font-size: 15px; }
  }
`;

export default GlobalStyles;
