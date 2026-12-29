# DevWorld — Harsimrat Singh Khehra

A 2D pixel-art portfolio experience inspired by side-scrolling browser games and retro game UI.

## Experience

- Side-scrolling night-city scene rendered with Canvas 2D (not WebGL/Three.js).
- Pixel-art player, skyline, stars, crescent moon, tiled floor and world progress HUD.
- Keyboard movement, jumping, resting and interaction; touch controls on mobile.
- Dialogue-style prompts and interactive portfolio destinations.
- Separate portfolio pages for About, Projects, Open Source, Achievements, Dev Log and Contact.
- Responsive pixel-font layouts, scanline-inspired paper cards and dark/red section styling.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Build and test

```bash
npm run build
npx playwright install chromium
npm run test:e2e
```

GitHub Actions builds the production bundle and runs browser tests on pushes to main.

## Portfolio content

Edit `src/data/portfolio.js` to update the profile, public projects, skills, achievements, open-source work and dev log.

## Tech stack

- React + Vite
- Canvas 2D
- JavaScript
- CSS
- Lucide icons

The implementation recreates the visible style and interaction patterns from the supplied reference recording using original code and original assets. It does not reuse the reference site's source code, proprietary artwork or branding.
