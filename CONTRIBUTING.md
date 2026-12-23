# Contributing to layouts.io

Thanks for contributing new architectural layouts or improvements.

## Adding a Layout (`#61+`)

1. Add an entry to `window.LAYOUTS_DATA` in `layouts-data.js` with:
   - Unique `id` and kebab-case `slug`
   - Existing `cat`, `arch` (`A`–`L`), and `tone` (`light` or `dark`)
   - Calibrated geometry tokens: `rShell`, `rCard`, `rNotch`, `gap` (`0`–`48`), `cols` (`12`)
   - Matching `sections[]` and explicit `blocks[]` arrays (`blocks.length === sections.length`) using only valid block types from `scripts/validate.mjs`
   - Complete `demo` copy (`headline`, `lead`, `cta`, `stats`, `items`, `tabs`, `table`, `timeline`, `logos`, `metrics`, `swatches`, `address`, `quote`, `plan`)
2. Ensure no two adjacent blocks share the same `type` and your `arch:types` signature is unique.
3. Run checks before opening a PR:

```bash
node --check app.js
node --check layouts-data.js
node --check server.mjs
node scripts/validate.mjs
```

4. Verify your layout visually at `1440×900`, `1280×600`, and `390×844` in both Light and Dark themes (`Blank` and `Filled Demo`).
