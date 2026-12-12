import React from 'react';
import { ThemeProvider } from 'styled-components';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import GlobalStyles from '../../styles/GlobalStyles';
import theme from '../../styles/theme';
import { useTheme } from '../common/useTheme';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { theme: mode, toggle } = useTheme();
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      <Navbar theme={mode} onToggleTheme={toggle} />
      <main id="top">{children}</main>
      <Footer />
    </ThemeProvider>
  );
};

export default Layout;
