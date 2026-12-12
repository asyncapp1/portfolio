import React from 'react';
import { profileData } from '../../data/profileData';
import { formatDates, displayUrl } from '../../utils/text';
import Section from '../common/Section';
import Entry, { EntryList } from '../common/Entry';

/** True when the platform label just repeats the link (e.g. "pub.dev", "GitHub", "Play Store"). */
const platformInUrl = (platform: string, url: string) =>
  /play store/i.test(platform) || url.toLowerCase().includes(platform.toLowerCase().replace(/\s/g, ''));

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
                url ? (
                  <>
                    <a href={url} target="_blank" rel="noopener noreferrer">
                      {/play\.google\.com/.test(url) ? 'Google Play' : displayUrl(url)}
                    </a>
                    {p.platform && !platformInUrl(p.platform, url) ? ` · ${p.platform}` : ''}
                  </>
                ) : (
                  p.platform
                )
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
