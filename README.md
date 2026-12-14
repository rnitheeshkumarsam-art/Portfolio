# R. Nitheesh Kumar — AI & Machine Learning Engineer Portfolio

A futuristic, interactive personal portfolio built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Lucide React**, and **Three.js**.

## Running Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Customizing Your Real Assets & Verified Links

All portfolio content is centralized in `src/data/portfolio.ts`:

1. **Personal Photograph (Hero Portrait)**
   - Place your exact photograph at `public/images/profile.jpg` (or upload it directly in the interactive Hero portrait frame for immediate preview).
2. **Resume PDF**
   - Place your PDF at `public/resume/R_Nitheesh_Kumar_Resume.pdf` and set `identity.resumeAvailable: true` in `src/data/portfolio.ts`.
3. **Contact & Social Links**
   - Update `contact.email`, `contact.linkedinUrl`, and `contact.githubUrl` in `src/data/portfolio.ts`.
4. **Project Screenshots, GitHub Repos & Live Demos**
   - Update `screenshotPath`, `githubUrl`, and `demoUrl` per project in `src/data/portfolio.ts`.
5. **Experience & Certificate Previews**
   - Update `experience` duration/responsibilities in `src/data/portfolio.ts` (or edit them directly in the browser UI).
   - Attach certificate images via `imagePath` in `src/data/portfolio.ts` or upload them in the Certificate Gallery UI.
