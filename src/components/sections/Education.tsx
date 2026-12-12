import React from 'react';
import { profileData } from '../../data/profileData';
import { formatDates } from '../../utils/text';
import Section from '../common/Section';
import Entry, { EntryList } from '../common/Entry';

const Education: React.FC = () => (
  <>
    <Section id="education" title="Education">
      <EntryList>
        {profileData.education.map(e => (
          <Entry
            key={e.institution}
            title={e.institution}
            dates={formatDates(e.duration)}
            subtitle={`${e.degree} · ${e.location}`}
          />
        ))}
      </EntryList>
    </Section>

    {profileData.extracurricular.length > 0 && (
      <Section id="leadership" title="Leadership">
        <EntryList>
          {profileData.extracurricular.map(x => (
            <Entry key={x.title} title={x.title} bullets={[x.description]} />
          ))}
        </EntryList>
      </Section>
    )}
  </>
);

export default Education;
