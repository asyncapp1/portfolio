import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { FaMoon, FaSun } from 'react-icons/fa6';
import { colors, type, spacing, media, motion, zIndices } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import { Container } from './Section';
import Icon from './Icon';
import { ThemeMode } from './useTheme';

export const sections = [
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
];

/** Carbon UI shell header: 48px high, flat, with a bottom border. */
const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: ${zIndices.header};
  background: color-mix(in srgb, var(--cds-background) 80%, transparent);
  backdrop-filter: saturate(180%) blur(12px);
  -webkit-backdrop-filter: saturate(180%) blur(12px);
  border-bottom: 1px solid ${colors.borderSubtle};
`;

const Bar = styled.nav`
  height: 48px;
  display: flex;
  align-items: stretch;
  justify-content: space-between;
`;

const Name = styled.a`
  display: flex;
  align-items: center;
  ${type.headingCompact01}
  color: ${colors.textPrimary} !important;
  text-decoration: none !important;
  padding-right: ${spacing.s07};
`;

const Links = styled.ul`
  display: flex;
  flex: 1;

  ${media.belowMd} { display: none; }
`;

/** On phones the section links move to a second row that scrolls sideways. */
const MobileLinks = styled.ul`
  display: none;

  ${media.belowMd} {
    display: flex;
    height: 40px;
    overflow-x: auto;
    scrollbar-width: none;
    border-top: 1px solid ${colors.borderSubtle};
    margin: 0 -${spacing.s05};
    padding: 0 ${spacing.s03};

    &::-webkit-scrollbar { display: none; }
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: ${spacing.s02};
`;

const EmailButton = styled.a`
  display: inline-flex;
  align-items: center;
  height: 32px;
  padding: 0 ${spacing.s05};
  ${type.bodyCompact01}
  background: ${colors.buttonPrimary};
  color: ${colors.textOnColor} !important;
  text-decoration: none !important;
  transition: background-color ${motion.fast};

  &:hover { background: ${colors.buttonPrimaryHover}; }
`;

const Link = styled.a<{ $active: boolean }>`
  height: 100%;
  display: flex;
  align-items: center;
  padding: 0 ${spacing.s05};
  ${type.bodyCompact01}
  color: ${p => (p.$active ? colors.textPrimary : colors.textSecondary)} !important;
  text-decoration: none !important;
  box-shadow: inset 0 ${p => (p.$active ? '-3px' : '0')} 0 ${colors.interactive};
  transition: background-color ${motion.fast}, color ${motion.fast};

  &:hover { background: ${colors.layerHover}; color: ${colors.textPrimary} !important; }
`;

const ThemeButton = styled.button`
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  color: ${colors.textSecondary};
  transition: background-color ${motion.fast};

  &:hover { background: ${colors.layerHover}; color: ${colors.textPrimary}; }
`;

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [active, setActive] = useState('');

  const renderLinks = () =>
    sections.map(s => (
      <li key={s.id}>
        <Link href={`#${s.id}`} $active={active === s.id} aria-current={active === s.id ? 'true' : undefined}>
          {s.label}
        </Link>
      </li>
    ));

  useEffect(() => {
    const els = sections.map(s => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' }
    );
    els.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <Header className="no-print">
      <Container>
        <Bar aria-label="Sections">
          <Name href="#top">{profileData.name}</Name>
          <Links>{renderLinks()}</Links>
          <Right>
            <EmailButton href={`mailto:${profileData.email}`}>Email me</EmailButton>
            <ThemeButton
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            <Icon icon={theme === 'dark' ? FaSun : FaMoon} size={16} />
            </ThemeButton>
          </Right>
        </Bar>
        <MobileLinks aria-label="Sections">{renderLinks()}</MobileLinks>
      </Container>
    </Header>
  );
};

export default Navbar;
