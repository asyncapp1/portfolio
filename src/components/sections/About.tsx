import React from 'react';
import styled from 'styled-components';
import { FaFileAlt, FaDownload } from 'react-icons/fa';
import { colors, fonts, spacing, radius, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Section from '../common/Section';
import Reveal from '../common/Reveal';
import Button from '../common/Button';
import Icon from '../common/Icon';
import aboutImage from '../../assets/images/about.png';

const Grid = styled.div`
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: start;

  ${media.lg} { grid-template-columns: 1fr; }
`;

const Figure = styled.figure`
  border-radius: ${radius.lg};
  overflow: hidden;
  border: 1px solid ${colors.border};
  position: sticky;
  top: 100px;

  img { width: 100%; height: auto; }

  ${media.lg} {
    position: static;
    max-width: 420px;
  }
`;

const Body = styled.div`
  p {
    color: ${colors.muted};
    font-size: 1.08rem;
    margin-bottom: ${spacing.lg};
  }

  p:first-child {
    color: ${colors.text};
    font-size: 1.25rem;
    line-height: 1.55;
  }
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.sm};
  margin: ${spacing.xl} 0 ${spacing.xxl};
`;

const SubTitle = styled.h3`
  font-family: ${fonts.mono};
  font-weight: 500;
  font-size: 0.78rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${colors.subtle};
  margin-bottom: ${spacing.md};
`;

const EduList = styled.ul`
  border-top: 1px solid ${colors.border};
`;

const EduItem = styled.li`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.25rem ${spacing.lg};
  padding: ${spacing.lg} 0;
  border-bottom: 1px solid ${colors.border};

  strong { font-weight: 600; color: ${colors.text}; }
  span { color: ${colors.muted}; font-size: 0.95rem; }

  time {
    font-family: ${fonts.mono};
    font-size: 0.8rem;
    color: ${colors.subtle};
    white-space: nowrap;
  }

  ${media.sm} {
    grid-template-columns: 1fr;
  }
`;

const tidyDuration = (d: string) => d.replace(/--/g, '–');

const About: React.FC = () => (
  <Section id="about" eyebrow="01 · About" title={<>A developer who likes <em>both ends</em> of the stack.</>}>
    <Grid>
      <Reveal>
        <Figure>
          <img src={aboutImage} alt="Illustration of Navneet with the Flutter and Go mascots" loading="lazy" />
        </Figure>
      </Reveal>

      <Reveal delay={0.1}>
        <Body>
          {profileData.about.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </Body>

        <Buttons>
          <Button as="a" href={profileData.resume} target="_blank" rel="noopener noreferrer" $size="sm">
            <Icon icon={FaDownload} size={12} /> Resume
          </Button>
          <Button as="a" href={profileData.cv} target="_blank" rel="noopener noreferrer" $variant="ghost" $size="sm">
            <Icon icon={FaFileAlt} size={12} /> Full CV
          </Button>
        </Buttons>

        <SubTitle>Education</SubTitle>
        <EduList>
          {profileData.education.map(edu => (
            <EduItem key={edu.institution}>
              <strong>{edu.institution}</strong>
              <time>{tidyDuration(edu.duration)}</time>
              <span>
                {edu.degree} · {edu.location}
              </span>
            </EduItem>
          ))}
        </EduList>
      </Reveal>
    </Grid>
  </Section>
);

export default About;
