import React, { useState } from 'react';
import styled from 'styled-components';
import { colors, radius } from '../../styles/theme';

const Box = styled.span<{ $size: number }>`
  width: ${p => p.$size}px;
  height: ${p => p.$size}px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: ${radius.tile};
  border: 1px solid ${colors.borderSubtle};
  background: ${colors.background};
  color: ${colors.textPrimary};
  font-weight: 600;
  font-size: ${p => Math.round(p.$size * 0.4)}px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    padding: 3px;
    object-fit: contain;
  }

  @media print { display: none; }
`;

interface LogoProps {
  name: string;
  /** Image URLs to try in order. Falls back to the first letter of the name. */
  sources?: string[];
  size?: number;
}

/** Company or product mark: the real logo when one loads, otherwise a neutral initial. */
const Logo: React.FC<LogoProps> = ({ name, sources = [], size = 40 }) => {
  const [index, setIndex] = useState(0);
  const src = sources[index];
  return (
    <Box $size={size} aria-hidden="true">
      {src ? <img src={src} alt="" onError={() => setIndex(i => i + 1)} /> : name.trim().charAt(0).toUpperCase()}
    </Box>
  );
};

export default Logo;
