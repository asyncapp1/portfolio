import React from 'react';
import styled from 'styled-components';
import { FaGithub } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { colors, fonts, spacing, radius, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Project } from '../../data/types';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import Icon from '../common/Icon';
import { Tags, Tag, splitTech } from '../common/Tags';

const Featured = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: ${spacing.lg};

  ${media.lg} { grid-template-columns: 1fr 1fr; }
  ${media.md} { grid-template-columns: 1fr; }
`;

const Card = styled.article`
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: ${spacing.xl};
  background: ${colors.surface};
  border: 1px solid ${colors.border};
  border-radius: ${radius.lg};
  transition: border-color 0.25s ease, transform 0.25s ease, background-color 0.25s ease;

  &:hover {
    border-color: ${colors.accent};
    transform: translateY(-3px);
  }

  h3 {
    font-family: ${fonts.display};
    font-weight: 400;
    font-size: 1.85rem;
    line-height: 1.1;
    margin: ${spacing.lg} 0 ${spacing.md};
    color: ${colors.text};
  }

  p {
    color: ${colors.muted};
    font-size: 0.95rem;
    margin-bottom: ${spacing.lg};
    flex: 1;
  }
`;

const Meta = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: ${fonts.mono};
  font-size: 0.75rem;
  color: ${colors.subtle};
`;

const Platform = styled.span`
  color: ${colors.accent};
  background: ${colors.accentSoft};
  padding: 0.3rem 0.6rem;
  border-radius: ${radius.full};
`;

const Links = styled.div`
  display: flex;
  gap: ${spacing.md};
  margin-top: ${spacing.lg};
  padding-top: ${spacing.md};
  border-top: 1px solid ${colors.border};

  a {
    display: inline-flex;
    align-items: center;
    gap: 0.4rem;
    font-size: 0.88rem;
    font-weight: 500;
    color: ${colors.text};

    &:hover { color: ${colors.accent}; }
  }
`;

const MoreTitle = styled.h3`
  font-family: ${fonts.mono};
  font-weight: 500;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${colors.subtle};
  margin: clamp(3rem, 6vw, 4.5rem) 0 ${spacing.md};
`;

const Rows = styled.ul`
  border-top: 1px solid ${colors.border};
`;

const Row = styled.li`
  border-bottom: 1px solid ${colors.border};

  > a, > div {
    display: grid;
    grid-template-columns: 1fr 1.4fr auto;
    gap: ${spacing.lg};
    align-items: baseline;
    padding: ${spacing.lg} 0;
  }

  > a:hover strong { color: ${colors.accent}; }

  strong {
    font-weight: 600;
    color: ${colors.text};
    transition: color 0.2s ease;
  }

  span { color: ${colors.muted}; font-size: 0.93rem; }

  em {
    font-style: normal;
    font-family: ${fonts.mono};
    font-size: 0.75rem;
    color: ${colors.subtle};
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
  }

  ${media.md} {
    > a, > div {
      grid-template-columns: 1fr auto;
      gap: 0.3rem ${spacing.md};
    }
    span { grid-column: 1 / -1; grid-row: 2; }
  }
`;

const cleanDate = (d: string) => d.replace(/\s+/g, ' ').trim();

const isCodeLink = (url?: string) => !!url && /github\.com/.test(url);

const FeaturedCard: React.FC<{ project: Project }> = ({ project: p }) => {
  const live = p.liveLink;
  const code = isCodeLink(p.link) ? p.link : undefined;
  return (
    <Card>
      <Meta>
        {p.platform ? <Platform>{p.platform}</Platform> : <span />}
        <span>{cleanDate(p.duration)}</span>
      </Meta>
      <h3>{p.title}</h3>
      <p>{p.description[0]}</p>
      <Tags>
        {splitTech(p.technologies).map(t => (
          <Tag key={t}>{t}</Tag>
        ))}
      </Tags>
      {(live || code) && (
        <Links>
          {live && (
            <a href={live} target="_blank" rel="noopener noreferrer">
              View project <Icon icon={FiArrowUpRight} size={11} />
            </a>
          )}
          {code && (
            <a href={code} target="_blank" rel="noopener noreferrer">
              <Icon icon={FaGithub} size={14} /> Code
            </a>
          )}
        </Links>
      )}
    </Card>
  );
};

const Projects: React.FC = () => {
  const featured = profileData.projects.filter(p => p.featured);
  const others = profileData.projects.filter(p => !p.featured);

  return (
    <Section
      id="projects"
      eyebrow="03 · Projects"
      title={<>Things I've <em>built</em>.</>}
      intro="Apps on the Play Store, a published Flutter package, and products in progress."
    >
      <Featured>
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <FeaturedCard project={p} />
          </Reveal>
        ))}
      </Featured>

      {others.length > 0 && (
        <Reveal>
          <MoreTitle>More projects</MoreTitle>
          <Rows>
            {others.map(p => {
              const href = p.liveLink || p.link;
              const inner = (
                <>
                  <strong>{p.title}</strong>
                  <span>{p.description[0]}</span>
                  <em>
                    {p.platform ?? cleanDate(p.duration)}
                    {href && <Icon icon={FiArrowUpRight} size={10} />}
                  </em>
                </>
              );
              return (
                <Row key={p.title}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      {inner}
                    </a>
                  ) : (
                    <div>{inner}</div>
                  )}
                </Row>
              );
            })}
          </Rows>
        </Reveal>
      )}
    </Section>
  );
};

export default Projects;
