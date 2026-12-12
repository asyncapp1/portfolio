import React from 'react';
import styled from 'styled-components';
import { colors, fonts, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import { Tags, Tag } from '../common/Tags';

const Rows = styled.dl`
  border-top: 1px solid ${colors.border};
`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 14rem 1fr;
  gap: ${spacing.lg};
  padding: ${spacing.xl} 0;
  border-bottom: 1px solid ${colors.border};

  dt {
    font-family: ${fonts.display};
    font-size: 1.6rem;
    line-height: 1.1;
    color: ${colors.text};
  }

  ${media.md} {
    grid-template-columns: 1fr;
    gap: ${spacing.md};
  }
`;

const SkillTag = styled(Tag)`
  font-family: ${fonts.body};
  font-size: 0.88rem;
  padding: 0.5rem 0.85rem;
  color: ${colors.text};
`;

const Skills: React.FC = () => {
  const groups = [
    ...profileData.technicalSkills.map(s => ({ title: s.category.replace('/', ' & '), items: s.items })),
    { title: 'Coursework', items: profileData.coursework },
  ];

  return (
    <Section id="skills" eyebrow="05 · Skills" title={<>The <em>toolbox</em>.</>}>
      <Reveal>
        <Rows>
          {groups.map(g => (
            <Row key={g.title}>
              <dt>{g.title}</dt>
              <dd>
                <Tags>
                  {g.items.map(item => (
                    <SkillTag key={item}>{item}</SkillTag>
                  ))}
                </Tags>
              </dd>
            </Row>
          ))}
        </Rows>
      </Reveal>
    </Section>
  );
};

export default Skills;
