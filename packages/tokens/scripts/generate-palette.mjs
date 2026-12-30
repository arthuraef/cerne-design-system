// Paleta gerada com contraste por construção (19/12/2026).
//
// A partir de uma cor-semente, gera os papéis semânticos pareados de uma
// marca (surface/on-surface via text.*, primary/on-primary via
// action.primary.*, feedback etc.) buscando, por bisseção na luminosidade
// HSL, o valor mais próximo do alvo estético que já nasce satisfazendo o
// contraste mínimo contra TODOS os fundos declarados do papel. Não é
// "gerar e depois validar": o solver só devolve cor que passa, e lança
// erro se o alvo for matematicamente impossível na direção pedida.
//
// Uso: node packages/tokens/scripts/generate-palette.mjs \
//        --seed '#FFD400' --id demo-gerada --name 'Demo Gerada' \
//        --target AAA --out examples/paleta-gerada
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { contrastRatio } from './build.mjs';

// ---------- cor: hex <-> HSL ----------

export function hexToHsl(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex ?? '');
  if (!m) throw new Error(`[PALETTE_SEED] semente fora do formato #RRGGBB: ${hex}`);
  const n = Number.parseInt(m[1], 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => v / 255);
  const max = Math.max(r, g, b); const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return { h: 0, s: 0, l: l * 100 };
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) * 60;
  else if (max === g) h = ((b - r) / d + 2) * 60;
  else h = ((r - g) / d + 4) * 60;
  return { h, s: s * 100, l: l * 100 };
}

export function hslToHex(h, s, l) {
  const hh = ((h % 360) + 360) % 360 / 360;
  const ss = Math.min(100, Math.max(0, s)) / 100;
  const ll = Math.min(100, Math.max(0, l)) / 100;
  const f = (p, q, t) => {
    let tt = t; if (tt < 0) tt += 1; if (tt > 1) tt -= 1;
    if (tt < 1 / 6) return p + (q - p) * 6 * tt;
    if (tt < 1 / 2) return q;
    if (tt < 2 / 3) return p + (q - p) * (2 / 3 - tt) * 6;
    return p;
  };
  let r; let g; let b;
  if (ss === 0) { r = ll; g = ll; b = ll; } else {
    const q = ll < 0.5 ? ll * (1 + ss) : ll + ss - ll * ss;
    const p = 2 * ll - q;
    r = f(p, q, hh + 1 / 3); g = f(p, q, hh); b = f(p, q, hh - 1 / 3);
  }
  const byte = (v) => Math.round(v * 255).toString(16).padStart(2, '0');
  return `#${byte(r)}${byte(g)}${byte(b)}`.toUpperCase();
}

/**
 * Solver: cor (h,s) na luminosidade mais próxima de `preferred` que atinge
 * `minimum` de contraste contra cada fundo em `against`, movendo-se só na
 * direção `direction` ('darker' | 'lighter'). Bisseção de 60 iterações —
 * o contraste é monotônico na luminosidade para matiz/saturação fixos.
 */
export function solveLightness({ h, s, preferred, against, direction }) {
  const passes = (l) => {
    const hex = hslToHex(h, s, l);
    return against.every(({ hex: bg, minimum }) => contrastRatio(hex, bg) >= minimum);
  };
  if (passes(preferred)) return hslToHex(h, s, preferred);
  const extreme = direction === 'darker' ? 0 : 100;
  if (!passes(extreme)) {
    throw new Error(`[PALETTE_UNSOLVABLE] h=${h.toFixed(0)} s=${s.toFixed(0)} não atinge o alvo contra ${against.map((a) => `${a.hex}>=${a.minimum}`).join(', ')} na direção ${direction}`);
  }
  let lo = Math.min(preferred, extreme); let hi = Math.max(preferred, extreme);
  for (let i = 0; i < 60; i += 1) {
    const mid = (lo + hi) / 2;
    if (passes(mid)) { if (direction === 'darker') lo = mid; else hi = mid; }
    else if (direction === 'darker') hi = mid; else lo = mid;
  }
  // extremo seguro da bisseção (o lado que passa), com folga de arredondamento
  const l = direction === 'darker' ? lo : hi;
  const hex = hslToHex(h, s, l);
  if (!against.every(({ hex: bg, minimum }) => contrastRatio(hex, bg) >= minimum)) {
    return hslToHex(h, s, extreme);
  }
  return hex;
}

// ---------- geração dos papéis ----------

const FEEDBACK_HUES = { error: 4, success: 145, warning: 38, info: 212 };

/**
 * Gera os tokens de cor de uma marca num modo. `target`: 'AA' (texto 4,5 /
 * não-texto 3) ou 'AAA' (texto 7 / não-texto 4,5) — mesmos mínimos que o
 * build cobra em CONTRAST_PAIRS/contrastMinimum.
 */
export function generatePalette(seedHex, { mode = 'light', target = 'AA' } = {}) {
  const seed = hexToHsl(seedHex);
  const dark = mode === 'dark';
  const textMin = target === 'AAA' ? 7 : 4.5;
  const uiMin = target === 'AAA' ? 4.5 : 3;
  const dir = dark ? 'lighter' : 'darker';
  const tintSat = Math.min(seed.s, 38);
  const textSat = Math.min(seed.s, 30);
  const brandSat = Math.max(Math.min(seed.s, 85), seed.s === 0 ? 0 : 45);

  const c = {};
  // superfícies e camadas: tinta da semente, luminosidade fixa por modo
  c['color.surface.default'] = hslToHex(seed.h, tintSat, dark ? 7 : 97);
  c['color.surface.raised'] = hslToHex(seed.h, tintSat, dark ? 11 : 100);
  c['color.layer.01'] = c['color.surface.raised'];
  c['color.layer.02'] = hslToHex(seed.h, tintSat, dark ? 15 : 93);
  c['color.layer.03'] = hslToHex(seed.h, tintSat, dark ? 19 : 88);
  c['color.surface.inverse'] = hslToHex(seed.h, textSat, dark ? 92 : 10);
  c['color.overlay.background'] = c['color.surface.inverse'];

  const surfaces = [c['color.surface.default'], c['color.surface.raised'],
    c['color.layer.01'], c['color.layer.02'], c['color.layer.03']];
  const onSurfaces = (minimum) => surfaces.map((hex) => ({ hex, minimum }));

  // texto sobre superfícies (on-surface)
  c['color.text.primary'] = solveLightness({
    h: seed.h, s: textSat, preferred: dark ? 93 : 12, direction: dir, against: onSurfaces(textMin),
  });
  c['color.text.secondary'] = solveLightness({
    h: seed.h, s: textSat, preferred: dark ? 74 : 36, direction: dir, against: onSurfaces(textMin),
  });
  c['color.text.inverse'] = solveLightness({
    h: seed.h, s: tintSat, preferred: dark ? 10 : 96, direction: dark ? 'darker' : 'lighter',
    against: [{ hex: c['color.surface.inverse'], minimum: textMin }],
  });

  // primário pareado: fundo resolvido contra o texto E contra a superfície
  const onPrimary = dark ? '#000000' : '#FFFFFF';
  const primaryBg = (hue, sat, preferred) => solveLightness({
    h: hue, s: sat, preferred, direction: dir,
    against: [
      { hex: onPrimary, minimum: textMin },
      { hex: c['color.surface.default'], minimum: uiMin },
      { hex: c['color.surface.raised'], minimum: uiMin },
    ],
  });
  c['color.action.primary.background'] = primaryBg(seed.h, brandSat, seed.l);
  c['color.action.primary.backgroundHover'] = primaryBg(
    seed.h, brandSat, hexToHsl(c['color.action.primary.background']).l + (dark ? 7 : -7),
  );
  c['color.action.primary.backgroundPressed'] = primaryBg(
    seed.h, brandSat, hexToHsl(c['color.action.primary.background']).l + (dark ? 14 : -14),
  );
  c['color.action.primary.text'] = onPrimary;
  // onColor/foco invertido/seleção: mesmo papel do texto sobre ação —
  // branco no claro, tinta escura no escuro (nunca presumir branco).
  c['color.text.onColor'] = onPrimary;
  c['color.focus.inverse'] = onPrimary;
  c['color.border.selected'] = c['color.action.primary.background'];

  // secundário/ghost/bordas/foco/desabilitado
  c['color.action.secondary.background'] = hslToHex(seed.h, tintSat, dark ? 16 : 92);
  c['color.action.secondary.backgroundHover'] = hslToHex(seed.h, tintSat, dark ? 20 : 88);
  c['color.action.secondary.backgroundPressed'] = hslToHex(seed.h, tintSat, dark ? 24 : 84);
  c['color.action.ghost.backgroundHover'] = c['color.action.secondary.background'];
  c['color.action.ghost.backgroundPressed'] = c['color.action.secondary.backgroundHover'];
  c['color.action.secondary.text'] = solveLightness({
    h: seed.h, s: textSat, preferred: dark ? 90 : 16, direction: dir,
    against: [
      { hex: c['color.action.secondary.background'], minimum: textMin },
      { hex: c['color.action.secondary.backgroundPressed'], minimum: textMin },
    ],
  });
  c['color.action.secondary.border'] = solveLightness({
    h: seed.h, s: Math.min(seed.s, 45), preferred: dark ? 62 : 44, direction: dir,
    against: [{ hex: c['color.surface.default'], minimum: uiMin }],
  });
  c['color.action.ghost.text'] = solveLightness({
    h: seed.h, s: brandSat, preferred: seed.l, direction: dir,
    against: [
      { hex: c['color.surface.default'], minimum: textMin },
      { hex: c['color.action.ghost.backgroundPressed'], minimum: textMin },
    ],
  });
  c['color.focus.ring'] = solveLightness({
    h: seed.h, s: brandSat, preferred: seed.l, direction: dir,
    against: [{ hex: c['color.surface.default'], minimum: uiMin }],
  });
  c['color.border.default'] = hslToHex(seed.h, tintSat, dark ? 26 : 80);
  c['color.border.strong'] = solveLightness({
    h: seed.h, s: Math.min(seed.s, 45), preferred: dark ? 64 : 42, direction: dir,
    against: [
      { hex: c['color.surface.default'], minimum: uiMin },
      { hex: c['color.surface.raised'], minimum: uiMin },
    ],
  });
  c['color.disabled.background'] = hslToHex(seed.h, tintSat, dark ? 15 : 91);
  c['color.disabled.text'] = solveLightness({
    h: seed.h, s: textSat, preferred: dark ? 66 : 42, direction: dir,
    against: [{ hex: c['color.surface.default'], minimum: uiMin }],
  });

  // perigo e feedback: matizes semânticos fixos, mesmo solver
  c['color.action.danger.background'] = primaryBg(FEEDBACK_HUES.error, 72, dark ? 62 : 42);
  c['color.action.danger.backgroundHover'] = primaryBg(
    FEEDBACK_HUES.error, 72, hexToHsl(c['color.action.danger.background']).l + (dark ? 7 : -7),
  );
  c['color.action.danger.backgroundPressed'] = primaryBg(
    FEEDBACK_HUES.error, 72, hexToHsl(c['color.action.danger.background']).l + (dark ? 14 : -14),
  );
  c['color.action.danger.text'] = onPrimary;
  for (const [role, hue] of Object.entries(FEEDBACK_HUES)) {
    c[`color.feedback.${role}.background`] = hslToHex(hue, 70, dark ? 13 : 95);
    c[`color.feedback.${role}.text`] = solveLightness({
      h: hue, s: 72, preferred: dark ? 78 : 30, direction: dir,
      against: [
        { hex: c[`color.feedback.${role}.background`], minimum: textMin },
        { hex: c['color.surface.default'], minimum: textMin },
      ],
    });
    c[`color.feedback.${role}.border`] = solveLightness({
      h: hue, s: 68, preferred: dark ? 66 : 40, direction: dir,
      against: [
        { hex: c['color.surface.default'], minimum: uiMin },
        { hex: c['color.surface.raised'], minimum: uiMin },
        // borda de feedback também é preenchimento forte: onColor legível nela
        { hex: onPrimary, minimum: textMin },
      ],
    });
  }
  // categorias de gráfico: matizes fixos espaçados, solver contra a superfície
  const CHART_HUES = [217, 24, 174, 300, 145, 262, 38, 4];
  CHART_HUES.forEach((hue, i) => {
    c[`color.chart.category.0${i + 1}`] = solveLightness({
      h: hue, s: 70, preferred: dark ? 68 : 42, direction: dir,
      against: [{ hex: c['color.surface.default'], minimum: uiMin }],
    });
  });
  // identidade do Avatar sem foto: mesmos matizes, fundo escuro o bastante
  // para iniciais brancas em qualquer modo (cor da pessoa não muda no tema)
  c['color.identity.text'] = '#FFFFFF';
  CHART_HUES.forEach((hue, i) => {
    c[`color.identity.0${i + 1}`] = solveLightness({
      h: hue, s: 72, preferred: 32, direction: 'darker',
      against: [{ hex: '#FFFFFF', minimum: textMin }],
    });
  });
  return c;
}

const dtcgColor = (hex) => {
  const n = Number.parseInt(hex.slice(1), 16);
  return {
    $value: {
      colorSpace: 'srgb',
      components: [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255],
      hex,
    },
    $type: 'color',
  };
};

/** Documento DTCG 2025.10 completo da marca gerada (claro ou escuro). */
export function generateBrandDoc(seedHex, { id, name, mode = 'light', target = 'AA' }) {
  const colors = generatePalette(seedHex, { mode, target });
  const doc = {
    $description: `${name} — marca de demonstração gerada por contraste por construção a partir da semente ${seedHex.toUpperCase()} (alvo ${target}, modo ${mode === 'dark' ? 'escuro' : 'claro'}). Gerado por packages/tokens/scripts/generate-palette.mjs; não editar à mão.`,
    $extensions: {
      'com.cerne': {
        id, name, kind: 'demo', status: 'generated-demo',
        description: `Gerada da semente ${seedHex.toUpperCase()} com contraste ${target} garantido por construção.`,
        seed: seedHex.toUpperCase(), target, mode, layer: 'semantic-brand', dtcg: '2025.10',
      },
    },
  };
  for (const [tokenPath, hex] of Object.entries(colors)) {
    const parts = tokenPath.split('.');
    let node = doc;
    for (const part of parts.slice(0, -1)) node = node[part] ??= {};
    node[parts.at(-1)] = dtcgColor(hex);
  }
  doc.radius = {
    control: { $value: { value: 10, unit: 'px' }, $type: 'dimension' },
    surface: { $value: { value: 16, unit: 'px' }, $type: 'dimension' },
    pill: { $value: { value: 999, unit: 'px' }, $type: 'dimension' },
    screenFallback: { $value: { value: 40, unit: 'px' }, $type: 'dimension' },
  };
  return doc;
}

// ---------- CLI ----------

async function main(argv) {
  const arg = (flag, fallback) => {
    const i = argv.indexOf(flag);
    return i >= 0 ? argv[i + 1] : fallback;
  };
  const seed = arg('--seed');
  if (!seed) throw new Error('uso: generate-palette.mjs --seed #RRGGBB [--id demo-gerada] [--name "Demo Gerada"] [--target AA|AAA] [--out pasta]');
  const id = arg('--id', 'demo-gerada');
  const name = arg('--name', 'Demo Gerada');
  const target = arg('--target', 'AA').toUpperCase();
  const out = arg('--out', 'examples/paleta-gerada');
  await mkdir(out, { recursive: true });
  for (const mode of ['light', 'dark']) {
    const doc = generateBrandDoc(seed, { id, name, mode, target });
    const file = path.join(out, `${id}${mode === 'dark' ? '.dark' : ''}.tokens.json`);
    await writeFile(file, `${JSON.stringify(doc, null, 2)}\n`);
    console.log(`gerado: ${file} (semente ${seed.toUpperCase()}, ${target}, ${mode})`);
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main(process.argv.slice(2)).catch((error) => { console.error(error.message); process.exit(1); });
}
