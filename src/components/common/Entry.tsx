import React from 'react';
import styled from 'styled-components';
import { colors, fonts, type, spacing, media } from '../../styles/theme';
import { splitTech } from '../../utils/text';

/** One resume item: a job, project, degree or similar. */
export const EntryList = styled.ol`
  display: grid;
  gap: ${spacing.s08};

  ${media.print} { gap: 10pt; }
`;

const Item = styled.li`
  ${media.print} { break-inside: avoid; }
`;

const Head = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: ${spacing.s05};

  ${media.belowMd} {
    flex-direction: column;
    gap: ${spacing.s02};
  }
`;

const Title = styled.h3`
  ${type.heading02}
  color: ${colors.textPrimary};

  a { color: inherit; }
  a:hover { color: ${colors.linkPrimary}; }
`;

const Dates = styled.span`
  font-family: ${fonts.mono};
  ${type.code01}
  color: ${colors.textHelper};
  white-space: nowrap;

  ${media.belowMd} { order: -1; }
`;

const Sub = styled.p`
  ${type.body01}
  color: ${colors.textSecondary};
  margin-top: ${spacing.s01};
`;

const Bullets = styled.ul`
  margin-top: ${spacing.s04};
  display: grid;
  gap: ${spacing.s03};

  li {
    position: relative;
    padding-left: ${spacing.s05};
    ${type.body01}
    color: ${colors.textPrimary};
    max-width: 70ch;

    &::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 9px;
      width: 4px;
      height: 4px;
      background: ${colors.textHelper};
    }
  }

  ${media.print} { gap: 2pt; margin-top: 4pt; }
`;

const Stack = styled.p`
  margin-top: ${spacing.s04};
  ${type.helperText01}
  color: ${colors.textHelper};

  strong {
    font-weight: 600;
    color: ${colors.textSecondary};
  }
`;

interface EntryProps {
  title: React.ReactNode;
  dates?: string;
  subtitle?: React.ReactNode;
  bullets?: string[];
  stack?: string;
  children?: React.ReactNode;
}

const Entry: React.FC<EntryProps> = ({ title, dates, subtitle, bullets, stack, children }) => (
  <Item>
    <Head>
      <Title>{title}</Title>
      {dates && <Dates>{dates}</Dates>}
    </Head>
    {subtitle && <Sub>{subtitle}</Sub>}
    {bullets && bullets.length > 0 && (
      <Bullets>
        {bullets.map((b, i) => (
          <li key={i}>{b}</li>
        ))}
      </Bullets>
    )}
    {children}
    {stack && (
      <Stack>
        <strong>Stack:</strong> {splitTech(stack).join(' · ')}
      </Stack>
    )}
  </Item>
);

export default Entry;
