<div align="center">

# layouts.io

**Sixty sculpted website skeletons. Zero filler.**

An open-source library of notched-bento wireframe blueprints you can browse, tune live, and export to Figma or code.

### [**Open the live studio →**](https://dev-atharvparab.github.io/layouts-io/)

[Full-screen preview](https://dev-atharvparab.github.io/layouts-io/preview.html) · [Suggest a layout](https://github.com/dev-atharvparab/layouts-io/issues/new?template=new-layout.yml) · [Report a bug](https://github.com/dev-atharvparab/layouts-io/issues/new) · [Changelog](./CHANGELOG.md)

[![Validate](https://github.com/dev-atharvparab/layouts-io/actions/workflows/validate.yml/badge.svg)](https://github.com/dev-atharvparab/layouts-io/actions/workflows/validate.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-121215.svg)](./LICENSE)
![Dependencies: none](https://img.shields.io/badge/dependencies-none-121215.svg)

<a href="https://dev-atharvparab.github.io/layouts-io/"><img src="./og-image.png" alt="layouts.io: 60 notched-bento website wireframes" width="760"></a>

</div>

## What's inside

| 60 layouts | 10 categories | 12 archetypes | 29 block types |
|:---:|:---:|:---:|:---:|
| Unique headline and structure each | 6 layouts per category | Notched-bento hero systems | 483 responsive blocks in total |

**Categories:** SaaS & AI · E-Commerce & D2C · Fitness & Wellness · Architecture & Real Estate · Food & Hospitality · Health & Clinics · Creative & Media · Finance & Legal · Industrial & Mobility · Events & Education

## Features

- **Blank or Filled Demo.** Switch any blueprint between a monochrome wireframe and realistic sample content.
- **Live geometry tuner.** Adjust shell, card and notch radii and the gutter gap in real time.
- **Figma-ready SVG.** Copy or download a full-page vector of any layout.
- **Six exports.** CSS, HTML, Tailwind v4, React TSX, JSON and an AI build prompt. The code exports are structural starters: section bodies are left as comments for you to fill.
- **Side-by-side compare.** Put two layouts next to each other and see how their structure differs.
- **Search, filter and save.** Filter by category, archetype or tone, bookmark favourites and export them as JSON.
- **Shareable links.** The open layout, viewport, fill mode and code tab are kept in the URL.
- **No build step, no CDN.** Plain HTML, CSS and JavaScript with self-hosted fonts.

## Using the studio

1. Open the [live studio](https://dev-atharvparab.github.io/layouts-io/) and pick a layout.
2. Choose **Filled Demo**, a viewport width, and tune the geometry.
3. **Copy SVG** into Figma, or copy one of the code exports.
4. Press **Live ↗** for the [full-screen preview](https://dev-atharvparab.github.io/layouts-io/preview.html#layout=13&fill=demo).

| Key | Action |
|---|---|
| `/` | Focus search |
| `G` | Toggle the 12-column guide |
| `←` `→` | Previous / next layout |
| `Esc` | Close the inspector |

## Run it locally

Requires Node.js 18 or newer. There is nothing to install.

```bash
git clone https://github.com/dev-atharvparab/layouts-io.git
cd layouts-io
node server.mjs
```

Then open <http://127.0.0.1:8090>.

### Export a single page

```bash
node scripts/export-html.mjs 13 --out dist/strength-club.html
```

Add `--blank` for a skeleton or `--dark` for the dark theme.

### Check your changes

```bash
npm run check
npm run validate
```

The validator enforces unique ids, slugs, headlines and block signatures, known block types with desktop and mobile columns, and the presence of the required project files.

## Project structure

| Path | Purpose |
|---|---|
| `index.html`, `app.js`, `styles.css` | The studio |
| `preview.html` | Full-screen standalone preview |
| `bento-engine.js`, `bento-system.css` | Shared renderer and design tokens |
| `layouts-data.js` | All 60 layouts and 12 archetypes |
| `scripts/` | Validator and HTML exporter |
| `server.mjs` | Zero-dependency local server |

## Deployment

Every push to `main` is validated and published to GitHub Pages by [`pages.yml`](.github/workflows/pages.yml). `netlify.toml` and `vercel.json` are included for those hosts. If you fork, update the URLs in `index.html`, `robots.txt`, `sitemap.xml` and `package.json`.

## Contributing

New layouts and fixes are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md), the [Code of Conduct](./CODE_OF_CONDUCT.md) and the [Security Policy](./SECURITY.md).

## License

[MIT](./LICENSE). Maintained by [@dev-atharvparab](https://github.com/dev-atharvparab).
