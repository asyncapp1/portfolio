import React from 'react';
import { profileData } from '../../data/profileData';
import { Project } from '../../data/types';
import { formatDates, displayUrl } from '../../utils/text';
import Section from '../common/Section';
import Entry, { EntryList } from '../common/Entry';

/** True when the platform label just repeats the link (e.g. "pub.dev", "GitHub", "Play Store"). */
const platformInUrl = (platform: string, url: string) =>
  /play store/i.test(platform) || url.toLowerCase().includes(platform.toLowerCase().replace(/\s/g, ''));

const linkLabel = (url: string) => (/play\.google\.com/.test(url) ? 'Google Play' : displayUrl(url));

/** The project's links, without duplicates: main link first, then the store page. */
const links = (p: Project) =>
  Array.from(new Set([p.liveLink || p.link, p.storeLink].filter((u): u is string => !!u))).map(href => ({
    href,
    label: linkLabel(href),
  }));

const Projects: React.FC = () => {
  // Featured projects first; otherwise keep the order from profileData.
  const projects = [...profileData.projects].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));

  return (
    <Section id="projects" title="Projects">
      <EntryList $variant="tile">
        {projects.map(p => {
          const url = p.liveLink || p.link;
          return (
            <Entry
              key={p.title}
              variant="tile"
              title={
                url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer">
                    {p.title}
                  </a>
                ) : (
                  p.title
                )
              }
              dates={formatDates(p.duration)}
              subtitle={
                <>
                  {links(p).map((l, i) => (
                    <React.Fragment key={l.href}>
                      {i > 0 && ' · '}
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        {l.label}
                      </a>
                    </React.Fragment>
                  ))}
                  {p.platform && !links(p).some(l => platformInUrl(p.platform!, l.href)) ? `${links(p).length ? ' · ' : ''}${p.platform}` : ''}
                </>
              }
              bullets={p.description}
              stack={p.technologies}
            />
          );
        })}
      </EntryList>
    </Section>
  );
};

export default Projects;
