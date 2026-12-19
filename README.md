# Aaryan Rakesh Ahirrao — Portfolio

Personal portfolio built with React, Vite, Tailwind CSS and Framer Motion.

[![Live Site](https://img.shields.io/badge/Live%20Site-aaryan--portfolio--five.vercel.app-7FD1C7?style=flat-square&labelColor=07090D)](https://aaryan-portfolio-five.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&labelColor=07090D)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=flat-square&labelColor=07090D)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38BDF8?style=flat-square&labelColor=07090D)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-E8ECF1?style=flat-square&labelColor=07090D)](https://www.framer.com/motion/)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-FFFFFF?style=flat-square&labelColor=07090D)](https://vercel.com/)

## Live Demo

[https://aaryan-portfolio-five.vercel.app/](https://aaryan-portfolio-five.vercel.app/)

## Preview

_Placeholder: add a screenshot at `docs/screenshot.png` to display a preview here._

## Features

- Animated network-of-nodes canvas background with data-packet pulses and cursor interaction
- Dark glass UI with cursor-tracking border spotlight on cards
- Smooth inertia scrolling with Lenis
- Gliding navbar indicator with scroll-spy
- Masked hero text reveal and rotating keyword line
- Magnetic call-to-action buttons
- Tabbed skills section with keyboard navigation
- Scroll-drawn experience timeline
- Copy-to-clipboard contact actions
- Fully responsive, respects `prefers-reduced-motion`

## Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 19, Vite 6 |
| Styling | Tailwind CSS 4 |
| Animation | Framer Motion 12 |
| Smooth scroll | Lenis |
| Icons | Lucide React |
| Hosting | Vercel |

## Getting Started

Prerequisites: Node.js 18+

```bash
git clone https://github.com/Aaryan1827/portfolio.git
cd portfolio
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run build
npm run preview
```

## Project Structure

```text
src/
  components/   Reusable UI and navigation components (Navbar, GlassCard, MagneticButton, NetworkBackground, ScrollProgress, SocialLinks, Footer)
  sections/     Page sections (Hero, About, Skills, Projects, Experience, Contact)
  data/         Centralized portfolio content and links (content.js)
  hooks/        Custom hooks (useLenis, useScrollDirection, usePrefersReducedMotion, useCanHover)
public/         Static assets (profile.jpg, resume.pdf, og-image.png, favicon.svg, apple-touch-icon.png, robots.txt, sitemap.xml)
```

## Customizing

All text, links, project details, experience entries, achievements, and contact fields live in `src/data/content.js`. Any field left as an empty string (or empty array) is automatically omitted from the UI rather than rendering empty buttons or blank gaps.

To update your portrait or resume, replace `public/profile.jpg` and place your PDF at `public/resume.pdf`.

## Deployment

This site is deployed on Vercel and redeploys automatically on every push to `main`. A `vercel.json` rewrite routes unmatched paths back to `/index.html`.

## Author

**Aaryan Rakesh Ahirrao**

- GitHub: [https://github.com/Aaryan1827](https://github.com/Aaryan1827)
- LinkedIn: [https://www.linkedin.com/in/aaryan-ahirrao](https://www.linkedin.com/in/aaryan-ahirrao)
- Live Site: [https://aaryan-portfolio-five.vercel.app/](https://aaryan-portfolio-five.vercel.app/)

## License

All rights reserved. Please do not copy this portfolio's content or design without permission.
