# Changelog

## v7.2 (Mobile, inspector and accessibility fixes)
- Fixed the Index view showing the card grid underneath it.
- Fixed the inspector side panel being squashed on tablets and phones.
- Fixed header, preview navigation and preview dock overflow on small screens.
- Fixed swatch copy and demo forms inside the inspector, and in-blueprint buttons rewriting the page URL.
- Fixed the live tuner not reaching all inspector blocks, and the wrong layout being tracked after un-saving.
- Closed dialogs are now hidden from keyboard navigation.
- Rewrote the README and page descriptions; removed the duplicate Pages workflow that skipped validation.

## v5.0 (Interactive Sandbox, Compare Mode & CLI Exporter)
- Added standalone full-viewport **`preview.html`** (`Launch Live ↗` from inspector) with working interactive widgets (`Barbell Plate Loader`, `FX Converter`, `Brew Ratio`, `4-Glass Flight Tray`, `Programme Pill Tabs`, `FAQ Accordion`, `Billing Toggle`), concave radial-gradient notches, viewport switcher, grid overlay, and dark/light studio dock.
- Added **Side-by-Side Compare Mode (`A vs B`)** with card `⇄` toggle, floating Compare Dock, geometry delta stats, and block-by-block stack comparison.
- Added in-modal interactive **Barbell Plate Loader** toggles and expandable **FAQ Accordion** rows.
- Added zero-dependency CLI single-file HTML generator (`scripts/export-html.mjs`).
- Added deploy configs: `vercel.json`, `netlify.toml`, and `.github/workflows/pages.yml`.

## v4.2 (Master Architectural Rewrite — 29 Exact Block Types)
- Replaced generic fallback blocks with 29 exact block types across 480 blocks (`60/60` unique structural signatures, zero adjacent duplicate types).
- Added real CSS concave radial-gradient notch scoops driven live by `--live-notch` and `.wf-sub` architectural fingerprint strips on every card thumbnail.
- Upgraded Figma SVG export to all 12 archetypes (`A`–`L`) + lower bands (`1200×1000`) and full-schema `HTML` / `Tailwind v4` / `React TSX` / `JSON` / `Prompt` exports.
- Added OSS documentation: `LICENSE`, `README.md`, `CONTRIBUTING.md`, `.github/workflows/validate.yml`, `.gitignore`.

## v3.2 (Accuracy, SEO & Filled Demo)
- Added `Blank | Filled Demo` mode, 480 explicit block schemas, `og-image.png`, `favicon.svg`, `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, branded `404.html`, scroll progress hairline, `startViewTransition`, and `scripts/validate.mjs`.

## v2.0 (Phase 1 Production Studio)
- Added Live Geometry Tuner, 6 code export tabs, Figma SVG copy/download, `Grid [G]` + `Notch Math` overlays, viewport presets, `★ Saved` bookmarks + JSON export, URL deep-linking, and modal focus trap.

## v1.0
- Initial 60 blank monochrome notched-bento wireframe layouts across 10 categories and 12 archetypes (`A`–`L`).
