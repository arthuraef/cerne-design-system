// Testes das 15 decisões do mantenedor (18/12/2026 21:40 -03).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  flattenTokens, validateDtcgToken, validateBrand, loadTokenDocs,
  BRAND_IDS, LEGACY_BRAND_IDS, CONTRAST_PAIRS, contrastRatio,
} from '../packages/tokens/scripts/build.mjs';
import { loadSources, buildManifest } from '../tools/lib/cerne-core.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(path.join(root, p), 'utf8');
const docs = await loadTokenDocs();

test('DTCG 2025.10 é a fonte canônica (forma estruturada, arquivos .tokens.json)', () => {
  for (const f of ['primitive.tokens.json', 'foundation.tokens.json', 'component.tokens.json',
    ...BRAND_IDS.flatMap((id) => [`brands/${id}.tokens.json`, `brands/${id}.dark.tokens.json`])]) {
    assert.ok(existsSync(path.join(root, 'packages/tokens/src', f)), `arquivo DTCG ausente: ${f}`);
  }
  for (const old of ['primitive.json', 'component.json', 'brands/brand-a.json']) {
    assert.ok(!existsSync(path.join(root, 'packages/tokens/src', old)), `arquivo legado ainda existe: ${old}`);
  }
  const all = [
    ...flattenTokens(docs.primitive), ...flattenTokens(docs.foundation),
    ...BRAND_IDS.flatMap((id) => [...flattenTokens(docs.brands[id].light), ...flattenTokens(docs.brands[id].dark)]),
  ];
  for (const [p, t] of all) assert.deepEqual(validateDtcgToken(p, t), [], p);
  // caminho de falha do gate novo: cor como string legada é rejeitada
  assert.ok(validateDtcgToken('color.x', { $value: '#FFFFFF', $type: 'color' }).length > 0);
  assert.ok(validateDtcgToken('radius.x', { $value: '8px', $type: 'dimension' }).length > 0);
});

test('Style Dictionary gera o CSS e os valores batem com os validados', () => {
  const css = read('packages/tokens/dist/themes.css');
  assert.ok(css.includes('Style Dictionary 5.8.1'));
  const themes = JSON.parse(read('packages/tokens/dist/themes.json'));
  assert.equal(themes.length, 7); // 3 marcas × 2 modos + alto contraste da mãe
  const cerneDark = themes.find((t) => t.id === 'cerne' && t.mode === 'dark');
  assert.ok(css.includes(`--ds-color-surface-default: ${cerneDark.tokens['color.surface.default']}`));
});

test('marcas: Cerne mãe + 2 demos, mapeamento legado documentado', () => {
  const manifest = buildManifest(loadSources());
  assert.deepEqual(manifest.marcas.map((b) => [b.id, b.tipo]),
    [['cerne', 'mother'], ['demo-terracota', 'demo'], ['demo-floresta', 'demo']]);
  assert.deepEqual(manifest.compatibilidadeDeMarcas, LEGACY_BRAND_IDS);
});

test('dark mode oficial: contraste AA nos pares declarados, 3 marcas × 2 modos', () => {
  const sources = loadSources();
  for (const brand of sources.brands) {
    for (const mode of ['light', 'dark']) {
      const { resolved } = brand.modes[mode];
      for (const [fg, bg, min, label] of CONTRAST_PAIRS) {
        assert.ok(contrastRatio(resolved.get(fg), resolved.get(bg)) >= min,
          `${brand.brandId}/${mode}: ${label} abaixo de ${min}:1`);
      }
    }
  }
  // gate: dark com texto igual ao fundo bloqueia
  const broken = structuredClone(docs.brands.cerne.dark);
  broken.color.text.primary = { $value: '{color.night.900}', $type: 'color' };
  const result = validateBrand(docs.brands.cerne.light, flattenTokens(docs.primitive),
    flattenTokens(docs.component),
    { foundationTokens: flattenTokens(docs.foundation), darkOverrides: broken, mode: 'dark' });
  assert.ok(result.errors.some((e) => e.includes('[THEME_CONTRAST]') && e.includes('(dark)')));
});

test('tipografia, ícones e motion são tokens usados de verdade', () => {
  const css = read('packages/tokens/dist/themes.css');
  for (const v of ['--ds-font-family-display: Sora', '--ds-font-family-ui: Gabarito',
    "--ds-font-family-mono: 'Chivo Mono'", '--ds-motion-duration-fast: 120ms',
    '--ds-motion-easing-standard: cubic-bezier(0.2, 0, 0, 1)', '--ds-icon-size-base: 20px',
    '--ds-icon-stroke-width: 1.75']) {
    assert.ok(css.includes(v), `token ausente no CSS: ${v}`);
  }
  const components = read('packages/components/src/cerne.css');
  for (const v of ['var(--ds-font-family-ui)', 'var(--ds-font-family-display)',
    'var(--ds-motion-duration-fast)', 'var(--ds-motion-easing-standard)',
    'var(--ds-icon-size-base)', 'var(--ds-icon-stroke-width)']) {
    assert.ok(components.includes(v), `componente não consome ${v}`);
  }
  assert.ok(components.includes('@media (prefers-reduced-motion: reduce)'));
  for (const f of ['sora-400-700-latin.woff2', 'gabarito-400-700-latin.woff2',
    'chivo-mono-400-500-latin.woff2', 'LICENSE-Sora.txt', 'LICENSE-Gabarito.txt', 'LICENSE-ChivoMono.txt']) {
    assert.ok(existsSync(path.join(root, 'assets/fonts', f)), `fonte/licença ausente: ${f}`);
    if (f.endsWith('.woff2')) assert.ok(existsSync(path.join(root, 'apps/docs/public/fonts', f)), `fonte não servida no docs: ${f}`);
  }
  const icons = readdirSync(path.join(root, 'assets/icons')).filter((f) => f.endsWith('.svg'));
  assert.ok(icons.length >= 8 && icons.includes('x.svg') && icons.includes('check.svg'));
  assert.ok(read('assets/icons/x.svg').includes('ISC'), 'atribuição Lucide ausente');
});

test('identidade: símbolo SVG monocromático, favicon e apresentação', () => {
  const symbol = read('assets/brand/cerne-symbol.svg');
  assert.ok(symbol.includes('currentColor') && symbol.includes('núcleo vivo da madeira'));
  assert.ok(!/#[0-9a-f]{6}/i.test(symbol), 'símbolo deveria ser monocromático');
  assert.equal(read('apps/docs/public/favicon.svg'), symbol);
  assert.ok(existsSync(path.join(root, 'assets/brand/cerne-marca-apresentacao.png')));
  assert.ok(existsSync(path.join(root, 'assets/brand/cerne-marca-apresentacao.svg')));
});

test('publicação pronta sem publicar: MIT, 0.1.0, workflow, changelog, README EN', () => {
  assert.ok(read('LICENSE').startsWith('MIT License'));
  assert.ok(read('LICENSE').includes('Arthur Adolpho Elias Ferreira'));
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.version, '0.1.0');
  assert.equal(pkg.license, 'MIT');
  assert.equal(pkg.devDependencies['style-dictionary'], '5.8.1');
  assert.ok(existsSync(path.join(root, '.github/workflows/ci.yml')));
  assert.ok(read('CHANGELOG.md').includes('[0.1.0]'));
  assert.ok(read('README.en.md').includes('MIT'));
  const manifest = buildManifest(loadSources());
  assert.equal(manifest.publicado, false, 'nada pode se declarar publicado');
  assert.equal(manifest.versao, '0.1.0');
});
