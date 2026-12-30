import React from 'react';
import styled from 'styled-components';
import { media } from '../../styles/theme';

const Img = styled.img<{ $theme: 'light' | 'dark'; $height: number }>`
  display: ${p => (p.$theme === 'light' ? 'block' : 'none')};
  height: ${p => p.$height}px;
  width: auto;

  [data-theme='dark'] & { display: ${p => (p.$theme === 'dark' ? 'block' : 'none')}; }
  ${media.print} { && { display: ${p => (p.$theme === 'light' ? 'block' : 'none')}; height: ${p => p.$height / 2}pt; } }
`;

interface WordmarkProps {
  name: string;
  sources: { light: string; dark: string };
  height: number;
}

/** Full logo standing in for a written name; the file follows the theme. */
const Wordmark: React.FC<WordmarkProps> = ({ name, sources, height }) => (
  <>
    <Img $theme="light" $height={height} src={sources.light} alt={name} />
    <Img $theme="dark" $height={height} src={sources.dark} alt={name} />
  </>
);

export default Wordmark;
