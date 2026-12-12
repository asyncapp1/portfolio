import React from 'react';
import styled, { keyframes } from 'styled-components';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaYoutube, FaArrowRight, FaFileAlt } from 'react-icons/fa';
import { colors, fonts, spacing, radius, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Container } from '../common/Section';
import Button from '../common/Button';
import Icon from '../common/Icon';
import portrait from '../../assets/images/logo_first.png';

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Years since the earliest "Mon YYYY" start date in the experience list. */
const yearsOfExperience = () => {
  const starts = profileData.experiences
    .map(e => e.duration.split('-')[0].trim().split(' '))
    .map(([m, y]) => new Date(Number(y), Math.max(0, MONTHS.indexOf(m.toLowerCase().slice(0, 3)))))
    .filter(d => !isNaN(d.getTime()));
  if (!starts.length) return 0;
  const earliest = Math.min(...starts.map(d => d.getTime()));
  return Math.floor((Date.now() - earliest) / (365.25 * 24 * 3600 * 1000));
};

const Wrapper = styled.section`
  position: relative;
  padding: clamp(7.5rem, 14vw, 10rem) 0 clamp(4rem, 8vw, 6rem);
  overflow: hidden;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: center;

  ${media.lg} {
    grid-template-columns: 1fr;
  }
`;

const pulse = keyframes`
  0% { box-shadow: 0 0 0 0 rgba(127, 194, 138, 0.55); }
  70% { box-shadow: 0 0 0 8px rgba(127, 194, 138, 0); }
  100% { box-shadow: 0 0 0 0 rgba(127, 194, 138, 0); }
`;

const Status = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  color: ${colors.muted};
  padding: 0.4rem 0.85rem;
  border: 1px solid ${colors.border};
  border-radius: ${radius.full};
  margin-bottom: ${spacing.xl};

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${colors.success};
    animation: ${pulse} 2.2s infinite;
  }
`;

const Name = styled.h1`
  font-family: ${fonts.display};
  font-weight: 400;
  font-size: clamp(3.2rem, 9vw, 6.5rem);
  line-height: 0.95;
  letter-spacing: -0.025em;
  color: ${colors.text};
`;

const Role = styled.p`
  font-family: ${fonts.display};
  font-style: italic;
  font-size: clamp(1.8rem, 4.5vw, 3rem);
  line-height: 1.1;
  color: ${colors.accent};
  margin: ${spacing.sm} 0 ${spacing.lg};
`;

const Tagline = styled.p`
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
  color: ${colors.muted};
  max-width: 34rem;
  margin-bottom: ${spacing.xl};
`;

const Ctas = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.md};
`;

const Socials = styled.div`
  display: flex;
  gap: 0.25rem;
  margin-left: ${spacing.sm};

  a {
    width: 42px;
    height: 42px;
    display: grid;
    place-items: center;
    border-radius: ${radius.full};
    font-size: 1.15rem;
    color: ${colors.muted};
    transition: color 0.2s ease, background-color 0.2s ease;

    &:hover { color: ${colors.text}; background: ${colors.surface}; }
  }

  ${media.sm} { margin-left: 0; }
`;

const Portrait = styled(motion.div)`
  position: relative;
  aspect-ratio: 4 / 5;
  border-radius: 200px 200px ${radius.lg} ${radius.lg};
  background: radial-gradient(120% 90% at 50% 100%, ${colors.accentSoft}, transparent 70%), ${colors.surface};
  border: 1px solid ${colors.border};
  overflow: hidden;
  max-width: 380px;
  justify-self: end;
  width: 100%;

  img {
    position: absolute;
    bottom: 0;
    left: 50%;
    transform: translateX(-50%);
    width: 88%;
    height: auto;
  }

  ${media.lg} {
    justify-self: start;
    max-width: 280px;
    order: -1;
  }

  ${media.sm} {
    max-width: 170px;
  }
`;

const Stats = styled.dl`
  display: grid;
  grid-template-columns: repeat(3, auto);
  justify-content: start;
  gap: clamp(1.5rem, 5vw, 3.5rem);
  margin-top: clamp(3rem, 7vw, 5rem);
  padding-top: ${spacing.xl};
  border-top: 1px solid ${colors.border};

  div { display: flex; flex-direction: column-reverse; }

  dt {
    font-size: 0.85rem;
    color: ${colors.subtle};
  }

  dd {
    font-family: ${fonts.display};
    font-size: clamp(2rem, 4vw, 2.75rem);
    line-height: 1;
    color: ${colors.text};
    margin-bottom: 0.35rem;
  }
`;

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
});

const Hero: React.FC = () => {
  const years = yearsOfExperience();
  const stats = [
    years > 0 && { value: `${years}+`, label: 'years shipping apps' },
    { value: profileData.experiences.length, label: 'teams & roles' },
    { value: profileData.projects.length, label: 'personal projects' },
  ].filter(Boolean) as { value: string | number; label: string }[];

  return (
    <Wrapper aria-label="Introduction">
      <Container>
        <Grid>
          <div>
            {profileData.openToWork && (
              <motion.div {...fade(0)}>
                <Status>Open to new opportunities</Status>
              </motion.div>
            )}
            <motion.div {...fade(0.08)}>
              <Name>{profileData.name}</Name>
              <Role>{profileData.role}</Role>
            </motion.div>
            <motion.div {...fade(0.16)}>
              <Tagline>{profileData.tagline}</Tagline>
              <Ctas>
                <Button as="a" href="#projects">
                  See my work <Icon icon={FaArrowRight} size={13} />
                </Button>
                <Button as="a" href={profileData.resume} target="_blank" rel="noopener noreferrer" $variant="ghost">
                  <Icon icon={FaFileAlt} size={13} /> Resume
                </Button>
                <Socials>
                  <a href={profileData.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Icon icon={FaGithub} />
                  </a>
                  <a href={profileData.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                    <Icon icon={FaLinkedin} />
                  </a>
                  <a href={profileData.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                    <Icon icon={FaYoutube} />
                  </a>
                </Socials>
              </Ctas>
            </motion.div>
          </div>

          <Portrait {...fade(0.1)}>
            <img src={portrait} alt={`Illustrated portrait of ${profileData.name}`} />
          </Portrait>
        </Grid>

        <motion.div {...fade(0.3)}>
          <Stats>
            {stats.map(s => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </Stats>
        </motion.div>
      </Container>
    </Wrapper>
  );
};

export default Hero;
