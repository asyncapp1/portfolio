import styled, { css } from 'styled-components';
import { colors, type, spacing, motion } from '../../styles/theme';

interface ButtonProps {
  $kind?: 'primary' | 'tertiary' | 'ghost';
}

/** Carbon button, small size (32px) and medium size (40px). Use as a link with as="a". */
const Button = styled.button<ButtonProps & { $size?: 'sm' | 'md' }>`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s03};
  min-height: ${p => (p.$size === 'sm' ? '32px' : '40px')};
  padding: 0 ${spacing.s05};
  ${type.bodyCompact01}
  border: 1px solid transparent;
  border-radius: 0;
  text-decoration: none !important;
  white-space: nowrap;
  transition: background-color ${motion.fast}, color ${motion.fast}, border-color ${motion.fast};

  ${p =>
    p.$kind === 'tertiary'
      ? css`
          color: ${colors.interactive};
          border-color: ${colors.interactive};
          &:hover {
            color: ${colors.textOnColor};
            background: ${colors.buttonPrimary};
            border-color: ${colors.buttonPrimary};
          }
        `
      : p.$kind === 'ghost'
      ? css`
          color: ${colors.linkPrimary};
          padding: 0 ${spacing.s04};
          &:hover {
            color: ${colors.linkHover};
            background: ${colors.layerHover};
          }
        `
      : css`
          color: ${colors.textOnColor};
          background: ${colors.buttonPrimary};
          &:hover {
            color: ${colors.textOnColor};
            background: ${colors.buttonPrimaryHover};
          }
        `}
`;

export default Button;
