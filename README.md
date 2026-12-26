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

## Browser smoke tests

The Playwright suite checks the intro flow, landmark panels, Escape-to-close behavior and mobile navigation in desktop and mobile Chromium projects.

Install the browser once, then run the tests:

```bash
npx playwright install chromium
npm run test:e2e
```

GitHub Actions runs the production build and browser smoke tests on pushes to `main` and pull requests.

## Deploy

The production site is a static Vite build. No backend service is required for the current portfolio.

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node.js:** 20 or newer

For Vercel or Netlify, import this repository and use the build command and publish directory above. Keep the deployment target's default SPA fallback/rewrites enabled if you later add client-side routes. The 3D scene is loaded on demand, so the initial page can render before the world bundle is requested.

Deployment has not been configured from this repository yet; choose a hosting provider and connect the repository to publish it.

## Customize the portfolio

Edit `src/data/portfolio.js` to update the profile, projects, skills, education, milestones and dev log.

The public contact details are maintained in `src/data/portfolio.js`; keep them current when updating the portfolio.

## Tech stack

- React + Vite
- Three.js
- React Three Fiber + Drei
- Lucide icons
- CSS with responsive layouts and reduced-motion support

## Design note

The project is an original implementation inspired by the reference site's interactive quest/portfolio concept. It does not reuse the reference site's source code, proprietary models, textures, audio or branding. The 3D environment is procedural and can be extended with original custom assets.
