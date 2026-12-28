// Paleta por construção + playground + faça/não-faça visual (19/12/2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  flattenTokens, validateBrand, CONTRAST_PAIRS, contrastRatio, loadTokenDocs,
  oklchLightness, validatePrimitiveRamps, RAMP_MIN_STEP,
} from '../packages/tokens/scripts/build.mjs';
import {
  generatePalette, generateBrandDoc, solveLightness, hexToHsl,
} from '../packages/tokens/scripts/generate-palette.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(path.join(root, p), 'utf8');
const readJson = (p) => JSON.parse(read(p));

// Sementes difíceis: amarelo puro, branco, preto, cinza, verde neon,
// vermelho saturado, azul, magenta e um tom pastel quase branco.
const SEEDS = ['#FFD400', '#FFFFFF', '#000000', '#808080', '#00FF41', '#FF0000', '#0044FF', '#FF00AA', '#F5EFE0', '#7A2E1D'];

test('paleta gerada: todo par declarado nasce passando, AA e AAA, claro e escuro', () => {
  for (const seed of SEEDS) {
    for (const target of ['AA', 'AAA']) {
      for (const mode of ['light', 'dark']) {
        const colors = generatePalette(seed, { mode, target });
        for (const [fg, bg, minimum, label] of CONTRAST_PAIRS) {
          const required = target === 'AAA' ? (minimum >= 4.5 ? 7 : 4.5) : minimum;
          const ratio = contrastRatio(colors[fg], colors[bg]);
          assert.ok(ratio >= required,
            `${seed} ${target} ${mode}: ${label} ${colors[fg]} sobre ${colors[bg]} = ${ratio.toFixed(2)} < ${required}`);
        }
      }
    }
  }
});

test('solver: impossível lança erro em vez de devolver cor reprovada', () => {
  // cinza médio não atinge 21:1 contra branco nem contra preto na direção errada
  assert.throws(() => solveLightness({
    h: 0, s: 0, preferred: 50, direction: 'lighter',
    against: [{ hex: '#FFFFFF', minimum: 21 }],
  }), /PALETTE_UNSOLVABLE/);
  assert.throws(() => hexToHsl('amarelo'), /PALETTE_SEED/);
});

test('marca demo gerada (examples/paleta-gerada) passa no gate do build', async () => {
  const docs = await loadTokenDocs();
  const prim = flattenTokens(docs.primitive);
  const found = flattenTokens(docs.foundation);
  const comp = flattenTokens(docs.component);
  const light = readJson('examples/paleta-gerada/demo-gerada.tokens.json');
  const dark = readJson('examples/paleta-gerada/demo-gerada.dark.tokens.json');
  assert.equal(light.$extensions['com.cerne'].seed, '#FFD400');
  assert.equal(light.$extensions['com.cerne'].target, 'AAA');
  for (const mode of ['light', 'dark']) {
    const result = validateBrand(light, prim, comp, {
      foundationTokens: found, darkOverrides: mode === 'dark' ? dark : null, mode,
    });
    assert.deepEqual(result.errors, [], `${mode}: ${result.errors.join('; ')}`);
  }
  // regenerar da semente reproduz os arquivos versionados (sem drift manual)
  const regenerated = generateBrandDoc('#FFD400', { id: 'demo-gerada', name: 'Demo Gerada', mode: 'light', target: 'AAA' });
  assert.deepEqual(regenerated, light);
});

// Rampas por luminosidade percebida (rotina 28/12/2026): degrau vizinho a
// menos de 3 pontos OKLCH é redundante; o contraste continua mandando.
test('rampas primitivas: degraus vizinhos distam ao menos 3 pontos OKLCH', async () => {
  assert.equal(Math.round(oklchLightness('#FFFFFF')), 100);
  assert.equal(Math.round(oklchLightness('#000000')), 0);
  const docs = await loadTokenDocs();
  assert.deepEqual(validatePrimitiveRamps(flattenTokens(docs.primitive)), []);
});

test('rampas primitivas: degrau redundante é recusado, série de gráfico não é rampa', () => {
  const prim = (entries) => new Map(entries.map(([p, hex]) => [p, { $value: { hex } }]));
  const redundante = validatePrimitiveRamps(prim([
    ['color.warm.200', '#E3D8C4'], ['color.warm.300', '#DDD3C2'],
  ]));
  assert.equal(redundante.length, 1);
  assert.match(redundante[0], /\[RAMP_STEP\].*color\.warm\.200.*color\.warm\.300/);
  // categorias de gráfico distinguem por matiz: luminosidade próxima é ok
  assert.deepEqual(validatePrimitiveRamps(prim([
    ['color.chartLight.01', '#1D4ED8'], ['color.chartLight.02', '#EA580C'],
  ])), []);
  assert.equal(RAMP_MIN_STEP, 3);
});

test('playground: página gerada com 4 componentes, preview e código', () => {
  const html = read('apps/docs/dist/playground/index.html');
  for (const term of ['Playground de props', 'pg-component', 'pg-preview', 'pg-code',
    'value="button"', 'value="badge"', 'value="input"', 'value="card"', 'Copiar HTML']) {
    assert.ok(html.includes(term), `playground sem: ${term}`);
  }
  assert.ok(html.includes('/playground/'), 'nav sem link para o playground');
});

test('faça/não-faça visual em todas as páginas, gerado dos dados', () => {
  const slugs = readdirSync(path.join(root, 'apps/docs/src/content/componentes'))
    .filter((f) => f.endsWith('.md')).map((f) => f.replace(/\.md$/, ''));
  assert.ok(slugs.length >= 39, `esperava ao menos 39 páginas, há ${slugs.length}`);
  for (const slug of slugs) {
    const html = read(`apps/docs/dist/componentes/${slug}/index.html`);
    assert.ok(html.includes('do-dont__side--do'), `${slug}: lado Faça ausente`);
    assert.ok(html.includes('do-dont__side--dont'), `${slug}: lado Não faça ausente`);
    assert.ok(/<strong[^>]*>Faça<\/strong>/.test(html), `${slug}: legenda Faça ausente`);
    assert.ok(/<strong[^>]*>Não faça<\/strong>/.test(html), `${slug}: legenda Não faça ausente`);
  }
});
