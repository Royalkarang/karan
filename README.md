# Karan Singh — Portfolio

A dark-mode, single-page developer portfolio built with **React + Vite**, **Material UI (MUI)**, **Three.js (@react-three/fiber + drei)**, and **Framer Motion**. All content is driven from JSON files, so updating the portfolio never requires touching component code.

## ✨ Highlights

- **Interactive 3D hero** — a molten "ember core" sphere with an orbiting wireframe shell, particle field, and mouse-parallax rig, rendered with react-three-fiber and lazy-loaded so the page stays fast.
- **Midnight & Ember design system** — deep ink-navy canvas with a warm amber signature accent, defined once in `src/theme/theme.js` as MUI design tokens.
- **Data-driven** — profile, experience, projects, skills, and education all live in `src/data/*.json`.
- **Motion with restraint** — staged hero entrance and scroll-reveals via Framer Motion; `prefers-reduced-motion` is respected.
- **Cursor-tracking glow cards**, a git-commit-style experience timeline, responsive layout down to mobile, and a drawer nav.

## 🚀 Getting started

```bash
npm install
npm run dev      # start dev server
npm run build    # production build (outputs to dist/)
npm run preview  # preview the production build
```

Deploy the `dist/` folder to Vercel, Netlify, or any static host.

## 📁 Folder structure

```
karan-portfolio/
├── index.html                  # Entry HTML (fonts, meta)
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx                # React root + ThemeProvider
    ├── App.jsx                 # Page composition
    ├── theme/
    │   └── theme.js            # MUI dark theme + design tokens
    ├── data/                   # ← edit these to update content
    │   ├── data.json        # All User Info
    └── components/
        ├── layout/
        │   ├── Navbar.jsx      # Sticky blur nav + mobile drawer
        │   └── Footer.jsx
        ├── sections/
        │   ├── Hero.jsx        # Headline, stats, 3D scene
        │   ├── Experience.jsx  # Commit-graph timeline
        │   ├── Projects.jsx    # Glow cards with live links
        │   ├── Skills.jsx      # Grouped skill chips
        │   ├── Education.jsx
        │   └── Contact.jsx     # CTA card
        ├── three/
        │   └── HeroScene.jsx   # R3F canvas: ember core, wire shell, particles
        └── ui/
            ├── GlowCard.jsx    # Cursor-tracking glow surface
            ├── Reveal.jsx      # Scroll-reveal wrapper
            └── SectionHeading.jsx
```

## 🛠 Tech stack

| Layer      | Tools                                          |
| ---------- | ---------------------------------------------- |
| Framework  | React 18, Vite 5                               |
| UI         | Material UI v6 (custom dark theme)             |
| 3D         | Three.js, @react-three/fiber, @react-three/drei |
| Animation  | Framer Motion                                  |
| Fonts      | Gabarito (display), Instrument Sans (body), JetBrains Mono (labels) |

## ✏️ Updating content

Everything visible on the page comes from `src/data/`. For example, to add a project, append an object to `projects.json`:

```json
{
  "id": "my-new-app",
  "title": "My New App",
  "period": "Jan 2026 — Mar 2026",
  "url": "https://example.com",
  "description": "What it does and why it matters.",
  "tags": ["React.js", "Stripe"]
}
```

No component changes needed — the UI maps over the data.
