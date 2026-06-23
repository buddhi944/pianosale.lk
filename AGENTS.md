# Pianosale.lk — Agent Context

## Project Overview

One-page marketing website for **Pianosale.lk**, Sri Lanka's premium piano marketplace by Kyle & Kylie Pianoforte.
Built with TanStack Start (React 19 + Vite 7), Tailwind CSS v4, and Framer Motion v12. Deployed on Netlify.

## Directory Structure

```
src/
  components/
    Navbar.tsx           # Sticky glass nav, mobile hamburger, active-section highlight
    Hero.tsx             # Full-viewport slideshow, Ken Burns, floating notes, cursor parallax
    PianoCategories.tsx  # 3 piano category cards with 3D hover
    RentalSection.tsx    # Split layout with animated pricing card
    WhyChoose.tsx        # Animated stat counters + reason cards
    Showroom.tsx         # Google Maps embed + gallery + contact details
    SocialSection.tsx    # Social media link cards (FB, IG, TikTok, YT, WA)
    FAQ.tsx              # Accordion FAQ
    Contact.tsx          # CTA panel with call/WhatsApp/directions buttons
    Footer.tsx           # Logos, nav, contact, social links, copyright
    CursorSpotlight.tsx  # Mouse-following gold radial glow overlay
  routes/
    __root.tsx           # Root layout: SEO meta, OG tags, JSON-LD structured data
    index.tsx            # Page assembly — renders all section components in order
  styles.css             # CSS variables, animations, utility classes, global styles
public/
  assets/                # All logos and piano/showroom images
  robots.txt
  sitemap.xml
```

## Brand Tokens (CSS variables in styles.css)

- `--red: #b20305` — Primary CTA red
- `--gold: #f4a617` — Accent gold
- `--off-black: #0a0a0a` — Page background
- `--dark: #111111` — Card backgrounds
- Headings: Playfair Display | Body: Montserrat (Google Fonts, loaded via CSS)

## Coding Conventions

- Each section = one self-contained React component in `src/components/`
- Framer Motion: `motion.*` + `useInView` for scroll reveals; `viewport={{ once: true }}`
- Section IDs for scroll: `home`, `buy`, `rent`, `showroom`, `contact`
- Internal scroll: `document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })`
- External links: `target="_blank" rel="noopener noreferrer"`
- Images served from `/assets/` (public folder, no import needed)
- No backend — pure static marketing site

## SEO

- Structured data (JSON-LD LocalBusiness schema) in `__root.tsx`
- 200+ keywords across meta, alt text, schema, headings, and FAQ content
- `public/sitemap.xml` and `public/robots.txt`
