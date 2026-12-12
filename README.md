# Navneet Prajapati · Portfolio

Personal portfolio site: <https://navneet.asyncapps.com>

Built with React 18, TypeScript, styled-components and Framer Motion (Create React App). It has a light and a dark theme, and the dark theme is the default.

## Updating the content

All text lives in **`src/data/profileData.ts`**: name, role, tagline, About paragraphs, jobs, projects, skills, education, and the resume/CV links. You don't need to touch any component to update the site.

- `openToWork: true` shows the green "Open to new opportunities" badge in the hero.
- Projects with `featured: true` get a large card; the rest are listed below them.
- `platform` is the small label on a project card (e.g. "Play Store", "pub.dev").
- The hero stats (years of experience, number of roles, number of projects) are calculated from this data.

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
