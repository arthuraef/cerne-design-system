import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><body><div id="root"></div></body>', {
  url: 'http://localhost',
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.Element = dom.window.Element;
globalThis.Node = dom.window.Node;
globalThis.getComputedStyle = dom.window.getComputedStyle;
globalThis.requestAnimationFrame = (cb) => setTimeout(cb, 0);
globalThis.cancelAnimationFrame = clearTimeout;
for (const key of Object.getOwnPropertyNames(dom.window)) {
  if (/^(HTML|SVG|CSS|DOM|Node|Element|Event|Keyboard|Mouse|Pointer|Custom|Mutation|Range|Text|Comment|Document)/.test(key)) {
    try { globalThis[key] = dom.window[key]; } catch { /* somente leitura */ }
  }
}
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
globalThis.matchMedia = (query) => ({
  matches: false, media: query,
  addEventListener() {}, removeEventListener() {},
});
dom.window.Element.prototype.scrollTo = () => {};
dom.window.Element.prototype.scrollIntoView = () => {};
dom.window.scrollTo = () => {};
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = (await import('react')).default;
const { act } = React;
const { createRoot } = await import('react-dom/client');
const C = await import('../dist/index.js');
const el = React.createElement;

async function render(element) {
  const container = document.getElementById('root');
  container.innerHTML = '';
  const root = createRoot(container);
  await act(async () => root.render(element));
  return { container, root };
}
async function click(node) {
  await act(async () => {
    node.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    node.dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    node.click();
  });
}

test('Skeleton: bloco aria-hidden, status único, não focável', async () => {
  const { container, root } = await render(el(C.CerneSkeleton, { variant: 'title', statusLabel: 'Carregando cases…', lines: 2 }));
  const status = container.querySelector('[role="status"]');
  assert.equal(status.getAttribute('aria-label'), 'Carregando cases…');
  const blocks = container.querySelectorAll('.ds-skeleton--title');
  assert.equal(blocks.length, 2);
  assert.ok([...blocks].every((b) => b.getAttribute('aria-hidden') === 'true' && !b.hasAttribute('tabindex')));
  await act(async () => root.unmount());
});

test('Progress: determinado com percentual em texto; indeterminado sem número inventado', async () => {
  const { container, root } = await render(el('div', null,
    el(C.CerneProgress, { label: 'Enviando fotos', value: 3, maxValue: 4 }),
    el(C.CerneProgress, { label: 'Processando' }),
  ));
  const bars = container.querySelectorAll('[role="progressbar"]');
  assert.equal(bars.length, 2);
  assert.equal(bars[0].getAttribute('aria-valuenow'), '3');
  assert.match(container.textContent, /75%/);
  assert.match(container.textContent, /Em andamento/);
  await act(async () => root.unmount());
});

test('Stepper: aria-current=step na atual, concluída anunciada em texto', async () => {
  const { container, root } = await render(el(C.CerneStepper, {
    current: 1,
    steps: [{ label: 'Dados' }, { label: 'Pagamento', description: 'Cartão ou Pix' }, { label: 'Confirmação' }],
  }));
  assert.equal(container.querySelector('ol').className.includes('ds-stepper'), true);
  const current = container.querySelector('[aria-current="step"]');
  assert.match(current.textContent, /Pagamento/);
  assert.match(container.textContent, /concluída/);
  await act(async () => root.unmount());
});

test('Rating: radios nomeados N estrelas; somente leitura é imagem nomeada sem foco', async () => {
  let chosen = 0;
  const { container, root } = await render(el('div', null,
    el(C.CerneRating, { legend: 'Como foi o atendimento?', defaultValue: 3, onChange: (v) => { chosen = v; } }),
    el(C.CerneRating, { legend: 'Média', value: 4, readOnly: true }),
  ));
  const radios = container.querySelectorAll('input[type="radio"]');
  assert.equal(radios.length, 5);
  assert.ok([...radios].some((r) => /3 estrelas/.test(r.getAttribute('aria-label') || r.textContent)));
  const img = container.querySelector('[role="img"]');
  assert.equal(img.getAttribute('aria-label'), '4 de 5 estrelas');
  assert.equal(img.hasAttribute('tabindex'), false);
  await click(radios[0]);
  assert.ok(chosen >= 1 && chosen <= 5);
  await act(async () => root.unmount());
});

test('Autocomplete: combobox com label, opções filtráveis renderizam', async () => {
  const { container, root } = await render(el(C.CerneAutocomplete, {
    label: 'Cidade',
    options: [{ id: 'sp', label: 'São Paulo' }, { id: 'rec', label: 'Recife' }],
    help: 'Digite o começo do nome',
  }));
  const input = container.querySelector('input');
  assert.equal(input.getAttribute('role'), 'combobox');
  assert.match(container.textContent, /Cidade/);
  assert.match(container.textContent, /Digite o começo/);
  await act(async () => root.unmount());
});

test('DataGrid: caption nomeia, paginação em texto, seleção resumida', async () => {
  const rows = Array.from({ length: 12 }, (_, i) => ({ id: `r${i}`, nome: `Item ${i + 1}` }));
  const { container, root } = await render(el(C.CerneDataGrid, {
    caption: 'Componentes',
    pageSize: 5,
    columns: [{ id: 'nome', label: 'Nome', isRowHeader: true, allowsSorting: true, render: (r) => r.nome }],
    rows,
  }));
  assert.match(container.textContent, /0 de 12 selecionados/);
  assert.match(container.textContent, /Página 1 de 3 · 12 registros/);
  assert.match(container.textContent, /Item 1/);
  assert.doesNotMatch(container.textContent, /Item 12/);
  const next = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Próxima');
  await click(next);
  assert.match(container.textContent, /Página 2 de 3/);
  await act(async () => root.unmount());
});

test('DatePicker: segmentos dd/mm/aaaa em pt-BR com ajuda de formato', async () => {
  const { container, root } = await render(el(C.CerneDatePicker, { label: 'Data de entrega' }));
  assert.match(container.textContent, /Data de entrega/);
  assert.match(container.textContent, /dd\/mm\/aaaa/);
  assert.ok(container.querySelectorAll('[role="spinbutton"]').length >= 3);
  await act(async () => root.unmount());
});

test('TreeView: tree nomeada, nós com aria-expanded', async () => {
  const { container, root } = await render(el(C.CerneTreeView, {
    ariaLabel: 'Componentes por categoria',
    defaultExpandedKeys: ['form'],
    items: [
      { id: 'form', label: 'Formulário', children: [{ id: 'input', label: 'Input' }, { id: 'select', label: 'Select' }] },
      { id: 'nav', label: 'Navegação' },
    ],
  }));
  const tree = container.querySelector('[role="treegrid"], [role="tree"]');
  assert.equal(tree.getAttribute('aria-label'), 'Componentes por categoria');
  const items = container.querySelectorAll('[role="row"], [role="treeitem"]');
  assert.ok(items.length >= 3);
  assert.ok([...items].some((i) => i.getAttribute('aria-expanded') === 'true'));
  await act(async () => root.unmount());
});

test('Drawer: abre modal nomeado pelo título, fechar nomeado fecha', async () => {
  const { container, root } = await render(el(C.CerneDrawer, {
    title: 'Detalhe do case',
    triggerLabel: 'Abrir detalhe',
  }, el('p', null, 'Conteúdo do painel')));
  const trigger = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Abrir detalhe');
  await click(trigger);
  await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
  const dialog = document.querySelector('[role="dialog"]');
  assert.ok(dialog, 'dialog do drawer presente');
  assert.match(document.body.textContent, /Detalhe do case/);
  const close = [...document.querySelectorAll('button')].find((b) => b.getAttribute('aria-label') === 'Fechar painel');
  assert.ok(close);
  await click(close);
  await act(async () => { await new Promise((r) => setTimeout(r, 20)); });
  assert.equal(document.querySelector('[role="dialog"]'), null);
  await act(async () => root.unmount());
});
