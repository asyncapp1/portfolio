import React from 'react';
import styled from 'styled-components';
import { FaEnvelope, FaPhone, FaLocationDot, FaLinkedin, FaGithub, FaYoutube, FaDownload, FaPrint } from 'react-icons/fa6';
import { colors, type, spacing, media, radius } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { displayUrl } from '../../utils/text';
import { Container } from '../common/Section';
import Button from '../common/Button';
import Icon from '../common/Icon';
import portrait from '../../assets/images/logo_first.png';

const Wrapper = styled.header`
  padding: ${spacing.s11} 0 ${spacing.s10};
  background:
    radial-gradient(60% 120% at 85% 0%, ${colors.heroGlow}, transparent 70%),
    linear-gradient(${colors.background}, ${colors.layer});
  border-bottom: 1px solid ${colors.borderSubtle};

  ${media.belowMd} { padding: ${spacing.s07} 0; }
  ${media.print} { padding: 0 0 10pt; }
`;

const Top = styled.div`
  display: flex;
  align-items: flex-start;
  gap: ${spacing.s07};

  ${media.belowMd} {
    flex-direction: column;
    gap: ${spacing.s05};
  }
`;

const Photo = styled.div`
  width: 120px;
  height: 120px;
  flex-shrink: 0;
  background: ${colors.background};
  border: 1px solid ${colors.borderSubtle};
  border-radius: ${radius.image};
  box-shadow: 0 8px 24px ${colors.shadow};
  overflow: hidden;

  img {
    width: 100%;
    height: auto;
    margin-top: 6px;
  }

  ${media.belowMd} { width: 80px; height: 80px; }
  ${media.print} { display: none; }
`;

const Name = styled.h1`
  ${type.heading06}
  font-size: clamp(2.25rem, 5vw, 3.375rem);
  line-height: 1.1;
  letter-spacing: -0.5px;
  color: ${colors.textPrimary};

  ${media.belowMd} { font-size: 2rem; line-height: 2.5rem; }
  ${media.print} { font-size: 22pt; line-height: 1.2; font-weight: 400; }
`;

const Role = styled.p`
  ${type.heading03}
  color: ${colors.textSecondary};
  margin-top: ${spacing.s03};

  strong { font-weight: 600; color: ${colors.textPrimary}; }

  ${media.print} { font-size: 12pt; }
`;

const Sep = styled.span`
  color: ${colors.borderStrong};
  margin: 0 ${spacing.s03};
`;

const Status = styled.p`
  display: inline-flex;
  align-items: center;
  gap: ${spacing.s03};
  margin-top: ${spacing.s05};
  padding: ${spacing.s02} ${spacing.s04};
  border: 1px solid ${colors.borderSubtle};
  border-radius: ${radius.tag};
  background: ${colors.background};
  ${type.label01}
  color: ${colors.textSecondary};

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${colors.supportSuccess};
  }
`;

const Contact = styled.ul`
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

  ${media.print} {
    margin-top: 8pt;
    gap: 2pt 12pt;
    svg { display: none; }
  }
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${spacing.s03};
  margin-top: ${spacing.s07};
`;

const ResumeHeader: React.FC = () => {
  const p = profileData;
  const contact = [
    { icon: FaEnvelope, label: p.email, href: `mailto:${p.email}` },
    { icon: FaPhone, label: p.phone, href: `tel:${p.phone.replace(/\s/g, '')}` },
    { icon: FaLocationDot, label: p.location },
    { icon: FaLinkedin, label: displayUrl(p.linkedin), href: p.linkedin },
    { icon: FaGithub, label: displayUrl(p.github), href: p.github },
    { icon: FaYoutube, label: displayUrl(p.youtube), href: p.youtube },
  ];

  return (
    <Wrapper>
      <Container>
        <Top>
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
            {p.openToWork && <Status className="no-print">Open to new opportunities</Status>}
          </div>
        </Top>

        <Contact>
          {contact.map(c => (
            <li key={c.label}>
              <Icon icon={c.icon} size={14} />
              {c.href ? (
                <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                  {c.label}
                </a>
              ) : (
                c.label
              )}
            </li>
          ))}
        </Contact>

        <Actions className="no-print">
          <Button as="a" href={p.resume} target="_blank" rel="noopener noreferrer">
            <Icon icon={FaDownload} size={14} /> Download resume
          </Button>
          <Button as="a" href={p.cv} target="_blank" rel="noopener noreferrer" $kind="tertiary">
            Full CV
          </Button>
          <Button onClick={() => window.print()} $kind="ghost">
            <Icon icon={FaPrint} size={14} /> Print this page
          </Button>
        </Actions>
      </Container>
    </Wrapper>
  );
};

export default ResumeHeader;
