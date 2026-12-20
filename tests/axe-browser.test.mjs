// Axe em navegador real (Chromium via playwright-core): cobre color-contrast
// e target-size, que o jsdom não mede (tests/axe.test.mjs).
//   npm run test:axe:browser
// Fora do CI principal pelo mesmo motivo do visual: download do navegador.
// Baselines não existem aqui: violação é falha, incompleto é registrado.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'apps/docs/dist');
const ROUTES = [
  ['home', '/'], ['tokens', '/tokens/'], ['fundamentos', '/fundamentos/'],
  ['componentes', '/componentes/'], ['button', '/componentes/button/'],
  ['dialog', '/componentes/dialog/'], ['menu', '/componentes/menu/'],
  ['tabs', '/componentes/tabs/'], ['table', '/componentes/table/'],
  ['padroes', '/padroes/'], ['escrita', '/escrita/'],
  ['governanca', '/governanca/'], ['agentes', '/agentes/'],
];
const MODES = ['light', 'dark', 'contrast'];
const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.png': 'image/png' };

let server, base, browser, page, axeSource;

async function chromiumPath() {
  if (process.env.CERNE_CHROMIUM) return process.env.CERNE_CHROMIUM;
  const cache = join(process.env.HOME, '.cache/ms-playwright');
  if (!existsSync(cache)) return undefined;
  for (const dir of await readdir(cache)) {
    for (const rel of ['chrome-headless-shell-linux64/chrome-headless-shell', 'chrome-linux/chrome', 'chrome-linux/headless_shell']) {
      const p = join(cache, dir, rel);
      if (existsSync(p)) return p;
    }
  }
  return undefined;
}

before(async () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'rode npm run build:docs antes (npm run test:axe:browser já faz)');
  axeSource = await readFile(join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');
  server = createServer(async (req, res) => {
    let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (path.endsWith('/')) path += 'index.html';
    try {
      const body = await readFile(join(dist, path));
      res.writeHead(200, { 'content-type': MIME[extname(path)] || 'application/octet-stream' });
      res.end(body);
    } catch { res.writeHead(404); res.end('404'); }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  base = `http://127.0.0.1:${server.address().port}`;
  const { chromium } = await import('playwright-core');
  const executablePath = await chromiumPath();
  browser = await chromium.launch(executablePath ? { executablePath } : {});
  page = await browser.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: 'reduce' });
});

after(async () => { await browser?.close(); server?.close(); });

for (const [name, route] of ROUTES) {
  for (const mode of MODES) {
    test(`axe navegador ${name} ${mode}: sem violações (contraste e alvo incluídos)`, async () => {
      const res = await page.goto(base + route, { waitUntil: 'networkidle' });
      assert.equal(res.status(), 200, `${route} respondeu ${res.status()}`);
      await page.evaluate((m) => {
        document.documentElement.dataset.mode = m;
        document.documentElement.dataset.brand = 'cerne';
      }, mode);
      await page.addStyleTag({ content: '*{animation:none!important;transition:none!important}' });
      await page.evaluate(() => document.fonts.ready);
      await page.addScriptTag({ content: axeSource });
      const result = await page.evaluate(async () => {
        const r = await window.axe.run(document, {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] },
        });
        return {
          violations: r.violations.map((v) => ({
            id: v.id, impact: v.impact,
            nodes: v.nodes.slice(0, 4).map((n) => ({ target: n.target.join(' '), summary: n.failureSummary })),
            count: v.nodes.length,
          })),
          incomplete: r.incomplete.map((v) => `${v.id}(${v.nodes.length})`),
        };
      });
      if (result.incomplete.length) console.log(`  incompleto ${name}/${mode}: ${result.incomplete.join(', ')}`);
      assert.deepEqual(result.violations, [],
        `${name}/${mode}: ${JSON.stringify(result.violations, null, 1)}`);
    });
  }
}
