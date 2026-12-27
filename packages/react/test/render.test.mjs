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
const { CerneDialog, CerneMenu } = await import('../dist/index.js');

async function render(element) {
  const container = document.getElementById('root');
  container.innerHTML = '';
  const root = createRoot(container);
  await act(async () => root.render(element));
  return { container, root };
}

test('Menu: botão ds-* com aria-haspopup; abre com itens e aria-checked no selecionado', async () => {
  const { container, root } = await render(
    React.createElement(CerneMenu, {
      label: 'Idioma',
      selectedId: 'pt-BR',
      items: [
        { id: 'pt-BR', label: 'Português', description: 'PT' },
        { id: 'en', label: 'English', description: 'EN' },
      ],
    }),
  );
  const button = container.querySelector('button');
  assert.match(button.className, /ds-button--secondary/);
  // React Aria usa aria-haspopup="true" (válido; o contrato diz "menu").
  assert.equal(button.getAttribute('aria-haspopup'), 'true');
  assert.equal(button.getAttribute('aria-expanded'), 'false');

  await act(async () => {
    button.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    button.dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    button.click();
  });
  const menu = document.querySelector('[role="menu"]');
  assert.ok(menu, 'menu abriu');
  assert.match(menu.className, /ds-menu__list/);
  const checked = menu.querySelector('[aria-checked="true"]');
  assert.ok(checked && checked.textContent.includes('Português'));
  await act(async () => root.unmount());
});

test('Dialog aberto: alertdialog rotulado, foco inicial na ação segura, Esc não confirma', async () => {
  let confirmed = 0;
  const { root } = await render(
    React.createElement(CerneDialog, {
      triggerLabel: 'Excluir projeto',
      isOpen: true,
      title: 'Excluir este projeto?',
      text: 'Os arquivos e o histórico serão removidos.',
      cancelLabel: 'Manter projeto',
      confirmLabel: 'Excluir',
      danger: true,
      onConfirm: () => { confirmed += 1; },
    }),
  );
  const dialog = document.querySelector('[role="alertdialog"]');
  assert.ok(dialog, 'alertdialog presente');
  const labelledby = dialog.getAttribute('aria-labelledby');
  assert.ok(labelledby && document.getElementById(labelledby).textContent.includes('Excluir este projeto?'));
  assert.ok(dialog.querySelector('.ds-button--danger'));
  await act(async () => { await new Promise((r) => setTimeout(r, 50)); });
  assert.equal(document.activeElement.textContent, 'Manter projeto');

  await act(async () => {
    document.activeElement.dispatchEvent(
      new dom.window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    );
  });
  assert.equal(confirmed, 0);
  await act(async () => root.unmount());
});

test('Adaptativos 27/12/2026: Dialog/Menu adaptive e CerneScreen list-detail', async () => {
  const { CerneScreen, CerneScreenRegion } = await import('../dist/index.js');
  const { container, root } = await render(
    React.createElement('div', null,
      React.createElement(CerneScreen, { preset: 'list-detail' },
        React.createElement(CerneScreenRegion, { region: 'list' }, 'Lista'),
        React.createElement(CerneScreenRegion, { region: 'detail' }, 'Detalhe')),
      React.createElement(CerneDialog, {
        triggerLabel: 'Excluir', isOpen: true, adaptive: true,
        title: 'Excluir?', text: 'Sem volta.', cancelLabel: 'Manter', confirmLabel: 'Excluir', danger: true,
      }),
      React.createElement(CerneMenu, {
        label: 'Ordenar', adaptive: true, selectedId: 'recentes',
        items: [{ id: 'recentes', label: 'Mais recentes' }, { id: 'nome', label: 'Nome' }],
      }),
    ),
  );
  assert.ok(container.querySelector('.ds-screen.ds-screen--list-detail .ds-screen__list'));
  assert.ok(container.querySelector('.ds-screen--list-detail .ds-screen__detail'));
  assert.ok(document.querySelector('.ds-dialog-overlay--adaptive .ds-dialog--adaptive'),
    'dialog adaptativo sem classes de tela cheia');
  const button = [...container.querySelectorAll('button')].find((b) => b.textContent.includes('Ordenar'));
  await act(async () => {
    button.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    button.dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    button.click();
  });
  const menu = document.querySelector('[role="menu"]');
  assert.ok(menu && /ds-menu__list--adaptive/.test(menu.className), 'menu adaptativo sem classe de folha');
  assert.ok(document.querySelector('.ds-menu__popover--adaptive .ds-menu__title'),
    'folha sem título');
  await act(async () => root.unmount());
});
