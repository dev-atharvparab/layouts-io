#!/usr/bin/env node
// Strict v6.0 consistency, copy-uniqueness, architecture & asset validator (local + CI).
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "layouts-data.js"), "utf8"), ctx);

const arch = ctx.window.LAYOUTS_ARCHETYPES;
const layouts = ctx.window.LAYOUTS_DATA;
const errors = [];

const ids = new Set(), slugs = new Set(), sigs = new Set(), heads = new Set();
const VALID_TYPES = new Set([
  "nav-pill","hero-arch","bento-2x2","rail-8","tabs-pills","widget-builder","dial-module",
  "waveform-chart","bracket-tree","table-matrix","timeline-steps","map-card","pass-overlap",
  "kpi-matrix","swatch-strip","logo-strip","filmstrip-h","grid-staggered-3","grid-4","grid-3",
  "split-50","split-media","pricing-trio","quote-bento","rows-list","dark-band","drawer-cta",
  "cta-portal","footer-3col",
]);

if (!Array.isArray(layouts) || layouts.length < 50) errors.push(`Expected 50+ layouts, got ${layouts?.length}`);
for (const l of layouts || []) {
  if (ids.has(l.id)) errors.push(`Duplicate id: ${l.id}`);
  ids.add(l.id);
  if (slugs.has(l.slug)) errors.push(`Duplicate slug: ${l.slug}`);
  slugs.add(l.slug);
  if (!arch[l.arch]) errors.push(`#${l.id}: unknown archetype "${l.arch}"`);
  if (!["light", "dark"].includes(l.tone)) errors.push(`#${l.id}: invalid tone "${l.tone}"`);
  if (!Array.isArray(l.blocks) || l.blocks.length !== l.sections.length) errors.push(`#${l.id}: blocks !== sections`);
  if (l.blocks[0]?.type !== "nav-pill") errors.push(`#${l.id}: must start with nav-pill`);
  if (l.blocks[1]?.type !== "hero-arch") errors.push(`#${l.id}: block 2 must be hero-arch`);
  if (l.blocks[l.blocks.length - 1]?.type !== "footer-3col") errors.push(`#${l.id}: must end with footer-3col`);

  const types = [];
  for (const [i, b] of (l.blocks || []).entries()) {
    if (!VALID_TYPES.has(b.type)) errors.push(`#${l.id}: invalid block type "${b.type}"`);
    if (!b.cols || !b.mobileCols) errors.push(`#${l.id}: missing responsive cols on "${b.title}"`);
    if (i > 0 && b.type === types[i - 1]) errors.push(`#${l.id}: adjacent duplicate "${b.type}"`);
    types.push(b.type);
  }
  const sig = `${l.arch}:${types.join(",")}`;
  if (sigs.has(sig)) errors.push(`#${l.id}: duplicate structural signature (${sig})`);
  sigs.add(sig);

  const h = l.demo?.headline || "";
  if (!h || !l.demo?.cta || !Array.isArray(l.demo?.nav) || !Array.isArray(l.demo?.metrics)) errors.push(`#${l.id}: incomplete demo copy`);
  if (!Array.isArray(l.demo?.faq) || l.demo.faq.length < 3 || !l.demo?.story?.heading || !Array.isArray(l.demo?.swatchNames) || !Array.isArray(l.demo?.itemMeta)) errors.push(`#${l.id}: missing v7 faq/story/swatchNames/itemMeta`);
  if (heads.has(h)) errors.push(`#${l.id}: duplicate headline "${h}"`);
  heads.add(h);
  if (/(\b\w+\b)\s*[—-]\s*\1\b/i.test(h)) errors.push(`#${l.id}: stuttered headline "${h}"`);

  const statVals = new Set((l.demo?.stats || []).map(x => x[0].toLowerCase()));
  for (const [v] of l.demo?.metrics || []) {
    if (statVals.has(String(v).toLowerCase())) errors.push(`#${l.id}: repeated stat/metric value "${v}"`);
  }
  for (const k of ["rShell", "rCard", "rNotch", "gap"]) if (typeof l[k] !== "number" || l[k] < 0 || l[k] > 48) errors.push(`#${l.id}: bad ${k}=${l[k]}`);
}
for (const req of ["index.html", "preview.html", "bento-system.css", "bento-engine.js", "styles.css", "app.js", "server.mjs", "favicon.svg", "robots.txt", "sitemap.xml", "manifest.webmanifest", "404.html", "og-image.png", ".nojekyll", "package.json", "README.md", "LICENSE", "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md", "CHANGELOG.md", "vercel.json", "netlify.toml", "scripts/export-html.mjs", ".github/workflows/pages.yml"]) {
  if (!fs.existsSync(path.join(ROOT, req))) errors.push(`Missing file: ${req}`);
}

const cats = new Set(layouts.map(l => l.cat)).size;
const archs = new Set(layouts.map(l => l.arch)).size;
const usedTypes = new Set(layouts.flatMap(l => l.blocks.map(b => b.type))).size;
const totalBlocks = layouts.reduce((s, l) => s + l.blocks.length, 0);
if (errors.length) {
  console.error("VALIDATION FAILED:\n" + errors.map(e => "  ! " + e).join("\n"));
  process.exit(1);
}
console.log(`VALIDATE_OK: ${layouts.length} layouts | ${heads.size} unique headlines | ${sigs.size}/${layouts.length} unique signatures | ${usedTypes} block types | ${totalBlocks} blocks | all nav→hero→footer consistent`);
