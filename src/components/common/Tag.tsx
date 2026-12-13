import styled from 'styled-components';
import { colors, type, spacing, radius, media } from '../../styles/theme';

/** Carbon tag (small): 18px high in "sm", 24px in "md". */
export const TagList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s03};

  ${media.print} {
    gap: 0;
    li:not(:last-child)::after { content: ','; margin-right: 4pt; }
  }
`;

export const Tag = styled.li<{ $color?: 'gray' | 'blue' }>`
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  padding: 0 ${spacing.s03};
  border-radius: ${radius.tag};
  ${type.label01}
  background: ${p => (p.$color === 'blue' ? colors.tagBlueBg : colors.tagGrayBg)};
  color: ${p => (p.$color === 'blue' ? colors.tagBlue : colors.tagGray)};

  ${media.print} { padding: 0; min-height: 0; }
`;
