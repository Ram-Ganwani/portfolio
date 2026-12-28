# Ram Ganwani – Portfolio

Personal portfolio of Ram Ganwani, Node.js Backend Developer.

Built with React 19, TypeScript and Vite. No UI libraries: styling is plain CSS with dark and light themes, and icons are inline SVG.

## Run locally

```bash
npm install
npm run dev      # start the dev server
npm run lint     # ESLint
npm run build    # type-check and build to dist/
npm run preview  # serve the production build
```

## Edit content

All text (profile, skills, experience, projects, education, certifications) lives in `src/data/profile.ts`. Update that file and the page updates everywhere.

The downloadable resume is `public/Ram_Ganwani_Backend_NodeJs.pdf`. Replace it with a newer PDF using the same file name.

## Project structure

```text
src/
  App.tsx               page layout
  data/profile.ts       all portfolio content
  components/           Navbar, Hero, Section and the page sections
  hooks/hooks.ts        theme, scroll reveal, active section, typewriter, count-up
  index.css             design tokens, layout and responsive styles
public/
  favicon.svg
  Ram_Ganwani_Backend_NodeJs.pdf
```

## Deploy

`vite.config.ts` uses a relative `base`, so the `dist/` folder works on any static host (GitHub Pages, Netlify, Vercel) without extra configuration.
