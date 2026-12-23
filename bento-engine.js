/* layouts.io v7.0 — Single Source-of-Truth Production Renderer (Zero overlapping notches · Editorial SVG Art · Real Forms/FAQs/Swatches · Relume Copy-Section) */
window.BentoEngine = (() => {
  'use strict';

  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const pad2 = n => String(n).padStart(2, '0');

  // Crisp monochrome editorial SVG art plates per category (zero external image dependency, Retina-sharp)
  function artPlate(kind = 'saas', variant = 0, w = 280, h = 180) {
    const v = variant % 4;
    const g = `<defs><pattern id="gr-${kind}-${v}" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0v20" fill="none" stroke="currentColor" stroke-opacity=".09" stroke-width="1"/></pattern></defs><rect width="${w}" height="${h}" fill="url(#gr-${kind}-${v})"/>`;
    let art = '';
    if (kind === 'object') {
      const shapes = [
        `<path d="M${w*0.28},${h*0.36} Q${w*0.28},${h*0.78} ${w*0.5},${h*0.78} Q${w*0.72},${h*0.78} ${w*0.72},${h*0.36} Z" fill="currentColor" opacity=".82"/><ellipse cx="${w*0.5}" cy="${h*0.36}" rx="${w*0.22}" ry="${h*0.08}" fill="none" stroke="currentColor" stroke-width="2" opacity=".45"/>`,
        `<path d="M${w*0.42},${h*0.2} L${w*0.38},${h*0.8} L${w*0.62},${h*0.8} L${w*0.58},${h*0.2} Z" fill="currentColor" opacity=".82"/><path d="M${w*0.6},${h*0.3} Q${w*0.74},${h*0.42} ${w*0.61},${h*0.58}" fill="none" stroke="currentColor" stroke-width="5" opacity=".42"/>`,
        `<rect x="${w*0.36}" y="${h*0.38}" width="${w*0.28}" height="${h*0.38}" rx="8" fill="currentColor" opacity=".82"/><path d="M${w*0.64},${h*0.46} Q${w*0.76},${h*0.55} ${w*0.64},${h*0.66}" fill="none" stroke="currentColor" stroke-width="5" opacity=".45"/><ellipse cx="${w*0.5}" cy="${h*0.78}" rx="${w*0.22}" ry="${h*0.05}" fill="currentColor" opacity=".2"/>`,
        `<ellipse cx="${w*0.5}" cy="${h*0.52}" rx="${w*0.34}" ry="${h*0.18}" fill="currentColor" opacity=".82"/><ellipse cx="${w*0.5}" cy="${h*0.5}" rx="${w*0.24}" ry="${h*0.11}" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>`,
      ];
      art = `<circle cx="${w*0.5}" cy="${h*0.5}" r="${Math.min(w,h)*0.42}" fill="currentColor" opacity=".06"/>${shapes[v]}`;
    } else if (kind === 'plan') {
      art = `<rect x="${w*0.14}" y="${h*0.16}" width="${w*0.72}" height="${h*0.68}" fill="none" stroke="currentColor" stroke-width="2" opacity=".7"/><path d="M${w*0.46},${h*0.16} V${h*0.62} M${w*0.14},${h*0.52} H${w*0.46} M${w*0.62},${h*0.38} H${w*0.86}" stroke="currentColor" stroke-width="1.8" opacity=".45"/><rect x="${w*0.18}" y="${h*0.2}" width="${w*0.24}" height="${h*0.28}" fill="currentColor" opacity=".12"/><circle cx="${w*0.68}" cy="${h*0.66}" r="${h*0.1}" fill="currentColor" opacity=".75"/>`;
    } else if (kind === 'hearth') {
      art = `<circle cx="${w*0.5}" cy="${h*0.5}" r="${h*0.32}" fill="none" stroke="currentColor" stroke-width="2" opacity=".4"/><circle cx="${w*0.5}" cy="${h*0.5}" r="${h*0.2}" fill="currentColor" opacity=".82"/><path d="M${w*0.16},${h*0.5} H${w*0.84} M${w*0.5},${h*0.14} V${h*0.86}" stroke="currentColor" stroke-opacity=".2" stroke-width="1.5"/>`;
    } else if (kind === 'pulse') {
      art = `<path d="M0,${h*0.55} L${w*0.28},${h*0.55} L${w*0.36},${h*0.25} L${w*0.45},${h*0.78} L${w*0.54},${h*0.42} L${w*0.64},${h*0.55} L${w},${h*0.55}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" opacity=".85"/><circle cx="${w*0.64}" cy="${h*0.55}" r="5" fill="currentColor"/>`;
    } else if (kind === 'motion') {
      art = [0.22, 0.34, 0.46].map((r, i) => `<circle cx="${w*0.5}" cy="${h*0.56}" r="${h*r}" fill="none" stroke="currentColor" stroke-width="${3 - i*0.6}" stroke-dasharray="${140 + i*45}" stroke-linecap="round" opacity="${0.85 - i*0.2}"/>`).join('');
    } else if (kind === 'cad') {
      art = `<polygon points="${w*0.5},${h*0.14} ${w*0.76},${h*0.32} ${w*0.76},${h*0.68} ${w*0.5},${h*0.86} ${w*0.24},${h*0.68} ${w*0.24},${h*0.32}" fill="none" stroke="currentColor" stroke-width="2" opacity=".72"/><path d="M${w*0.5},${h*0.14} V${h*0.86} M${w*0.24},${h*0.32} L${w*0.5},${h*0.5} L${w*0.76},${h*0.32}" stroke="currentColor" stroke-opacity=".35" stroke-width="1.5"/><circle cx="${w*0.5}" cy="${h*0.5}" r="7" fill="currentColor"/>`;
    } else if (kind === 'frame') {
      art = `<rect x="${w*0.14}" y="${h*0.16}" width="${w*0.72}" height="${h*0.68}" rx="8" fill="none" stroke="currentColor" stroke-width="2" opacity=".6"/><path d="M${w*0.38},${h*0.16} V${h*0.84} M${w*0.14},${h*0.5} H${w*0.86}" stroke="currentColor" stroke-opacity=".26" stroke-width="1.2"/><circle cx="${w*0.62}" cy="${h*0.38}" r="${h*0.14}" fill="currentColor" opacity=".82"/>`;
    } else {
      // saas / grid / stage modular architectural bento illustration
      art = `<rect x="${w*0.12}" y="${h*0.18}" width="${w*0.44}" height="${h*0.64}" rx="10" fill="currentColor" opacity=".84"/><rect x="${w*0.6}" y="${h*0.18}" width="${w*0.28}" height="${h*0.28}" rx="8" fill="currentColor" opacity=".32"/><rect x="${w*0.6}" y="${h*0.52}" width="${w*0.28}" height="${h*0.3}" rx="8" fill="currentColor" opacity=".52"/>`;
    }
    return `<svg viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${g}${art}</svg>`;
  }

  const MINI_TAG = {
    'bento-2x2': ['2×2', 4], 'rail-8': ['8-RAIL', 6], 'grid-3': ['3-UP', 3], 'grid-staggered-3': ['STAG', 3],
    'grid-4': ['4-UP', 4], 'split-50': ['50/50', 2], 'split-media': ['SPLIT', 2], 'kpi-matrix': ['KPI', 4],
    'waveform-chart': ['WAVE', 5], 'tabs-pills': ['TABS', 4], 'table-matrix': ['TABLE', 3], 'timeline-steps': ['TIME', 4],
    'map-card': ['MAP', 2], 'dial-module': ['DIAL', 2], 'widget-builder': ['TOOL', 3], 'pass-overlap': ['PASS', 2],
    'bracket-tree': ['FLOW', 3], 'filmstrip-h': ['FILM', 4], 'swatch-strip': ['SWAT', 5], 'pricing-trio': ['PLAN', 3],
    'quote-bento': ['QUOT', 2], 'logo-strip': ['LOGO', 5], 'rows-list': ['ROWS', 3], 'dark-band': ['BAND', 2],
    'drawer-cta': ['FORM', 2], 'cta-portal': ['CTA', 2], 'footer-3col': ['FOOT', 3],
  };

  function miniStrip(b, dark = false) {
    if (!b) return `<div class="wf-mini"><i></i><i></i></div>`;
    const tag = b.variant && b.type === 'widget-builder' ? b.variant.toUpperCase().slice(0, 6) : (MINI_TAG[b.type]?.[0] || 'SEC');
    const n = MINI_TAG[b.type]?.[1] || 2;
    return `<div class="wf-mini${dark ? ' dk' : ''}">${b.type === 'dial-module' ? '<span class="wf-mini-dot"></span>' : ''}${Array(n).fill('<i></i>').join('')}<b>${tag}</b></div>`;
  }

  function renderNav(l, filled, mobile, compact) {
    const d = l.demo;
    const b = l.blocks[0] || {};
    const links = filled ? (d.nav || d.items).slice(0, 4) : ['Overview', 'System', 'Pricing', 'FAQ'];
    if (b.variant === 'pills6') {
      const pills = filled ? [...links, 'Specs', d.cta.split(' ')[0]] : [1, 2, 3, 4, 5, 6];
      return `<header class="bn-nav-pills6">${pills.slice(0, mobile ? 4 : 6).map((p, i) => `<span class="bn-pill${i === 0 ? ' on' : ''}">${filled ? esc(p) : 'Pill ' + (i + 1)}</span>`).join('')}</header>`;
    }
    return `<header class="bn-nav" style="${compact ? 'height:44px;padding:0 7px 0 15px' : ''};${b.variant === 'rail' ? 'border-radius:var(--r-tile)' : ''}">
      <div style="display:flex;align-items:center;gap:9px">${b.variant === 'rail' ? '<span style="width:22px;height:22px;border-radius:6px;background:var(--ink);display:inline-block"></span>' : ''}<strong>${filled ? esc(l.name.split(' ')[0]) : 'BRAND'}</strong></div>
      ${mobile ? '' : `<nav class="bn-nav-links">${links.map(x => `<span>${esc(x)}</span>`).join('')}</nav>`}
      <a class="bn-cta" style="${compact ? 'height:30px;padding:0 12px;font-size:10px' : ''}" href="#bn-end">${filled ? esc(d.cta) : 'Action'} →</a>
    </header>`;
  }

  // Exact 12-Archetype Hero Renderer (safe-zone padded so NO notch ever overlaps text!)
  function renderHero(l, filled, mode = 'live') {
    const isThumb = mode === 'thumb';
    const isMob = mode === 'mob';
    const d = l.demo;
    const art = l.art || 'saas';
    const cls = `bn-hero bn-tone-${l.tone} is-${mode}`;
    const chip = (pair, alt = false) => isThumb
      ? `<div class="bn-chip${alt ? ' alt' : ''}"></div>`
      : `<div class="bn-chip${alt ? ' alt' : ''}"><strong>${filled ? esc(pair[0]) : '01'}</strong><span>${filled ? esc(pair[1]) : 'Spec'}</span></div>`;
    const copyBlock = (showLead = true) => isThumb
      ? `<div style="display:grid;gap:4px;width:58%"><div class="bn-bar lg dk"></div><div class="bn-bar sm" style="opacity:.45"></div></div>`
      : `${filled ? `<span class="bn-k">${esc(l.cat)} · Archetype ${l.arch}</span><h1 class="bn-h1">${esc(d.headline)}</h1>${showLead && !isMob ? `<p class="bn-p">${esc(d.lead)}</p>` : ''}<a class="bn-cta" style="background:var(--t-inv-ink);color:var(--t-inv)" href="#bn-end">${esc(d.cta)} →</a>` : `<div class="bn-bar dk" style="height:14px;width:62%"></div><div class="bn-bar" style="width:44%;opacity:.45"></div><div class="bn-bar dk" style="height:24px;width:110px"></div>`}`;
    const copyOnLight = () => isThumb
      ? `<div style="display:grid;gap:4px;width:66%"><div class="bn-bar lg dk"></div><div class="bn-bar sm" style="opacity:.45"></div></div>`
      : `${filled ? `<span class="bn-k">${esc(l.cat)} · ${l.arch}</span><h1 class="bn-h1" style="font-size:${mode === 'live' ? 'clamp(26px,3.8vw,46px)' : isMob ? '15px' : '21px'}">${esc(d.headline)}</h1>${!isMob ? `<p class="bn-p">${esc(d.lead)}</p>` : ''}<a class="bn-cta" style="background:var(--t-inv);color:var(--t-inv-ink)" href="#bn-end">${esc(d.cta)} →</a>` : `<div class="bn-bar dk" style="height:12px;width:68%"></div><div class="bn-bar sm" style="opacity:.4"></div>`}`;
    const heroArt = (v = 0, darkTone = true) => isThumb ? '' : `<div class="bn-hero-art" style="color:${darkTone ? 'var(--t-inv-ink)' : 'var(--t-ink)'}">${artPlate(art, v, 320, 220)}</div>`;

    let inner = '';
    switch (l.arch) {
      case 'A':
        inner = `<div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1fr 1.06fr;gap:calc(var(--gap)*.65);height:100%">
          <div style="display:grid;grid-template-rows:${isThumb ? '34%' : 'auto'} 1fr;gap:calc(var(--gap)*.55)">
            <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap)*.45)">${[0, 1, 2].map(i => `<div class="bn-panel tile ${i === 1 ? 'mid' : 'dark'}" style="min-height:${isThumb ? 0 : 72}px;justify-content:center">${!isThumb && filled ? `<strong style="font-size:${mode === 'live' ? 18 : 12}px">${esc(i < 2 ? d.stats[i][0] : d.metrics[0][0])}</strong><span class="bn-k">${esc(i < 2 ? d.stats[i][1] : d.metrics[0][1])}</span>` : ''}</div>`).join('')}</div>
            <div class="bn-panel">${copyOnLight()}</div>
          </div>
          <div class="bn-panel mid" style="padding:18px;justify-content:center">${heroArt(0, true)}<div class="bn-scoop bn-br">${chip(d.metrics[1])}</div></div>
        </div>`; break;

      case 'B':
        inner = `<div style="display:grid;grid-template-rows:1fr auto;gap:calc(var(--gap)*.65);height:100%">
          <div class="bn-panel dark"><div class="bn-hero-split-in"><div style="display:grid;gap:10px">${copyBlock()}</div>${heroArt(1, true)}</div><div class="bn-scoop bn-br">${chip(d.stats[0])}${isThumb ? '' : chip(d.stats[1], true)}</div></div>
          <div class="bn-hero-mob-col" style="display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap)*.5)">${[0, 1, 2].map(i => `<div class="bn-panel tile ${i === 1 ? 'mid' : ''}" style="min-height:${isThumb ? 26 : 74}px;justify-content:center">${!isThumb && filled ? `<strong style="font-size:${mode === 'live' ? 15 : 11}px">${esc(d.items[i])}</strong><span class="bn-k">${esc(d.metrics[i][0])}</span>` : ''}</div>`).join('')}</div>
        </div>`; break;

      case 'C':
        inner = `<div class="bn-panel dark bn-has-tr" style="height:100%">
          <div class="bn-scoop bn-tr">${chip(d.stats[0])}${chip(d.stats[1], true)}</div>
          <div class="bn-hero-split-in"><div style="display:grid;gap:10px">${copyBlock()}</div>${heroArt(2, true)}</div>
          <div class="bn-scoop bn-br">${chip(d.metrics[0])}</div>
        </div>`; break;

      case 'D':
        inner = `<div style="display:grid;grid-template-rows:1fr auto;gap:calc(var(--gap)*.55);height:100%">
          <div class="bn-panel bn-hero-split-in" style="align-items:center">
            <div style="display:grid;gap:10px">${copyOnLight()}</div>
            ${isThumb ? `<div class="bn-panel mid tile" style="height:72%"></div>` : `<div class="bn-hero-art" style="background:var(--t-bg);color:var(--t-ink)">${artPlate(art, 1, 320, 220)}</div>`}
          </div>
          <div class="bn-panel dark tile" style="min-height:${isThumb ? 18 : 44}px;flex-direction:row;align-items:center;justify-content:space-between">${isThumb ? '' : `<span class="bn-k">${filled ? esc(l.widget) : 'Divider'}</span><span class="bn-k">${filled ? esc(d.stats[0][0] + ' · ' + d.stats[1][0]) : 'SPEC'}</span>`}</div>
        </div>`; break;

      case 'E':
        inner = `<div style="display:grid;grid-template-rows:${isThumb ? '38%' : 'auto'} 1fr;gap:calc(var(--gap)*.55);height:100%">
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap)*.45)">${[0, 1, 2].map(i => `<div class="bn-panel mid tile" style="min-height:${isThumb ? 0 : mode === 'live' ? 124 : 68}px;justify-content:space-between">${!isThumb && filled ? `<span class="bn-k">0${i + 1} · ${esc(d.itemMeta?.[i]?.tag || '')}</span><strong style="font-size:${mode === 'live' ? 16 : 10.5}px">${esc(d.items[i])}</strong>` : ''}</div>`).join('')}</div>
          <div class="bn-panel dark" style="align-items:center;justify-content:center;text-align:center">
            <div style="background:var(--t-surf);color:var(--t-ink);border-radius:var(--r-tile);padding:${isThumb ? '8px 16px' : mode === 'live' ? '26px 36px' : '12px 18px'};transform:rotate(-3deg);box-shadow:0 18px 36px rgba(0,0,0,.28);max-width:86%;display:grid;gap:${isThumb ? 3 : 7}px;place-items:center">${isThumb ? `<div class="bn-bar dk" style="width:52px"></div><div class="bn-bar sm"></div>` : filled ? `<span class="bn-k">${esc(d.stats[0][0])} · ${esc(d.stats[0][1])}</span><h1 class="bn-h1" style="font-size:${mode === 'live' ? 'clamp(22px,3vw,36px)' : '15px'};max-width:20ch">${esc(d.headline)}</h1><a class="bn-cta" style="background:var(--t-inv);color:var(--t-inv-ink)" href="#bn-end">${esc(d.cta)} →</a>` : `<div class="bn-bar dk" style="width:120px"></div>`}</div>
          </div>
        </div>`; break;

      case 'F':
        inner = `<div style="display:grid;grid-template-rows:1fr auto;gap:calc(var(--gap)*.55);height:100%">
          <div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1.05fr 0.95fr;gap:calc(var(--gap)*.55)">
            <div class="bn-panel">${copyOnLight()}</div>
            <div class="bn-panel mid" style="justify-content:center">${heroArt(0, true)}<div class="bn-scoop bn-br">${chip(d.stats[0])}</div></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(${isMob ? 4 : 8},1fr);gap:calc(var(--gap)*.35)">${Array(isMob ? 4 : 8).fill(0).map((_, i) => `<div class="bn-panel tile ${i === 1 ? 'dark' : ''}" style="min-height:${isThumb ? 14 : 34}px;padding:4px 6px;align-items:center;justify-content:center;border-radius:999px;font-size:${mode === 'live' ? 10 : 8}px;font-weight:800">${!isThumb && filled ? esc([...d.items, ...d.items][i].slice(0, 9)) : ''}</div>`).join('')}</div>
        </div>`; break;

      case 'G':
        inner = `<div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1.3fr 0.7fr;gap:calc(var(--gap)*.75);height:100%;align-items:center">
          <div class="bn-panel" style="height:100%;justify-content:center;gap:12px;overflow:hidden">
            <div style="position:relative;height:${isThumb ? '72px' : mode === 'live' ? '168px' : '98px'}">
              <div class="bn-panel dark tile" style="position:absolute;left:4%;top:12%;width:42%;height:84%;transform:rotate(-7deg)"></div>
              <div class="bn-panel mid tile" style="position:absolute;left:28%;top:4%;width:44%;height:88%;transform:rotate(-1.5deg)"></div>
              <div class="bn-panel tile" style="position:absolute;left:52%;top:12%;width:42%;height:84%;transform:rotate(6deg);box-shadow:0 12px 24px rgba(0,0,0,.12)">${!isThumb && filled ? `<span class="bn-k">01</span><strong style="font-size:${mode === 'live' ? 14 : 10}px">${esc(d.items[0])}</strong>` : ''}</div>
            </div>
            ${isThumb ? '' : filled ? `<h1 class="bn-h1" style="font-size:${mode === 'live' ? 'clamp(22px,2.8vw,38px)' : '16px'}">${esc(d.headline)}</h1><p class="bn-p">${esc(d.lead)}</p>` : ''}
          </div>
          <div class="bn-panel dark" style="height:100%;border-radius:calc(var(--r-shell)*1.15);border:5px solid var(--t-surf);justify-content:space-between">${heroArt(2, true)}${!isThumb && filled ? `<div><span class="bn-k">Mobile View</span><div class="bn-stat">${esc(d.stats[0][0])}</div><span class="bn-k">${esc(d.stats[0][1])}</span></div>` : ''}</div>
        </div>`; break;

      case 'H': // Staggered Gallery Hero — safe-zone TL notch + balanced art plate + DISTINCT metric tiles (no duplicate vessel titles!)
        inner = `<div style="display:grid;grid-template-rows:${isThumb ? '1.25fr 0.75fr' : '1fr auto'};gap:calc(var(--gap)*.55);height:100%">
          <div class="bn-panel dark bn-has-tl">
            <div class="bn-scoop bn-tl">${chip([l.name.split(' ')[0].slice(0, 8).toUpperCase(), 'BATCH'])}</div>
            <div class="bn-hero-split-in"><div style="display:grid;gap:10px">${copyBlock(true)}</div>${heroArt(0, true)}</div>
            <div class="bn-scoop bn-br">${chip(d.stats[0])}</div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--gap)*.45);align-items:stretch">${d.metrics.map((m, i) => `<div class="bn-panel tile ${i === 1 ? 'mid' : i === 2 ? 'dark' : ''}" style="min-height:${isThumb ? 24 : mode === 'live' ? 98 : 56}px;justify-content:center">${!isThumb && filled ? `<div class="bn-stat" style="font-size:${mode === 'live' ? 22 : 12}px">${esc(m[0])}</div><span class="bn-k">${esc(m[1])}</span>` : ''}</div>`).join('')}</div>
        </div>`; break;

      case 'I':
        inner = `<div class="bn-panel dark bn-has-tl" style="height:100%;border:${isThumb ? 3 : 8}px solid var(--t-surf)">
          <div class="bn-scoop bn-tl">${chip([l.name.split(' ')[0].slice(0, 8).toUpperCase(), l.cat.split(' ')[0]])}</div>
          <div class="bn-hero-split-in"><div style="display:grid;gap:10px">${copyBlock()}</div>${heroArt(3, true)}</div>
          <div class="bn-scoop bn-br">${chip(d.stats[0], true)}</div>
        </div>`; break;

      case 'J':
        inner = `<div style="display:grid;grid-template-columns:${isThumb ? '12px' : isMob ? '28px' : '52px'} 1fr;gap:calc(var(--gap)*.5);height:100%">
          <div class="bn-panel dark tile" style="padding:${isThumb ? 2 : 8}px;align-items:center;justify-content:center;gap:8px">${isThumb ? '' : [0, 1, 2, 3].map(i => `<i style="width:${mode === 'live' ? 20 : 12}px;height:${mode === 'live' ? 20 : 12}px;border-radius:6px;background:var(--t-inv-ink);opacity:${i === 0 ? 0.95 : 0.25}"></i>`).join('')}</div>
          <div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1.35fr 0.65fr;gap:calc(var(--gap)*.55)">
            <div class="bn-panel mid"><div class="bn-hero-split-in" style="grid-template-columns:1.2fr 0.8fr"><div style="display:grid;gap:10px">${copyBlock()}</div>${heroArt(1, true)}</div></div>
            <div style="display:grid;grid-template-rows:1fr 1fr;gap:calc(var(--gap)*.45)">
              <div class="bn-panel tile" style="justify-content:center">${!isThumb && filled ? `<strong style="font-size:${mode === 'live' ? 24 : 13}px">${esc(d.stats[0][0])}</strong><span class="bn-k">${esc(d.stats[0][1])}</span>` : ''}</div>
              <div class="bn-panel dark tile" style="align-items:center;justify-content:center"><svg viewBox="0 0 64 64" width="${isThumb ? 26 : mode === 'live' ? 76 : 44}" height="${isThumb ? 26 : mode === 'live' ? 76 : 44}"><circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-opacity=".24" stroke-width="6"/><circle cx="32" cy="32" r="24" fill="none" stroke="currentColor" stroke-width="6" stroke-dasharray="151" stroke-dashoffset="42" stroke-linecap="round" transform="rotate(-90 32 32)"/></svg></div>
            </div>
          </div>
        </div>`; break;

      case 'K':
        inner = `<div style="display:grid;grid-template-rows:1fr auto;gap:calc(var(--gap)*.55);height:100%">
          <div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1fr 1fr;gap:calc(var(--gap)*.55)">
            <div class="bn-panel">${copyOnLight()}</div>
            <div class="bn-panel dark" style="justify-content:center">${heroArt(2, true)}<div class="bn-scoop bn-br">${chip(d.stats[0])}</div></div>
          </div>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:calc(var(--gap)*.45);align-items:end">${[82, 68, 100].map((h, i) => `<div class="bn-panel tile ${i === 2 ? 'dark' : i === 0 ? 'mid' : ''}" style="min-height:${isThumb ? 22 : Math.round((mode === 'live' ? 110 : 58) * h / 100)}px">${!isThumb && filled ? `<span class="bn-k">0${i + 1}</span><strong style="font-size:${mode === 'live' ? 14 : 10}px">${esc(d.items[i])}</strong>` : ''}</div>`).join('')}</div>
        </div>`; break;

      default:
        inner = `<div class="bn-hero-mob-col" style="display:grid;grid-template-columns:1.45fr 0.55fr;gap:calc(var(--gap)*.65);height:100%">
          <div class="bn-panel dark"><div class="bn-hero-split-in"><div style="display:grid;gap:10px">${copyBlock()}</div>${heroArt(0, true)}</div><div class="bn-scoop bn-br">${chip(d.stats[0])}</div></div>
          <div class="bn-panel" style="border-radius:calc(var(--r-shell)*1.15);border:${isThumb ? 3 : 6}px solid var(--t-inv);justify-content:space-between">
            ${isThumb ? `<div class="bn-panel mid tile" style="flex:1"></div>` : `<div style="display:flex;justify-content:center"><i style="width:46px;height:6px;border-radius:9px;background:var(--t-ink);opacity:.2"></i></div><div class="bn-panel mid tile" style="flex:1;min-height:80px;justify-content:flex-end">${filled ? `<strong style="font-size:${mode === 'live' ? 20 : 12}px">${esc(d.stats[1][0])}</strong><span class="bn-k">${esc(d.stats[1][1])}</span>` : ''}</div>`}
          </div>
        </div>`; break;
    }
    return `<div class="${cls}">${inner}</div>`;
  }

  function renderBlock(l, b, idx, filled, st, mode = 'live') {
    const compact = mode === 'bp' || mode === 'mob';
    const mob = mode === 'mob';
    const d = l.demo;
    const art = l.art || 'saas';
    if (b.type === 'nav-pill') return renderNav(l, filled, mob, compact);
    if (b.type === 'hero-arch') return renderHero(l, filled, mode);

    const copyBtn = mode === 'live' ? `<button type="button" class="bn-copy-sec" data-copy-sec="${idx}" title="Copy section HTML">Copy HTML</button>` : '';
    const head = `<div class="bn-sec-head"><span class="bn-k">${pad2(idx + 1)} / ${esc(b.title)}</span><div style="display:flex;align-items:center;gap:8px"><span class="bn-k">${esc(mob ? b.mobileCols : b.cols)}</span>${copyBtn}</div></div>`;
    const wrap = (inner, extra = '') => `<section class="bn-sec${compact ? ' is-compact' : ''}" data-block="${b.type}" data-sec-idx="${idx}" ${extra}>${head}${inner}</section>`;
    const cols = deskCols => mob ? '1fr' : deskCols;
    const f = filled;
    const meta = d.itemMeta || d.items.map((name, i) => ({ name, sub: d.metrics[i]?.join(' · ') || '', tag: '0' + (i + 1) }));

    if (b.type === 'footer-3col') {
      return `<footer class="bn-footer${compact ? ' is-compact' : ''}" id="bn-end"><div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.4fr 1fr 1fr')}">
        <div><strong>${f ? esc(l.name) : 'BRAND'}</strong><p class="bn-p" style="margin-top:4px">${f ? esc(l.cat) : 'Footer tagline.'}</p></div>
        <div><span class="bn-k">Explore</span><p class="bn-p" style="margin-top:4px">${f ? esc((d.nav || d.items).slice(0, 4).join(' · ')) : 'Links'}</p></div>
        <div><span class="bn-k">Studio</span><p class="bn-p" style="margin-top:4px">${f ? esc(d.address) : 'Address'}</p></div>
      </div></footer>`;
    }

    if (b.type === 'bento-2x2') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.15fr 0.85fr')}">
        <div class="bn-tile bn-inv" style="min-height:${compact ? 136 : 230}px;justify-content:flex-end">${f ? `<span class="bn-k">${esc(d.story?.tag || l.cat)}</span><h2 class="bn-h2">${esc(d.story?.heading || d.metrics[0][0])}</h2><p class="bn-p">${esc(d.story?.body || d.lead)}</p>` : `<div class="bn-bar dk sm"></div><div class="bn-bar dk md"></div>`}</div>
        <div class="bn-grid" style="grid-template-columns:1fr 1fr">${d.metrics.map(([v, k]) => `<div class="bn-tile" style="justify-content:center;min-height:${compact ? 64 : 108}px">${f ? `<div class="bn-stat">${esc(v)}</div><span class="bn-k">${esc(k)}</span>` : `<div class="bn-bar dk sm"></div><div class="bn-bar md"></div>`}</div>`).join('')}</div>
      </div>`);
    }

    if (b.type === 'rail-8') {
      const list = [...d.items, ...d.items];
      return wrap(`<div class="bn-grid" style="grid-template-columns:repeat(${mob ? 2 : 8},1fr)">${list.slice(0, mob ? 4 : 8).map((x, i) => `<div class="bn-tile${i === 0 ? ' bn-inv' : ''}" style="min-height:${compact ? 30 : 42}px;padding:6px 8px;border-radius:999px;align-items:center;justify-content:center;font-size:${compact ? 9 : 11}px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f ? esc(x) : '0' + (i + 1)}</div>`).join('')}</div>`);
    }

    if (b.type === 'tabs-pills') {
      const tabs = d.tabs || d.items;
      const act = (st.pillTab || 0) % tabs.length;
      return wrap(`<div style="display:flex;gap:6px;flex-wrap:wrap" role="tablist">${tabs.map((tb, i) => `<button type="button" role="tab" aria-selected="${i === act}" class="bn-pill${i === act ? ' on' : ''}" data-ptab="${i}">${f ? esc(tb) : 'Tab 0' + (i + 1)}</button>`).join('')}</div>
        <div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.2fr 0.8fr')}">
          <div class="bn-tile">${f ? `<span class="bn-k">${esc(meta[act]?.sub || 'Active')}</span><h2 class="bn-h2">${esc(tabs[act])}</h2><p class="bn-p">${esc(d.lead)}</p>` : `<div class="bn-bar dk sm"></div><div class="bn-bar md"></div>`}</div>
          <div class="bn-tile bn-inv"><span class="bn-k">${f ? esc(d.metrics[act][1]) : 'Metric'}</span><div class="bn-stat">${f ? esc(d.metrics[act][0]) : '0' + (act + 1)}</div><a class="bn-cta" style="background:var(--inv-ink);color:var(--inv)" href="#bn-end">${f ? 'Select' : 'CTA'} →</a></div>
        </div>`);
    }

    if (b.type === 'widget-builder') {
      const plates = st.plates || [25, 20, 15];
      if (b.variant === 'barbell') {
        const kg = 20 + plates.reduce((a, c) => a + c * 2, 0);
        return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.15fr 0.85fr')}">
          <div class="bn-tile" style="justify-content:center"><div style="display:flex;justify-content:space-between;align-items:baseline"><span class="bn-k">Barbell Loader (click plates)</span><div class="bn-stat">${f ? kg + ' kg' : '— kg'}</div></div>
          <svg viewBox="0 0 320 70" width="100%" height="${compact ? 52 : 76}" aria-hidden="true"><rect x="6" y="31" width="308" height="8" rx="4" fill="currentColor" opacity=".3"/>${plates.map((p, i) => { const h = Math.min(56, 18 + p * 1.35); return `<rect x="${28 + i * 16}" y="${(70 - h) / 2}" width="12" height="${h}" rx="3" fill="currentColor" opacity="${0.94 - i * 0.14}"/><rect x="${280 - i * 16}" y="${(70 - h) / 2}" width="12" height="${h}" rx="3" fill="currentColor" opacity="${0.94 - i * 0.14}"/>`; }).join('')}</svg></div>
          <div class="bn-tile bn-inv"><span class="bn-k">Per Side · 20 kg Bar</span><div style="display:flex;gap:5px;flex-wrap:wrap">${[25, 20, 15, 10, 5].map(p => `<button type="button" class="bn-plate${plates.includes(p) ? ' on' : ''}" data-plate="${p}">${p}</button>`).join('')}</div><span class="bn-k">${plates.length ? plates.map(p => '1×' + p).join(' · ') + ' kg' : 'Empty bar'}</span></div>
        </div>`);
      }
      if (b.variant === 'fx') {
        const usd = st.fxUsd ?? 1000;
        return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1fr 1fr')}"><div class="bn-tile"><span class="bn-k">You Send (USD)</span><input class="bn-input" id="fxInput" type="number" min="0" value="${usd}" aria-label="USD amount"></div><div class="bn-tile bn-inv"><span class="bn-k">They Receive (EUR)</span><div class="bn-stat" id="fxOut">€${(usd * 0.9184).toFixed(2)}</div></div></div>`);
      }
      if (b.variant === 'flight') {
        const sel = st.flight || [0, 1, 2, 3];
        return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${mob ? '1fr 1fr' : 'repeat(4,1fr)'}">${d.items.map((it, i) => `<button type="button" class="bn-tile${sel.includes(i) ? ' bn-inv' : ''}" data-flight="${i}" style="text-align:left"><span class="bn-k">Pour 0${i + 1}</span><strong class="bn-h3">${f ? esc(it) : 'Slot'}</strong><span class="bn-k">${sel.includes(i) ? 'In Flight ✓' : 'Add +'}</span></button>`).join('')}</div>`);
      }
      if (b.variant === 'tree') {
        const eps = ['GET  /v2/workspaces', 'POST /v2/runs', 'GET  /v2/runs/{id}/logs', 'POST /v2/webhooks'];
        return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.08fr 0.92fr')}"><div class="bn-tile" style="gap:5px">${eps.map((e, i) => `<div style="padding:5px 9px;border-radius:8px;font-family:ui-monospace,monospace;font-size:${compact ? 9.5 : 11.5}px;background:${i === 1 ? 'var(--inv)' : 'var(--bg)'};color:${i === 1 ? 'var(--inv-ink)' : 'inherit'}">${e}</div>`).join('')}</div><div class="bn-tile bn-inv" style="font-family:ui-monospace,monospace;font-size:${compact ? 10 : 12}px;justify-content:center">{ "status": "ok",<br>&nbsp;&nbsp;"latency_ms": 11,<br>&nbsp;&nbsp;"region": "us-east-1" }</div></div>`);
      }
      if (b.variant === 'brew') {
        const g = st.brewGrams ?? 18;
        return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.15fr 0.85fr')}"><div class="bn-tile"><span class="bn-k">Coffee Dose: ${g}g</span><input type="range" id="brewRange" min="12" max="36" value="${g}" style="width:100%"></div><div class="bn-tile bn-inv"><span class="bn-k">1:16 Water Target</span><div class="bn-stat">${g * 16} ml</div></div></div>`);
      }
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.15fr 0.85fr')}"><div class="bn-tile" style="justify-content:center;gap:8px">${[72, 54, 86].map((pct, i) => `<div style="display:grid;gap:3px"><span class="bn-k">${f ? esc(d.items[i] || 'Param') : 'Param ' + (i + 1)} · ${pct}%</span><div style="height:6px;border-radius:999px;background:var(--line);overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:var(--ink)"></i></div></div>`).join('')}</div><div class="bn-tile bn-inv"><span class="bn-k">Output</span><div class="bn-stat">${f ? esc(d.stats[0][0]) : '—'}</div></div></div>`);
    }

    if (b.type === 'dial-module') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.1fr 0.9fr')}"><div class="bn-tile" style="justify-content:center"><span class="bn-k">${f ? esc(l.widget) : 'Readout'}</span><div class="bn-stat">${f ? esc(d.stats[0][0]) : '72%'}</div><p class="bn-p">${f ? esc(d.lead) : ''}</p></div><div class="bn-tile bn-inv" style="align-items:center;justify-content:center"><svg viewBox="0 0 80 80" width="${compact ? 68 : 98}" height="${compact ? 68 : 98}"><circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" stroke-opacity=".22" stroke-width="8"/><circle cx="40" cy="40" r="30" fill="none" stroke="currentColor" stroke-width="8" stroke-dasharray="188" stroke-dashoffset="52" stroke-linecap="round" transform="rotate(-90 40 40)"/><text x="40" y="44" text-anchor="middle" fill="currentColor" font-size="11" font-weight="800">${f ? esc(d.stats[0][0].slice(0, 6)) : 'DIAL'}</text></svg></div></div>`);
    }

    if (b.type === 'waveform-chart') {
      return wrap(`<div class="bn-tile bn-inv" style="min-height:${compact ? 104 : 148}px"><div style="display:flex;justify-content:space-between"><span class="bn-k">${f ? esc(b.title) : 'Curve'}</span><span class="bn-k">${f ? esc(d.stats[0][0]) : 'LIVE'}</span></div><svg viewBox="0 0 420 76" width="100%" height="${compact ? 64 : 92}" preserveAspectRatio="none">${b.variant === 'audio' ? Array.from({ length: 30 }, (_, i) => { const h = 14 + ((i * 29 + l.id * 11) % 50); return `<rect x="${i * 14}" y="${(76 - h) / 2}" width="8" height="${h}" rx="4" fill="currentColor" opacity="${i < 16 ? .92 : .28}"/>`; }).join('') : `<path d="M0,64 C65,58 100,44 160,40 C220,36 260,20 325,15 C365,12 395,8 420,5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M0,64 C65,58 100,44 160,40 C220,36 260,20 325,15 C365,12 395,8 420,5 L420,76 L0,76 Z" fill="currentColor" opacity=".16"/><circle cx="325" cy="15" r="5" fill="currentColor"/>`}</svg></div>`);
    }

    if (b.type === 'bracket-tree') {
      return wrap(`<div class="bn-tile" style="min-height:${compact ? 112 : 148}px;justify-content:center"><svg viewBox="0 0 460 112" width="100%" height="${compact ? 94 : 124}" aria-hidden="true"><path d="M112,22 C160,22 160,56 202,56 M112,90 C160,90 160,56 202,56 M302,56 L352,56" fill="none" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/><rect x="8" y="8" width="104" height="28" rx="8" fill="currentColor" opacity=".9"/><rect x="8" y="76" width="104" height="28" rx="8" fill="currentColor" opacity=".16"/><rect x="200" y="38" width="102" height="36" rx="10" fill="currentColor" opacity=".9"/><rect x="352" y="34" width="100" height="44" rx="10" fill="currentColor" opacity=".24"/></svg></div>`);
    }

    if (b.type === 'table-matrix') {
      return wrap(`${b.variant === 'toggle' ? `<div style="display:flex;gap:6px"><button type="button" class="bn-pill${!st.annual ? ' on' : ''}" data-bill="0">Monthly</button><button type="button" class="bn-pill${st.annual ? ' on' : ''}" data-bill="1">Annual (-20%)</button></div>` : ''}<table class="bn-table"><thead><tr><th>Tier / Spec</th><th>Allocation</th><th>Rate</th></tr></thead><tbody>${d.table.map(r => `<tr><td><strong>${f ? esc(r[0]) : 'Row'}</strong></td><td>${f ? esc(r[1]) : 'Spec'}</td><td><strong>${f ? esc(r[2]) : '—'}</strong></td></tr>`).join('')}</tbody></table>`);
    }

    if (b.type === 'pricing-trio') {
      const tiers = b.variant === 'duo' ? [['Digital', d.stats[1][0]], ['Full Bundle', d.plan]] : [['Starter', 'Included'], ['Popular', d.plan], ['Custom', 'Talk to us']];
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols(b.variant === 'duo' ? '1fr 1fr' : 'repeat(3,1fr)')}">${tiers.map(([name, price], i) => { const hi = i === 1; return `<div class="bn-tile${hi ? ' bn-inv' : ''}" style="min-height:${compact ? 116 : 168}px">${hi ? `<span class="bn-badge-top">Recommended</span>` : `<span class="bn-k">${f ? esc(name) : 'Tier'}</span>`}${f ? `<div class="bn-h2">${esc(price)}</div><span class="bn-k">${esc(name)}</span>` : `<div class="bn-bar sm"></div><div class="bn-bar md"></div>`}<a class="bn-cta" style="margin-top:auto;${hi ? 'background:var(--inv-ink);color:var(--inv)' : ''}" href="#bn-end">${f ? 'Select' : 'Plan'} →</a></div>`; }).join('')}</div>`);
    }

    if (b.type === 'timeline-steps') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('repeat(4,1fr)')}">${d.timeline.map(([stName, sub], i) => `<div class="bn-tile${i === 0 ? ' bn-inv' : ''}" style="min-height:${compact ? 86 : 122}px"><span class="bn-node">${i + 1}</span>${f ? `<strong class="bn-h3">${esc(stName)}</strong><span class="bn-k">${esc(sub)}</span>` : `<div class="bn-bar dk sm"></div>`}</div>`).join('')}</div>`);
    }

    if (b.type === 'map-card') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.25fr 0.75fr')}"><div class="bn-tile" style="padding:0;background:var(--bg)"><svg viewBox="0 0 380 156" width="100%" height="${compact ? 112 : 164}" preserveAspectRatio="xMidYMid slice"><path d="M0,40 L380,40 M0,104 L380,104 M84,0 L84,156 M192,0 L192,156 M294,0 L294,156" stroke="currentColor" stroke-opacity=".16" stroke-width="7"/><circle cx="192" cy="78" r="18" fill="currentColor" opacity=".15"/><circle cx="192" cy="78" r="7" fill="currentColor"/></svg></div><div class="bn-tile bn-inv"><span class="bn-k">Location</span><p class="bn-p">${f ? esc(d.address) : 'Address block'}</p><a class="bn-cta" style="background:var(--inv-ink);color:var(--inv)" href="#bn-end">Directions →</a></div></div>`);
    }

    if (b.type === 'pass-overlap') {
      return wrap(`<div class="bn-pass-stage"><div class="bn-pass-card"><span class="bn-k">${f ? esc(l.cat) : 'PASS'} · #${pad2(l.id)}</span><h2 class="bn-h2">${f ? esc(d.headline) : l.name}</h2><div style="display:flex;justify-content:space-between;padding-top:8px;border-top:1px dashed var(--line);font-size:11px;font-weight:800"><span>${f ? esc(d.stats[0][0]) : 'SLOT'}</span><span>${f ? esc(d.cta) : 'RESERVE'} →</span></div></div></div>`);
    }

    if (b.type === 'kpi-matrix') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.3fr 0.7fr')}"><div class="bn-grid" style="grid-template-columns:1fr 1fr">${d.metrics.map(([v, k]) => `<div class="bn-tile" style="min-height:${compact ? 58 : 88}px;justify-content:center">${f ? `<div class="bn-stat">${esc(v)}</div><span class="bn-k">${esc(k)}</span>` : `<div class="bn-bar dk sm"></div>`}</div>`).join('')}</div><div class="bn-tile bn-inv"><span class="bn-k">Trend</span><svg viewBox="0 0 180 70" width="100%" height="${compact ? 56 : 82}"><path d="M6,58 L46,44 L90,48 L132,20 L174,8" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/><circle cx="174" cy="8" r="4.5" fill="currentColor"/></svg></div></div>`);
    }

    if (b.type === 'swatch-strip') {
      const n = b.variant === 'trio' ? 3 : 5;
      const names = d.swatchNames || ['Tone 01', 'Tone 02', 'Tone 03', 'Tone 04', 'Tone 05'];
      return wrap(`<div class="bn-grid" style="grid-template-columns:repeat(${mob ? Math.min(3, n) : n},1fr)">${d.swatches.slice(0, n).map((hx, i) => `<button type="button" class="bn-tile bn-swatch-btn" data-copy-hex="${esc(hx)}" title="Click to copy ${esc(hx)}" style="min-height:${compact ? 82 : 114}px;padding:10px;gap:5px"><div class="bn-swatch" style="background:${hx};height:${compact ? 32 : 54}px"></div>${f ? `<strong style="font-size:11px;line-height:1.1">${esc(names[i])}</strong><span class="bn-k" style="font-size:9px;font-variant-numeric:tabular-nums">${esc(hx)}</span>` : `<span class="bn-k">0${i + 1}</span>`}</button>`).join('')}</div>`);
    }

    if (b.type === 'logo-strip') {
      return wrap(`<div class="bn-grid" style="grid-template-columns:repeat(${mob ? 3 : 6},1fr)">${d.logos.map((lg, i) => `<div class="bn-logo">${f ? esc(lg) : 'LOGO ' + (i + 1)}</div>`).join('')}</div>`);
    }

    if (b.type === 'filmstrip-h') {
      const cells = meta.map((m, i) => `<div class="bn-tile${i === 0 ? ' bn-inv' : ''}" style="min-height:${compact ? 114 : 172}px">${!compact && f ? `<div class="bn-art-mini">${artPlate(art, i, 160, 70)}</div>` : ''}<span class="bn-k">${esc(m.tag)}</span><strong class="bn-h3">${f ? esc(m.name) : 'Frame 0' + (i + 1)}</strong>${f ? `<span class="bn-k">${esc(m.sub)}</span>` : ''}<span class="bn-dot">↗</span></div>`).join('');
      return wrap(mob ? `<div class="bn-scroll-x">${cells}</div>` : `<div class="bn-grid" style="grid-template-columns:repeat(4,1fr)">${cells}</div>`);
    }

    if (b.type === 'grid-staggered-3') {
      return wrap(`<div class="bn-grid bn-grid-r bn-stag" style="grid-template-columns:${cols('repeat(3,1fr)')}">${[0, 1, 2].map(i => `<div class="bn-tile${i === 1 ? ' bn-inv' : ''}" style="min-height:${(i === 1 ? 1.24 : 0.96) * (compact ? 98 : 156)}px">${!compact && f ? `<div class="bn-art-mini">${artPlate(art, i, 200, 70)}</div>` : ''}<span class="bn-k">Case 0${i + 1}</span><strong class="bn-h3">${f ? esc(meta[i].name) : 'Project'}</strong>${f ? `<span class="bn-k">${esc(meta[i].sub)}</span>` : ''}<span class="bn-dot">↗</span></div>`).join('')}</div>`);
    }

    if (b.type === 'grid-4') {
      return wrap(`<div class="bn-grid bn-grid-r${b.variant === 'staggered' ? ' bn-stag' : ''}" style="grid-template-columns:${mob ? '1fr 1fr' : 'repeat(4,1fr)'}">${meta.map((m, i) => `<div class="bn-tile${i === 0 ? ' bn-inv' : ''}" style="min-height:${compact ? 104 : (b.variant === 'staggered' && i % 2 === 1 ? 196 : 168)}px">${!compact && f ? `<div class="bn-art-mini" style="height:68px">${artPlate(art, i, 180, 72)}</div>` : ''}<span class="bn-k">${esc(m.tag)}</span><strong class="bn-h3">${f ? esc(m.name) : 'Item'}</strong>${f ? `<span class="bn-k">${esc(m.sub)}</span>` : ''}<span class="bn-dot">↗</span></div>`).join('')}</div>`);
    }

    if (b.type === 'grid-3') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('repeat(3,1fr)')}">${[0, 1, 2].map(i => `<div class="bn-tile${i === 0 ? ' bn-inv' : ''}" style="min-height:${compact ? 100 : 158}px">${!compact && f ? `<div class="bn-art-mini">${artPlate(art, i, 200, 70)}</div>` : ''}<span class="bn-k">0${i + 1} · ${f ? esc(meta[i].tag) : ''}</span><strong class="bn-h3">${f ? esc(meta[i].name) : 'Feature'}</strong>${f ? `<span class="bn-k">${esc(meta[i].sub)}</span>` : ''}<span class="bn-dot">↗</span></div>`).join('')}</div>`);
    }

    if (b.type === 'split-50') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1fr 1fr')}">${[0, 1].map(i => `<div class="bn-tile${i === 1 ? ' bn-inv' : ''}" style="min-height:${compact ? 108 : 168}px"><span class="bn-k">${f ? esc(meta[i].tag) : 'Side'}</span><div class="bn-h2">${f ? esc(meta[i].name) : '50/50'}</div>${f ? `<p class="bn-p">${esc(meta[i].sub)}</p>` : ''}<span class="bn-dot">↗</span></div>`).join('')}</div>`);
    }

    if (b.type === 'split-media') {
      const story = d.story || { tag: b.title, heading: d.headline, body: d.lead };
      const text = `<div class="bn-tile" style="justify-content:center;gap:10px">${f ? `<span class="bn-k">${esc(story.tag)}</span><h2 class="bn-h2">${esc(story.heading)}</h2><p class="bn-p">${esc(story.body)}</p>` : `<div class="bn-bar dk md"></div><div class="bn-bar sm"></div>`}</div>`;
      const media = `<div class="bn-art-box" style="min-height:${compact ? 116 : 210}px">${artPlate(art, idx % 4, 380, 220)}</div>`;
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols(b.cols)}">${b.variant === 'flip' ? media + text : text + media}</div>`);
    }

    if (b.type === 'quote-bento') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.35fr 0.65fr')}"><div class="bn-tile bn-inv" style="justify-content:center"><span class="bn-k">Verified Review</span><p class="bn-h3" style="font-style:italic">“${f ? esc(d.quote) : 'Pull-quote copy block.'}”</p></div><div class="bn-tile" style="justify-content:center"><div class="bn-stat">4.9 ★</div><span class="bn-k">${f ? esc(d.metrics[0][0]) : 'Verified'}</span></div></div>`);
    }

    if (b.type === 'rows-list') {
      const open = st.faqOpen ?? 0;
      const isTap = b.variant === 'taplist';
      const abvs = ['5.2% ABV · Crisp', '6.8% ABV · Citrus', '7.4% ABV · Roast'];
      const faqs = d.faq || d.items.slice(0, 3).map(q => [q, d.lead]);
      const rows = isTap ? d.items.slice(0, 3).map((x, i) => [x, abvs[i]]) : faqs;
      return wrap(`<div class="bn-grid" style="gap:6px">${rows.map(([q, a], i) => `<button type="button" class="bn-tile bn-faq-btn" data-faq="${i}" style="min-height:${compact ? 38 : 48}px;padding:${compact ? '9px 12px' : '13px 16px'}"><span style="display:flex;width:100%;align-items:center;gap:8px"><strong style="font-size:${compact ? 11.5 : 13.5}px">0${i + 1} · ${f ? esc(q) : 'Question ' + (i + 1)}</strong><span class="bn-k" style="margin-left:auto">${isTap ? esc(a) : open === i ? '−' : '+'}</span></span>${!isTap && open === i ? `<span class="bn-p">${f ? esc(a) : 'Expanded accordion detail.'}</span>` : ''}</button>`).join('')}</div>`);
    }

    if (b.type === 'dark-band') {
      return wrap(`<div class="bn-grid bn-grid-r" style="grid-template-columns:${cols('1.4fr 0.6fr')}"><div class="bn-tile bn-inv" style="justify-content:center;min-height:${compact ? 68 : 96}px"><p class="bn-h3" style="font-style:italic">${f ? esc(d.quote) : 'High-contrast divider statement.'}</p></div><div class="bn-tile" style="justify-content:center;align-items:flex-start;min-height:${compact ? 68 : 96}px"><a class="bn-cta" href="#bn-end">${f ? esc(d.cta) : 'Action'} →</a></div></div>`);
    }

    if (b.type === 'drawer-cta') {
      return wrap(`<form class="bn-grid bn-grid-r" data-live-form="1" style="grid-template-columns:${cols('1.1fr 0.9fr')}">
        <div class="bn-tile" style="justify-content:center;gap:8px"><span class="bn-k">${f ? esc(b.title) : 'Form'}</span><input class="bn-input" type="email" required placeholder="you@company.com" aria-label="Email address" style="background:var(--bg);cursor:text">${b.variant === 'inline' ? '' : `<input class="bn-input" type="text" placeholder="Preferred slot or note…" aria-label="Note" style="background:var(--bg);cursor:text">`}</div>
        <div class="bn-tile bn-inv" style="justify-content:center;gap:8px"><h3 class="bn-h2">${f ? esc(d.cta) : 'Submit'}</h3><p class="bn-p" style="font-size:12px">${f ? esc(d.faq?.[2]?.[1] || 'Instant confirmation, zero spam.') : 'Instant submit.'}</p><button type="submit" class="bn-cta" style="background:var(--inv-ink);color:var(--inv)">Confirm →</button></div>
      </form>`);
    }

    return wrap(`<div class="bn-tile bn-inv" style="flex-direction:${mob ? 'column' : 'row'};align-items:${mob ? 'flex-start' : 'center'};justify-content:space-between;min-height:${compact ? 84 : 122}px;${b.variant === 'urgent' ? 'border:1.5px solid #FF4422' : ''}"><div><span class="bn-k">${b.variant === 'urgent' ? '24/7 Urgent Line' : 'Next Step'}</span><h2 class="bn-h2">${f ? esc(b.variant === 'urgent' ? 'Immediate triage & dispatch.' : d.headline) : 'Closing CTA'}</h2></div><a class="bn-cta" style="${b.variant === 'urgent' ? 'background:#FF4422;color:#fff' : 'background:var(--inv-ink);color:var(--inv)'}" href="#bn-end">${f ? esc(d.cta) : 'Start'} →</a></div>`);
  }

  return { esc, pad2, artPlate, miniStrip, renderNav, renderHero, renderBlock };
})();
