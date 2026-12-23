#!/usr/bin/env node
// Zero-dependency standalone HTML exporter for layouts.io v5.0.
// Usage: node scripts/export-html.mjs <id|slug> [--out path.html] [--blank] [--dark]
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const target = args.find(a => !a.startsWith("--"));
const outIdx = args.indexOf("--out");
const blank = args.includes("--blank");
const dark = args.includes("--dark");

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(ROOT, "layouts-data.js"), "utf8"), ctx);
const A = ctx.window.LAYOUTS_ARCHETYPES;
const D = ctx.window.LAYOUTS_DATA;
const pad2 = n => String(n).padStart(2, "0");
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const l = D.find(x => String(x.id) === target || pad2(x.id) === target || `${pad2(x.id)}-${x.slug}` === target || x.slug === target);
if (!l) {
  console.error(`Layout "${target || ""}" not found. Pass an id (1..60) or slug.`);
  process.exit(1);
}

const isDark = dark || l.tone === "dark";
const bg = isDark ? "#0B0B0E" : "#EAE8E3";
const card = isDark ? "#16161B" : "#FAF8F4";
const surface = isDark ? "#1D1D24" : "#FFFFFF";
const ink = isDark ? "#F2F1ED" : "#121215";
const mid = isDark ? "#9C9CA4" : "#64646C";
const line = isDark ? "#2A2A33" : "#CFCBC2";
const inv = isDark ? "#ECEAE4" : "#16161A";
const invInk = isDark ? "#121215" : "#F7F6F2";
const d = l.demo;

const bodyHtml = l.blocks.map((b, i) => {
  if (b.type === "nav-pill") {
    return `  <header class="nav"><strong>${blank ? "BRAND" : esc(l.name.split(" ")[0])}</strong><a class="cta" href="#end">${blank ? "Action" : esc(d.cta)} →</a></header>`;
  }
  if (b.type === "hero-arch") {
    return `  <section class="hero">
    <span class="kicker">${esc(l.cat)} · Archetype ${l.arch}: ${esc(A[l.arch]?.name || "")}</span>
    <h1>${blank ? "Headline placeholder." : esc(d.headline)}</h1>
    <p class="lead">${blank ? "Subtitle copy built on a 12-column notched grid." : esc(d.lead)}</p>
    <a class="cta inv-cta" href="#end">${blank ? "Primary CTA" : esc(d.cta)} →</a>
    <div class="notch n-tr"><span>${blank ? "01" : esc(d.stats[0][0])}</span><span>${blank ? "02" : esc(d.stats[1][0])}</span></div>
    <div class="notch n-br"><span>${blank ? l.widget : esc(d.metrics[0][0] + " " + d.metrics[0][1])}</span></div>
  </section>`;
  }
  if (b.type === "footer-3col") {
    return `  <footer class="sec"><strong>${esc(l.name)}</strong><p class="lead">Built with layouts.io #${pad2(l.id)} (${esc(l.cat)}).</p></footer>`;
  }
  return `  <section class="sec" data-block="${b.type}" id="${i === l.blocks.length - 1 ? "end" : "s" + (i + 1)}">
    <div class="sec-h"><span>${pad2(i + 1)} / ${esc(b.title)}</span><span>${esc(b.cols)}</span></div>
    <div class="grid" style="grid-template-columns:${b.cols.includes("repeat") || b.cols.includes("fr") ? b.cols : "1fr"}">${d.items.slice(0, b.type.includes("4") ? 4 : b.type.includes("3") || b.type === "pricing-trio" ? 3 : 2).map((it, k) => `<div class="tile${k === 0 ? " dark" : ""}"><strong>${blank ? "Block 0" + (k + 1) : esc(it)}</strong></div>`).join("")}</div>
  </section>`;
}).join("\n");

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(l.name)} — Exported from layouts.io #${pad2(l.id)}</title>
  <meta name="description" content="${esc(d.lead)}">
  <style>
    :root{--bg:${bg};--card:${card};--surface:${surface};--ink:${ink};--mid:${mid};--line:${line};--inv:${inv};--inv-ink:${invInk};--sr:${l.rShell}px;--cr:${l.rCard}px;--nr:${l.rNotch}px;--g:${l.gap}px}
    *{box-sizing:border-box;margin:0;padding:0}
    body{font-family:system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--ink);padding:var(--g);line-height:1.5}
    .wrap{max-width:1360px;margin:0 auto;display:grid;gap:var(--g)}
    .nav{height:58px;border-radius:999px;background:var(--surface);border:1px solid var(--line);padding:0 10px 0 22px;display:flex;align-items:center;justify-content:space-between}
    .cta{height:38px;padding:0 18px;border-radius:999px;background:var(--ink);color:var(--surface);text-decoration:none;display:inline-flex;align-items:center;font-size:12px;font-weight:800;text-transform:uppercase;letter-spacing:.06em;width:fit-content}
    .inv-cta{background:var(--inv-ink);color:var(--inv)}
    .hero{position:relative;border-radius:var(--sr);background:var(--inv);color:var(--inv-ink);min-height:min(580px,calc(100svh - 104px));padding:clamp(24px,4vw,52px);display:flex;flex-direction:column;justify-content:flex-end;gap:14px;overflow:hidden}
    .kicker{font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;opacity:.72}
    h1{font-size:clamp(34px,min(5.6vw,9svh),72px);line-height:1.06;letter-spacing:-.035em;max-width:16ch}
    .lead{font-size:15.5px;opacity:.82;max-width:52ch}
    .notch{position:absolute;background:var(--bg);display:flex;gap:8px;font-size:12px;font-weight:800;color:var(--ink)}
    .notch span{background:var(--surface);border:1px solid var(--line);padding:8px 12px;border-radius:calc(var(--cr)*.65)}
    .notch::before,.notch::after{content:"";position:absolute;width:var(--nr);height:var(--nr);pointer-events:none}
    .n-tr{top:0;right:0;border-bottom-left-radius:var(--cr);padding:0 0 10px 10px}
    .n-tr::before{top:0;left:calc(var(--nr)*-1);background:radial-gradient(circle at 0 100%,transparent calc(var(--nr) - .5px),var(--bg) calc(var(--nr) + .5px))}
    .n-tr::after{right:0;bottom:calc(var(--nr)*-1);background:radial-gradient(circle at 0 100%,transparent calc(var(--nr) - .5px),var(--bg) calc(var(--nr) + .5px))}
    .n-br{right:0;bottom:0;border-top-left-radius:var(--cr);padding:10px 0 0 10px}
    .n-br::before{top:calc(var(--nr)*-1);right:0;background:radial-gradient(circle at 0 0,transparent calc(var(--nr) - .5px),var(--bg) calc(var(--nr) + .5px))}
    .n-br::after{bottom:0;left:calc(var(--nr)*-1);background:radial-gradient(circle at 0 0,transparent calc(var(--nr) - .5px),var(--bg) calc(var(--nr) + .5px))}
    .sec{border-radius:var(--cr);background:var(--card);border:1px solid var(--line);padding:clamp(18px,2.4vw,28px);display:grid;gap:14px}
    .sec-h{display:flex;justify-content:space-between;gap:10px;font-size:10.5px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--mid);flex-wrap:wrap}
    .grid{display:grid;gap:var(--g)}
    .tile{border-radius:calc(var(--cr)*.8);background:var(--surface);border:1px solid var(--line);padding:20px;min-height:116px;display:flex;align-items:flex-end}
    .tile.dark{background:var(--inv);color:var(--inv-ink);border-color:transparent}
    @media(max-width:768px){.notch{display:none}.grid{grid-template-columns:1fr!important}.hero{min-height:420px}}
  </style>
</head>
<body>
<main class="wrap" id="end">
${bodyHtml}
</main>
</body>
</html>
`;

if (outIdx >= 0 && args[outIdx + 1]) {
  const dest = path.resolve(args[outIdx + 1]);
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html, "utf8");
  console.log(`EXPORTED: #${pad2(l.id)} ${l.name} -> ${dest} (${(html.length / 1024).toFixed(2)} KB)`);
} else {
  process.stdout.write(html);
}
