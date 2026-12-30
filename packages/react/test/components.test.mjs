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

async function render(element) {
  const container = document.getElementById('root');
  container.innerHTML = '';
  const root = createRoot(container);
  await act(async () => root.render(element));
  return { container, root };
}
const el = React.createElement;
async function click(node) {
  await act(async () => {
    node.dispatchEvent(new dom.window.MouseEvent('mousedown', { bubbles: true }));
    node.dispatchEvent(new dom.window.MouseEvent('mouseup', { bubbles: true }));
    node.click();
  });
}

test('Button: variante/tamanho ds-*, loading bloqueia sem disabled', async () => {
  let presses = 0;
  const { container, root } = await render(
    el('div', null,
      el(C.CerneButton, { variant: 'danger', size: 'sm', onPress: () => { presses += 1; } }, 'Excluir'),
      el(C.CerneButton, { isLoading: true, onPress: () => { presses += 10; } }, 'Salvando'),
    ),
  );
  const [danger, loading] = container.querySelectorAll('button');
  assert.match(danger.className, /ds-button--danger/);
  assert.match(danger.className, /ds-button--sm/);
  assert.equal(loading.getAttribute('data-pending'), 'true');
  assert.equal(loading.disabled, false);
  assert.ok(loading.querySelector('.ds-button__spinner'));
  await click(danger);
  await click(loading);
  assert.equal(presses, 1);
  await act(async () => root.unmount());
});

test('IconButton: nome acessível, toggle aria-pressed, link com href', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneIconButton, { label: 'Alternar tema', isPressed: true, bordered: true }, '◐'),
      el(C.CerneIconButton, { label: 'Ir para o início', href: '/' }, '⌂'),
    ),
  );
  const toggle = container.querySelector('button');
  assert.equal(toggle.getAttribute('aria-label'), 'Alternar tema');
  assert.equal(toggle.getAttribute('aria-pressed'), 'true');
  assert.match(toggle.className, /ds-icon-button--bordered/);
  const link = container.querySelector('a');
  assert.equal(link.getAttribute('href'), '/');
  assert.match(link.className, /ds-icon-button/);
  await act(async () => root.unmount());
});

test('Link: externo avisa; pendente não é link nem focável', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneLink, { href: 'https://example.com', isExternal: true }, 'Documentação'),
      el(C.CerneLink, { isPending: true }, 'Conceito futuro'),
    ),
  );
  const link = container.querySelector('a');
  assert.match(link.className, /ds-link--external/);
  assert.match(link.getAttribute('aria-label'), /nova guia/);
  const pending = container.querySelector('.ds-link--pending');
  assert.equal(pending.tagName, 'SPAN');
  assert.equal(pending.getAttribute('tabindex'), null);
  await act(async () => root.unmount());
});

test('Badge estático e Tag filtro/removível', async () => {
  let removed = 0;
  const { container, root } = await render(
    el('div', null,
      el(C.CerneBadge, { variant: 'success', withDot: true }, 'Publicado'),
      el(C.CerneTag, { isPressed: true }, 'Design Systems'),
      el(C.CerneTag, { onRemove: () => { removed += 1; } }, 'Pesquisa'),
    ),
  );
  const badge = container.querySelector('.ds-badge--success');
  assert.equal(badge.tagName, 'SPAN');
  assert.ok(badge.querySelector('.ds-badge__dot'));
  const filter = [...container.querySelectorAll('button')].find((b) => b.textContent.includes('Design'));
  assert.equal(filter.getAttribute('aria-pressed'), 'true');
  const remove = container.querySelector('[aria-label="Remover Pesquisa"]');
  await click(remove);
  assert.equal(removed, 1);
  await act(async () => root.unmount());
});

test('Tabs: roving tabindex, seta seleciona e troca painel', async () => {
  const { container, root } = await render(
    el(C.CerneTabs, {
      label: 'Visões do componente',
      items: [
        { id: 'uso', label: 'Uso', panel: el('p', null, 'Painel de uso') },
        { id: 'codigo', label: 'Código', panel: el('p', null, 'Painel de código') },
      ],
    }),
  );
  const tabs = container.querySelectorAll('[role="tab"]');
  assert.equal(tabs[0].getAttribute('aria-selected'), 'true');
  assert.equal(tabs[1].getAttribute('tabindex'), '-1');
  await act(async () => {
    tabs[0].focus();
    tabs[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  });
  assert.equal(container.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected'), 'true');
  assert.match(container.textContent, /Painel de código/);
  await act(async () => root.unmount());
});

test('Tabs segmentado: mesma semântica e teclado, só a apresentação muda', async () => {
  const { container, root } = await render(
    el(C.CerneTabs, {
      label: 'Período',
      variant: 'segmented',
      items: [
        { id: 'dia', label: 'Dia', panel: el('p', null, 'Painel do dia') },
        { id: 'semana', label: 'Semana', panel: el('p', null, 'Painel da semana') },
      ],
    }),
  );
  assert.ok(container.querySelector('.ds-tabs--segmented'), 'apresentação segmentada ausente');
  const tabs = container.querySelectorAll('[role="tab"]');
  assert.equal(tabs[0].getAttribute('aria-selected'), 'true');
  assert.equal(tabs[1].getAttribute('tabindex'), '-1');
  await act(async () => {
    tabs[0].focus();
    tabs[0].dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
  });
  assert.equal(container.querySelectorAll('[role="tab"]')[1].getAttribute('aria-selected'), 'true');
  assert.match(container.textContent, /Painel da semana/);
  await act(async () => root.unmount());
});

test('Checkbox, Switch e RadioGroup: estados e nomes', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneCheckbox, { defaultSelected: true, help: 'Uma vez por mês' }, 'Receber novidades'),
      el(C.CerneSwitch, { defaultSelected: false }, 'Notificações por e-mail'),
      el(C.CerneRadioGroup, {
        legend: 'Como quer receber?',
        defaultValue: 'email',
        error: 'Escolha uma forma de recebimento',
        options: [
          { value: 'email', label: 'E-mail' },
          { value: 'whatsapp', label: 'WhatsApp' },
        ],
      }),
    ),
  );
  const checkbox = container.querySelector('.ds-checkbox');
  assert.equal(checkbox.getAttribute('data-selected'), 'true');
  assert.match(checkbox.textContent, /Receber novidades/);
  const sw = container.querySelector('[role="switch"]');
  assert.equal(sw.checked, false);
  const group = container.querySelector('[role="radiogroup"]');
  assert.ok(group);
  assert.match(group.textContent, /Como quer receber\?/);
  assert.match(group.textContent, /Escolha uma forma/);
  const checked = group.querySelector('[data-selected="true"]');
  assert.match(checked.textContent, /E-mail/);
  await act(async () => root.unmount());
});

test('Input, Textarea com contador e Select nativo com erro associado', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneInput, { label: 'E-mail', type: 'email', autoComplete: 'email', error: 'Informe um e-mail válido' }),
      el(C.CerneInput, { label: 'Cidade', variant: 'filled', defaultValue: 'Recife' }),
      el(C.CerneInput, { label: 'Bairro', variant: 'underlined', defaultValue: 'Boa Viagem' }),
      el(C.CerneInput, { label: 'CEP', variant: 'label-left', defaultValue: '51020-000' }),
      el(C.CerneInput, { label: 'Telefone', format: 'telefone', defaultValue: '81997813997' }),
      el(C.CerneInput, { label: 'Valor', format: 'moeda', defaultValue: '123456' }),
      el(C.CerneInput, { label: 'Documento', format: 'documento', defaultValue: '12345678000195' }),
      el(C.CerneTextarea, { label: 'Resumo', maxLength: 280, defaultValue: 'Oi' }),
      el(C.CerneSelect, {
        label: 'Estado',
        placeholder: 'Selecione',
        error: 'Escolha um estado',
        options: [{ value: 'pe', label: 'Pernambuco' }],
      }),
    ),
  );
  const email = container.querySelector('input[type="email"]');
  assert.equal(email.getAttribute('aria-invalid'), 'true');
  assert.match(container.textContent, /Informe um e-mail válido/);
  for (const v of ['filled', 'underlined', 'label-left']) {
    assert.ok(container.querySelector(`.ds-field--input.ds-field--${v} input.ds-input`), `variant ${v} sem classe no campo`);
  }
  assert.equal(container.querySelector('input[data-ds-format="telefone"]').value, '(81) 99781-3997');
  assert.equal(container.querySelector('input[data-ds-format="telefone"]').getAttribute('data-ds-raw-value'), '81997813997');
  assert.equal(container.querySelector('input[data-ds-format="moeda"]').value, 'R$ 1.234,56');
  assert.equal(container.querySelector('input[data-ds-format="moeda"]').getAttribute('data-ds-raw-value'), '1234.56');
  assert.equal(container.querySelector('input[data-ds-format="documento"]').value, '12.345.678/0001-95');
  assert.equal(C.formatTelefone('8133334444'), '(81) 3333-4444');
  const counter = container.querySelector('.ds-field__counter');
  assert.match(counter.textContent, /2 de 280/);
  const select = container.querySelector('select.ds-select');
  assert.ok(select, 'select nativo presente');
  assert.equal(select.getAttribute('aria-invalid'), 'true');
  const describedBy = select.getAttribute('aria-describedby');
  assert.ok(describedBy && document.getElementById(describedBy.split(' ').at(-1)).textContent.includes('Escolha um estado'));
  await act(async () => root.unmount());
});

test('SearchField com limpar e Slider com readout formatado', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneSearchField, { label: 'Buscar artigos', defaultValue: 'fitts' }),
      el(C.CerneSlider, {
        label: 'Opacidade',
        defaultValue: 40,
        formatValue: (v) => `${v}%`,
      }),
    ),
  );
  const search = container.querySelector('input[type="search"]');
  assert.equal(search.value, 'fitts');
  assert.ok(container.querySelector('[aria-label="Limpar busca"]'));
  const slider = container.querySelector('input[type="range"]');
  assert.ok(slider);
  assert.equal(slider.value, '40');
  assert.match(container.querySelector('.ds-slider__readout').textContent, /40%/);
  await act(async () => root.unmount());
});

test('Slider formatOptions anuncia unidade; Switch ajuda é descrição; Pagination índice', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneSlider, {
        label: 'Opacidade',
        defaultValue: 50,
        formatOptions: { style: 'unit', unit: 'percent' },
      }),
      el(C.CerneSwitch, { help: 'Vale na hora, sem salvar.' }, 'Notificações por e-mail'),
      el(C.CernePagination, {
        index: { href: '/componentes/', title: 'Todos os componentes' },
        next: { href: '/b', title: 'Accordion' },
      }),
    ),
  );
  const slider = container.querySelector('input[type="range"]');
  assert.match(slider.getAttribute('aria-valuetext') ?? '', /50\s?%/, 'unidade fora do valor anunciado');
  assert.match(container.querySelector('.ds-slider__min').textContent, /0\s?%/);
  assert.match(container.querySelector('.ds-slider__max').textContent, /100\s?%/);
  const sw = container.querySelector('input[role="switch"]');
  const describedBy = sw.getAttribute('aria-describedby');
  assert.ok(describedBy, 'Switch sem aria-describedby para a ajuda');
  assert.match(document.getElementById(describedBy.split(' ').at(-1)).textContent, /Vale na hora/);
  const label = container.querySelector('.ds-switch');
  assert.ok(label.textContent.includes('Notificações por e-mail'));
  const indexLink = container.querySelector('.ds-pagination__link--index');
  assert.ok(indexLink, 'link de índice ausente na ponta');
  assert.match(indexLink.textContent, /Voltar ao índice/);
  assert.equal(indexLink.getAttribute('href'), '/componentes/');
  assert.ok(indexLink.querySelector('svg.ds-pagination__icon'), 'seta Lucide ausente');
  assert.ok(!container.querySelector('.ds-pagination').textContent.includes('←'), 'glifo de seta presente');
  await act(async () => root.unmount());
});

test('Checkbox/Radio ajuda é descrição, fora do nome acessível', async () => {
  const { container, root } = await render(
    el('div', null,
      el(C.CerneCheckbox, { defaultSelected: true, help: 'Uma vez por mês' }, 'Receber novidades'),
      el(C.CerneRadioGroup, {
        legend: 'Como quer receber?',
        defaultValue: 'email',
        options: [
          { value: 'email', label: 'E-mail', help: 'Chega na hora' },
          { value: 'correio', label: 'Correio' },
        ],
      }),
    ),
  );
  const checkbox = container.querySelector('input[type="checkbox"]');
  const checkboxHelp = document.getElementById(checkbox.getAttribute('aria-describedby'));
  assert.match(checkboxHelp.textContent, /Uma vez por mês/);
  assert.equal(container.querySelector('.ds-checkbox__button').textContent.includes('Uma vez'), false, 'ajuda dentro do botão do Checkbox');
  const radio = container.querySelector('input[type="radio"][value="email"]');
  const radioHelp = document.getElementById(radio.getAttribute('aria-describedby'));
  assert.match(radioHelp.textContent, /Chega na hora/);
  assert.equal(container.querySelector('.ds-radio__button').textContent.includes('Chega'), false, 'ajuda dentro do botão do Radio');
  assert.equal(container.querySelector('.ds-checkbox').getAttribute('data-selected'), 'true');
  await act(async () => root.unmount());
});
