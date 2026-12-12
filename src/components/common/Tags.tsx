import styled from 'styled-components';
import { colors, fonts, radius } from '../../styles/theme';

export const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
`;

export const Tag = styled.li`
  font-family: ${fonts.mono};
  font-size: 0.74rem;
  line-height: 1;
  padding: 0.45rem 0.65rem;
  border-radius: ${radius.full};
  color: ${colors.muted};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
`;

/** Splits "Flutter (Riverpod), Go, AWS (Cognito, Lambda)" on top-level commas only. */
export const splitTech = (tech?: string): string[] => {
  if (!tech) return [];
  const out: string[] = [];
  let depth = 0;
  let cur = '';
  for (const ch of tech) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      out.push(cur.trim());
      cur = '';
    } else cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
};
