import React from 'react';
import styled from 'styled-components';
import { colors, type, spacing, media, pageWidth, labelColumn } from '../../styles/theme';

/** Page-width container with Carbon's 16px/32px gutters. */
export const Container = styled.div`
  width: 100%;
  max-width: ${pageWidth};
  margin: 0 auto;
  padding: 0 ${spacing.s07};

  ${media.belowMd} { padding: 0 ${spacing.s05}; }
  ${media.print} { max-width: none; padding: 0; }
`;

const Wrapper = styled.section`
  padding: ${spacing.s09} 0;
  border-top: 1px solid ${colors.borderSubtle};

  ${media.belowMd} { padding: ${spacing.s07} 0; }
  ${media.print} { padding: 10pt 0; }
`;

/** Resume layout: section name in a narrow left column, content on the right. */
const Grid = styled.div`
  display: grid;
  grid-template-columns: ${labelColumn} 1fr;
  gap: ${spacing.s07};

  ${media.belowMd} {
    grid-template-columns: 1fr;
    gap: ${spacing.s05};
  }
  ${media.print} { grid-template-columns: 22% 1fr; gap: 12pt; }
`;

const Title = styled.h2`
  ${type.heading02}
  color: ${colors.textPrimary};
  position: sticky;
  top: 72px;
  align-self: start;
  display: flex;
  align-items: center;
  gap: ${spacing.s03};

  &::before {
    content: '';
    width: 12px;
    height: 2px;
    background: ${colors.interactive};
  }

  ${media.belowMd} { position: static; }
  ${media.print} {
    position: static;
    &::before { display: none; }
  }
`;

interface SectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, children }) => (
  <Wrapper id={id} aria-labelledby={`${id}-title`}>
    <Container>
      <Grid>
        <Title id={`${id}-title`}>{title}</Title>
        <div>{children}</div>
      </Grid>
    </Container>
  </Wrapper>
);

export default Section;
