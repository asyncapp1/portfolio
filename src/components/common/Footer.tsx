import React from 'react';
import styled from 'styled-components';
import { FaGithub, FaLinkedin, FaYoutube } from 'react-icons/fa';
import { colors, fonts, spacing, media } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Container } from './Section';
import Icon from './Icon';

const Wrapper = styled.footer`
  border-top: 1px solid ${colors.border};
  padding: ${spacing.xl} 0;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.md};
  font-size: 0.85rem;
  color: ${colors.subtle};

  ${media.sm} {
    flex-direction: column-reverse;
    text-align: center;
  }
`;

const Mono = styled.span`
  font-family: ${fonts.mono};
  font-size: 0.75rem;
`;

const Socials = styled.div`
  display: flex;
  gap: ${spacing.md};
  font-size: 1.1rem;

  a {
    color: ${colors.subtle};
    transition: color 0.2s ease;
    &:hover { color: ${colors.text}; }
  }
`;

const Footer: React.FC = () => (
  <Wrapper>
    <Container>
      <Row>
        <span>
          © {new Date().getFullYear()} {profileData.name} · <Mono>Built with React &amp; TypeScript</Mono>
        </span>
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
      </Row>
    </Container>
  </Wrapper>
);

export default Footer;
