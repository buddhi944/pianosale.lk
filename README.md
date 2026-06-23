# Pianosale.lk — Premium Piano Marketplace Website

A fully responsive, SEO-optimized, production-ready one-page website for **Pianosale.lk**, Sri Lanka's premier piano marketplace powered by **Kyle & Kylie Pianoforte**.

## Key Technologies

- **Framework**: TanStack Start (React 19 + Vite)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion v12
- **Icons**: Lucide React
- **Deployment**: Netlify

## Features

- Sticky glassmorphism navbar with smooth-scroll navigation and active section highlighting
- Full-viewport hero with auto-playing slideshow, Ken Burns effect, floating musical notes, and cursor spotlight
- Piano categories section with 3D hover cards (Cottage, Upright, Grand)
- Flexible rental plans with animated pricing card
- Animated statistics counters (scroll-triggered)
- Showroom section with Google Maps embed and image gallery
- Social media cards (Facebook, Instagram, TikTok, YouTube, WhatsApp)
- FAQ accordion
- Contact CTA panel
- Comprehensive SEO: meta tags, Open Graph, Twitter Cards, JSON-LD structured data, sitemap, robots.txt

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deployment

The project deploys automatically on Netlify and is now Vercel-ready.

- Build command: `npm run build`
- Publish directory: `dist/client`

### Vercel

Add the GitHub repository to Vercel and deploy. The `vercel.ts` config instructs Vercel to use a static build for `dist/client` while routing all app requests through the SSR `api/index.js` function.
