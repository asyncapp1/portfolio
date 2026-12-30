import React, { useState } from 'react';
import styled, { css } from 'styled-components';
import { FiArrowUpRight } from 'react-icons/fi';
import { colors, fonts, type, spacing, radius, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Project } from '../../data/types';
import { formatDates, displayUrl } from '../../utils/text';
import Section from '../common/Section';
import Logo from '../common/Logo';
import Icon from '../common/Icon';
import { BulletList, StackTags } from '../common/Entry';
import ShowMore, { collapsedOnScreen } from '../common/ShowMore';

/** Projects shown before "Show more projects". */
const VISIBLE_PROJECTS = 4;

const Grid = styled.ul`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${spacing.s05};

  ${media.belowLg} { grid-template-columns: 1fr; }
  ${media.print} { grid-template-columns: 1fr; gap: 8pt; }
`;

const Card = styled.li<{ $wide: boolean }>`
  ${collapsedOnScreen}
  display: flex;
  flex-direction: column;
  padding: ${spacing.s06};
  background: ${colors.layer};
  border: 1px solid transparent;
  border-radius: ${radius.tile};
  transition: border-color ${motion.moderate}, box-shadow ${motion.moderate};

  &:hover {
    border-color: ${colors.borderSubtle};
    box-shadow: 0 6px 20px ${colors.shadow};
  }

  ${p =>
    p.$wide &&
    css`
      grid-column: 1 / -1;
      background: ${colors.background};
      border-color: ${colors.borderSubtle};
      border-left: 3px solid ${colors.interactive};
    `}

  ${media.belowMd} { padding: ${spacing.s05}; }
  ${media.print} {
    padding: 0;
    border: none;
    background: none;
    break-inside: avoid;
  }
`;

const Head = styled.div`
  display: flex;
  gap: ${spacing.s04};
  align-items: center;

  div { flex: 1; min-width: 0; }

  h3 {
    ${type.heading02}
    color: ${colors.textPrimary};
  }
`;

/** Full logo standing in for the written title; the file follows the theme. */
const Wordmark = styled.img<{ $theme: 'light' | 'dark' }>`
  display: ${p => (p.$theme === 'light' ? 'block' : 'none')};
  height: 56px;
  width: auto;
  margin-bottom: ${spacing.s03};

  [data-theme='dark'] & { display: ${p => (p.$theme === 'dark' ? 'block' : 'none')}; }
  ${media.print} { && { display: ${p => (p.$theme === 'light' ? 'block' : 'none')}; height: 28pt; } }
`;

const Meta = styled.p`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.s02} ${spacing.s04};
  margin-top: ${spacing.s01};
  ${type.body01}
  color: ${colors.textSecondary};

  time {
    font-family: ${fonts.mono};
    ${type.code01}
    color: ${colors.textHelper};
  }
`;

const Badge = styled.span`
  padding: 1px ${spacing.s03};
  border-radius: ${radius.tag};
  ${type.label01}
  background: ${colors.tagBlueBg};
  color: ${colors.tagBlue};
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s05};
  margin-top: auto;
  padding-top: ${spacing.s05};

  a {
    display: inline-flex;
    align-items: center;
    gap: ${spacing.s02};
    ${type.bodyCompact01}
  }

  ${media.print} { padding-top: 4pt; }
`;

const Body = styled.div`
  flex: 1;
  margin-bottom: ${spacing.s02};
`;

const linkLabel = (url: string) => {
  if (/play\.google\.com/.test(url)) return 'Google Play';
  if (/\/\/github\.com/.test(url)) return 'GitHub';
  return displayUrl(url);
};

/** The project's links without duplicates: main link first, then the store page. */
const links = (p: Project) =>
  Array.from(new Set([p.liveLink || p.link, p.storeLink].filter((u): u is string => !!u))).map(href => ({
    href,
    label: linkLabel(href),
  }));

const ProjectCard: React.FC<{ project: Project; wide: boolean; collapsed: boolean }> = ({ project: p, wide, collapsed }) => {
  const isLive = p.platform === 'Live';
  return (
    <Card $wide={wide} data-collapsed={collapsed}>
      <Head>
        {!p.wordmark && <Logo name={p.title} sources={p.logo} size={wide ? 44 : 36} background={p.logoBackground} />}
        <div>
          <h3>
            {p.wordmark ? (
              <>
                <Wordmark $theme="light" src={p.wordmark.light} alt={p.title} />
                <Wordmark $theme="dark" src={p.wordmark.dark} alt={p.title} />
              </>
            ) : (
              p.title
            )}
          </h3>
          <Meta>
            <time>{formatDates(p.duration)}</time>
            {isLive && <Badge>Live</Badge>}
            {p.platform && !isLive && <span>{p.platform}</span>}
          </Meta>
        </div>
      </Head>
      <Body>
        <BulletList bullets={p.description} limit={wide ? undefined : 2} />
        <StackTags stack={p.technologies} />
      </Body>
      {links(p).length > 0 && (
        <Links>
          {links(p).map(l => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer">
              {l.label} <Icon icon={FiArrowUpRight} size={14} />
            </a>
          ))}
        </Links>
      )}
    </Card>
  );
};

const Projects: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  // Featured projects first; otherwise keep the order from profileData.
  const projects = [...profileData.projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  const hidden = showAll ? 0 : Math.max(0, projects.length - VISIBLE_PROJECTS - 1);

  return (
    <Section id="projects" title="Projects">
      <Grid>
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} wide={i === 0} collapsed={hidden > 0 && i > VISIBLE_PROJECTS} />
        ))}
      </Grid>
      {hidden > 0 && (
        <ShowMore onClick={() => setShowAll(true)} style={{ marginTop: spacing.s06 }}>
          Show {hidden} more projects
        </ShowMore>
      )}
    </Section>
  );
};

export default Projects;
