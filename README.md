# DevWorld — Harsimrat Singh Khehra

An interactive developer portfolio built as a small explorable world. It combines a low-poly island, a third-person character, glowing portfolio landmarks and responsive information panels.

## Experience

- Quest-style intro with keyboard start and a skip-intro path.
- Eight portfolio destinations: About, Experience, Skills, Projects, Trophies/Milestones, Books/Learning, Dev Log and Contact.
- Desktop movement with **W A S D** or **arrow keys**; **Space** to jump; **L** to lie down or stand up.
- Mobile movement with touch directional controls, jump and rest buttons.
- Responsive navigation and readable bottom-sheet panels on smaller screens.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Customize the portfolio

Edit `src/data/portfolio.js` to update the profile, projects, skills, education, milestones and dev log.

Only verified contact and project links should be published. The DivyaDrishti repository link and direct email/social contact details are intentionally omitted until confirmed.

## Tech stack

- React + Vite
- Three.js
- React Three Fiber + Drei
- Lucide icons
- CSS with responsive layouts and reduced-motion support

## Design note

The project is an original implementation inspired by the reference site's interactive quest/portfolio concept. It does not reuse the reference site's source code, proprietary models, textures, audio or branding. The 3D environment is procedural and can be extended with original custom assets.
