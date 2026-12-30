# Design system

The site follows **IBM's Carbon Design System** (https://carbondesignsystem.com) and reads like a printed resume: one column of facts, nothing animated, nothing decorative. Carbon's components aren't installed; the site uses its tokens and rules, which live in `src/styles/theme.ts` and `src/styles/GlobalStyles.ts`.

## Rules

1. **Content first, but scannable.** Long lists start short with a "Show more" button: the latest company (with all its bullets; 4 per role for earlier ones), 5 projects. Printing always shows everything.
2. **One accent colour.** Blue 60 (`#0f62fe`) is only used for links and buttons. The one exception is the "My work" cards at the top of the page, where each project has its own pastel colour (`card.color` in profileData.ts), matching asyncapps.com. They keep dark text in both themes and are hidden in print.
3. **Square buttons, soft surfaces.** Buttons and inputs keep Carbon's square corners. Project cards use 8px corners, the photo 12px, and tags are pills (`radius` in theme.ts).
4. **Spacing from the scale only.** Use `spacing.s01`–`s12` (2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 px). No other values.
5. **Type from the scale only.** Use the `type.*` tokens; don't set a font size by hand.
6. **It must print.** Every section has to look right in print preview (Ctrl/Cmd + P). Put `className="no-print"` on anything that is only useful on screen.

## Tokens

| Token | Carbon name | Used for |
|---|---|---|
| `type.heading06` | heading-06 (42/50, Light) | Your name |
| `type.heading03` | heading-03 (20/28) | Role line under the name |
| `type.heading02` | heading-02 (16/24, Semibold) | Section names, entry titles |
| `type.body02` | body-02 (16/24) | Summary paragraphs |
| `type.body01` | body-01 (14/20) | Bullets, subtitles, skills |
| `type.code01` | code-01 (12/16, Plex Mono) | Dates |
| `type.helperText01` | helper-text-01 (12/16) | "Stack:" lines, footer |

Colours come from Carbon's **White** theme (default) and **Gray 100** theme (the dark toggle): `background`, `layer-01`, `border-subtle-01`, `text-primary`, `text-secondary`, `text-helper`, `link-primary`, `button-primary`, `focus`.

Fonts are IBM Plex Sans (300/400/600) and IBM Plex Mono (400).

## Layout

- Page width is Carbon's `lg` breakpoint (1056px), with 32px gutters (16px on phones).
- Each section is a 2-column grid: the section name takes 4 of 16 columns (25%), the content takes the rest. Below 672px it becomes one column.
- Section names stay in view while you scroll through a long section (sticky), marked by a short blue line.
- An **Entry** (`src/components/common/Entry.tsx`) is the building block for jobs, projects, the channel and degrees. It has a title, dates on the right, a subtitle, bullets and tech tags. It has three variants:
  - `timeline` (Experience): a vertical line with a dot per job; the current job's dot is blue.
  - `tile` (Projects, YouTube): a gray card that lifts slightly on hover.
  - `plain` (Education, Leadership).

## Components

| Component | Carbon equivalent |
|---|---|
| `Navbar` | UI Shell header (48px, a 3px blue bar under the current section) |
| `Button` `$kind="primary"` | Primary button |
| `Button` `$kind="tertiary"` | Tertiary button |
| `Button` `$kind="ghost"` | Ghost button |
| `Tag` | Tag (gray; blue for languages) |
| `Entry` `variant="tile"` | Tile |

## Logos

`Logo` shows a company or product logo in a 40px rounded square, or the first letter of the name when there is no logo. The BackToTrip artwork lives in `src/assets/images/backtotrip/`: `wordmark.svg` is the full logo (its lettering follows the text colour, so it works in dark mode) and `icon.svg` is the circle-only icon.

When a project's or company's logo already spells out its name, set `wordmark` (light and dark files) instead of `logo`: the card shows the full logo at a larger size and does not repeat the name. Use `logoBackground` for artwork that only works on a dark tile, such as WiFi Mirror.

## Share card

`public/share-card.jpg` (1200 x 630) is the image shown when the site link is shared on WhatsApp, LinkedIn and similar apps. Its source is `share-card/card.html`. To change it, edit that file, take a 1200 x 630 screenshot of it, and save it as a JPEG under 300 KB. Apps cache the old image, so give the file a new name (and update `public/index.html`) when it needs to refresh quickly.

## SEO

`npm run build` ends with `scripts/prerender.js`, which saves the rendered page into `build/index.html` so crawlers see the full resume without running JavaScript. Titles, descriptions and structured data live in `public/index.html`: when the job title, employer or skills change in `profileData.ts`, change them there and on the share card too.
