import React from 'react';
import styled from 'styled-components';
import { colors, fonts, spacing, maxWidth, media } from '../../styles/theme';
import Reveal from './Reveal';

interface SectionProps {
  id: string;
  /** Small mono label above the title, e.g. "01 · About". */
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
  children: React.ReactNode;
}

const Wrapper = styled.section`
  padding: ${spacing.section} 0;
  border-top: 1px solid ${colors.border};
`;

export const Container = styled.div`
  width: 100%;
  max-width: ${maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.xl};

  ${media.sm} {
    padding: 0 ${spacing.lg};
  }
`;

const Header = styled.header`
  margin-bottom: clamp(2.5rem, 5vw, 4rem);
  max-width: 720px;
`;

export const Eyebrow = styled.p`
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${colors.accent};
  margin-bottom: ${spacing.md};
`;

const Title = styled.h2`
  font-family: ${fonts.display};
  font-weight: 400;
  font-size: clamp(2.4rem, 5vw, 3.6rem);
  line-height: 1.05;
  letter-spacing: -0.015em;
  color: ${colors.text};

  em {
    font-style: italic;
    color: ${colors.accent};
  }
`;

const Intro = styled.p`
  margin-top: ${spacing.md};
  color: ${colors.muted};
  font-size: 1.05rem;
  max-width: 600px;
`;

const Section: React.FC<SectionProps> = ({ id, eyebrow, title, intro, children }) => (
  <Wrapper id={id} aria-labelledby={title ? `${id}-title` : undefined}>
    <Container>
      {(eyebrow || title) && (
        <Reveal>
          <Header>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            {title && <Title id={`${id}-title`}>{title}</Title>}
            {intro && <Intro>{intro}</Intro>}
          </Header>
        </Reveal>
      )}
      {children}
    </Container>
  </Wrapper>
);

export default Section;
