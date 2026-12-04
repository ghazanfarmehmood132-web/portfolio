# DevDaily — Ghazanfar Mehmood | Futuristic Developer Portfolio

A Next.js (App Router) portfolio for **Ghazanfar Mehmood**, Junior Full-Stack Web
Developer from Karachi, Pakistan. Deep Space Black + Metallic Gold + Electric Blue,
glassmorphism, a 3D "Digital Universe", a working terminal, a live Code Lab, and the
signature **Floating Tilted Social Orbit**.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm start          # serve the production build
```

## Deploy (Vercel)

This project is Vercel-ready (Next.js App Router, no server required, no secrets).
Import the repo in Vercel and deploy. **Do not replace the current live portfolio
until the owner has seen and approved this new UI.**

## What's inside

- **Cinematic loader** — animated DD monogram + `</>`, short sequence, respects
  `prefers-reduced-motion`.
- **Hero** — real photo of Ghazanfar (never an AI face), rotating role lines,
  magnetic CTAs, mouse-reactive glow + parallax.
- **Explore My Digital Universe** — Three.js / React Three Fiber planets (About,
  Skills, Projects, Journey, Contact). Click a planet to jump to its section.
  Lightweight 2D orbit fallback on mobile / reduced motion.
- **About / Skills / Projects** — honest content only. The one real project is
  **TASHA Kitchen** (e-commerce, HTML/CSS/Bootstrap, 200+ products) with a real
  screenshot. No invented clients, testimonials or links.
- **Terminal** — working commands: `help, about, skills, projects, contact,
  github, resume, clear` (+ history with ↑/↓, Ctrl+L).
- **Code Lab** — HTML/CSS/JS editors with a sandboxed iframe live preview,
  Run + Reset.
- **Journey** — GSAP ScrollTrigger timeline of real learning milestones (no
  invented dates).
- **Contact** — validated form with a `mailto:` fallback.
- **Floating Tilted Social Orbit** — fixed tilted social buttons on both screen
  edges (left: Instagram −20°, Facebook 15°, YouTube −12°; right: LinkedIn 22°,
  Email −18°, GitHub 12°), glass + gold + blue glow, float animations, magnetic
  hover, tooltips, mouse parallax; expandable dock on mobile.
- **Extras** — custom cursor (desktop), Ctrl+K command palette, section progress
  bar, active-section nav, hidden easter egg (type `devdaily`), custom 404,
  SEO metadata + Open Graph, robots.txt, sitemap.xml.

## Contact form backend (needed for direct delivery)

No backend is connected yet. The form opens the visitor's email app
(`mailto:`) — nothing is sent silently and no fake success is shown.
To receive messages directly, connect one of:

1. **Formspree** (easiest) — create a form at formspree.io and POST to
   `https://formspree.io/f/YOUR_FORM_ID` from `components/Contact.tsx`.
2. **Resend + Route Handler** — add `app/api/contact/route.ts` with
   `RESEND_API_KEY` in `.env.local` (never commit the key).

See the comment at the top of `components/Contact.tsx` for details.

## Assets

- `public/photo.jpg` — Ghazanfar's real photo (1254×1254), extracted from his
  published portfolio HTML. Used in the hero and Open Graph image.
- `public/tasha-homepage.jpg` — real TASHA Kitchen homepage screenshot.
- `public/ghazanfar-mehmood-resume-v3.pdf` — CV v3, linked from Download Resume.
