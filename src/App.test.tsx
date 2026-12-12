import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import { profileData } from './data/profileData';
import { splitTech } from './components/common/Tags';
import { videoId } from './components/sections/YouTube';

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
  ['about', 'experience', 'projects', 'youtube', 'skills', 'contact'].forEach(id => {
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

test('videoId accepts ids and common YouTube URL forms', () => {
  ['abcDEF12345', 'https://www.youtube.com/watch?v=abcDEF12345&t=3', 'https://youtu.be/abcDEF12345', 'https://youtube.com/shorts/abcDEF12345'].forEach(u =>
    expect(videoId(u)).toBe('abcDEF12345')
  );
});
