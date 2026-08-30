# Muhammad Zohaib — Portfolio

Full stack + AI developer portfolio. Built with React 19, Vite, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Before you publish

`email`, `github` and `linkedin` are already filled in `src/config.ts`. Still to do:

- `cvUrl` in `src/config.ts` — upload a real CV file (e.g. to `/public/cv.pdf`) and point this at it
- `index.html` — replace the `https://example.com/` canonical/OG URLs with your real domain once deployed, and update `public/sitemap.xml` and `public/robots.txt` to match

## Deploying to Vercel

This repo already includes `vercel.json`. Two ways to deploy:

1. **Dashboard**: push this folder to a GitHub repo → [vercel.com/new](https://vercel.com/new) → import the repo. Vercel auto-detects Vite; build command `npm run build`, output directory `dist` (already set in `vercel.json`).
2. **CLI**: `npm i -g vercel` → run `vercel` inside this folder → follow the prompts → `vercel --prod` to go live.

No environment variables or backend are needed — it's a static build.

Project data lives in `src/data/projects.ts`, `src/data/experience.ts` and `src/data/skills.ts` — add new client/company projects there and they'll automatically flow into the Client Projects, Company Projects and Featured Work sections. Any project without a `liveUrl` shows "Project link coming soon" rather than a dead/fake link, per your accuracy requirements — add `liveUrl` once you have a real one.

## Structure

```
src/
  components/       one file per section (Hero, About, Experience, ...)
  components/ui/     shared primitives (TechIcon, TiltCard, ProjectCard, SectionHeading, StatusBadge, NetworkCanvas)
  data/               projects.ts, experience.ts, skills.ts
  config.ts           site-wide links, CV URL, SEO copy
```

## Notes on the "3D" implementation

Instead of a heavy Three.js scene, the hero/contact background is a lightweight canvas particle network (`src/components/ui/NetworkCanvas.tsx`) that reacts to the cursor, and project/profile cards use a CSS-perspective tilt (`src/components/ui/TiltCard.tsx`). Both respect `prefers-reduced-motion` and scale down node count on mobile — this keeps the "futuristic, interactive" feel from the brief without the bundle size or GPU cost of a full WebGL scene.

## Icons

Technology logos come from `react-icons/si` (Simple Icons) and `react-icons/fa6`, which are official/community-maintained brand icon sets. A small number of tools without an available icon in that package (OpenAI, ChatGPT, Lovable, Bolt, v0) fall back to a monospace initials badge rather than a fabricated logo — see `src/components/ui/TechIcon.tsx`.
