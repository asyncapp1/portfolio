import React from 'react';
import styled from 'styled-components';
import { FaEnvelope, FaPhone, FaLocationDot, FaLinkedin, FaGithub, FaYoutube, FaDownload, FaPrint } from 'react-icons/fa6';
import { colors, type, spacing, media, motion } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { displayUrl } from '../../utils/text';
import { Container } from '../common/Section';
import Button from '../common/Button';
import Icon from '../common/Icon';
import Showcase from './Showcase';
import portrait from '../../assets/images/logo_first.png';

const Wrapper = styled.header`
  padding: ${spacing.s10} 0 ${spacing.s09};
  background: ${colors.layer};
  border-bottom: 1px solid ${colors.borderSubtle};

  ${media.belowMd} { padding: ${spacing.s07} 0; }
  ${media.print} { padding: 0 0 10pt; background: none; }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: 1fr 360px;
  gap: ${spacing.s09};
  align-items: start;

  ${media.belowLg} { grid-template-columns: minmax(0, 1fr); gap: ${spacing.s07}; }
  ${media.print} { display: block; }
`;

const Identity = styled.div`
  display: flex;
  gap: ${spacing.s06};
  align-items: center;

  ${media.belowMd} { gap: ${spacing.s05}; }
`;

const Photo = styled.div`
  width: 96px;
  height: 96px;
  flex-shrink: 0;
  border-radius: 50%;
  background: ${colors.background};
  border: 1px solid ${colors.borderSubtle};
  overflow: hidden;

  img { width: 100%; height: auto; margin-top: 6px; }

  ${media.belowMd} { width: 64px; height: 64px; }
  ${media.print} { display: none; }
`;

const Name = styled.h1`
  font-size: clamp(2rem, 4.5vw, 3rem);
  line-height: 1.1;
  font-weight: 600;
  letter-spacing: -0.75px;
  color: ${colors.textPrimary};

  ${media.print} { font-size: 22pt; }
`;

const Role = styled.p`
  ${type.heading03}
  color: ${colors.textSecondary};
  margin-top: ${spacing.s02};

  strong { font-weight: 600; color: ${colors.textPrimary}; }

  ${media.belowMd} { font-size: 1.0625rem; line-height: 1.5rem; }
  ${media.print} { font-size: 12pt; }
`;

const Sep = styled.span`
  color: ${colors.borderStrong};
  margin: 0 ${spacing.s03};
`;

const Details = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s03} ${spacing.s06};
  margin-top: ${spacing.s07};
  ${type.body01}

  li {
    display: inline-flex;
    align-items: center;
    gap: ${spacing.s03};
    color: ${colors.textSecondary};
  }

  svg { color: ${colors.textHelper}; }

  ${media.print} { margin-top: 8pt; gap: 2pt 12pt; svg { display: none; } }
`;

const Available = styled.li`
  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${colors.supportSuccess};
  }

  ${media.print} { display: none !important; }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: ${spacing.s03};
  margin-top: ${spacing.s07};
`;

const Divider = styled.span`
  width: 1px;
  height: 24px;
  background: ${colors.borderSubtle};
  margin: 0 ${spacing.s03};

  ${media.belowMd} { display: none; }
`;

const Social = styled.a`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  color: ${colors.textSecondary} !important;
  transition: background-color ${motion.fast}, color ${motion.fast};

  &:hover { background: ${colors.layerHover}; color: ${colors.textPrimary} !important; }
`;

const PrintOnly = styled.span`
  && { display: none; }
  ${media.print} { && { display: inline; } }
`;

const ResumeHeader: React.FC = () => {
  const p = profileData;

  return (
    <Wrapper>
      <Container>
        <Layout>
          <div>
            <Identity>
              <Photo>
                <img src={portrait} alt={`Portrait of ${p.name}`} />
              </Photo>
              <div>
                <Name>{p.name}</Name>
                <Role>
                  {p.role.split(' · ').map((part, i) => (
                    <React.Fragment key={part}>
                      {i > 0 && <Sep aria-hidden="true">/</Sep>}
                      {i === 0 ? <strong>{part}</strong> : part}
                    </React.Fragment>
                  ))}
                </Role>
              </div>
            </Identity>

            <Details>
              <li>
                <Icon icon={FaLocationDot} size={14} /> {p.location}
              </li>
              <li>
                <Icon icon={FaEnvelope} size={14} /> <a href={`mailto:${p.email}`}>{p.email}</a>
              </li>
              <li>
                <Icon icon={FaPhone} size={14} /> <a href={`tel:${p.phone.replace(/\s/g, '')}`}>{p.phone}</a>
              </li>
              {p.openToWork && <Available>Open to new opportunities</Available>}
              <PrintOnly as="li">
                {displayUrl(p.linkedin)} · {displayUrl(p.github)} · {displayUrl(p.youtube)}
              </PrintOnly>
            </Details>

            <Actions className="no-print">
              <Button as="a" href={p.resume} target="_blank" rel="noopener noreferrer">
                <Icon icon={FaDownload} size={14} /> Download resume
              </Button>
              <Button as="a" href={p.cv} target="_blank" rel="noopener noreferrer" $kind="tertiary">
                Full CV
              </Button>
              <Divider />
              <Social href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
                <Icon icon={FaLinkedin} size={18} />
              </Social>
              <Social href={p.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" title="GitHub">
                <Icon icon={FaGithub} size={18} />
              </Social>
              <Social href={p.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
                <Icon icon={FaYoutube} size={18} />
              </Social>
              <Social as="button" onClick={() => window.print()} aria-label="Print or save as PDF" title="Print or save as PDF">
                <Icon icon={FaPrint} size={16} />
              </Social>
            </Actions>
          </div>

          <Showcase />
        </Layout>
      </Container>
    </Wrapper>
  );
};

export default ResumeHeader;
