# Navneet Prajapati · Portfolio

Personal portfolio site: <https://navneet.asyncapps.com>

A resume-style site built with React 18, TypeScript and styled-components (Create React App). The design follows IBM's Carbon Design System; see [DESIGN.md](DESIGN.md). Visitors can switch to a dark theme, and printing the page (Ctrl/Cmd + P) produces a clean resume.

## Updating the content

All text lives in **`src/data/profileData.ts`**: name, role, summary, jobs, projects, YouTube channel and videos, skills, education, and the resume/CV links. You don't need to touch any component to update the site.

- `openToWork: true` shows "Open to new opportunities" under your name.
- Projects with `featured: true` are listed first.
- `youtubeChannel.videos` holds the videos for the YouTube section. Each needs a YouTube link (or id) and a title; the date and view count are optional.
- Dates can be written as `Feb 2024 - Present` or `07 2020 -- 07 2024`; they are shown as `Feb 2024 – Present` and `Jul 2020 – Jul 2024`.

Images are in `src/assets/images/`.

## Run locally

```bash
npm install
npm start        # http://localhost:3000
npm test         # tests
npm run build    # production build in build/
```

## Deploy

The repo is connected to **Vercel**: every push to `main` deploys to production.
