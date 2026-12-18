# Rithish Sivakumar — Personal Portfolio

Personal portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Local Development

```bash
npm install
cp .env.example .env.local
# Add your resume PDF at public/resume.pdf
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing Content

All static copy, experience items, projects, skills, and links live in `data/content.ts`.

## Deployment (Vercel)

1. Push this repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com).
3. Configure optional environment variables:
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_FORMSPREE_ID`
4. Place your resume PDF in `public/resume.pdf`.
