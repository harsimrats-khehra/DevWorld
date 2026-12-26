# DevWorld — Harsimrat's interactive portfolio

A React + Three.js / React Three Fiber portfolio prototype featuring a low-poly explorable world, keyboard movement, mobile touch controls, interactive landmarks, and portfolio panels.

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Controls

- Desktop: `W A S D` or arrow keys to move; `SPACE` to jump.
- Mobile: use the on-screen directional pad and jump button.
- Select a glowing landmark or use the navigation to open a portfolio section.

## Project structure

```text
src/
  App.jsx                 Application shell, start screen, HUD and panels
  data/portfolio.js       Editable profile, projects, skills and milestones
  world/World.jsx         Procedural 3D environment, landmarks and player
  styles.css              Responsive interface and game HUD
```

## Personalization checklist

- Update contact email and LinkedIn URL in `src/data/portfolio.js`.
- Verify project descriptions and repository links before publishing.
- Replace the procedural player with an original licensed GLB character model.
- Replace the prototype terrain and landmarks with custom Blender environment assets for a closer visual match to the reference.

## Design and asset note

This is an original implementation inspired by the reference's interactive RPG-portfolio concept. It does not reuse the reference site's source code, proprietary models, textures, audio, or branding.