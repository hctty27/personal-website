# 去风经过的地方 — Design system

Derived from the editorial principles in [Cursor DESIGN.md](https://getdesign.md/cursor/design-md), with original natural palette and visual language. This file is the custom project specification, not a copy of the original.

- Canvas #F6F4EE; ink #242824; primary #34493B; muted #626D60; border #D8DBD1; secondary #A3AD99; accent #C1A78B.
- Chinese typography: system sans with Noto Sans SC fallback; editorial display uses Noto Serif SC or Songti; use system fonts when unavailable. English: Inter or system sans.
- Generous whitespace, understated hairline borders, restrained motion, rounded cards 8–16px. Avoid heavy shadows, excessive gradients and glass effects.
- Homepage: immersive photography once owner-provided assets are available; modular cards for work, outdoors, journal and AI.
- Accessible landmarks, visible keyboard focus, responsive layouts, respect reduced-motion. No fake activity or personal data.
- Dark mode: respect system preference and provide explicit toggle.
- AI: disclose AI identity; public-only knowledge; never expose private data or secrets.

## Editorial refinement

Use the exported GetDesign Cursor reference tokens in `src/styles/cursor-reference.css` for spacing (80px desktop section rhythm), small controls, typography scale, and radii. Do not use the Cursor orange or proprietary fonts: retain the site's natural palette and system typography. The homepage opens with a restrained magazine-style title, panoramic original SVG landscape, asymmetrical content grid, and a clear distinction between illustrations and actual travel photography. No external image requests or invented travel records.
