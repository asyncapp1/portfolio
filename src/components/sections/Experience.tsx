import React from 'react';
import { profileData } from '../../data/profileData';
import { formatDates } from '../../utils/text';
import Section from '../common/Section';
import Entry, { EntryList } from '../common/Entry';
import { isYouTubeRole } from './YouTube';

const Experience: React.FC = () => (
  <Section id="experience" title="Experience">
    <EntryList $variant="timeline">
      {profileData.experiences.filter(exp => !isYouTubeRole(exp.link)).map(exp => (
        <Entry
          key={exp.company + exp.position}
          variant="timeline"
          current={/present/i.test(exp.duration)}
          title={
            <>
              {exp.position},{' '}
              {exp.link ? (
                <a href={exp.link} target="_blank" rel="noopener noreferrer">
                  {exp.company}
                </a>
              ) : (
                exp.company
              )}
            </>
          }
          dates={formatDates(exp.duration)}
          subtitle={`${exp.location}${exp.remote ? ' · Remote' : ''}`}
          bullets={exp.description}
          stack={exp.technologies}
        />
      ))}
    </EntryList>
  </Section>
);

export default Experience;
