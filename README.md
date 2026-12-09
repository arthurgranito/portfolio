# arthurgranito.com

Personal portfolio of **Arthur Granito**, AI Engineer & Full Stack Developer.

**Live:** https://arthurgranito.com

## Stack

- **Next.js 16** (App Router, static export of every route) + **React 19** + **TypeScript**
- **Tailwind CSS v4** with a custom dark design system
- **Framer Motion** for scroll reveals and micro-interactions
- Bilingual (EN / PT-BR) with browser-language detection
- SEO: Open Graph image generated at build time, JSON-LD `Person` schema, sitemap and robots

## Running locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

```
app/            layout, metadata, OG image, sitemap, robots
components/
  layout/       Navbar, Footer
  sections/     Hero, TechMarquee, About, Experience, Projects, Skills, Education, Contact
  shared/       Reveal, SectionHeader, SpotlightCard, Chip
lib/            translations (EN/PT), projects, site constants
```

All copy lives in `lib/translations.ts`; projects in `lib/projects.ts`.

## Deploy

Deployed on Vercel with the domain managed at Hostinger. Step-by-step guide (in Portuguese): [DEPLOY.md](./DEPLOY.md).
