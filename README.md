# layouts.io

An open-source, zero-dependency architectural wireframe library of **60 unique notched-bento website blueprints** across **10 categories**, **12 structural archetypes (`A`–`L`)**, and **29 explicit block types** (`483` responsive blocks — zero generic fallbacks, `60/60` unique headlines & structural signatures).

**Live Demo (GitHub Pages):** https://dev-atharvparab.github.io/layouts-io/

> Update canonical/OG URLs in `index.html`, `robots.txt`, `sitemap.xml`, and `package.json` if you fork under a different repo or custom domain.

## Features

- **12 Notched-Bento Archetypes (`A`–`L`)** rendered with pure CSS concave `radial-gradient` corner scoops (scalable via live custom properties).
- **29 Explicit Block Types** — `bento-2x2`, `tabs-pills` (interactive in preview), `widget-builder` (`barbell`, `flight`, `fx`, `tree`, `brew`, `bundle`, `slider`, `timer`, `tracker`), `dial-module`, `waveform-chart`, `bracket-tree`, `table-matrix`, `timeline-steps`, `map-card`, `pass-overlap`, `kpi-matrix`, `swatch-strip`, `logo-strip`, `filmstrip-h`, `grid-staggered-3`, `grid-4`, `grid-3`, `split-50`, `split-media`, `pricing-trio`, `quote-bento`, `rows-list`, `dark-band`, `drawer-cta`, `cta-portal`, `nav-pill`, `hero-arch`, `rail-8`, and `footer-3col`.
- **`Blank | Filled Demo` Mode** — toggle every blueprint between monochrome skeleton wireframes and realistic niche content with deep-link URL state (`#layout=...&code=react&vp=1280&fill=demo`).
- **Live Geometry Tuner** — adjust Shell Radius, Card Radius, Notch Radius, and Gutter Gap in real time.
- **Figma-Ready Full-Page SVG Export** — accurate vector geometry for all 12 archetypes plus lower blueprint bands.
- **6 Code Exports** — CSS, HTML, Tailwind v4, React/Next.js TSX, JSON schema, and AI build Prompt derived directly from each layout's explicit `blocks[]`.
- **Keyboard & A11y** — `/` to search, `G` for 12-column guide overlay, `Notch Math` geometry highlights, modal focus trap, `←`/`→` stepping, `Escape` close, `prefers-reduced-motion`.
- **Zero External CDNs** — self-hosted subset `Inter` fonts, Brotli/Gzip static server, SEO/OG/Twitter/JSON-LD, PWA manifest, sitemap, robots, and branded `404.html`.

## Live Sandbox & CLI Exporter

- Click **`Live ↗`** inside any layout inspector to launch **`preview.html`** — a full-viewport standalone preview with working interactive widgets (`Barbell Plate Loader`, `FX Converter`, `Brew Ratio`, `Flight Tray`, `Programme Pill Tabs`, `FAQ Accordion`, `Billing Toggle`).
- Click **`⇄`** on any two cards to compare architectures **Side-by-Side (`A vs B`)**.
- Export any layout directly to a single standalone HTML file with zero dependencies:

```bash
node scripts/export-html.mjs 13 --out dist/strength-club.html
```

Add `--blank` for monochrome skeleton output or `--dark` for dark theme.

## Quick Start

Requires Node.js 18+:

```bash
node server.mjs
```

Open `http://127.0.0.1:8090`.

## Validate Schema & Assets

```bash
node --check app.js && node --check server.mjs && node scripts/validate.mjs
```

The validator enforces:
- Every layout has a unique `id`, `slug`, and structural block signature (`60/60`).
- Every block belongs to the 29 explicit types with zero adjacent duplicate types.
- Explicit responsive `cols` and `mobileCols` on every block.
- Required SEO, PWA, and OSS files exist.

## License

MIT — see [LICENSE](./LICENSE). Note: confirm domain/trademark availability of `layouts.io` before public deployment under that name.
