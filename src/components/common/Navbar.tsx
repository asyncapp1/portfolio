import React, { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { FaMoon, FaSun } from 'react-icons/fa';
import { HiOutlineMenuAlt4, HiX } from 'react-icons/hi';
import { colors, fonts, radius, zIndices, maxWidth, media, spacing } from '../../styles/theme';
import { profileData } from '../../data/profileData';
import Icon from './Icon';
import { ThemeMode } from './useTheme';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

const Header = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  inset: 0 0 auto 0;
  z-index: ${zIndices.navigation};
  transition: background-color 0.25s ease, border-color 0.25s ease, backdrop-filter 0.25s ease;
  border-bottom: 1px solid transparent;

  ${p =>
    p.$scrolled &&
    css`
      background: color-mix(in srgb, var(--bg) 82%, transparent);
      backdrop-filter: saturate(150%) blur(12px);
      -webkit-backdrop-filter: saturate(150%) blur(12px);
      border-bottom-color: ${colors.border};
    `}
`;

const Bar = styled.nav`
  max-width: ${maxWidth};
  margin: 0 auto;
  padding: 0 ${spacing.xl};
  height: 68px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${spacing.lg};

  ${media.sm} { padding: 0 ${spacing.lg}; }
`;

const Brand = styled.a`
  font-family: ${fonts.display};
  font-size: 1.5rem;
  line-height: 1;
  color: ${colors.text};

  span { color: ${colors.accent}; }
`;

const Links = styled.ul<{ $open: boolean }>`
  display: flex;
  align-items: center;
  gap: 0.25rem;

  ${media.md} {
    position: fixed;
    inset: 68px 0 auto 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: ${spacing.md} ${spacing.lg} ${spacing.xl};
    background: ${colors.bg};
    border-bottom: 1px solid ${colors.border};
    transform: translateY(${p => (p.$open ? '0' : '-8px')});
    opacity: ${p => (p.$open ? 1 : 0)};
    pointer-events: ${p => (p.$open ? 'auto' : 'none')};
    transition: opacity 0.2s ease, transform 0.2s ease;
  }
`;

const NavLink = styled.a<{ $active: boolean }>`
  display: block;
  font-size: 0.9rem;
  padding: 0.45rem 0.8rem;
  border-radius: ${radius.full};
  color: ${p => (p.$active ? colors.text : colors.muted)};
  background: ${p => (p.$active ? colors.surface : 'transparent')};
  transition: color 0.2s ease, background-color 0.2s ease;

  &:hover { color: ${colors.text}; }

  ${media.md} {
    font-size: 1.1rem;
    padding: 0.85rem 0.25rem;
    border-radius: 0;
    background: none;
    border-bottom: 1px solid ${colors.border};
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.25rem;
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  display: grid;
  place-items: center;
  border-radius: ${radius.full};
  color: ${colors.muted};
  transition: color 0.2s ease, background-color 0.2s ease;

  &:hover { color: ${colors.text}; background: ${colors.surface}; }
`;

const MenuButton = styled(IconButton)`
  display: none;
  font-size: 1.4rem;
  ${media.md} { display: grid; }
`;

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Highlight the section in the middle of the viewport.
  useEffect(() => {
    const sections = links
      .map(l => document.getElementById(l.id))
      .filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach(s => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [first, last] = profileData.name.split(' ');

  return (
    <Header $scrolled={scrolled || open}>
      <Bar aria-label="Main">
        <Brand href="#top" onClick={() => setOpen(false)}>
          {first}
          {last && <span>.</span>}
        </Brand>

        <Links id="nav-links" $open={open}>
          {links.map(l => (
            <li key={l.id}>
              <NavLink
                href={`#${l.id}`}
                $active={active === l.id}
                aria-current={active === l.id ? 'true' : undefined}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </Links>

        <Actions>
          <IconButton
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light theme' : 'Dark theme'}
          >
            <Icon icon={theme === 'dark' ? FaSun : FaMoon} />
          </IconButton>
          <MenuButton
            onClick={() => setOpen(o => !o)}
            aria-expanded={open}
            aria-controls="nav-links"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <Icon icon={open ? HiX : HiOutlineMenuAlt4} />
          </MenuButton>
        </Actions>
      </Bar>
    </Header>
  );
};

export default Navbar;
