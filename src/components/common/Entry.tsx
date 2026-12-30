import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { colors, fonts, type, spacing, radius, media, motion } from '../../styles/theme';
import { splitTech } from '../../utils/text';
import { Tag, TagList } from './Tag';
import ShowMore, { collapsedOnScreen } from './ShowMore';

export type EntryVariant = 'plain' | 'timeline' | 'tile';

/** A list of resume items. "timeline" draws a line with a dot per item; "tile" puts each item in a card. */

export const EntryList = styled.ol<{ $variant?: EntryVariant }>`
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${p => (p.$variant === 'tile' ? spacing.s05 : spacing.s08)};

  ${p =>
    p.$variant === 'timeline' &&
    css`
      position: relative;
      padding-left: ${spacing.s07};

      &::before {
        content: '';
        position: absolute;
        left: 5px;
        top: 8px;
        bottom: 8px;
        width: 1px;
        background: ${colors.borderSubtle};
      }

      ${media.print} {
        padding-left: 0;
        &::before { display: none; }
      }
    `}

  ${media.print} { gap: 10pt; }
`;

const Item = styled.li<{ $variant: EntryVariant; $current?: boolean }>`
  position: relative;

  ${p =>
    p.$variant === 'timeline' &&
    css`
      &::before {
        content: '';
        position: absolute;
        left: calc(-${spacing.s07} + 1px);
        top: 6px;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: ${p.$current ? colors.interactive : colors.background};
        border: 1px solid ${p.$current ? colors.interactive : colors.borderStrong};
        box-shadow: 0 0 0 4px ${colors.background};
      }

      ${media.print} { &::before { display: none; } }
    `}

  ${p =>
    p.$variant === 'tile' &&
    css`
      padding: ${spacing.s06};
      background: ${colors.layer};
      border: 1px solid transparent;
      border-radius: ${radius.tile};
      transition: border-color ${motion.moderate}, box-shadow ${motion.moderate}, transform ${motion.moderate};

      &:hover {
        border-color: ${colors.borderSubtle};
        box-shadow: 0 6px 20px ${colors.shadow};
        transform: translateY(-2px);
      }

      ${media.belowMd} { padding: ${spacing.s05}; }
      ${media.print} { padding: 0; border: none; }
    `}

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

  /* Tall enough to tap. */
  a { display: inline-block; padding: ${spacing.s01} 0; }
`;

const Bullets = styled.ul`
  margin-top: ${spacing.s04};
  display: grid;
  gap: ${spacing.s03};

  li {
    ${collapsedOnScreen}
    position: relative;
    padding-left: ${spacing.s05};
    ${type.body01}
    color: ${colors.textPrimary};
    max-width: 72ch;

    &::before {
      content: '';
      position: absolute;
      left: 2px;
      top: 8px;
      width: 5px;
      height: 5px;
      border-radius: 50%;
      background: ${colors.borderStrong};
    }
  }

  ${media.print} { gap: 2pt; margin-top: 4pt; }
`;

const Stack = styled(TagList)`
  margin-top: ${spacing.s05};

  ${media.print} {
    margin-top: 4pt;
    &::before { content: 'Stack: '; font-weight: 600; font-size: 9pt; margin-right: 4pt; }
  }
`;

interface EntryProps {
  title: React.ReactNode;
  dates?: string;
  subtitle?: React.ReactNode;
  bullets?: string[];
  stack?: string;
  variant?: EntryVariant;
  /** Highlights the timeline dot (current job). */
  current?: boolean;
  /** Show this many bullets, with a "Show more" button for the rest. */
  bulletLimit?: number;
  children?: React.ReactNode;
}

export const BulletList: React.FC<{ bullets: string[]; limit?: number }> = ({ bullets, limit }) => {
  const [open, setOpen] = useState(false);
  const hidden = limit && !open ? Math.max(0, bullets.length - limit) : 0;
  return (
    <>
      <Bullets>
        {bullets.map((b, i) => (
          <li key={i} data-collapsed={hidden > 0 && i >= (limit ?? 0)}>
            {b}
          </li>
        ))}
      </Bullets>
      {hidden > 0 && <ShowMore onClick={() => setOpen(true)}>Show {hidden} more</ShowMore>}
    </>
  );
};

export const StackTags: React.FC<{ stack?: string }> = ({ stack }) =>
  stack ? (
    <Stack aria-label="Stack">
      {splitTech(stack).map(t => (
        <Tag key={t}>{t}</Tag>
      ))}
    </Stack>
  ) : null;

const Entry: React.FC<EntryProps> = ({ title, dates, subtitle, bullets, stack, variant = 'plain', current, bulletLimit, children }) => (
  <Item $variant={variant} $current={current}>
    <Head>
      <Title>{title}</Title>
      {dates && <Dates>{dates}</Dates>}
    </Head>
    {subtitle && <Sub>{subtitle}</Sub>}
    {bullets && bullets.length > 0 && <BulletList bullets={bullets} limit={bulletLimit} />}
    {children}
    <StackTags stack={stack} />
  </Item>
);

export default Entry;
