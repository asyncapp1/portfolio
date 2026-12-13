import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'dark' | 'light';
const KEY = 'theme';

const initialTheme = (): ThemeMode => {
  const stored = localStorage.getItem(KEY);
  // A resume reads best on white, so light is the default until the visitor picks dark.
  return stored === 'dark' ? 'dark' : 'light';
};

/** Light/dark mode, stored in localStorage and applied as <html data-theme>. */
export const useTheme = () => {
  const [theme, setTheme] = useState<ThemeMode>(initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#161616' : '#ffffff');
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme(t => {
      const next = t === 'dark' ? 'light' : 'dark';
      localStorage.setItem(KEY, next);
      return next;
    });
  }, []);

  return { theme, toggle };
};
