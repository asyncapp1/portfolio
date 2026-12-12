import styled, { css } from 'styled-components';
import { colors, radius } from '../../styles/theme';

interface ButtonProps {
  $variant?: 'primary' | 'ghost';
  $size?: 'sm' | 'md';
}

/** Use as a link: <Button as="a" href="…">. */
const Button = styled.button<ButtonProps>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  font-weight: 500;
  font-size: ${p => (p.$size === 'sm' ? '0.875rem' : '0.95rem')};
  padding: ${p => (p.$size === 'sm' ? '0.55rem 1rem' : '0.8rem 1.35rem')};
  border-radius: ${radius.full};
  border: 1px solid transparent;
  white-space: nowrap;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, transform 0.2s ease;

  &:hover { transform: translateY(-1px); }
  &:active { transform: translateY(0); }

  ${p =>
    p.$variant === 'ghost'
      ? css`
          color: ${colors.text};
          border-color: ${colors.border};
          &:hover { border-color: ${colors.text}; }
        `
      : css`
          background: ${colors.accent};
          color: ${colors.onAccent};
          &:hover { filter: brightness(1.08); }
        `}
`;

export default Button;
