import React from 'react';
import { render, screen, within } from '@testing-library/react';
import App from './App';
import { profileData } from './data/profileData';
import { splitTech, formatDates } from './utils/text';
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
  ['work', 'summary', 'experience', 'projects', 'youtube', 'skills', 'education'].forEach(id => {
    expect(document.getElementById(id)).toBeInTheDocument();
  });
});

test('shows each project with a card above the summary', () => {
  render(<App />);
  const work = document.getElementById('work')!;
  expect(document.getElementById('summary')!.compareDocumentPosition(work) & Node.DOCUMENT_POSITION_PRECEDING).toBeTruthy();
  const cards = profileData.projects.filter(p => p.card);
  expect(within(work).getAllByRole('link')).toHaveLength(cards.length);
  cards.forEach(p =>
    expect(within(work).getByRole('heading', { name: p.card?.name || p.title })).toBeInTheDocument()
  );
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

test('formatDates normalises dash styles', () => {
  expect(formatDates('07 2020 -- 07 2024')).toBe('Jul 2020 – Jul 2024');
  expect(formatDates('Feb 2024 - Present')).toBe('Feb 2024 – Present');
  expect(formatDates('12 2024 – 01 2025')).toBe('Dec 2024 – Jan 2025');
  expect(formatDates('2018 -- 2020')).toBe('2018 – 2020');
});
