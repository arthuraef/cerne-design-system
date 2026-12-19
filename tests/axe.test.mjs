// Acessibilidade automatizada: axe-core em jsdom sobre o HTML gerado do
// site de docs + comportamento de teclado dos componentes interativos.
//
// Limitação honesta: jsdom não tem layout nem pintura, então regras que
// dependem de renderização (color-contrast, target-size) voltam como
// "incomplete", não como violação — contraste continua garantido pelos
// pares declarados validados no build de tokens. Isto NÃO é conformidade
// WCAG global nem substitui revisão manual com tecnologia assistiva.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';
import axe from 'axe-core';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'apps/docs/dist');

const PAGES = [
  ['home', 'index.html'],
  ['tokens', 'tokens/index.html'],
  ['verbete Button', 'componentes/button/index.html'],
  ['verbete Tabs', 'componentes/tabs/index.html'],
  ['verbete Menu', 'componentes/menu/index.html'],
  ['padrões', 'padroes/index.html'],
  ['escrita', 'escrita/index.html'],
];

function loadPage(rel, { runCerneJs = false } = {}) {
  const file = path.join(dist, rel);
  assert.ok(existsSync(file), `dist ausente: ${rel} — rode npm run build:docs antes`);
  const virtualConsole = new VirtualConsole(); // silencia "canvas not implemented"
  const dom = new JSDOM(readFileSync(file, 'utf8'), {
    url: 'http://localhost/',
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    virtualConsole,
  });
  if (runCerneJs) {
    // cerne.js é ESM; no jsdom ele roda como script clássico sem o export.
    const src = readFileSync(path.join(root, 'packages/components/src/cerne.js'), 'utf8')
      .replace(/^export /m, '');
    dom.window.eval(src);
  }
  return dom;
}

for (const [label, rel] of PAGES) {
  test(`axe sem violações: ${label}`, async () => {
    const dom = loadPage(rel);
    dom.window.eval(axe.source);
    const result = await dom.window.axe.run(dom.window.document, {
      resultTypes: ['violations'],
    });
    const summary = result.violations
      .map((v) => `${v.id} (${v.nodes.length}): ${v.nodes[0]?.target.join(' ')}`)
      .join('\n');
    assert.equal(result.violations.length, 0, `violações axe em ${label}:\n${summary}`);
  });

  test(`teclado: sem tabindex positivo e com skip link (${label})`, () => {
    const dom = loadPage(rel);
    const doc = dom.window.document;
    const positive = [...doc.querySelectorAll('[tabindex]')]
      .filter((el) => Number(el.getAttribute('tabindex')) > 0);
    assert.equal(positive.length, 0, 'tabindex positivo quebra a ordem natural de foco');
    const skip = doc.querySelector('a.ds-skip-link[href="#conteudo"]');
    assert.ok(skip, 'skip link ausente');
    assert.ok(doc.getElementById('conteudo'), 'destino do skip link ausente');
  });
}

function keydown(dom, el, key) {
  el.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }));
}

test('teclado: Tabs navegam com setas, Home e End', () => {
  const dom = loadPage('componentes/tabs/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const tabs = [...doc.querySelectorAll('[role="tab"]')];
  assert.ok(tabs.length >= 2, 'preview de Tabs sem abas');
  tabs[0].focus();
  keydown(dom, tabs[0], 'ArrowRight');
  assert.equal(doc.activeElement, tabs[1]);
  assert.equal(tabs[1].getAttribute('aria-selected'), 'true');
  assert.equal(tabs[1].tabIndex, 0);
  assert.equal(tabs[0].tabIndex, -1);
  keydown(dom, tabs[1], 'End');
  assert.equal(doc.activeElement, tabs[tabs.length - 1]);
  keydown(dom, tabs[tabs.length - 1], 'ArrowRight'); // circula
  assert.equal(doc.activeElement, tabs[0]);
  keydown(dom, tabs[0], 'Home');
  assert.equal(doc.activeElement, tabs[0]);
});

test('teclado: Menu abre com ArrowDown, navega e fecha com Escape devolvendo foco', () => {
  const dom = loadPage('componentes/menu/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const button = doc.querySelector('[data-ds-menu] [aria-haspopup]');
  assert.ok(button, 'preview de Menu sem botão');
  const list = doc.getElementById(button.getAttribute('aria-controls'));
  button.focus();
  keydown(dom, button, 'ArrowDown');
  assert.equal(button.getAttribute('aria-expanded'), 'true');
  assert.equal(list.hidden, false);
  const items = [...list.querySelectorAll('.ds-menu__item')];
  assert.ok(items.includes(doc.activeElement), 'foco não entrou no menu');
  const first = doc.activeElement;
  keydown(dom, first, 'ArrowDown');
  assert.notEqual(doc.activeElement, first);
  keydown(dom, doc.activeElement, 'Escape');
  assert.equal(button.getAttribute('aria-expanded'), 'false');
  assert.equal(list.hidden, true);
  assert.equal(doc.activeElement, button, 'Escape não devolveu o foco ao botão');
});
