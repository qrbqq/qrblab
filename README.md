# 0101 — Personal Engineering Identity

A 100% static, zero-backend single-page personal identity website for **0101** (`@qrbqq`), focused on Artificial Intelligence, Mechatronics, Robotics, and Autonomous Vehicles. Built on React, Vite, TypeScript, and Tailwind CSS with `base: './'` for GitHub Pages.

## Structure

```text
.
├── .github/workflows/deploy.yml   # GitHub Pages build & deployment workflow
├── public/
│   ├── favicon.svg                # 0101 vector icon
│   └── images/
│       ├── founder-hero.mp4       # Hero video loop
│       └── founder-portrait.png   # Instant hero portrait backdrop
├── src/
│   ├── components/                # Single-page architectural & WebGL sections
│   ├── data/
│   │   ├── marqueeItems.ts        # Architectural discipline strip items
│   │   └── siteConfig.ts          # Personal identity copy, philosophy pillars, & 5 social links
│   ├── hooks/                     # Scroll-reveal intersection observer hook
│   ├── pages/                     # HomePage unified single-page experience
│   └── utils/                     # Pure motion/timeline utilities & unit tests
└── vite.config.ts                 # Configured with base: './' for static hosting
```

## Development

```bash
npm install
npm run dev
```

To type-check and build the static production bundle:

```bash
npm run lint
npm run build
```
