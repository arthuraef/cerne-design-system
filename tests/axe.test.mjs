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
  ['página Button', 'componentes/button/index.html'],
  ['página Tabs', 'componentes/tabs/index.html'],
  ['página Menu', 'componentes/menu/index.html'],
  ['padrões', 'padroes/index.html'],
  ['exemplos', 'exemplos/index.html'],
  ['exemplo checkout', 'exemplos/checkout-com-resumo-do-pedido/index.html'],
  ['exemplo formulário com erro', 'exemplos/formulario-cadastro-com-erro-de-validacao/index.html'],
  ['escrita', 'escrita/index.html'],
  ['playground', 'playground/index.html'],
  ['página Autocomplete', 'componentes/autocomplete/index.html'],
  ['página DataGrid', 'componentes/data-grid/index.html'],
  ['página DatePicker', 'componentes/date-picker/index.html'],
  ['página TreeView', 'componentes/tree-view/index.html'],
  ['página Rating', 'componentes/rating/index.html'],
  ['página Drawer', 'componentes/drawer/index.html'],
  ['página Select', 'componentes/select/index.html'],
  ['exemplo artigos', 'exemplos/lista-de-artigos-com-busca-e-filtros/index.html'],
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

test('teclado: Tabs navegam com setas, Home e End nas duas apresentações', () => {
  const dom = loadPage('componentes/tabs/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  // Um contrato, duas apresentações: abas e segmentado, mesmo teclado.
  const conjuntos = [...doc.querySelectorAll('[data-ds-tabs]')];
  assert.ok(conjuntos.length >= 2, 'preview de Tabs sem as duas apresentações');
  assert.ok(doc.querySelector('.ds-tabs--segmented'), 'apresentação segmentada ausente no preview');
  for (const conjunto of conjuntos) {
    const tabs = [...conjunto.querySelectorAll('[role="tab"]')];
    assert.ok(tabs.length >= 2, 'conjunto de Tabs sem abas');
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
  }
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

test('teclado: Autocomplete filtra sem acento, setas e Enter escolhem', () => {
  const dom = loadPage('componentes/autocomplete/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const input = doc.querySelector('.ds-autocomplete__input');
  const list = doc.getElementById(input.getAttribute('aria-controls'));
  input.focus();
  input.value = 'sao';
  input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  assert.equal(input.getAttribute('aria-expanded'), 'true');
  assert.equal(list.hidden, false);
  const visible = [...list.querySelectorAll('.ds-autocomplete__option')].filter((o) => !o.hidden);
  assert.equal(visible.length, 1);
  assert.equal(visible[0].textContent.trim(), 'São Paulo');
  assert.equal(input.getAttribute('aria-activedescendant'), visible[0].id);
  keydown(dom, input, 'Enter');
  assert.equal(input.value, 'São Paulo');
  assert.equal(input.getAttribute('aria-expanded'), 'false');
  assert.equal(visible[0].getAttribute('aria-selected'), 'true');
});

test('teclado: TreeView expande, navega e recolhe com setas', () => {
  const dom = loadPage('componentes/tree-view/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const rows = [...doc.querySelectorAll('.ds-tree-view__row')];
  rows[0].focus();
  keydown(dom, rows[0], 'ArrowDown');
  assert.equal(doc.activeElement.textContent.trim(), 'Autocomplete');
  keydown(dom, doc.activeElement, 'ArrowLeft'); // volta ao pai
  assert.equal(doc.activeElement, rows[0]);
  keydown(dom, rows[0], 'ArrowLeft'); // recolhe
  assert.equal(rows[0].closest('.ds-tree-view__item').getAttribute('aria-expanded'), 'false');
  keydown(dom, rows[0], 'ArrowRight'); // expande
  assert.equal(rows[0].closest('.ds-tree-view__item').getAttribute('aria-expanded'), 'true');
  keydown(dom, rows[0], 'End');
  assert.equal(doc.activeElement.textContent.trim(), 'Drawer');
});

test('teclado: DatePicker abre calendário, setas movem o dia e Enter escolhe', () => {
  const dom = loadPage('componentes/date-picker/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const input = doc.querySelector('.ds-date-picker__input');
  const toggle = doc.querySelector('[data-ds-datepicker-toggle]');
  toggle.click();
  assert.equal(toggle.getAttribute('aria-expanded'), 'true');
  const calendar = doc.getElementById(toggle.getAttribute('aria-controls'));
  assert.equal(calendar.hidden, false);
  const today = calendar.querySelector('[aria-current="date"]');
  assert.ok(today, 'hoje não marcado no calendário');
  assert.equal(doc.activeElement, today);
  const before = today.dataset.date;
  keydown(dom, today, 'ArrowRight');
  assert.notEqual(doc.activeElement.dataset.date, before);
  keydown(dom, doc.activeElement, 'Enter');
  // Enter em botão dispara click no navegador; no jsdom simulamos o click.
  if (calendar.hidden === false) doc.activeElement.click();
  assert.match(input.value, /^\d{2}\/\d{2}\/\d{4}$/);
  assert.equal(calendar.hidden, true);
  assert.equal(doc.activeElement, input);
});

test('DataGrid: seleção, selecionar página e paginação atualizam em texto', () => {
  const dom = loadPage('componentes/data-grid/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const status = doc.querySelector('[data-ds-datagrid-status]');
  const pageInfo = doc.querySelector('[data-ds-datagrid-page-info]');
  assert.match(pageInfo.textContent, /Página 1 de 3/);
  const first = doc.querySelector('[data-ds-datagrid-select]');
  first.checked = true;
  first.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  assert.match(status.textContent, /1 item selecionado/);
  doc.querySelector('[data-ds-datagrid-next]').click();
  assert.match(pageInfo.textContent, /Página 2 de 3/);
  const selectAll = doc.querySelector('[data-ds-datagrid-select-all]');
  selectAll.checked = true;
  selectAll.dispatchEvent(new dom.window.Event('change', { bubbles: true }));
  assert.match(status.textContent, /4 itens selecionados/);
});

test('teclado: Select abre painel próprio, setas/busca por letra escolhem, Esc devolve foco', () => {
  const dom = loadPage('componentes/select/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const native = doc.querySelector('#select-cidade');
  const button = native.closest('.ds-select-wrap').querySelector('.ds-select__button');
  assert.ok(button, 'gatilho combobox não foi criado');
  assert.equal(button.getAttribute('role'), 'combobox');
  assert.equal(native.getAttribute('aria-hidden'), 'true');
  button.focus();
  keydown(dom, button, 'ArrowDown');
  const list = doc.querySelector('#select-cidade-listbox');
  assert.equal(list.hidden, false, 'painel próprio não abriu');
  assert.equal(button.getAttribute('aria-expanded'), 'true');
  assert.ok(button.getAttribute('aria-activedescendant'), 'sem opção ativa anunciada');
  keydown(dom, button, 'ArrowDown');
  keydown(dom, button, 'Enter');
  assert.equal(native.value, 'recife', 'Enter não gravou no select nativo');
  assert.equal(list.hidden, true);
  assert.equal(doc.activeElement, button, 'foco não voltou ao gatilho');
  const selected = list.querySelector('[aria-selected="true"]');
  assert.match(selected.textContent, /Recife/, 'opção escolhida sem marca');
  // busca por letra com painel fechado troca o valor, como o nativo
  keydown(dom, button, 'o');
  assert.equal(native.value, 'olinda', 'typeahead não escolheu Olinda');
  // Esc fecha sem trocar
  keydown(dom, button, 'ArrowDown');
  keydown(dom, button, 'ArrowDown');
  keydown(dom, button, 'Escape');
  assert.equal(list.hidden, true);
  assert.equal(native.value, 'olinda', 'Esc trocou o valor');
});

test('DatePicker: reabrir com valor preenchido marca o dia escolhido na célula', () => {
  const dom = loadPage('componentes/date-picker/index.html', { runCerneJs: true });
  const doc = dom.window.document;
  const input = doc.querySelector('.ds-date-picker__input');
  input.value = '08/01/2027';
  doc.querySelector('[data-ds-datepicker-toggle]').click();
  const cell = doc.querySelector('.ds-date-picker__grid [aria-selected="true"]');
  assert.ok(cell, 'nenhuma célula selecionada');
  assert.equal(cell.querySelector('.ds-date-picker__day').dataset.date, '08/01/2027');
});
