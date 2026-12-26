import assert from 'node:assert/strict';
import test from 'node:test';
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><body><div id="root"></div></body>', { url: 'http://localhost', pretendToBeVisual: true });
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
globalThis.matchMedia = (q) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} });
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

test('Card/Callout/EmptyState/Stat/DescriptionList/Timeline: semântica e classes', async () => {
  const { container, root } = await render(el('div', null,
    el(C.CerneCard, { title: 'Resumo', text: 'Texto', actions: el('button', null, 'Agir') }),
    el(C.CerneCallout, { variant: 'quote', source: 'Fonte' }, 'Citação'),
    el(C.CerneEmptyState, { title: 'Nada aqui', text: 'Crie o primeiro.' }),
    el(C.CerneStatRow, { stats: [{ value: '4,6', label: 'nota do app' }] }),
    el(C.CerneDescriptionList, { items: [{ term: 'Empresa', value: 'Track&Field' }] }),
    el(C.CerneTimeline, { items: [{ period: '2013', title: 'UX' }] }),
  ));
  assert.ok(container.querySelector('.ds-card h3.ds-card__title'));
  assert.equal(container.querySelector('blockquote.ds-callout footer').textContent, 'Fonte');
  assert.match(container.querySelector('.ds-empty-state').textContent, /Nada aqui/);
  assert.match(container.querySelector('.ds-stat').textContent, /4,6nota do app/);
  assert.equal(container.querySelector('dl dt').textContent, 'Empresa');
  assert.equal(container.querySelector('ol.ds-timeline li').textContent.includes('2013'), true);
  await act(async () => root.unmount());
});

test('Avatar: iniciais, presença em texto e grupo com excedente nomeado', async () => {
  const { container, root } = await render(el('div', null,
    el(C.CerneAvatar, { name: 'Arthur Elias', presence: 'online' }),
    el(C.CerneAvatar, { name: 'Time Produto', shape: 'team', size: 'xs' }),
    el(C.CerneAvatarGroup, { names: ['A Um', 'B Dois', 'C Três', 'D Quatro', 'E Cinco', 'F Seis', 'G Sete'] }),
  ));
  assert.match(container.textContent, /Arthur Elias, online/);
  const group = container.querySelector('.ds-avatar-group');
  // pilha: quatro rostos e +N (regra de avatar 25/12/2026)
  assert.match(group.getAttribute('aria-label'), /mais 3 pessoas/);
  assert.equal(group.querySelector('.ds-avatar--overflow').textContent, '+3');
  assert.equal(group.querySelectorAll('.ds-avatar').length, 5);
  // identidade por hash: mesmo nome, mesma cor; equipe é quadrada
  assert.equal(C.avatarIdentityIndex('Arthur Elias'), C.avatarIdentityIndex('arthur  elias'));
  assert.ok(container.querySelector('.ds-avatar--identity-2'));
  assert.ok(container.querySelector('.ds-avatar--team.ds-avatar--xs'));
  await act(async () => root.unmount());
});

test('Accordion nativo: single fecha irmãos; Breadcrumb atual sem link', async () => {
  const { container, root } = await render(el('div', null,
    el(C.CerneAccordion, { single: true, items: [
      { id: 'a', title: 'Um', content: 'A', defaultOpen: true },
      { id: 'b', title: 'Dois', content: 'B' },
    ] }),
    el(C.CerneBreadcrumb, { items: [{ label: 'Início', href: '/' }, { label: 'Table' }] }),
  ));
  const items = container.querySelectorAll('details.ds-accordion__item');
  assert.equal(items[0].open, true);
  await act(async () => { items[1].open = true; items[1].dispatchEvent(new dom.window.Event('toggle', { bubbles: true })); });
  assert.equal(container.querySelectorAll('details.ds-accordion__item')[0].open, false);
  const current = container.querySelector('[aria-current="page"]');
  assert.equal(current.tagName, 'SPAN');
  assert.equal(current.textContent, 'Table');
  await act(async () => root.unmount());
});

test('Table: caption, scope, ordenação com aria-sort e vazio explicado', async () => {
  const { container, root } = await render(el(C.CerneTable, {
    caption: 'Componentes',
    columns: [
      { id: 'nome', label: 'Nome', sortable: true },
      { id: 'tokens', label: 'Tokens', numeric: true, sortable: true, sortValue: (r) => r.tokens },
    ],
    rows: [{ nome: 'Radio', tokens: 8 }, { nome: 'Badge', tokens: 16 }],
    rowHeaderId: 'nome', zebra: true,
  }));
  assert.equal(container.querySelector('caption').textContent, 'Componentes');
  assert.equal(container.querySelector('tbody th[scope="row"]').textContent, 'Radio');
  const sortBtn = container.querySelectorAll('.ds-table__sort')[1];
  await act(async () => sortBtn.click());
  assert.equal(container.querySelector('th[aria-sort="ascending"]') !== null, true);
  assert.equal(container.querySelector('tbody th').textContent, 'Radio');
  await act(async () => sortBtn.click());
  assert.equal(container.querySelector('tbody th').textContent, 'Badge');
  await act(async () => root.unmount());
  const empty = await render(el(C.CerneTable, { caption: 'X', columns: [{ id: 'a', label: 'A' }], rows: [], emptyText: 'Sem registros.' }));
  assert.match(empty.container.textContent, /Sem registros/);
  await act(async () => empty.root.unmount());
});

test('Header/Footer/Sidebar/ListRow/Pagination/MediaCard/SkipLink: navegação nomeada', async () => {
  const { container, root } = await render(el('div', null,
    el(C.CerneSkipLink, null),
    el(C.CerneHeader, { brand: 'Cerne', links: [{ label: 'Componentes', href: '/c', current: true }] }),
    el(C.CerneSidebar, { sections: [{ title: 'Domínios', items: [] }, { title: 'Itens', items: [{ label: 'Table', href: '/t', current: true }] }] }),
    el(C.CerneListRow, { number: '07', title: 'IA', description: 'Em curadoria…', empty: true }),
    el(C.CernePagination, { previous: { href: '/a', title: 'Table' }, next: { href: '/b', title: 'Accordion' } }),
    el(C.CerneMediaCard, { href: '/case', eyebrow: 'Track&Field · 2026', title: 'Um DS', tags: ['IA'] }),
    el(C.CerneFooter, { tagline: 'Cerne', links: [{ label: 'GitHub', href: 'https://example.com' }] }),
    el(C.CerneFooter, {
      logo: 'Cerne', logoHref: '/', tagline: 'Núcleo vivo',
      columns: [{ title: 'Produto', links: [{ label: 'Componentes', href: '/c' }] }],
      links: [{ label: 'Licença', href: '/l' }],
    }),
  ));
  assert.equal(container.querySelector('.ds-skip-link').getAttribute('href'), '#conteudo');
  assert.equal(container.querySelector('.ds-header__link').getAttribute('aria-current'), 'page');
  assert.match(container.querySelector('.ds-sidebar__empty').textContent, /curadoria/);
  assert.equal(container.querySelector('.ds-list-row--empty').tagName, 'DIV');
  assert.match(container.querySelector('.ds-pagination').textContent, /AnteriorTablePróximo →Accordion/);
  assert.equal(container.querySelectorAll('a.ds-media-card').length, 1);
  assert.ok(container.querySelector('footer.ds-footer nav[aria-label="Rodapé"]'));
  assert.ok(container.querySelector('footer.ds-footer--sitemap .ds-footer__logo'));
  assert.ok(container.querySelector('nav.ds-footer__column[aria-label="Produto"]'));
  assert.ok(container.querySelector('.ds-footer__bottom nav[aria-label="Rodapé"]'));
  await act(async () => root.unmount());
});

test('CodeBlock/Figure/Kbd/Divider: copiar anuncia, legenda, chip estático', async () => {
  let copied = '';
  Object.defineProperty(dom.window.navigator, 'clipboard', { value: { writeText: async (t) => { copied = t; } }, configurable: true });
  Object.defineProperty(globalThis, 'navigator', { value: dom.window.navigator, configurable: true });
  const { container, root } = await render(el('div', null,
    el(C.CerneCodeBlock, { code: 'npm test', language: 'bash', copyable: true }),
    el(C.CerneFigure, { caption: 'O que olhar', src: '/x.png', alt: 'Gráfico' }),
    el(C.CerneKbd, null, '⌘K'),
    el(C.CerneDivider, { strong: true }),
  ));
  const btn = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Copiar');
  await act(async () => btn.click());
  assert.equal(copied, 'npm test');
  assert.match(container.textContent, /Copiado/);
  assert.equal(container.querySelector('figcaption').textContent, 'O que olhar');
  assert.equal(container.querySelector('kbd.ds-kbd').hasAttribute('tabindex'), false);
  assert.ok(container.querySelector('hr.ds-divider--strong'));
  await act(async () => root.unmount());
});

test('Toast: erro é alert, sucesso é status, dispensar nomeado', async () => {
  let dismissed = false;
  const { container, root } = await render(el(C.CerneToastRegion, null,
    el(C.CerneToast, { variant: 'error', title: 'Falhou.', text: 'Tente de novo.', onDismiss: () => { dismissed = true; } }),
    el(C.CerneToast, { variant: 'success', text: 'Salvo.' }),
  ));
  assert.ok(container.querySelector('[role="alert"].ds-toast--error'));
  assert.ok(container.querySelector('[role="status"].ds-toast--success'));
  const btn = container.querySelector('.ds-toast__dismiss');
  assert.match(btn.getAttribute('aria-label'), /erro/);
  await act(async () => btn.click());
  assert.equal(dismissed, true);
  await act(async () => root.unmount());
});

test('CommandPalette: abre, filtra sem acento, seleciona e fecha', async () => {
  let selected = null;
  const { container, root } = await render(el(C.CerneCommandPalette, {
    triggerLabel: 'Buscar',
    items: [
      { id: 'table', title: 'Table', excerpt: 'Dados tabulares', category: 'Dados' },
      { id: 'dialog', title: 'Diálogo', excerpt: 'Confirmação', category: 'Formulário' },
    ],
    onSelect: (item) => { selected = item.id; },
  }));
  const trigger = [...container.querySelectorAll('button')].find((b) => b.textContent === 'Buscar');
  await act(async () => {
    trigger.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    trigger.dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    trigger.click();
  });
  const input = document.querySelector('.ds-command-palette input');
  assert.ok(input, 'palette aberta com busca');
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value').set;
    setter.call(input, 'dialogo');
    input.dispatchEvent(new dom.window.Event('input', { bubbles: true }));
  });
  const options = document.querySelectorAll('.ds-command-palette__result');
  assert.equal(options.length, 1);
  assert.match(options[0].textContent, /Diálogo/);
  await act(async () => {
    options[0].dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    options[0].dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    options[0].click();
  });
  assert.equal(selected, 'dialog');
  await act(async () => root.unmount());
});
