# R. Nitheesh Kumar — AI & Machine Learning Engineer Portfolio

Personal portfolio built with **Next.js 16**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, **Lucide React**, and **Three.js** in a Gold & Dark Espresso design system.

## Project Structure

- `src/app/` — Next.js App Router entry (`layout.tsx`, `page.tsx`, `not-found.tsx`, `globals.css`)
- `src/components/canvas/` — WebGL neural particle background (`NeuralFieldCanvas.tsx`)
- `src/components/sections/` — Portfolio sections (Hero, About, Education, Skills, Projects, Experience, Certifications, Achievements, Languages, Contact)
- `src/components/ui/` — Navbar, CustomCursor, MotionSectionStage, SectionTransitionBurst, Footer, UI primitives
- `src/data/portfolio.ts` — Centralized portfolio data & asset paths
- `public/` — Portrait cutout (`passport-cutout.png`), Hero backdrop (`134427.jpg`), custom cursor (`cursor.png`), and downloadable resume (`resume/R_Nitheesh_Kumar_Resume.docx`)

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Deploying to Vercel

1. Connect the GitHub repository (`https://github.com/rnitheeshkumarsam-art/Portfolio.git`) in Vercel (`Add New -> Project`).
2. Framework preset (`Next.js`), install command (`npm install`), and build command (`npm run build`) are configured automatically via `vercel.json` and `next.config.ts`.
3. Click **Deploy** — no extra environment variables are required.
