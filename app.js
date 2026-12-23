/* layouts.io v6.0 — Unified Studio Controller (renders ALL views through window.BentoEngine for 100% consistency) */
(() => {
  'use strict';

  const ARCH = window.LAYOUTS_ARCHETYPES || {};
  const DATA = window.LAYOUTS_DATA || [];
  const E = window.BentoEngine;
  const CATS = ['All', ...new Set(DATA.map(d => d.cat))];
  const SAVE_KEY = 'layouts-io-saved-v1';
  const THEME_KEY = 'layouts-io-theme';

  let savedIds = new Set();
  try { savedIds = new Set(JSON.parse(localStorage.getItem(SAVE_KEY) || '[]')); } catch {}

  const state = {
    cat: 'All', arch: '', tone: '', q: '', view: 'grid', savedOnly: false, fill: 'blank',
    preview: 'both', activeIdx: 0, activeId: null, codeTab: 'css', showGrid: false, showMath: false,
    pillTab: 0, plates: [25, 20, 15], faqOpen: 0, annual: true, flight: [0, 1, 2, 3], fxUsd: 1000, brewGrams: 18,
    compareIds: [],
    tuner: { shell: 28, card: 20, notch: 20, gap: 16 },
  };
  let filtered = DATA.slice();
  let lastTrigger = null;

  const toast = document.getElementById('toast');
  const showToast = msg => { toast.textContent = msg; toast.classList.add('show'); clearTimeout(showToast._t); showToast._t = setTimeout(() => toast.classList.remove('show'), 1900); };
  const pad2 = E.pad2;
  const esc = E.esc;
  // Track the open layout by id: the filtered list can change under the inspector (e.g. un-saving)
  const activeLayout = () => DATA.find(x => x.id === state.activeId) || null;
  const fullSlug = l => `${pad2(l.id)}-${l.slug}`;

  const persistSaved = () => {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify([...savedIds])); } catch {}
    document.getElementById('savedCount').textContent = savedIds.size;
    document.getElementById('exportSavedBtn').hidden = !(state.savedOnly && savedIds.size > 0);
  };

  const writeHash = (openLayout = null) => {
    const p = new URLSearchParams();
    if (openLayout) p.set('layout', fullSlug(openLayout));
    if (state.codeTab !== 'css') p.set('code', state.codeTab);
    if (state.preview !== 'both') p.set('vp', state.preview);
    if (state.savedOnly) p.set('saved', '1');
    if (state.fill === 'demo') p.set('fill', 'demo');
    if (document.documentElement.getAttribute('data-theme') === 'dark') p.set('theme', 'dark');
    const qs = p.toString();
    history.replaceState(null, '', qs ? `#${qs}` : location.pathname + location.search);
  };

  // Gallery thumbnail uses the EXACT same BentoEngine.renderHero() as modal & preview.html!
  const cardThumb = l => `<div class="wf-card-wrap tone-${l.tone}" data-sig="${l.id}">
    <span class="wf-caliper">R${l.rShell} · N${l.rNotch} · G${l.gap}</span>
    ${E.renderHero(l, false, 'thumb')}
    <div class="wf-sub">${E.miniStrip(l.blocks[2], false)}${E.miniStrip(l.blocks[3], true)}</div>
  </div>`;

  // Desktop & Mobile Inspector Blueprints use EXACT same BentoEngine.renderBlock() as preview.html!
  const renderBlueprint = (l, mob) => {
    const mode = mob ? 'mob' : 'bp';
    return `<div class="bn-page${mob ? ' bn-is-mob' : ''}">${l.blocks.map((b, i) => E.renderBlock(l, b, i, state.fill === 'demo', state, mode)).join('')}</div>`;
  };

  // ==================== EDITABLE FIGMA-READY SVG (ALL 12 ARCHETYPES + LOWER BANDS) ====================
  function buildSvg(l, tn) {
    const bg = l.tone === 'dark' ? '#0C0C0F' : '#EAE8E3';
    const d = l.tone === 'dark' ? '#E9E7E1' : '#16161A';
    const m = l.tone === 'dark' ? '#5D5D66' : '#66666E';
    const lt = l.tone === 'dark' ? '#1A1A21' : '#FAF8F4';
    const r = tn.shell, c = tn.card, n = tn.notch;
    let body = `<rect x="24" y="24" width="1152" height="58" rx="29" fill="${lt}" stroke="#888" stroke-opacity=".35"/>`;
    if (l.arch === 'A') body += `<rect x="24" y="98" width="176" height="114" rx="${c}" fill="${d}"/><rect x="214" y="98" width="176" height="114" rx="${c}" fill="${m}"/><rect x="404" y="98" width="172" height="114" rx="${c}" fill="${d}"/><rect x="24" y="226" width="552" height="440" rx="${r}" fill="${lt}"/><rect x="592" y="98" width="584" height="568" rx="${r}" fill="${m}"/>`;
    else if (l.arch === 'B') body += `<rect x="24" y="98" width="1152" height="420" rx="${r}" fill="${d}"/><rect x="920" y="424" width="256" height="94" rx="${c}" fill="${lt}"/><rect x="24" y="534" width="372" height="132" rx="${c}" fill="${lt}"/><rect x="414" y="534" width="372" height="132" rx="${c}" fill="${m}"/><rect x="804" y="534" width="372" height="132" rx="${c}" fill="${lt}"/>`;
    else if (l.arch === 'D') body += `<rect x="24" y="98" width="1152" height="330" rx="${r}" fill="${lt}"/><rect x="610" y="236" width="526" height="168" rx="${c}" fill="${m}"/><rect x="24" y="444" width="1152" height="54" rx="14" fill="${d}"/><rect x="24" y="514" width="566" height="152" rx="${c}" fill="${m}"/><rect x="610" y="514" width="566" height="152" rx="${c}" fill="${d}"/>`;
    else if (l.arch === 'E') body += `<rect x="24" y="98" width="372" height="216" rx="${c}" fill="${m}"/><rect x="414" y="98" width="372" height="216" rx="${c}" fill="${m}"/><rect x="804" y="98" width="372" height="216" rx="${c}" fill="${m}"/><rect x="24" y="330" width="1152" height="336" rx="${r}" fill="${d}"/><rect x="410" y="384" width="380" height="224" rx="${c}" fill="${lt}" transform="rotate(-4 600 496)"/>`;
    else if (l.arch === 'F') body += `<rect x="24" y="98" width="568" height="284" rx="${r}" fill="${lt}"/><rect x="608" y="98" width="568" height="284" rx="${r}" fill="${m}"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${24 + i * 146}" y="398" width="132" height="44" rx="22" fill="${i === 1 ? d : lt}"/>`).join('');
    else if (l.arch === 'G') body += `<rect x="48" y="156" width="260" height="420" rx="${r}" fill="${d}" transform="rotate(-7 178 366)"/><rect x="280" y="132" width="260" height="430" rx="${r}" fill="${m}" transform="rotate(-1.5 410 347)"/><rect x="512" y="156" width="260" height="420" rx="${r}" fill="${lt}" transform="rotate(6 642 366)"/><rect x="832" y="110" width="344" height="556" rx="42" fill="${d}" stroke="${lt}" stroke-width="10"/>`;
    else if (l.arch === 'H') body += `<rect x="24" y="98" width="1152" height="316" rx="${r}" fill="${d}"/><rect x="24" y="434" width="274" height="232" rx="${c}" fill="${lt}"/><rect x="316" y="434" width="274" height="232" rx="${c}" fill="${m}"/><rect x="608" y="434" width="274" height="232" rx="${c}" fill="${d}"/><rect x="900" y="434" width="276" height="232" rx="${c}" fill="${lt}"/>`;
    else if (l.arch === 'I') body += `<rect x="24" y="98" width="1152" height="568" rx="${r}" fill="${d}" stroke="${lt}" stroke-width="12"/><rect x="56" y="128" width="128" height="44" rx="${n * 0.5}" fill="${lt}"/><rect x="960" y="564" width="184" height="68" rx="${n * 0.6}" fill="${m}"/>`;
    else if (l.arch === 'J') body += `<rect x="24" y="98" width="76" height="568" rx="${c}" fill="${d}"/><rect x="116" y="98" width="740" height="568" rx="${r}" fill="${m}"/><rect x="872" y="98" width="304" height="274" rx="${c}" fill="${lt}"/><rect x="872" y="392" width="304" height="274" rx="${c}" fill="${d}"/><circle cx="1024" cy="529" r="76" fill="none" stroke="${lt}" stroke-width="20"/>`;
    else if (l.arch === 'K') body += `<rect x="24" y="98" width="568" height="330" rx="${r}" fill="${lt}"/><rect x="608" y="98" width="568" height="330" rx="${r}" fill="${d}"/><rect x="24" y="446" width="372" height="220" rx="${c}" fill="${m}"/><rect x="414" y="446" width="372" height="220" rx="${c}" fill="${lt}"/><rect x="804" y="446" width="372" height="220" rx="${c}" fill="${d}"/>`;
    else if (l.arch === 'L') body += `<rect x="24" y="98" width="840" height="568" rx="${r}" fill="${d}"/><rect x="888" y="98" width="288" height="568" rx="44" fill="${lt}" stroke="${d}" stroke-width="10"/>`;
    else body += `<rect x="24" y="98" width="1152" height="568" rx="${r}" fill="${d}"/><path d="M900,98 H1176 V206 H930 Q900,206 900,176 Z" fill="${bg}"/><rect x="920" y="114" width="116" height="72" rx="${Math.max(6, n * 0.7)}" fill="${lt}"/><rect x="1048" y="114" width="116" height="72" rx="${Math.max(6, n * 0.7)}" fill="${m}"/><path d="M940,666 V578 Q940,548 970,548 H1176 V666 Z" fill="${bg}"/><rect x="960" y="566" width="198" height="84" rx="${Math.max(8, n * 0.8)}" fill="${lt}"/>`;
    [l.blocks[2], l.blocks[3]].forEach((b, idx) => {
      if (!b) return;
      const y = 690 + idx * 154;
      body += b.type === 'bento-2x2'
        ? `<rect x="24" y="${y}" width="640" height="132" rx="${c}" fill="${d}"/><rect x="680" y="${y}" width="240" height="60" rx="14" fill="${lt}"/><rect x="936" y="${y}" width="240" height="60" rx="14" fill="${lt}"/><rect x="680" y="${y + 72}" width="240" height="60" rx="14" fill="${lt}"/><rect x="936" y="${y + 72}" width="240" height="60" rx="14" fill="${lt}"/>`
        : `<rect x="24" y="${y}" width="372" height="132" rx="${c}" fill="${idx ? m : lt}"/><rect x="414" y="${y}" width="372" height="132" rx="${c}" fill="${lt}"/><rect x="804" y="${y}" width="372" height="132" rx="${c}" fill="${d}"/>`;
    });
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 1000" width="1200" height="1000">\n  <title>layouts.io #${pad2(l.id)} — ${esc(l.name)}</title>\n  <rect width="1200" height="1000" fill="${bg}"/>\n  ${body}\n</svg>`;
  }

  // ==================== 6 FULL-SCHEMA CODE EXPORTS ====================
  const CODE_EXT = { css: 'css', html: 'html', tailwind: 'html', react: 'tsx', json: 'json', prompt: 'txt' };

  function snippet(l, tab) {
    const a = ARCH[l.arch] || ARCH.C;
    const { shell, card, notch, gap } = state.tuner;
    const compName = l.name.replace(/[^a-zA-Z0-9]/g, '') + 'Layout';
    const bgHex = l.tone === 'dark' ? '#0B0B0E' : '#EAE8E3';
    const inkHex = l.tone === 'dark' ? '#F2F1ED' : '#121215';
    const cardHex = l.tone === 'dark' ? '#15151A' : '#FAF8F4';
    const body = l.blocks.slice(2);

    if (tab === 'css') return `/* layouts.io #${pad2(l.id)} — ${l.name} (${a.name}) */
:root { --r-shell: ${shell}px; --r-card: ${card}px; --r-tile: ${Math.max(8, card - 6)}px; --r-notch: ${notch}px; --gap: ${gap}px; --bg: ${bgHex}; --card: ${cardHex}; --ink: ${inkHex}; }
.bn-page { display: grid; gap: var(--gap); max-width: 1360px; margin-inline: auto; padding: var(--gap); background: var(--bg); }
.bn-scoop { position: absolute; z-index: 4; background: var(--bg); --nr: var(--r-notch); }
.bn-scoop::before, .bn-scoop::after { content: ''; position: absolute; width: var(--nr); height: var(--nr); pointer-events: none; }
.bn-br { right: 0; bottom: 0; border-top-left-radius: var(--nr); padding: 8px 0 0 8px; }
.bn-br::before { top: calc(var(--nr) * -1); right: 0; background: radial-gradient(circle at 0 0, transparent calc(var(--nr) - 0.5px), var(--bg) calc(var(--nr) + 0.5px)); }
.bn-br::after  { bottom: 0; left: calc(var(--nr) * -1); background: radial-gradient(circle at 0 0, transparent calc(var(--nr) - 0.5px), var(--bg) calc(var(--nr) + 0.5px)); }`;

    if (tab === 'html') return `<!-- layouts.io #${pad2(l.id)} — ${l.name} (Archetype ${l.arch}: ${a.name}) -->
<main class="bn-page" data-arch="${l.arch}">
  <header class="bn-nav"><!-- ${l.blocks[0].title} --></header>
  <section class="bn-hero" style="border-radius:${shell}px"><!-- ${l.blocks[1].title} · ${l.widget} --></section>
${body.map(b => `  <section class="bn-sec" data-block="${b.type}" style="grid-template-columns:${b.cols};border-radius:${card}px"><!-- ${b.title} (mobile: ${b.mobileCols}) --></section>`).join('\n')}
</main>`;

    if (tab === 'tailwind') return `<!-- Tailwind v4 · layouts.io #${pad2(l.id)} — ${l.name} -->
<main class="mx-auto grid max-w-[1360px] gap-[${gap}px] bg-[${bgHex}] p-[${gap}px] text-[${inkHex}]">
  <header class="flex h-14 items-center justify-between rounded-full border border-black/10 bg-[${cardHex}] px-5"><!-- ${l.demo.nav.join(' · ')} --></header>
  <section class="relative flex min-h-[min(540px,calc(100svh-116px))] flex-col justify-end overflow-hidden rounded-[${shell}px] bg-neutral-900 p-8 text-white">
    <h1 class="text-[clamp(28px,min(4.8vw,8svh),64px)] font-extrabold leading-[1.07]">${l.demo.headline}</h1>
  </section>
${body.map(b => `  <section data-block="${b.type}" class="grid gap-[${gap}px] rounded-[${card}px] bg-[${cardHex}] p-5 md:grid-cols-[${b.cols.replace(/ /g, '_')}]"><!-- ${b.title} --></section>`).join('\n')}
</main>`;

    if (tab === 'react') return `// React / Next.js TSX · layouts.io #${pad2(l.id)} — ${l.name}
export function ${compName}() {
  return (
    <main className="mx-auto grid max-w-[1360px] gap-[${gap}px] bg-[${bgHex}] p-[${gap}px] text-[${inkHex}]">
      <header className="flex h-14 items-center justify-between rounded-full border bg-[${cardHex}] px-5">
        <span className="font-extrabold">${l.name.split(' ')[0]}</span>
        <button className="h-10 rounded-full bg-[${inkHex}] px-5 text-xs font-bold uppercase text-[${cardHex}]">${l.demo.cta} →</button>
      </header>
      <section className="relative flex min-h-[min(540px,calc(100svh-116px))] flex-col justify-end overflow-hidden bg-neutral-900 p-8 text-white" style={{ borderRadius: ${shell} }}>
        <h1 className="max-w-xl text-5xl font-extrabold leading-[1.07]">${l.demo.headline}</h1>
      </section>
${body.map(b => `      <section data-block="${b.type}" className="grid gap-[${gap}px] bg-[${cardHex}] p-5" style={{ borderRadius: ${card}, gridTemplateColumns: '${b.cols}' }}>{/* ${b.title} */}</section>`).join('\n')}
    </main>
  );
}`;

    if (tab === 'json') return JSON.stringify({
      id: fullSlug(l), name: l.name, category: l.cat, archetype: `${l.arch} (${a.name})`,
      tone: l.tone, radius: { shell, card, tile: Math.max(8, card - 6), notch, gap },
      widget: l.widget, blocks: l.blocks, demo: l.demo,
    }, null, 2);

    return `Build a responsive 1-page ${l.tone}-theme website for "${l.name}" (${l.cat}, layouts.io #${pad2(l.id)}, Archetype ${l.arch}: ${a.name}).
- Concentric radii: shell ${shell}px, card ${card}px, tile ${Math.max(8, card - 6)}px, notch ${notch}px, gap ${gap}px.
- Headline: "${l.demo.headline}"
- Primary widget: ${l.widget}.
- Exact full-page sequence:
${l.blocks.map((b, i) => `  ${i + 1}. ${b.title} [${b.type}] — desktop: ${b.cols}, mobile: ${b.mobileCols}`).join('\n')}`;
  }

  // ==================== APPLY LIVE TUNER VALUES ====================
  const applyTuner = () => {
    const r = document.documentElement.style;
    const { shell, card, notch, gap } = state.tuner;
    r.setProperty('--r-shell', `${shell}px`);
    r.setProperty('--r-card', `${card}px`);
    r.setProperty('--r-notch', `${notch}px`);
    r.setProperty('--gap', `${gap}px`);
    r.setProperty('--live-shell', `${shell}px`);
    r.setProperty('--live-card', `${card}px`);
    r.setProperty('--live-notch', `${notch}px`);
    r.setProperty('--live-gap', `${gap}px`);
    document.getElementById('valShell').textContent = `${shell}px`;
    document.getElementById('valCard').textContent = `${card}px`;
    document.getElementById('valNotch').textContent = `${notch}px`;
    document.getElementById('valGap').textContent = `${gap}px`;
    document.getElementById('bpCalipers').textContent = `R${shell} · C${card} · N${notch} · G${gap}`;
    document.getElementById('rngShell').value = shell;
    document.getElementById('rngCard').value = card;
    document.getElementById('rngNotch').value = notch;
    document.getElementById('rngGap').value = gap;
    const l = activeLayout();
    if (l) {
      document.getElementById('codeOut').textContent = snippet(l, state.codeTab);
      const liveLink = document.getElementById('insLiveLink');
      if (liveLink) liveLink.href = `preview.html#layout=${fullSlug(l)}&fill=${state.fill}&shell=${shell}&card=${card}&notch=${notch}&gap=${gap}${document.documentElement.getAttribute('data-theme') === 'dark' ? '&theme=dark' : ''}`;
    }
  };

  const syncGridUI = () => {
    document.body.classList.toggle('show-grid', state.showGrid && !modal.classList.contains('open'));
    document.getElementById('gridOverlayBtn').setAttribute('aria-pressed', String(state.showGrid));
    document.getElementById('insGridBtn').setAttribute('aria-pressed', String(state.showGrid));
    document.getElementById('deskGridOverlay').classList.toggle('on', state.showGrid);
    document.getElementById('mobGridOverlay').classList.toggle('on', state.showGrid);
  };
  const syncMathUI = () => {
    document.getElementById('insMathBtn').setAttribute('aria-pressed', String(state.showMath));
    document.getElementById('bpStage').classList.toggle('show-math', state.showMath);
  };

  // ==================== CONTROLS ====================
  const modal = document.getElementById('inspector');
  const cmpModal = document.getElementById('compareModal');
  const catTabs = document.getElementById('catTabs');
  const runVT = fn => (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) ? document.startViewTransition(fn) : fn();

  catTabs.innerHTML = CATS.map(c => `<button type="button" class="cat-pill${c === 'All' ? ' is-active' : ''}" data-cat="${c}">${c}</button>`).join('');
  catTabs.addEventListener('click', e => {
    const b = e.target.closest('[data-cat]'); if (!b) return;
    state.cat = b.dataset.cat; state.savedOnly = false;
    document.getElementById('savedFilterBtn').setAttribute('aria-pressed', 'false');
    catTabs.querySelectorAll('.cat-pill').forEach(x => x.classList.toggle('is-active', x === b));
    runVT(render);
  });

  const archFilter = document.getElementById('archFilter');
  const archStrip = document.getElementById('archStrip');
  const syncArchStrip = () => archStrip.querySelectorAll('.arch-btn').forEach(b => b.classList.toggle('is-active', b.dataset.arch === state.arch));
  Object.values(ARCH).forEach(a => {
    const o = document.createElement('option'); o.value = a.code; o.textContent = `${a.code} · ${a.name} (${a.ref})`; archFilter.appendChild(o);
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'arch-btn'; btn.dataset.arch = a.code;
    btn.innerHTML = `<b>${a.code}</b> ${a.name}`;
    btn.addEventListener('click', () => { state.arch = state.arch === a.code ? '' : a.code; archFilter.value = state.arch; syncArchStrip(); runVT(render); });
    archStrip.appendChild(btn);
  });
  archFilter.addEventListener('change', () => { state.arch = archFilter.value; syncArchStrip(); runVT(render); });
  document.getElementById('toneFilter').addEventListener('change', e => { state.tone = e.target.value; runVT(render); });
  document.getElementById('searchInput').addEventListener('input', e => { state.q = e.target.value.toLowerCase().trim(); render(); });
  document.getElementById('savedFilterBtn').addEventListener('click', () => {
    state.savedOnly = !state.savedOnly;
    document.getElementById('savedFilterBtn').setAttribute('aria-pressed', String(state.savedOnly));
    persistSaved(); writeHash(modal.classList.contains('open') ? activeLayout() : null); runVT(render);
  });
  document.getElementById('exportSavedBtn').addEventListener('click', () => {
    const items = DATA.filter(l => savedIds.has(l.id));
    const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), count: items.length, layouts: items }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'layouts-io-shortlist.json'; a.click(); URL.revokeObjectURL(a.href);
    showToast(`Exported ${items.length} saved layouts`);
  });
  document.querySelectorAll('[data-view]').forEach(btn => btn.addEventListener('click', () => {
    state.view = btn.dataset.view;
    document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('is-active', b === btn));
    runVT(() => { document.getElementById('catalogGrid').hidden = state.view !== 'grid'; document.getElementById('catalogList').hidden = state.view !== 'list'; });
  }));
  document.getElementById('resetFilters').addEventListener('click', () => {
    state.cat = 'All'; state.arch = ''; state.tone = ''; state.q = ''; state.savedOnly = false;
    document.getElementById('searchInput').value = '';
    document.getElementById('savedFilterBtn').setAttribute('aria-pressed', 'false');
    archFilter.value = ''; document.getElementById('toneFilter').value = '';
    catTabs.querySelectorAll('.cat-pill').forEach(x => x.classList.toggle('is-active', x.dataset.cat === 'All'));
    syncArchStrip(); persistSaved(); runVT(render);
  });

  const setTheme = th => { document.documentElement.setAttribute('data-theme', th); try { localStorage.setItem(THEME_KEY, th); } catch {} };
  try { const sv = localStorage.getItem(THEME_KEY); if (sv) setTheme(sv); } catch {}
  document.getElementById('themeToggle').addEventListener('click', () => {
    setTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
    applyTuner(); writeHash(modal.classList.contains('open') ? activeLayout() : null);
  });
  document.getElementById('gridOverlayBtn').addEventListener('click', () => { state.showGrid = !state.showGrid; syncGridUI(); });
  document.getElementById('insGridBtn').addEventListener('click', () => { state.showGrid = !state.showGrid; syncGridUI(); });
  document.getElementById('insMathBtn').addEventListener('click', () => { state.showMath = !state.showMath; syncMathUI(); });

  // Unified interactive delegate inside Inspector Blueprint (identical handlers to preview.html!)
  document.getElementById('bpStage').addEventListener('click', e => {
    // In-blueprint CTAs scroll inside their frame instead of rewriting the URL hash
    const cta = e.target.closest('a[href="#bn-end"]');
    if (cta) { e.preventDefault(); cta.closest('.bp-scroll')?.querySelector('#bn-end')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); return; }
    const hx = e.target.closest('[data-copy-hex]');
    if (hx) { navigator.clipboard?.writeText(hx.dataset.copyHex).catch(() => {}); showToast(`Copied ${hx.dataset.copyHex}`); return; }
    const pt = e.target.closest('[data-ptab]');
    const fq = e.target.closest('[data-faq]');
    const pl = e.target.closest('[data-plate]');
    const fl = e.target.closest('[data-flight]');
    const bl = e.target.closest('[data-bill]');
    if (!pt && !fq && !pl && !fl && !bl) return;
    if (pt) state.pillTab = Number(pt.dataset.ptab);
    if (fq) { const i = Number(fq.dataset.faq); state.faqOpen = state.faqOpen === i ? -1 : i; }
    if (pl) { const kg = Number(pl.dataset.plate); state.plates = state.plates.includes(kg) ? state.plates.filter(x => x !== kg) : [...state.plates, kg].sort((a, b) => b - a); }
    if (fl) { const i = Number(fl.dataset.flight); state.flight = state.flight.includes(i) ? state.flight.filter(x => x !== i) : [...state.flight, i]; }
    if (bl) state.annual = bl.dataset.bill === '1';
    const l = activeLayout();
    if (l) { document.getElementById('bpDeskCanvas').innerHTML = renderBlueprint(l, false); document.getElementById('bpMobCanvas').innerHTML = renderBlueprint(l, true); }
  });
  document.getElementById('bpStage').addEventListener('submit', e => {
    if (!e.target.matches('[data-live-form]')) return;
    e.preventDefault();
    showToast('Demo signup captured');
  });
  document.getElementById('bpStage').addEventListener('input', e => {
    if (e.target.id === 'fxInput') { state.fxUsd = Number(e.target.value) || 0; const out = document.getElementById('fxOut'); if (out) out.textContent = '€' + (state.fxUsd * 0.9184).toFixed(2); }
    if (e.target.id === 'brewRange') { state.brewGrams = Number(e.target.value); const l = activeLayout(); if (l) document.getElementById('bpDeskCanvas').innerHTML = renderBlueprint(l, false); }
  });

  // Side-by-Side Compare (A vs B)
  const syncCompareDock = () => {
    document.getElementById('compareDock').hidden = state.compareIds.length === 0;
    document.getElementById('compareLabel').textContent = state.compareIds.length === 1
      ? `Compare #${pad2(state.compareIds[0])} — pick 1 more`
      : `Ready to compare #${pad2(state.compareIds[0])} vs #${pad2(state.compareIds[1])}`;
    document.getElementById('openCompareBtn').disabled = state.compareIds.length !== 2;
  };
  const toggleCompare = id => {
    if (state.compareIds.includes(id)) state.compareIds = state.compareIds.filter(x => x !== id);
    else if (state.compareIds.length < 2) state.compareIds.push(id);
    else { state.compareIds = [state.compareIds[1], id]; showToast(`Comparing #${pad2(state.compareIds[0])} vs #${pad2(id)}`); }
    document.querySelectorAll('[data-cmp]').forEach(b => b.setAttribute('aria-pressed', String(state.compareIds.includes(Number(b.dataset.cmp)))));
    syncCompareDock();
  };
  const openCompare = () => {
    const [a, b] = state.compareIds.map(id => DATA.find(x => x.id === id)).filter(Boolean);
    if (!a || !b) return;
    document.getElementById('cmpMeta').textContent = `#${pad2(a.id)} ${a.name} (${a.arch}) vs #${pad2(b.id)} ${b.name} (${b.arch})`;
    document.getElementById('cmpBody').innerHTML = [a, b].map(l => `<div class="cmp-col">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span class="l-num">#${pad2(l.id)}</span><strong>${esc(l.name)}</strong><a class="mini-action launch-btn" href="preview.html#layout=${fullSlug(l)}&fill=demo" target="_blank" rel="noopener">Live ↗</a></div>
      ${cardThumb(l)}
      <div class="cmp-stats">
        <div class="sp"><span>Archetype</span><strong>${l.arch} · ${l.tone}</strong></div>
        <div class="sp"><span>Radii</span><strong>${l.rShell}/${l.rCard}/${l.rNotch}</strong></div>
        <div class="sp"><span>Gap / Blocks</span><strong>${l.gap}px · ${l.blocks.length}</strong></div>
      </div>
      <ul class="cmp-list">${l.blocks.map((bl, i) => `<li><strong>${pad2(i + 1)} · ${esc(bl.title)}</strong><span>${esc(bl.type)}</span></li>`).join('')}</ul>
    </div>`).join('');
    cmpModal.classList.add('open'); cmpModal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
  };
  const closeCompare = () => { cmpModal.classList.remove('open'); cmpModal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
  document.getElementById('openCompareBtn').addEventListener('click', openCompare);
  document.getElementById('clearCompareBtn').addEventListener('click', () => { state.compareIds = []; document.querySelectorAll('[data-cmp]').forEach(b => b.setAttribute('aria-pressed', 'false')); syncCompareDock(); });
  document.getElementById('cmpClose').addEventListener('click', closeCompare);
  cmpModal.addEventListener('click', e => { if (e.target === cmpModal) closeCompare(); });

  const toggleSave = id => {
    if (savedIds.has(id)) savedIds.delete(id); else savedIds.add(id);
    persistSaved();
    const l = activeLayout();
    if (l && l.id === id) { const s = savedIds.has(id); const b = document.getElementById('insSaveBtn'); b.setAttribute('aria-pressed', String(s)); b.textContent = s ? '★ Saved' : '☆ Save'; }
    showToast(savedIds.has(id) ? `Saved #${pad2(id)}` : `Removed #${pad2(id)}`);
    render();
  };

  function render() {
    filtered = DATA.filter(l =>
      (!state.savedOnly || savedIds.has(l.id)) &&
      (state.cat === 'All' || l.cat === state.cat) &&
      (!state.arch || l.arch === state.arch) &&
      (!state.tone || l.tone === state.tone) &&
      (!state.q || `${l.name} ${l.cat} ${l.widget} ${ARCH[l.arch]?.name || ''} ${l.sections.join(' ')}`.toLowerCase().includes(state.q))
    );
    document.getElementById('resultCount').textContent = `${filtered.length} / ${DATA.length}`;
    document.getElementById('emptyState').hidden = filtered.length > 0;
    persistSaved();

    const grid = document.getElementById('catalogGrid');
    grid.innerHTML = filtered.map((l, idx) => {
      const isSaved = savedIds.has(l.id);
      return `<article class="l-card">
        <div class="l-card-top">
          <span class="l-num">#${pad2(l.id)}</span>
          <span class="l-cat">${esc(l.cat)}</span>
          <button type="button" class="cmp-btn" data-cmp="${l.id}" aria-pressed="${state.compareIds.includes(l.id)}" aria-label="Compare layout" title="Add to side-by-side compare">⇄</button>
          <a class="cmp-btn" href="preview.html#layout=${fullSlug(l)}&fill=demo" target="_blank" rel="noopener" title="Launch full-screen live preview" aria-label="Launch live preview">↗</a>
          <button type="button" class="star-btn" data-star="${l.id}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove bookmark' : 'Bookmark layout'}">${isSaved ? '★' : '☆'}</button>
        </div>
        <button type="button" class="l-card-open" data-open="${idx}">
          ${cardThumb(l)}
          <div><div class="l-title">${esc(l.name)}</div><div class="l-widget">${esc(l.widget)}</div></div>
          <div class="l-foot"><div class="l-tags"><span>${l.arch} · ${esc(ARCH[l.arch]?.name)}</span><span>${l.tone}</span></div><span class="l-open">Inspect →</span></div>
        </button>
      </article>`;
    }).join('');

    const list = document.getElementById('catalogList');
    list.innerHTML = `<div class="list-row list-head"><span>ID</span><span>Layout</span><span>Category</span><span>Archetype</span><span>Interactive Widget</span><span>Tone</span></div>` +
      filtered.map((l, idx) => `<button type="button" class="list-row" data-open="${idx}"><strong>#${pad2(l.id)}</strong><strong>${esc(l.name)}</strong><span>${esc(l.cat)}</span><span>${l.arch} · ${esc(ARCH[l.arch]?.name)}</span><span style="color:var(--mid)">${esc(l.widget)}</span><span style="text-transform:uppercase;font-size:11px;font-weight:700">${l.tone}</span></button>`).join('');

    grid.querySelectorAll('[data-star]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); toggleSave(Number(b.dataset.star)); }));
    grid.querySelectorAll('[data-cmp]').forEach(b => b.addEventListener('click', e => { e.stopPropagation(); toggleCompare(Number(b.dataset.cmp)); }));
    document.querySelectorAll('[data-open]').forEach(el => el.addEventListener('click', () => { lastTrigger = el; openModal(Number(el.dataset.open)); }));
  }

  const setPreviewMode = mode => {
    state.preview = mode;
    document.querySelectorAll('[data-preview]').forEach(b => b.classList.toggle('is-active', b.dataset.preview === mode));
    const st = document.getElementById('bpStage');
    st.classList.remove('mode-single', 'mode-390', 'mode-1280', 'mode-768');
    if (mode === '1440') st.classList.add('mode-single');
    else if (mode === '1280') st.classList.add('mode-single', 'mode-1280');
    else if (mode === '768') st.classList.add('mode-single', 'mode-768');
    else if (mode === '390') st.classList.add('mode-390');
    document.getElementById('bpDeskLabel').textContent = mode === 'both' ? 'Desktop Blueprint · 1440px' : `Preview · ${mode}px`;
    const l = activeLayout();
    if (l) { document.getElementById('bpDeskCanvas').innerHTML = renderBlueprint(l, false); writeHash(l); }
  };

  function openModal(idx) {
    if (!filtered.length) return;
    state.activeIdx = (idx + filtered.length) % filtered.length;
    state.pillTab = 0; state.faqOpen = 0;
    const l = filtered[state.activeIdx];
    state.activeId = l.id;
    const a = ARCH[l.arch] || ARCH.C;
    state.tuner = { shell: l.rShell, card: l.rCard, notch: l.rNotch, gap: l.gap };
    document.getElementById('insId').textContent = `#${pad2(l.id)}`;
    document.getElementById('insTitle').textContent = l.name;
    document.getElementById('insMeta').textContent = `${l.cat} · Archetype ${l.arch}: ${a.name} (${a.ref}) · ${l.tone}`;
    const isSaved = savedIds.has(l.id);
    const sb = document.getElementById('insSaveBtn'); sb.setAttribute('aria-pressed', String(isSaved)); sb.textContent = isSaved ? '★ Saved' : '☆ Save';
    document.getElementById('bpDeskCanvas').innerHTML = renderBlueprint(l, false);
    document.getElementById('bpMobCanvas').innerHTML = renderBlueprint(l, true);
    document.getElementById('insSpecs').innerHTML = [
      ['Grid', `${l.cols}-col`], ['Archetype', `${l.arch} · ${a.ref}`], ['Notches', a.notch],
      ['Tone', l.tone.toUpperCase()], ['Sections', `${l.blocks.length} exact`], ['Types', `${new Set(l.blocks.map(x => x.type)).size} unique`]
    ].map(([k, v]) => `<div class="sp"><span>${k}</span><strong>${esc(v)}</strong></div>`).join('');
    document.getElementById('insSections').innerHTML = l.blocks.map(b => `<li>${esc(b.title)}</li>`).join('');
    applyTuner();
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden';
    syncGridUI(); syncMathUI(); writeHash(l);
    setTimeout(() => document.querySelector('.modal-panel')?.focus(), 40);
  }
  const closeModal = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; syncGridUI(); writeHash(null); lastTrigger?.focus?.(); };

  const stepModal = dir => {
    const i = filtered.findIndex(l => l.id === state.activeId);
    openModal(i >= 0 ? i + dir : dir > 0 ? state.activeIdx : state.activeIdx - 1);
  };
  document.getElementById('insClose').addEventListener('click', closeModal);
  document.getElementById('insPrev').addEventListener('click', () => stepModal(-1));
  document.getElementById('insNext').addEventListener('click', () => stepModal(1));
  document.getElementById('insSaveBtn').addEventListener('click', () => { const l = activeLayout(); if (l) toggleSave(l.id); });
  document.getElementById('insShareBtn').addEventListener('click', async () => { writeHash(activeLayout()); try { await navigator.clipboard.writeText(location.href); showToast('Deep-link URL copied'); } catch { showToast('Copy URL from address bar'); } });
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

  [['rngShell', 'shell'], ['rngCard', 'card'], ['rngNotch', 'notch'], ['rngGap', 'gap']].forEach(([elId, key]) => {
    document.getElementById(elId).addEventListener('input', e => { state.tuner[key] = Number(e.target.value); applyTuner(); });
  });
  document.getElementById('resetTuner').addEventListener('click', () => { const l = activeLayout(); if (!l) return; state.tuner = { shell: l.rShell, card: l.rCard, notch: l.rNotch, gap: l.gap }; applyTuner(); showToast('Reset geometry to defaults'); });
  document.querySelectorAll('[data-fill]').forEach(btn => btn.addEventListener('click', () => {
    state.fill = btn.dataset.fill;
    document.querySelectorAll('[data-fill]').forEach(b => b.classList.toggle('is-active', b === btn));
    const l = activeLayout();
    if (l) { document.getElementById('bpDeskCanvas').innerHTML = renderBlueprint(l, false); document.getElementById('bpMobCanvas').innerHTML = renderBlueprint(l, true); applyTuner(); writeHash(l); }
  }));

  const scrollLine = document.getElementById('scrollLine');
  window.addEventListener('scroll', () => { if (!scrollLine) return; const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); scrollLine.style.width = `${Math.min(100, (window.scrollY / max) * 100).toFixed(1)}%`; }, { passive: true });
  document.querySelectorAll('[data-preview]').forEach(btn => btn.addEventListener('click', () => setPreviewMode(btn.dataset.preview)));
  document.querySelectorAll('.ct').forEach(btn => btn.addEventListener('click', () => {
    state.codeTab = btn.dataset.code;
    document.querySelectorAll('.ct').forEach(b => b.classList.toggle('is-active', b === btn));
    const l = activeLayout(); if (l) { document.getElementById('codeOut').textContent = snippet(l, state.codeTab); writeHash(l); }
  }));
  document.getElementById('copySvgBtn').addEventListener('click', async () => { const l = activeLayout(); if (!l) return; try { await navigator.clipboard.writeText(buildSvg(l, state.tuner)); showToast('Full-page SVG copied for Figma'); } catch { showToast('Use Download .svg instead'); } });
  document.getElementById('dlSvgBtn').addEventListener('click', () => { const l = activeLayout(); if (!l) return; const blob = new Blob([buildSvg(l, state.tuner)], { type: 'image/svg+xml' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `layouts-io-${fullSlug(l)}.svg`; a.click(); URL.revokeObjectURL(a.href); showToast(`Downloaded ${fullSlug(l)}.svg`); });
  document.getElementById('copyCode').addEventListener('click', async () => { try { await navigator.clipboard.writeText(document.getElementById('codeOut').textContent); showToast(`Copied ${state.codeTab.toUpperCase()} snippet`); } catch { showToast('Select text above to copy'); } });
  document.getElementById('dlCode').addEventListener('click', () => { const l = activeLayout(); if (!l) return; const blob = new Blob([document.getElementById('codeOut').textContent], { type: 'text/plain;charset=utf-8' }); const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `layouts-io-${fullSlug(l)}.${CODE_EXT[state.codeTab] || 'txt'}`; a.click(); URL.revokeObjectURL(a.href); showToast(`Downloaded .${CODE_EXT[state.codeTab] || 'txt'}`); });

  document.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const typing = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
    if (!typing && e.key.toLowerCase() === 'g') { state.showGrid = !state.showGrid; syncGridUI(); return; }
    if (e.key === '/' && !modal.classList.contains('open') && !typing) { e.preventDefault(); document.getElementById('searchInput').focus(); return; }
    if (e.key === 'Escape') { if (cmpModal.classList.contains('open')) closeCompare(); else if (modal.classList.contains('open')) closeModal(); return; }
    if (!modal.classList.contains('open')) return;
    if (e.key === 'ArrowLeft' && !typing) stepModal(-1);
    if (e.key === 'ArrowRight' && !typing) stepModal(1);
    if (e.key === 'Tab') {
      const f = [...modal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])')].filter(el => el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  const applyHash = () => {
    if (location.hash.length <= 1) return;
    const p = new URLSearchParams(location.hash.slice(1));
    if (p.get('theme') === 'dark') setTheme('dark');
    if (p.get('saved') === '1') { state.savedOnly = true; document.getElementById('savedFilterBtn').setAttribute('aria-pressed', 'true'); render(); }
    if (p.get('code') && CODE_EXT[p.get('code')]) { state.codeTab = p.get('code'); document.querySelectorAll('.ct').forEach(b => b.classList.toggle('is-active', b.dataset.code === state.codeTab)); }
    state.fill = p.get('fill') === 'demo' ? 'demo' : 'blank';
    document.querySelectorAll('[data-fill]').forEach(b => b.classList.toggle('is-active', b.dataset.fill === state.fill));
    const wantVp = p.get('vp'), lay = p.get('layout');
    if (lay) {
      const matches = l => fullSlug(l) === lay || pad2(l.id) === lay;
      // A shared link must open even when the recipient's filters (e.g. Saved) would hide the layout
      if (!filtered.some(matches) && DATA.some(matches)) { document.getElementById('resetFilters').click(); render(); }
      const idx = filtered.findIndex(matches);
      if (idx >= 0) { openModal(idx); if (wantVp && ['both', '1440', '1280', '768', '390'].includes(wantVp)) setPreviewMode(wantVp); }
    } else if (wantVp && ['both', '1440', '1280', '768', '390'].includes(wantVp)) setPreviewMode(wantVp);
  };
  render();
  applyHash();
  window.addEventListener('hashchange', applyHash);
})();
