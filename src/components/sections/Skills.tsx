import React from 'react';
import styled from 'styled-components';
import { colors, type, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';
import { Tag, TagList } from '../common/Tag';

/** Label / value rows, like the skills block of a printed resume. */
const List = styled.dl`
  display: grid;
  grid-template-columns: 11rem 1fr;
  gap: ${spacing.s05} ${spacing.s06};

  dt {
    ${type.headingCompact01}
    color: ${colors.textPrimary};
    padding-top: 3px;
  }

  dd {
    ${type.body01}
    color: ${colors.textSecondary};
  }

  ${media.belowMd} {
    grid-template-columns: 1fr;
    gap: ${spacing.s02};
    dd { margin-bottom: ${spacing.s04}; }
  }

  ${media.print} { gap: 4pt 12pt; grid-template-columns: 9rem 1fr; }
`;

const Skills: React.FC = () => (
  <Section id="skills" title="Skills">
    <List>
      {profileData.technicalSkills.map(s => (
        <React.Fragment key={s.category}>
          <dt>{s.category.replace('/', ' & ')}</dt>
          <dd>
            <TagList>
              {s.items.map(item => (
                <Tag key={item} $color={s.category === 'Languages' ? 'blue' : 'gray'}>
                  {item}
                </Tag>
              ))}
            </TagList>
          </dd>
        </React.Fragment>
      ))}
      <dt>Coursework</dt>
      <dd>{profileData.coursework.join(', ')}</dd>
    </List>
  </Section>
);

export default Skills;
