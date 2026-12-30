import React from 'react';
import styled from 'styled-components';
import { FiArrowDown, FiArrowUpRight } from 'react-icons/fi';
import { colors, type, spacing, radius, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Logo from '../common/Logo';
import Icon from '../common/Icon';

const Title = styled.h2`
  ${type.heading02}
  color: ${colors.textPrimary};
  margin-top: ${spacing.s09};
  margin-bottom: ${spacing.s04};
`;

/** One row across the page; below the full page width it scrolls sideways. */
const Row = styled.ul`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  gap: ${spacing.s04};

  ${media.belowLg} {
    grid-auto-columns: 184px;
    overflow-x: auto;
    scroll-snap-type: x proximity;
    margin: 0 -${spacing.s07};
    padding: 0 ${spacing.s07} ${spacing.s03};
    scroll-padding: 0 ${spacing.s07};

    li { scroll-snap-align: start; }
  }
  ${media.belowMd} {
    margin: 0 -${spacing.s05};
    padding: 0 ${spacing.s05} ${spacing.s03};
    scroll-padding: 0 ${spacing.s05};
  }
`;

/** The card colours are the same in both themes, so the text is always dark. */
const Card = styled.a<{ $color: string }>`
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 136px;
  padding: ${spacing.s05};
  border-radius: ${radius.image};
  background: ${p => p.$color};
  color: #161616 !important;
  text-decoration: none !important;
  transition: box-shadow ${motion.moderate};

  &:hover { box-shadow: inset 0 0 0 2px #161616; }

  h3 {
    ${type.heading02}
    margin-top: auto;
  }
  p { ${type.body01} }
  > svg { position: absolute; top: ${spacing.s05}; right: ${spacing.s05}; }
`;

const Wordmark = styled.img`
  display: block;
  height: 52px;
  width: auto;
  max-width: 100%;
  margin-bottom: ${spacing.s03};
`;

/** Projects that have a `card`, as coloured cards with their logos. Screen only: the Projects section covers print. */
const Showcase: React.FC = () => (
  <section id="work" className="no-print" aria-labelledby="work-title">
    <Title id="work-title">My work</Title>
    <Row>
      {profileData.projects.map(p => {
        if (!p.card) return null;
        const { color, summary, name = p.title } = p.card;
        const wordmark = p.card.wordmark || p.wordmark?.light;
        const href = p.liveLink || p.link;
        return (
          <li key={p.title}>
            <Card
              $color={color}
              href={href || '#projects'}
              {...(href && { target: '_blank', rel: 'noopener noreferrer' })}
            >
              {!wordmark && <Logo name={name} sources={p.logo} size={40} background={p.logoBackground} />}
              <h3>{wordmark ? <Wordmark src={wordmark} alt={name} /> : name}</h3>
              <p>{summary}</p>
              <Icon icon={href ? FiArrowUpRight : FiArrowDown} size={18} />
            </Card>
          </li>
        );
      })}
    </Row>
  </section>
);

export default Showcase;
