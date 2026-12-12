import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { profileData } from './data/profileData';
import { splitTech } from './components/common/Tags';

beforeAll(() => {
  // jsdom lacks these browser APIs.
  (window as any).IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  window.matchMedia = window.matchMedia || ((() => ({ matches: false, addListener() {}, removeListener() {} })) as any);
});

test('renders the name and every section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: profileData.name })).toBeInTheDocument();
  ['about', 'experience', 'projects', 'skills', 'contact'].forEach(id => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test('splitTech keeps commas inside parentheses together', () => {
  expect(splitTech('Flutter (Riverpod), Go, AWS (Cognito, Lambda)')).toEqual([
    'Flutter (Riverpod)',
    'Go',
    'AWS (Cognito, Lambda)',
  ]);
});
