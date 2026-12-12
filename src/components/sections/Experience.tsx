import React, { useState } from 'react';
import styled from 'styled-components';
import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';
import { colors, fonts, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import { Tags, Tag, splitTech } from '../common/Tags';

const List = styled.ol`
  border-top: 1px solid ${colors.border};
`;

const Item = styled.li`
  border-bottom: 1px solid ${colors.border};
`;

const Toggle = styled.button`
  width: 100%;
  text-align: left;
  display: grid;
  grid-template-columns: 11rem 1fr auto;
  align-items: baseline;
  gap: ${spacing.lg};
  padding: ${spacing.lg} 0;
  transition: color 0.2s ease;

  &:hover h3 { color: ${colors.accent}; }

  ${media.md} {
    grid-template-columns: 1fr auto;
    gap: 0.35rem ${spacing.md};

    time { grid-column: 1 / -1; order: -1; }
  }
`;

const When = styled.time`
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  color: ${colors.subtle};
`;

const Head = styled.div`
  h3 {
    font-size: clamp(1.1rem, 2vw, 1.3rem);
    font-weight: 600;
    color: ${colors.text};
    transition: color 0.2s ease;
  }

  p {
    color: ${colors.muted};
    font-size: 0.95rem;
    margin-top: 0.15rem;
  }
`;

const Plus = styled.span<{ $open: boolean }>`
  position: relative;
  width: 14px;
  height: 14px;
  align-self: center;
  color: ${colors.muted};

  &::before, &::after {
    content: '';
    position: absolute;
    left: 0;
    top: 50%;
    width: 14px;
    height: 1.5px;
    background: currentColor;
    transition: transform 0.25s ease;
  }

  &::after {
    transform: rotate(${p => (p.$open ? '0deg' : '90deg')});
  }
`;

const Details = styled(motion.div)`
  overflow: hidden;
`;

const DetailsInner = styled.div`
  padding: 0 0 ${spacing.xl} calc(11rem + ${spacing.lg});

  ${media.md} { padding-left: 0; }

  ul {
    margin-bottom: ${spacing.lg};
  }

  li {
    position: relative;
    padding-left: 1.25rem;
    color: ${colors.muted};
    margin-bottom: 0.55rem;
    max-width: 62ch;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.7em;
      width: 6px;
      height: 1px;
      background: ${colors.accent};
    }
  }
`;

const CompanyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: ${colors.accent};
  margin-bottom: ${spacing.md};

  &:hover { text-decoration: underline; text-underline-offset: 3px; }
`;

const Experience: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section
      id="experience"
      eyebrow="02 · Experience"
      title={<>Where I've <em>worked</em>.</>}
      intro="Product teams, remote startups and my own channel. Select a role for details."
    >
      <Reveal>
        <List>
          {profileData.experiences.map((exp, i) => {
            const isOpen = open === i;
            const panelId = `exp-panel-${i}`;
            return (
              <Item key={exp.company + exp.position}>
                <Toggle onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} aria-controls={panelId}>
                  <When>{exp.duration}</When>
                  <Head>
                    <h3>
                      {exp.position} · {exp.company}
                    </h3>
                    <p>
                      {exp.location}
                      {exp.remote ? ' · Remote' : ''}
                    </p>
                  </Head>
                  <Plus $open={isOpen} aria-hidden="true" />
                </Toggle>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <Details
                      id={panelId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <DetailsInner>
                        {exp.link && (
                          <CompanyLink href={exp.link} target="_blank" rel="noopener noreferrer">
                            {exp.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                            <Icon icon={FiArrowUpRight} size={11} />
                          </CompanyLink>
                        )}
                        <ul>
                          {exp.description.map((d, j) => (
                            <li key={j}>{d}</li>
                          ))}
                        </ul>
                        <Tags>
                          {splitTech(exp.technologies).map(t => (
                            <Tag key={t}>{t}</Tag>
                          ))}
                        </Tags>
                      </DetailsInner>
                    </Details>
                  )}
                </AnimatePresence>
              </Item>
            );
          })}
        </List>
      </Reveal>
    </Section>
  );
};

export default Experience;
