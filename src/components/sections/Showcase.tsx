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
  margin-bottom: ${spacing.s04};
`;

/** One column beside the name; two when the header stacks on tablets. */
const Grid = styled.ul`
  display: grid;
  gap: ${spacing.s03};

  ${media.belowLg} { grid-template-columns: 1fr 1fr; }
  ${media.belowMd} { grid-template-columns: 1fr; }
`;

/** The card colours are the same in both themes, so the text is always dark. */
const Card = styled.a<{ $color: string }>`
  display: flex;
  align-items: center;
  gap: ${spacing.s04};
  height: 100%;
  padding: ${spacing.s04} ${spacing.s05};
  border-radius: ${radius.image};
  background: ${p => p.$color};
  color: #161616 !important;
  text-decoration: none !important;
  transition: box-shadow ${motion.moderate};

  &:hover { box-shadow: inset 0 0 0 2px #161616; }

  > svg { margin-left: auto; flex-shrink: 0; }
`;

const Text = styled.div`
  min-width: 0;

  h3 { ${type.heading02} }
  p { ${type.body01} }
`;

const Wordmark = styled.img`
  display: block;
  height: 40px;
  width: auto;
  max-width: 100%;
  margin-bottom: ${spacing.s02};
`;

/** Projects that have a `card`, as coloured cards with their logos. Screen only: the Projects section covers print. */
const Showcase: React.FC = () => (
  <section id="work" className="no-print" aria-labelledby="work-title">
    <Title id="work-title">My work</Title>
    <Grid>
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
              <Text>
                <h3>{wordmark ? <Wordmark src={wordmark} alt={name} /> : name}</h3>
                <p>{summary}</p>
              </Text>
              <Icon icon={href ? FiArrowUpRight : FiArrowDown} size={18} />
            </Card>
          </li>
        );
      })}
    </Grid>
  </section>
);

export default Showcase;
