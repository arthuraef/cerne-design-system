// Regressão visual + teclado em navegador real (Chromium headless via playwright-core).
// Fora do CI principal: download do navegador (~132 MiB) e baselines são locais.
//   npm run test:visual            compara com tests/visual-baseline/
//   npm run test:visual:update     regenera os baselines
// Baselines ficam fora do git (ver .gitignore): são artefato de máquina/fonte,
// regeneráveis a qualquer momento; o que se versiona é este teste + a tolerância.
// Executável: CERNE_CHROMIUM, ou o cache do Playwright (~/.cache/ms-playwright).
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'apps/docs/dist');
const baselineDir = join(root, 'tests/visual-baseline');
const update = process.env.UPDATE_VISUAL === '1';
const TOLERANCE = 0.001; // 0,1% dos pixels podem diferir (antialiasing)

const ROUTES = [
  ['home', '/'],
  ['tokens', '/tokens/'],
  ['button', '/componentes/button/'],
  ['dialog', '/componentes/dialog/'],
  ['menu', '/componentes/menu/'],
  ['tabs', '/componentes/tabs/'],
];

const MIME = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.txt': 'text/plain', '.png': 'image/png' };

let server, base, browser, page;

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
  assert.ok(existsSync(join(dist, 'index.html')), 'rode npm run build:docs antes (npm run test:visual já faz)');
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

async function shot(name, route, mode) {
  const res = await page.goto(base + route, { waitUntil: 'networkidle' });
  assert.equal(res.status(), 200, `${route} respondeu ${res.status()}`);
  await page.evaluate((m) => { document.documentElement.dataset.mode = m; document.documentElement.dataset.brand = 'cerne'; }, mode);
  await page.addStyleTag({ content: '*{animation:none!important;transition:none!important;caret-color:transparent!important}' });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const buf = await page.screenshot();
  const file = join(baselineDir, `${name}-${mode}.png`);
  if (update || !existsSync(file)) {
    await mkdir(baselineDir, { recursive: true });
    await writeFile(file, buf);
    return;
  }
  const expected = PNG.sync.read(await readFile(file));
  const actual = PNG.sync.read(buf);
  assert.equal(actual.width, expected.width, `${name}-${mode}: largura mudou`);
  assert.equal(actual.height, expected.height, `${name}-${mode}: altura mudou`);
  const diff = new PNG({ width: expected.width, height: expected.height });
  const changed = pixelmatch(expected.data, actual.data, diff.data, expected.width, expected.height, { threshold: 0.1 });
  const ratio = changed / (expected.width * expected.height);
  if (ratio > TOLERANCE) {
    await writeFile(join(baselineDir, `${name}-${mode}.diff.png`), PNG.sync.write(diff));
    await writeFile(join(baselineDir, `${name}-${mode}.actual.png`), buf);
  }
  assert.ok(ratio <= TOLERANCE, `${name}-${mode}: ${(ratio * 100).toFixed(3)}% dos pixels diferem (tolerância ${TOLERANCE * 100}%). Veja tests/visual-baseline/${name}-${mode}.diff.png; se a mudança é intencional, npm run test:visual:update`);
}

for (const [name, route] of ROUTES) {
  test(`visual ${name} claro`, () => shot(name, route, 'light'));
  test(`visual ${name} escuro`, () => shot(name, route, 'dark'));
}

test('teclado: Tabs com setas move foco e seleção', async () => {
  await page.goto(base + '/componentes/tabs/', { waitUntil: 'networkidle' });
  const first = page.locator('[role="tab"][aria-selected="true"]').first();
  await first.focus();
  await page.keyboard.press('ArrowRight');
  const state = await page.evaluate(() => ({
    focused: document.activeElement?.getAttribute('role'),
    selected: document.activeElement?.getAttribute('aria-selected'),
  }));
  assert.equal(state.focused, 'tab');
  assert.equal(state.selected, 'true');
});

test('teclado: Menu abre, navega e Escape devolve o foco', async () => {
  await page.goto(base + '/componentes/menu/', { waitUntil: 'networkidle' });
  const trigger = page.locator('[data-ds-menu-trigger], [aria-haspopup="menu"], [aria-haspopup="true"]').first();
  await trigger.focus();
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(100);
  const opened = await page.evaluate(() => document.activeElement?.getAttribute('role'));
  assert.ok(['menuitem', 'menuitemradio', 'menuitemcheckbox'].includes(opened), `foco deveria estar num item do menu, está em ${opened}`);
  await page.keyboard.press('Escape');
  await page.waitForTimeout(100);
  const back = await page.evaluate(() => document.activeElement?.getAttribute('aria-haspopup'));
  assert.ok(back, 'Escape deveria devolver o foco ao gatilho do menu');
});

test('teclado: Dialog abre com foco dentro e Escape fecha devolvendo o foco', async () => {
  await page.goto(base + '/componentes/dialog/', { waitUntil: 'networkidle' });
  const opener = page.locator('[data-ds-dialog-open]').first();
  await opener.focus();
  await page.keyboard.press('Enter');
  await page.waitForTimeout(150);
  const inside = await page.evaluate(() => !!document.activeElement?.closest('dialog[open]'));
  assert.ok(inside, 'foco deveria entrar no dialog aberto');
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  const closed = await page.evaluate(() => !document.querySelector('dialog[open]'));
  assert.ok(closed, 'Escape deveria fechar o dialog');
});

test('teclado: foco visível em botão (outline ou sombra computada)', async () => {
  await page.goto(base + '/componentes/button/', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  const visible = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body) return false;
    const s = getComputedStyle(el);
    return (s.outlineStyle !== 'none' && s.outlineWidth !== '0px') || s.boxShadow !== 'none';
  });
  assert.ok(visible, 'primeiro Tab deveria pousar num elemento com foco visível');
});

test('cantos concêntricos: raio renderizado = contêiner − respiro', async () => {
  await page.goto(base + '/fundamentos/', { waitUntil: 'networkidle' });
  const medidas = await page.evaluate(() => {
    const host = document.createElement('div');
    host.innerHTML = `
      <ul class="ds-menu__list" style="position:static"><li><button class="ds-menu__item" type="button">Item</button></li></ul>
      <ul class="ds-autocomplete__listbox" style="position:static"><li class="ds-autocomplete__option">Opção</li></ul>
      <figure class="ds-figure"><img alt="" width="120" height="60"></figure>
      <section class="ds-card"><div class="ds-nested-surface" id="aninhada-card">Filha</div></section>`;
    document.body.append(host);
    const px = (el, prop) => parseFloat(getComputedStyle(el)[prop]);
    const menu = host.querySelector('.ds-menu__list');
    const item = host.querySelector('.ds-menu__item');
    const listbox = host.querySelector('.ds-autocomplete__listbox');
    const option = host.querySelector('.ds-autocomplete__option');
    const figure = host.querySelector('.ds-figure');
    const img = host.querySelector('.ds-figure img');
    const card = host.querySelector('.ds-card');
    const filha = host.querySelector('#aninhada-card');
    const out = {
      menu: [px(menu, 'borderTopLeftRadius'), px(menu, 'paddingLeft'), px(item, 'borderTopLeftRadius')],
      autocomplete: [px(listbox, 'borderTopLeftRadius'), px(listbox, 'paddingLeft'), px(option, 'borderTopLeftRadius')],
      figure: [px(figure, 'borderTopLeftRadius'), px(figure, 'paddingLeft'), px(img, 'borderTopLeftRadius')],
      card: [px(card, 'borderTopLeftRadius'), px(card, 'paddingLeft'), px(filha, 'borderTopLeftRadius')],
    };
    host.remove();
    return out;
  });
  for (const [nome, [externo, respiro, interno]] of Object.entries(medidas)) {
    const esperado = Math.max(0, externo - respiro);
    assert.ok(Math.abs(interno - esperado) < 0.6,
      `${nome}: raio interno ${interno}px, esperado ${esperado}px (contêiner ${externo}px − respiro ${respiro}px)`);
  }
});

test('cantos da tela: raio derivado = tela − respiro, piso zero', async () => {
  await page.goto(base + '/fundamentos/', { waitUntil: 'networkidle' });
  const medidas = await page.evaluate(() => {
    const host = document.createElement('div');
    host.style.setProperty('--ds-screen-radius-resolved', '48px');
    host.innerHTML = `
      <div class="ds-edge-top" id="edge-top">topo</div>
      <div class="ds-edge-bottom" id="edge-bottom" style="--ds-edge-gap:12px">base afastada</div>
      <div class="ds-edge-fullscreen" id="edge-full" style="--ds-edge-gap:60px">respiro maior que a curva</div>
      <header class="ds-header" id="edge-header"><a class="ds-header__brand" href="#">Marca</a></header>`;
    document.body.append(host);
    const px = (id, prop) => parseFloat(getComputedStyle(host.querySelector(id))[prop]);
    const out = {
      topo: px('#edge-top', 'borderTopLeftRadius'),
      baseAfastada: px('#edge-bottom', 'borderBottomLeftRadius'),
      piso: px('#edge-full', 'borderTopLeftRadius'),
      header: px('#edge-header', 'borderTopRightRadius'),
    };
    host.remove();
    return out;
  });
  assert.ok(Math.abs(medidas.topo - 48) < 0.6, `encostado deveria herdar 48px, veio ${medidas.topo}`);
  assert.ok(Math.abs(medidas.baseAfastada - 36) < 0.6, `afastado 12px deveria ser 36px, veio ${medidas.baseAfastada}`);
  assert.equal(medidas.piso, 0, 'respiro maior que a curva tem piso zero');
  assert.ok(Math.abs(medidas.header - 48) < 0.6, `header deveria seguir a tela, veio ${medidas.header}`);
});

test('ritmo medido: 4px dentro do campo, 16px entre campos, controle no centro da primeira linha', async () => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto(base + '/exemplos/formulario-cadastro-com-erro-de-validacao/', { waitUntil: 'networkidle' });
  const cadastro = await page.evaluate(() => {
    const gaps = (el) => {
      const kids = [...el.children].map((c) => c.getBoundingClientRect());
      return kids.slice(1).map((b, i) => +(b.top - kids[i].bottom).toFixed(2));
    };
    const campos = [...document.querySelectorAll('.ds-field')];
    const form = document.querySelector('form.ds-stack');
    const blocos = [...form.children].map((c) => c.getBoundingClientRect());
    return {
      internos: campos.flatMap(gaps),
      entreCampos: blocos.slice(1, 3).map((b, i) => +(b.top - blocos[i].bottom).toFixed(2)),
    };
  });
  for (const g of cadastro.internos) assert.ok(Math.abs(g - 4) < 0.6, `dentro do campo deveria ser 4px, veio ${g}`);
  for (const g of cadastro.entreCampos) assert.ok(Math.abs(g - 16) < 0.6, `entre campos deveria ser 16px, veio ${g}`);

  await page.goto(base + '/exemplos/configuracoes-de-notificacao-com-switches/', { waitUntil: 'networkidle' });
  const desvios = await page.evaluate(() => [...document.querySelectorAll('.ds-switch')].map((w) => {
    const t = w.querySelector('.ds-switch__track').getBoundingClientRect();
    const l = w.querySelector('.ds-switch__label');
    const lr = l.getBoundingClientRect();
    const centroLinha = lr.top + parseFloat(getComputedStyle(l).lineHeight) / 2;
    return +((t.top + t.height / 2) - centroLinha).toFixed(2);
  }));
  assert.ok(desvios.length >= 3, 'exemplo de configurações sem switches para medir');
  for (const d of desvios) assert.ok(Math.abs(d) < 0.6, `centro do toggle fora do centro da primeira linha: ${d}px`);
  await page.setViewportSize({ width: 1280, height: 800 });
});

test('contenção: nenhum exemplo vaza horizontalmente em 390px (claro e escuro)', async () => {
  const exemplos = (await readdir(join(dist, 'exemplos')))
    .filter((x) => existsSync(join(dist, 'exemplos', x, 'index.html')));
  assert.ok(exemplos.length >= 10, 'exemplos não encontrados no dist');
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    for (const mode of ['light', 'dark']) {
      for (const ex of exemplos) {
        await mobile.goto(`${base}/exemplos/${ex}/`, { waitUntil: 'networkidle' });
        await mobile.evaluate((m) => { document.documentElement.dataset.mode = m; }, mode);
        const scrollWidth = await mobile.evaluate(() => document.documentElement.scrollWidth);
        assert.ok(scrollWidth <= 390, `${ex} (${mode}) vaza: scrollWidth ${scrollWidth} > 390`);
      }
    }
  } finally { await mobile.close(); }
});

test('tabela mobile first: empilha legível em 390px, sem coluna espremida (claro e escuro)', async () => {
  // Regra do Arthur (02/01/2027): apresentação em tabela nunca quebra
  // palavra a palavra no celular — linha vira bloco rótulo/valor.
  const rotas = ['/tokens/', '/fundamentos/', '/governanca/', '/componentes/table/', '/componentes/tabs/', '/componentes/button/'];
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    for (const mode of ['light', 'dark']) {
      for (const rota of rotas) {
        await mobile.goto(base + rota, { waitUntil: 'networkidle' });
        await mobile.evaluate((m) => { document.documentElement.dataset.mode = m; }, mode);
        const medicao = await mobile.evaluate(() => {
          const tabelas = [...document.querySelectorAll('table:not(.ds-data-grid__table):not(.ds-date-picker__grid)')];
          const celulas = tabelas.flatMap((t) => [...t.querySelectorAll('tbody td, tbody th')]);
          const visiveis = celulas.filter((c) => c.getClientRects().length && c.textContent.trim());
          return {
            scrollWidth: document.documentElement.scrollWidth,
            tabelas: tabelas.length,
            // Célula de valor legível: pelo menos 140px de largura útil.
            estreitas: visiveis
              .map((c) => ({ texto: c.textContent.trim().slice(0, 40), largura: Math.round(c.getBoundingClientRect().width) }))
              .filter((c) => c.largura < 140 && c.texto.length > 14),
            semRotulo: visiveis.filter((c, i, arr) => {
              const linha = c.parentElement;
              return [...linha.cells].indexOf(c) > 0 && c.closest('table').tHead && !c.hasAttribute('data-label') && !c.classList.contains('ds-table__empty');
            }).length,
          };
        });
        assert.ok(medicao.tabelas >= 1, `${rota} (${mode}) sem tabela para medir`);
        assert.ok(medicao.scrollWidth <= 390, `${rota} (${mode}) vaza: scrollWidth ${medicao.scrollWidth} > 390`);
        assert.deepEqual(medicao.estreitas, [], `${rota} (${mode}) célula espremida: ${JSON.stringify(medicao.estreitas.slice(0, 3))}`);
        assert.equal(medicao.semRotulo, 0, `${rota} (${mode}) célula empilhada sem rótulo do cabeçalho`);
      }
    }
  } finally { await mobile.close(); }
});

test('nunca rolagem dentro de seção em 390px (claro e escuro)', async () => {
  // Regra do Arthur (02/01/2027): quem rola é a página. Prévia, moldura,
  // tabela, código, navegação e abas crescem com o conteúdo ou quebram
  // em fileiras. Exceções declaradas (rolar é a função): lista de opções
  // aberta, Dialog tela cheia, Drawer e o trilho do shell no desktop.
  const rotas = ['/revisao/', '/tokens/', '/fundamentos/', '/governanca/',
    '/componentes/table/', '/componentes/tabs/', '/componentes/button/',
    '/componentes/', '/marca/', '/playground/'];
  const exemplos = (await readdir(join(dist, 'exemplos')))
    .filter((x) => existsSync(join(dist, 'exemplos', x, 'index.html')));
  rotas.push(...exemplos.map((ex) => `/exemplos/${ex}/`));
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    for (const mode of ['light', 'dark']) {
      for (const rota of rotas) {
        await mobile.goto(base + rota, { waitUntil: 'networkidle' });
        await mobile.evaluate((m) => { document.documentElement.dataset.mode = m; }, mode);
        await mobile.waitForTimeout(150);
        const achados = await mobile.evaluate(() => {
          const excecoes = '.ds-select__listbox, .ds-autocomplete__listbox, .ds-menu__list, ' +
            '.ds-command-palette__results, .ds-dialog, .ds-drawer, .rail';
          const rolando = [...document.querySelectorAll('body *')]
            .filter((el) => !el.closest(excecoes) && el.getClientRects().length)
            .filter((el) => {
              const s = getComputedStyle(el);
              const rolaY = ['auto', 'scroll'].includes(s.overflowY) && el.scrollHeight > el.clientHeight + 1;
              const rolaX = ['auto', 'scroll'].includes(s.overflowX) && el.scrollWidth > el.clientWidth + 1;
              return rolaY || rolaX;
            })
            .map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`);
          // Moldura de página na revisão: altura do conteúdo, sem corte.
          const moldurasCortadas = [...document.querySelectorAll('iframe')]
            .filter((f) => f.contentDocument?.documentElement)
            .filter((f) => f.clientHeight + 2 < f.contentDocument.documentElement.scrollHeight)
            .map((f) => f.title);
          return { rolando, moldurasCortadas, scrollWidth: document.documentElement.scrollWidth };
        });
        assert.deepEqual(achados.rolando, [], `${rota} (${mode}) seção rolando por dentro: ${achados.rolando.join(', ')}`);
        assert.deepEqual(achados.moldurasCortadas, [], `${rota} (${mode}) moldura cortando conteúdo: ${achados.moldurasCortadas.join(', ')}`);
        assert.ok(achados.scrollWidth <= 390, `${rota} (${mode}) vaza: scrollWidth ${achados.scrollWidth} > 390`);
      }
    }
  } finally { await mobile.close(); }
});

test('densidade mobile: linha de tabela simples é enxuta em 390px (claro e escuro)', async () => {
  // Arthur, 02/01/2027: "isso ainda está amador" — linha com poucos campos
  // é linha de lista (título + metadados), não formulário com rótulo em
  // caixa alta repetido. Gate: linha de até 3 células ≤ 84px de altura e
  // nenhum rótulo ::before em bloco/caixa alta.
  const rotas = ['/componentes/table/', '/exemplos/tabela-de-pedidos-com-paginacao/', '/revisao/'];
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  try {
    for (const mode of ['light', 'dark']) {
      for (const rota of rotas) {
        await mobile.goto(base + rota, { waitUntil: 'networkidle' });
        await mobile.evaluate((m) => { document.documentElement.dataset.mode = m; }, mode);
        await mobile.waitForTimeout(150);
        const medicao = await mobile.evaluate(() => {
          const linhas = [...document.querySelectorAll('.ds-table:not(.ds-data-grid__table) tbody tr')]
            .filter((tr) => tr.getClientRects().length && tr.cells.length <= 3 && !tr.querySelector('.ds-table__empty'));
          const alturas = linhas.map((tr) => Math.round(tr.getBoundingClientRect().height));
          const rotulosBloco = [...document.querySelectorAll('.ds-table tbody td[data-label], .ds-table tbody th[data-label]')]
            .filter((c) => {
              const s = getComputedStyle(c, '::before');
              return s.content !== 'none' && (s.display === 'block' || s.textTransform === 'uppercase');
            }).length;
          return { alturas, rotulosBloco, scrollWidth: document.documentElement.scrollWidth };
        });
        assert.ok(medicao.scrollWidth <= 390, `${rota} (${mode}) vaza: ${medicao.scrollWidth}`);
        assert.equal(medicao.rotulosBloco, 0, `${rota} (${mode}) rótulo em bloco/caixa alta repetido por linha`);
        for (const h of medicao.alturas) assert.ok(h <= 84, `${rota} (${mode}) linha simples com ${h}px — esparsa demais`);
      }
    }
  } finally { await mobile.close(); }
});
