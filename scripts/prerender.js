/**
 * Runs after `npm run build`. Loads the built app once and saves its HTML and CSS into
 * build/index.html, so crawlers and link previews that don't run JavaScript see the whole
 * resume. In the browser, React then renders over it as usual.
 */
const fs = require('fs');
const path = require('path');
const { JSDOM, VirtualConsole } = require('jsdom');

const build = path.join(__dirname, '..', 'build');
const indexFile = path.join(build, 'index.html');
const manifest = JSON.parse(fs.readFileSync(path.join(build, 'asset-manifest.json'), 'utf8'));
const bundle = fs.readFileSync(path.join(build, manifest.files['main.js'].replace(/^\//, '')), 'utf8');
const html = fs.readFileSync(indexFile, 'utf8');

const fail = message => {
  console.error(`Prerender failed: ${message}`);
  process.exit(1);
};

const dom = new JSDOM('<!DOCTYPE html><html data-theme="light"><head></head><body><div id="root"></div></body></html>', {
  url: 'https://navneet.asyncapps.com/',
  runScripts: 'outside-only',
  pretendToBeVisual: true,
  virtualConsole: new VirtualConsole().sendTo(console),
});
const { window } = dom;

// Browser APIs jsdom lacks.
window.IntersectionObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
window.matchMedia = () => ({ matches: false, addListener() {}, removeListener() {} });
// Makes styled-components write its rules as text, so they can be copied.
window.SC_DISABLE_SPEEDY = true;

window.eval(bundle);

setTimeout(() => {
  const app = window.document.getElementById('root').innerHTML;
  const css = [...window.document.querySelectorAll('style')].map(s => s.textContent).join('\n');

  if (!app.includes('<h1') || !app.includes('id="experience"')) fail('the page content is missing');
  if (css.length < 1000) fail('the styles are missing');
  if (!html.includes('<div id="root"></div>')) fail('build/index.html has no empty #root');

  const page = html
    .replace('</head>', () => `<style data-prerender>${css}</style></head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${app}</div>`);
  fs.writeFileSync(indexFile, page);
  console.log(`Prerendered build/index.html (${Math.round(page.length / 1024)} KB)`);
  process.exit(0);
}, 500);
