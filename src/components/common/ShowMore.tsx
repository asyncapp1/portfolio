import styled from 'styled-components';
import { colors, type, spacing, motion, media } from '../../styles/theme';

/** Small text button that reveals hidden items. Hidden in print, where everything is shown. */
const ShowMore = styled.button`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s02};
  margin-top: ${spacing.s04};
  padding: ${spacing.s02} 0;
  ${type.bodyCompact01}
  color: ${colors.linkPrimary};
  transition: color ${motion.fast};

  &:hover { color: ${colors.linkHover}; text-decoration: underline; }

  ${media.print} { display: none; }
`;

/** Items past the limit are hidden on screen but still printed. */
export const collapsedOnScreen = `
  @media screen {
    &[data-collapsed='true'] { display: none; }
  }
`;

export default ShowMore;
