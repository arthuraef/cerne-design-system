// Testes determinísticos do Cerne (fase 1, 18/12/2026).
//
// Limite honesto: não há jsdom/axe/Playwright neste ambiente, então a
// acessibilidade é verificada por regras determinísticas sobre o HTML
// gerado (labels, aria, roles, ids, foco) + contraste no build de tokens.
// Isso NÃO substitui axe em navegador nem revisão manual com tecnologia
// assistiva (MVP-302/303/305 continuam abertos no backlog).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  flattenTokens, validateComponentTokens, validateDescriptions, REQUIRED_TOKENS, CONTRAST_PAIRS,
  contrastRatio, contrastMinimum, densityCss, DENSITY_COMPONENT_MAP, validateBrand,
} from '../packages/tokens/scripts/build.mjs';
import { estimateScreenCornerRadius } from '../packages/components/src/cerne.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(path.join(root, p), 'utf8');
const readJson = (p) => JSON.parse(read(p));

// ---------- tokens de componente (MVP-104) ----------
test('tokens de componente: justificativa e referência semântica obrigatórias', () => {
  const componentTokens = flattenTokens(readJson('packages/tokens/src/component.tokens.json'));
  assert.equal(componentTokens.size, 417, `esperava 417 tokens de componente, há ${componentTokens.size}`);
  assert.deepEqual(validateComponentTokens(componentTokens), []);
  // caminho de falha: sem justificativa e apontando para primitivo
  const broken = new Map(componentTokens);
  broken.set('component.x.y', { $value: '{color.blue.700}', $type: 'color' });
  const errors = validateComponentTokens(broken);
  assert.equal(errors.length, 2);
});

test('tokens semânticos/fundação/densidade têm descrição de uso (AI readiness)', () => {
  const maps = {
    fundacao: flattenTokens(readJson('packages/tokens/src/foundation.tokens.json')),
    'densidade-compacta': flattenTokens(readJson('packages/tokens/src/density.compact.tokens.json')),
  };
  for (const f of readdirSync(path.join(root, 'packages/tokens/src/brands'))) {
    if (f.endsWith('.json')) maps[f] = flattenTokens(readJson(`packages/tokens/src/brands/${f}`));
  }
  assert.deepEqual(validateDescriptions(maps), []);
  // caminho de falha: token semântico novo sem descrição
  const broken = { fundacao: new Map(maps.fundacao) };
  broken.fundacao.set('layout.surface.nova', { $value: { value: 10, unit: 'rem' }, $type: 'dimension' });
  const errors = validateDescriptions(broken);
  assert.equal(errors.length, 1);
  assert.ok(errors[0].includes('layout.surface.nova'));
  // borda de feedback declarada sobre superfície, elevada e próprio fundo
  for (const intent of ['error', 'success', 'warning', 'info']) {
    for (const bg of ['color.surface.default', 'color.surface.raised', `color.feedback.${intent}.background`]) {
      assert.ok(
        CONTRAST_PAIRS.some(([fg, b, min]) => fg === `color.feedback.${intent}.border` && b === bg && min === 3),
        `par ausente: feedback.${intent}.border sobre ${bg}`,
      );
    }
  }
});

test('CSS gerado expõe tokens nas 3 marcas, claro e escuro', () => {
  const css = read('packages/tokens/dist/themes.css');
  for (const brand of ['cerne', 'demo-terracota', 'demo-floresta']) {
    assert.ok(css.includes(`[data-brand="${brand}"]`), `marca ${brand} ausente`);
    assert.ok(css.includes(`[data-brand="${brand}"][data-mode="dark"]`), `dark de ${brand} ausente`);
  }
  assert.ok(css.includes('@media (prefers-color-scheme: dark)'), 'dark por preferência do sistema ausente');
  assert.ok(!css.includes('brand-a'), 'ID legado não deveria ser gerado');
  for (const v of ['--ds-component-button-primary-background', '--ds-component-input-border-error',
    '--ds-component-dialog-overlay', '--ds-component-tabs-indicator', '--ds-component-toast-error-text']) {
    // 3 marcas × (claro + dark explícito + dark via media query) + alto contraste da mãe
    assert.equal(css.split(v + ':').length - 1, 10, `${v} deveria existir em 9 blocos + contrast`);
  }
});

test('pares de contraste cobrem feedback, texto secundário e borda essencial', () => {
  const labels = CONTRAST_PAIRS.map((p) => p[3]).join(' ');
  for (const term of ['erro', 'sucesso', 'aviso', 'informativo', 'secundário', 'borda essencial', 'danger', 'presença', 'Switch']) {
    assert.ok(labels.includes(term), `par de contraste ausente: ${term}`);
  }
  assert.ok(REQUIRED_TOKENS.includes('color.feedback.error.text'));
});

// ---------- CSS/JS dos componentes ----------
test('CSS dos componentes não usa cor bruta (MVP-208)', () => {
  const css = read('packages/components/src/cerne.css');
  for (const [i, line] of css.split('\n').entries()) {
    if (line.trim().startsWith('*')) continue;
    assert.ok(!/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(line), `cor bruta na linha ${i + 1}: ${line.trim()}`);
  }
  for (const cls of ['ds-button', 'ds-input', 'ds-select', 'ds-checkbox', 'ds-card', 'ds-dialog', 'ds-tabs', 'ds-toast', 'ds-radio', 'ds-switch', 'ds-textarea', 'ds-badge', 'ds-avatar', 'ds-accordion', 'ds-breadcrumb', 'ds-table', 'ds-button--danger', 'ds-button__spinner', 'ds-link', 'ds-icon-button', 'ds-tag', 'ds-kbd', 'ds-divider', 'ds-callout', 'ds-code-block', 'ds-figure', 'ds-slider', 'ds-empty-state', 'ds-pagination', 'ds-menu', 'ds-search-field', 'ds-command-palette', 'ds-header', 'ds-footer', 'ds-sidebar', 'ds-list-row', 'ds-skip-link', 'ds-media-card', 'ds-stat', 'ds-timeline', 'ds-description-list', 'ds-prose', 'ds-eyebrow', 'ds-autocomplete', 'ds-skeleton', 'ds-progress', 'ds-stepper', 'ds-data-grid', 'ds-date-picker', 'ds-rating', 'ds-tree-view', 'ds-drawer']) {
    assert.ok(css.includes(`.${cls}`), `classe ${cls} ausente no CSS`);
  }
  assert.ok(css.includes(':focus-visible'), 'foco visível ausente');
  assert.ok(css.includes('prefers-reduced-motion'), 'movimento reduzido não tratado');
});

test('estados de interação 24/12/2026: pressed, hover legível, limpar único', () => {
  const css = read('packages/components/src/cerne.css');
  // Button pressed em todas as variantes, sem fingir em disabled/loading
  for (const v of ['primary', 'secondary', 'ghost', 'danger']) {
    assert.ok(css.includes(`.ds-button--${v}:active:not(:disabled):not([aria-busy='true']) { background: var(--ds-component-button-${v}-background-pressed); }`), `pressed ${v} ausente`);
    assert.ok(REQUIRED_TOKENS.includes(`color.action.${v}.backgroundPressed`), `token pressed ${v} fora dos obrigatórios`);
  }
  for (const v of ['secondary', 'ghost']) {
    assert.ok(css.includes(`.ds-button--${v}:hover { background: var(--ds-component-button-${v}-background-hover); }`), `hover ${v} ausente`);
  }
  // MediaCard: featured/overlay têm hover próprio (texto não apaga)
  assert.ok(css.includes('a.ds-media-card--featured:hover { background: var(--ds-component-media-card-featured-background-hover);'));
  assert.ok(css.includes('a.ds-media-card--overlay:hover'));
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.text.inverse' && bg === 'color.action.primary.backgroundHover'), 'par do hover featured ausente');
  // SearchField: X nativo suprimido, limpar só com termo, um anel só
  assert.ok(css.includes('::-webkit-search-cancel-button'));
  assert.ok(css.includes(':placeholder-shown) [data-ds-search-clear]'));
  assert.ok(css.includes('.ds-search-field__control:has(.ds-search-field__input:focus-visible)'));
  assert.ok(!css.includes('.ds-search-field__control:focus-within'), 'anel duplo voltou');
  const js = read('packages/components/src/cerne.js');
  assert.ok(js.includes('button.hidden = input.value'), 'limpar não sincroniza com o termo');
  // Avatar com foto no preview + fallback
  const preview = read('apps/docs/src/components/previews/AvatarPreview.astro');
  assert.ok(preview.includes('/avatar-exemplo.svg') && preview.includes('data-ds-avatar-fallback'));
  assert.ok(existsSync(path.join(root, 'apps/docs/public/avatar-exemplo.svg')));
  // Regras de avatar (25/12/2026): tamanhos 24/32/40/64, iniciais a 40%,
  // presença 1/4, pilha -30%, equipe quadrada, identidade por hash.
  for (const [cls, px] of [['--xs', '24px'], ['--sm', '32px'], ['--lg', '64px']]) {
    assert.ok(css.includes(`.ds-avatar${cls} { --ds-avatar-size: ${px}; }`), `tamanho ${cls} fora da escala`);
  }
  assert.ok(css.includes('font-size: calc(var(--ds-avatar-size) * 0.4)'), 'iniciais fora dos 40%');
  assert.ok(css.includes('width: calc(var(--ds-avatar-size) / 4)'), 'presença fora de 1/4 do diâmetro');
  assert.ok(css.includes('margin-left: calc(var(--ds-avatar-size, 40px) * -0.3)'), 'pilha fora dos 30%');
  assert.ok(css.includes('.ds-avatar--team { border-radius: min(var(--ds-component-avatar-radius-team), 25%); }'), 'equipe sem quadrado arredondado');
  for (let i = 1; i <= 8; i += 1) {
    assert.ok(css.includes(`.ds-avatar--identity-${i} {`), `identidade ${i} ausente no CSS`);
    assert.ok(REQUIRED_TOKENS.includes(`color.identity.0${i}`), `token identity.0${i} fora dos obrigatórios`);
    assert.ok(CONTRAST_PAIRS.some(([fg, bg, min]) => fg === 'color.identity.text' && bg === `color.identity.0${i}` && min === 4.5), `par de contraste identity.0${i} ausente`);
  }
  const coreJs = read('packages/components/src/cerne.js');
  assert.ok(coreJs.includes('data-ds-avatar-name') && coreJs.includes('0x811c9dc5'), 'hash de identidade ausente no core');
  const reactAvatar = read('packages/react/src/Avatar.tsx');
  assert.ok(reactAvatar.includes('avatarIdentityIndex') && reactAvatar.includes('0x811c9dc5'), 'hash de identidade ausente no React');
  assert.ok(reactAvatar.includes('max=4'), 'pilha React não corta em quatro rostos');
});

test('Slider/Switch/Pagination 28/12/2026: preenchimento, disabled, pressed', () => {
  const css = read('packages/components/src/cerne.css');
  const js = read('packages/components/src/cerne.js');
  // Slider: preenchimento também no WebKit, polegar igual nos motores
  assert.ok(css.includes('linear-gradient(to right, var(--ds-component-slider-fill) 0 var(--ds-slider-percent)'), 'fill WebKit ausente');
  assert.ok(js.includes("slider.style.setProperty('--ds-slider-percent'"), 'initSliders não pinta o percentual');
  assert.ok(css.includes('.ds-slider__input::-moz-range-thumb {\n  box-sizing: border-box;\n  width: 24px;'), 'polegar Firefox fora dos 24px');
  assert.ok(css.includes('.ds-slider__input:hover:not(:disabled)::-webkit-slider-thumb'), 'hover do polegar ausente');
  // Switch: hover e disabled no conjunto, sem cursor de clique
  assert.ok(css.includes('.ds-switch:hover .ds-switch__track:checked:not(:disabled)'), 'hover do Switch ligado ausente');
  assert.ok(css.includes('.ds-switch:has(.ds-switch__track:disabled) { cursor: not-allowed; opacity: .55; }'), 'disabled do Switch não apaga o conjunto');
  assert.ok(/\.ds-switch__track \{[^}]*box-sizing: border-box;/.test(css), 'trilho do Switch sem box-sizing');
  // Pagination: pressed e spacer que some no mobile; rel nos dois lados
  assert.ok(css.includes('.ds-pagination__link:active { background: var(--ds-component-pagination-pressed-background); }'), 'pressed da Pagination ausente');
  assert.ok(css.includes('.ds-pagination__spacer { display: none; }'), 'spacer visível no mobile');
  const react = read('packages/react/src/Pagination.tsx');
  assert.ok(react.includes('rel="prev"') && react.includes('rel="next"') && react.includes('ds-pagination__spacer'), 'React Pagination sem rel/spacer');
});

test('Slider/Switch/Pagination 29/12/2026: unidade anunciada, alvo 44, limites, índice, forced-colors', () => {
  const css = read('packages/components/src/cerne.css');
  const reactCss = read('packages/react/src/react.css');
  // Slider React: formatOptions chega ao Aria (unidade no aria-valuetext)
  const slider = read('packages/react/src/Slider.tsx');
  assert.ok(slider.includes('formatOptions={formatOptions}'), 'Slider React não expõe formatOptions');
  assert.ok(slider.includes('ds-slider__bounds') && slider.includes('ds-slider__min') && slider.includes('ds-slider__max'), 'Slider React sem limites visíveis');
  // Alvo de 44px: Switch sem ajuda e campo do Slider (núcleo + React)
  assert.ok(css.includes('min-height: 44px;'), 'Switch sem alvo de 44px');
  assert.ok(css.includes('height: 44px;'), 'Slider do núcleo sem alvo de 44px');
  assert.ok(reactCss.includes('height: 44px;'), 'Slider React sem alvo de 44px');
  // Ajuda do Switch fora do nome: descrição no React, aria-describedby no preview
  const sw = read('packages/react/src/Switch.tsx');
  assert.ok(sw.includes('slot="description"'), 'ajuda do Switch React fora do slot de descrição');
  const preview = read('apps/docs/src/components/previews/SwitchPreview.astro');
  assert.ok(preview.includes('aria-describedby="switch-notificacoes-help"'), 'preview do Switch sem aria-describedby');
  assert.ok(!preview.includes('<label class="ds-switch">'), 'preview do Switch com ajuda dentro do label');
  // Limites visíveis no núcleo
  assert.ok(css.includes('.ds-slider__bounds {'), 'bounds do Slider ausentes no CSS');
  const sliderPreview = read('apps/docs/src/components/previews/SliderPreview.astro');
  assert.ok(sliderPreview.includes('ds-slider__min') && sliderPreview.includes('ds-slider__max'), 'preview do Slider sem mínimo/máximo');
  // Pagination: variante índice e setas Lucide no React (sem glifo)
  assert.ok(css.includes('.ds-pagination__link--index {'), 'variante índice ausente no CSS');
  const pagination = read('packages/react/src/Pagination.tsx');
  assert.ok(pagination.includes('ds-pagination__link--index') && pagination.includes('Voltar ao índice'), 'Pagination React sem prop/variante índice');
  assert.ok(!pagination.includes('←') && !pagination.includes('→'), 'Pagination React ainda usa glifo como seta');
  assert.ok(pagination.includes('m12 19-7-7 7-7'), 'seta Lucide arrow-left ausente no React');
  // forced-colors: Switch/Slider em cores de sistema nos dois lados
  assert.ok(css.includes('@media (forced-colors: active)'), 'forced-colors ausente no núcleo');
  assert.ok(css.includes('.ds-switch__track:checked { background: Highlight;'), 'Switch ligado sem Highlight no forced-colors');
  assert.ok(reactCss.includes('@media (forced-colors: active)'), 'forced-colors ausente no React');
});

test('Checkbox/Radio/Tabs/Toast/Accordion 31/12/2026: hover, disabled no conjunto, alvo 44', () => {
  const css = read('packages/components/src/cerne.css');
  const reactCss = read('packages/react/src/react.css');
  // Checkbox/Radio: hover nos dois estados, disabled apaga o conjunto
  assert.ok(css.includes('.ds-checkbox:hover .ds-checkbox__box:not(:checked):not(:indeterminate):not(:disabled)'), 'hover do Checkbox desmarcado ausente');
  assert.ok(css.includes('--ds-component-checkbox-checked-hover-background'), 'hover do Checkbox marcado ausente');
  assert.ok(css.includes('.ds-checkbox:has(.ds-checkbox__box:disabled) { cursor: not-allowed; opacity: .55; }'), 'disabled do Checkbox não apaga o conjunto');
  assert.ok(css.includes('.ds-radio:hover .ds-radio__circle:not(:checked):not(:disabled)'), 'hover do Radio desmarcado ausente');
  assert.ok(css.includes('--ds-component-radio-checked-hover-border'), 'hover do Radio marcado ausente');
  assert.ok(css.includes('.ds-radio:has(.ds-radio__circle:disabled) { cursor: not-allowed; opacity: .55; }'), 'disabled do Radio não apaga o conjunto');
  assert.ok(!css.includes('.ds-checkbox__box:disabled { cursor: not-allowed; opacity'), 'opacity dupla no Checkbox disabled');
  assert.ok(!css.includes('.ds-radio__circle:disabled { cursor: not-allowed; opacity'), 'opacity dupla no Radio disabled');
  // Alvo de 44px sem ajuda (núcleo + botões do React)
  for (const sel of ['.ds-checkbox {', '.ds-radio {', '.ds-tabs__tab {', '.ds-toast__dismiss {']) {
    const start = css.indexOf(sel);
    assert.ok(start >= 0 && css.slice(start, start + 700).includes('min-height: 44px'), `${sel} sem alvo de 44px`);
  }
  assert.ok(reactCss.includes('.ds-checkbox__button[data-hovered]'), 'hover do Checkbox React ausente');
  assert.ok(reactCss.includes('.ds-radio__button[data-hovered]'), 'hover do Radio React ausente');
  const reactBtn = reactCss.indexOf('.ds-checkbox__button, .ds-radio__button {');
  assert.ok(reactCss.slice(reactBtn, reactBtn + 500).includes('min-height: 44px'), 'botões React sem alvo de 44px');
  // Tabs: hover e disabled nas duas apresentações
  assert.ok(css.includes(".ds-tabs__tab:hover:not(:disabled):not([data-disabled])"), 'hover de Tabs ausente');
  assert.ok(css.includes('.ds-tabs__tab:disabled, .ds-tabs__tab[data-disabled] { cursor: not-allowed; opacity: .55; }'), 'disabled de Tabs ausente');
  assert.ok(css.includes('--ds-component-tabs-tab-hover-background'), 'hover do segmentado ausente');
  // Toast: dispensar com hover e alvo sem inflar o aviso
  assert.ok(css.includes('.ds-toast__dismiss:hover { text-decoration: underline;'), 'hover do dispensar ausente');
  assert.ok(css.includes('margin-block: calc((1em * var(--ds-font-line-height-body) - 44px) / 2);'), 'alvo do dispensar infla o toast');
  // Accordion: hover com raio concêntrico, base reta quando aberto
  assert.ok(css.includes('.ds-accordion__summary:hover { background: var(--ds-component-accordion-hover-background); }'), 'hover do Accordion ausente');
  assert.ok(css.includes(".ds-accordion__item[open] > .ds-accordion__summary { border-bottom-left-radius: 0;"), 'hover aberto com raio na base');
  // Pares de contraste dos hovers novos
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.text.primary' && bg === 'color.action.ghost.backgroundHover'), 'par do hover do Accordion ausente');
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.text.secondary' && bg === 'color.action.ghost.backgroundHover'), 'par do hover de Tabs ausente');
});

test('Breadcrumb/Tag/DatePicker/Rating/Select 01/01/2027: hover que não apaga, disabled declarado, alvo 44', () => {
  const css = read('packages/components/src/cerne.css');
  const reactCss = read('packages/react/src/react.css');
  // Breadcrumb: hover + alvo sem inflar a trilha
  assert.ok(css.includes('.ds-breadcrumb__link:hover { background: var(--ds-component-breadcrumb-link-hover-background);'), 'hover do Breadcrumb ausente');
  const bc = css.indexOf('.ds-breadcrumb__link {');
  assert.ok(css.slice(bc, bc + 500).includes('min-height: 44px'), 'ancestral sem alvo de 44px');
  // Tag: hover do selecionado não apaga o texto, disabled sem hover, alvo só na interativa
  assert.ok(css.includes("button.ds-tag[aria-pressed='true']:hover:not(:disabled)"), 'hover do filtro ativo ausente');
  assert.ok(css.includes('--ds-component-tag-selected-hover-background'), 'token do hover selecionado ausente');
  assert.ok(css.includes('button.ds-tag:disabled { cursor: not-allowed; opacity: .55; }'), 'disabled da Tag ausente');
  assert.ok(css.includes('button.ds-tag, a.ds-tag { cursor: pointer; min-height: 44px;'), 'Tag interativa sem alvo de 44px');
  assert.ok(css.includes('button.ds-tag__remove {'), 'remover da Tag sem alvo próprio');
  // DatePicker: dia 44 exato, hover do selecionado, campo disabled
  assert.ok(css.includes('width: 2.75rem; height: 2.75rem;'), 'dia sem alvo de 44px exato');
  assert.ok(css.includes(".ds-date-picker__grid [aria-selected='true'] > .ds-date-picker__day:hover:not(:disabled)"), 'hover do dia selecionado ausente (núcleo)');
  assert.ok(!css.includes(".ds-date-picker__day[aria-selected='true']"), 'seletor antigo no botão voltou: aria-selected mora na célula');
  assert.ok(reactCss.includes('.ds-date-picker__day[data-selected]:hover:not([data-disabled])'), 'hover do dia selecionado ausente (React)');
  assert.ok(css.includes('.ds-date-picker__input:disabled {'), 'disabled do DatePicker ausente');
  // Rating: hover só editável habilitado, alvo 44, React enche os menores
  assert.ok(css.includes('.ds-rating:not(.ds-rating--readonly) .ds-rating__input:not(:disabled) + .ds-rating__star:hover'), 'hover do Rating sem trava de disabled/readonly');
  assert.ok(!css.includes('.ds-rating__star:hover, .ds-rating__star:hover ~'), 'hover antigo do Rating voltou');
  assert.ok(css.includes('.ds-rating:not(.ds-rating--readonly) .ds-rating__star { min-width: 44px; min-height: 44px;'), 'estrela editável sem alvo de 44px');
  assert.ok(reactCss.includes('.ds-rating__radio[data-selected] ~ .ds-rating__radio .ds-rating__star'), 'React não enche os valores menores');
  assert.ok(!reactCss.includes(':has(~ .ds-rating__radio[data-selected])'), 'preenchimento invertido do Rating React voltou');
  assert.ok(reactCss.includes('.ds-rating__radio[data-hovered]:not([data-disabled]) ~ .ds-rating__radio .ds-rating__star'), 'prévia de hover do Rating React incompleta');
  // Select: disabled declarado no verbete agora existe no código
  assert.ok(css.includes('.ds-select:disabled {'), 'disabled do Select ausente');
  assert.ok(css.includes('--ds-component-select-disabled-background'), 'token disabled do Select ausente');
  // Pares de contraste dos hovers novos já validados no build
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.action.ghost.text' && bg === 'color.action.ghost.backgroundHover'), 'par do hover do Breadcrumb ausente');
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.action.primary.text' && bg === 'color.action.primary.backgroundHover'), 'par do hover selecionado ausente');
});

test('Menu/TreeView/IconButton/Header/Sidebar 02/01/2027: disabled no núcleo, pressed, alvo 44', () => {
  const css = read('packages/components/src/cerne.css');
  const js = read('packages/components/src/cerne.js');
  const reactCss = read('packages/react/src/react.css');
  // Menu: disabled declarado no núcleo, pressed auditado, setas pulam
  assert.ok(css.includes('.ds-menu__item:disabled, .ds-menu__item[aria-disabled=\'true\'], .ds-menu__item[data-disabled] { color: var(--ds-component-menu-item-disabled-text); cursor: not-allowed; }'), 'disabled do Menu ausente no núcleo');
  assert.ok(css.includes(".ds-menu__item:hover:not(:disabled):not([aria-disabled='true']):not([data-disabled])"), 'hover do Menu ainda pinta disabled');
  assert.ok(css.includes('.ds-menu__item:active:not(:disabled)'), 'pressed do Menu ausente');
  assert.ok(css.includes('--ds-component-menu-item-pressed-background'), 'token pressed do Menu ausente');
  assert.ok(js.includes('const enabledItems = () => items.filter((item) => !isDisabled(item));'), 'setas do Menu não pulam disabled');
  assert.ok(js.includes('if (isDisabled(item)) return;'), 'clique em item desabilitado não é ignorado');
  assert.ok(reactCss.includes('.ds-menu__item[data-pressed]:not([data-disabled])'), 'pressed do Menu React ausente');
  assert.ok(read('apps/docs/src/components/previews/MenuPreview.astro').includes('disabled>'), 'preview do Menu sem item desabilitado');
  // TreeView: linha 44px e raio concêntrico ao painel
  const tv = css.indexOf('\n.ds-tree-view__row {');
  assert.ok(css.slice(tv, tv + 600).includes('min-height: 44px'), 'linha da TreeView sem alvo de 44px');
  assert.ok(css.includes('--ds-nested-radius: max(0px, calc(var(--ds-component-tree-view-panel-radius) - 8px));'), 'painel da TreeView não publica raio concêntrico');
  assert.ok(css.includes('border-radius: var(--ds-nested-radius, var(--ds-component-tree-view-radius));'), 'linha da TreeView não consome o raio concêntrico');
  // IconButton: hover não pinta disabled (núcleo, code-block e React)
  assert.ok(css.includes(".ds-icon-button:hover:not(:disabled):not([aria-disabled='true']):not([data-disabled])"), 'hover do IconButton ainda pinta disabled');
  assert.ok(css.includes(".ds-code-block .ds-icon-button:hover:not(:disabled)"), 'hover do IconButton no CodeBlock ainda pinta disabled');
  assert.ok(reactCss.includes('.ds-icon-button[data-disabled] { cursor: not-allowed; opacity: .55; }'), 'disabled do IconButton React ausente');
  assert.ok(read('apps/docs/src/components/previews/IconButtonPreview.astro').includes('disabled>'), 'preview do IconButton sem disabled');
  // Header/Sidebar: alvo de 44px em marca, link e item
  for (const sel of ['.ds-header__brand {', '.ds-header__link {', '.ds-sidebar__item {', '.ds-menu__item {']) {
    const start = css.indexOf(sel);
    assert.ok(start >= 0 && css.slice(start, start + 500).includes('min-height: 44px'), `${sel} sem alvo de 44px`);
  }
  // Pares de contraste dos estados novos
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.text.primary' && bg === 'color.action.secondary.backgroundPressed'), 'par do Menu pressionado ausente');
  assert.ok(CONTRAST_PAIRS.some(([fg, bg]) => fg === 'color.disabled.text' && bg === 'color.surface.raised'), 'par do Menu desabilitado ausente');
});

test('quatro defeitos 01/01/2027: seleção única, dia escolhido, Select próprio, contenção', () => {
  const css = read('packages/components/src/cerne.css');
  const js = read('packages/components/src/cerne.js');
  const reactSelect = read('packages/react/src/Select.tsx');
  // 1) sem dupla caixa: seleção de texto na cor da marca e tap sem caixa do sistema
  assert.ok(css.includes('::selection { background: var(--ds-color-action-secondary-background);'), '::selection fora da marca (caixa branca no Breadcrumb)');
  for (const cls of ['.ds-breadcrumb__link', '.ds-sidebar__item', '.ds-header__link', '.ds-menu__item']) {
    assert.ok(css.includes(cls), `${cls} fora da regra de tap-highlight`);
  }
  assert.ok(css.includes('-webkit-tap-highlight-color: transparent;'), 'tap-highlight do sistema continua pintando caixa');
  // 2) dia escolhido pinta a partir da célula selecionada
  assert.ok(css.includes(".ds-date-picker__grid [aria-selected='true'] > .ds-date-picker__day { background: var(--ds-component-date-picker-day-selected-background);"), 'dia selecionado não pinta');
  // 3) Select abre painel do Cerne, não o menu do sistema
  for (const s of ['.ds-select__listbox {', '.ds-select__option {', "min-height: 44px; padding: 10px 12px;",
    '--ds-component-select-list-background', '--ds-component-select-panel-radius',
    '--ds-screen-radius-bottom-right']) {
    assert.ok(css.includes(s), `painel do Select ausente no CSS: ${s}`);
  }
  for (const s of ['function initSelects(scope)', "setAttribute('role', 'combobox')", "setAttribute('role', 'listbox')",
    "setAttribute('aria-activedescendant'", "dispatchEvent(new Event('change', { bubbles: true }))",
    'data-ds-select-native']) {
    assert.ok(js.includes(s), `comportamento do Select ausente no JS: ${s}`);
  }
  assert.ok(reactSelect.includes('ListBox') && reactSelect.includes('ds-select__listbox'), 'React sem painel próprio do Select');
  assert.ok(!reactSelect.includes('<select'), 'React voltou ao select nativo');
  const selectPage = read('apps/docs/src/content/componentes/select.md');
  assert.ok(!selectPage.includes('Select nativo:'), 'página do Select ainda promete menu do sistema');
  // 4) contenção na raiz: stack/cluster/list-row/tabs não vazam no compacto
  for (const s of ['grid-template-columns: minmax(0, 1fr); gap: var(--ds-layout-stack-gap);',
    '.ds-cluster > * { min-width: 0; max-width: 100%; }',
    'grid-template-columns: auto minmax(0, 1fr) auto;',
    '.ds-list-row__meta { grid-column: 2; white-space: normal;',
    // Sem rolagem dentro de seção (02/01/2027): abas quebram em fileiras.
    '.ds-tabs__list {', 'flex-wrap: wrap;']) {
    assert.ok(css.includes(s), `contenção ausente: ${s}`);
  }
});

test('variantes de layout do Input 25/12/2026: filled, underlined, label-left', () => {
  const css = read('packages/components/src/cerne.css');
  // filled: rótulo dentro do box, anel de foco na caixa inteira, erro na borda do rótulo
  assert.ok(css.includes('.ds-field--filled .ds-field__label {'), 'filled sem rótulo no box');
  assert.ok(css.includes(".ds-field--filled:has(.ds-input:focus-visible) .ds-field__label {"), 'foco do filled não engrossa a caixa');
  assert.ok(css.includes(".ds-field--filled:has(.ds-input[aria-invalid='true']) .ds-field__label {"), 'erro do filled não pinta a borda do rótulo');
  // underlined: só a linha de baixo; foco engrossa a linha na cor do anel
  assert.ok(css.includes('.ds-field--underlined .ds-input {'), 'underlined ausente');
  assert.ok(css.includes('border-bottom: var(--ds-border-width-emphasis) solid var(--ds-color-focus-ring);'), 'foco do underlined ausente');
  // label-left: grade rótulo|campo, ajuda/erro sob o campo, empilha estreito
  assert.ok(css.includes('.ds-field--label-left {'), 'label-left ausente');
  assert.ok(css.includes('@media (max-width: 480px)'), 'label-left não empilha em tela estreita');
  const preview = read('apps/docs/src/components/previews/InputPreview.astro');
  for (const cls of ['ds-field--filled', 'ds-field--underlined', 'ds-field--label-left']) {
    assert.ok(preview.includes(cls), `preview sem ${cls}`);
  }
  const react = read('packages/react/src/Input.tsx');
  assert.ok(react.includes("variant?: 'default' | 'filled' | 'underlined' | 'label-left'"), 'variant ausente no React');
});

test('máscaras do Input 26/12/2026: telefone, moeda, documento (core)', async () => {
  const { formatTelefone, formatMoeda, formatDocumento } = await import('../packages/components/src/cerne.js');
  assert.equal(formatTelefone('81997813997'), '(81) 99781-3997');
  assert.equal(formatTelefone('8133334444'), '(81) 3333-4444');
  assert.equal(formatTelefone('5581997813997'), '(81) 99781-3997', 'DDI colado descartado');
  assert.equal(formatTelefone('819'), '(81) 9');
  assert.equal(formatTelefone(''), '');
  assert.equal(formatMoeda('123456'), 'R$ 1.234,56');
  assert.equal(formatMoeda('5'), 'R$ 0,05');
  assert.equal(formatMoeda('100000000'), 'R$ 1.000.000,00');
  assert.equal(formatMoeda(''), '', 'vazio não força R$ 0,00');
  assert.equal(formatDocumento('12345678901'), '123.456.789-01');
  assert.equal(formatDocumento('12345678000195'), '12.345.678/0001-95');
  assert.equal(formatDocumento('1234'), '123.4');
  const js = read('packages/components/src/cerne.js');
  for (const term of ['data-ds-format', 'ds-format-change', 'dsRawValue']) {
    assert.ok(js.includes(term), `máscara sem ${term}`);
  }
  const preview = read('apps/docs/src/components/previews/InputPreview.astro');
  for (const kind of ['telefone', 'moeda', 'documento']) {
    assert.ok(preview.includes(`data-ds-format="${kind}"`), `preview sem máscara ${kind}`);
  }
  const react = read('packages/react/src/Input.tsx');
  assert.ok(react.includes("format?: CerneInputFormat"), 'format ausente no React');
});

test('Footer 26/12/2026: com/sem logo e colunas de sitemap', () => {
  const css = read('packages/components/src/cerne.css');
  for (const cls of ['.ds-footer__brand {', '.ds-footer__logo {', '.ds-footer--sitemap {',
    '.ds-footer__columns {', '.ds-footer__column-title {', '.ds-footer__bottom {',
    '.ds-footer a:hover {']) {
    assert.ok(css.includes(cls), `CSS do footer sem ${cls}`);
  }
  assert.ok(css.includes('@media (max-width: 720px)'), 'sitemap não empilha em tela estreita');
  const preview = read('apps/docs/src/components/previews/FooterPreview.astro');
  for (const cls of ['ds-footer__brand', 'ds-footer__logo', 'ds-footer--sitemap', 'ds-footer__columns', 'ds-footer__bottom']) {
    assert.ok(preview.includes(cls), `preview do footer sem ${cls}`);
  }
  const react = read('packages/react/src/Footer.tsx');
  assert.ok(react.includes('columns?: CerneFooterColumn[]') && react.includes('logo?: ReactNode'),
    'logo/columns ausentes no React');
});

test('presets de tela e adaptativos 27/12/2026: dado, CSS, docs e React', () => {
  const css = read('packages/components/src/cerne.css');
  for (const cls of ['.ds-screen {', '.ds-screen--single', '.ds-screen--list-detail',
    '.ds-screen--support', '.ds-screen--split', '.ds-screen__list', '.ds-screen__detail',
    '.ds-screen__main', '.ds-screen__support', '.ds-screen__pane',
    '.ds-dialog--adaptive[open]', '.ds-menu--adaptive .ds-menu__list',
    '.ds-menu--adaptive .ds-menu__title', '.ds-menu--adaptive .ds-menu__item']) {
    assert.ok(css.includes(cls), `CSS sem ${cls}`);
  }
  // compacto = abaixo de layout.breakpoint.sm (640px); tela cheia e folha
  assert.ok(css.includes('@media (max-width: 639px)'), 'corte compacto divergiu do breakpoint.sm');
  assert.ok(css.includes('height: 100dvh'), 'dialog adaptativo sem tela cheia');
  assert.ok(css.includes('inset: auto 0 0 0'), 'menu adaptativo sem folha na base');
  assert.ok(css.includes('min-height: 48px'), 'folha sem alvo de toque de 48px');
  // presets empilham e só abrem colunas nas faixas declaradas
  assert.ok(css.includes('@media (min-width: 1024px)'), 'lista-detalhe/apoio sem faixa expandida');
  assert.ok(css.includes('@media (min-width: 768px)'), 'tela dividida sem faixa média');
  const padroes = read('apps/docs/src/pages/padroes.astro');
  for (const term of ['Presets de tela', 'ds-screen--list-detail', 'ds-dialog--adaptive', 'ds-menu--adaptive']) {
    assert.ok(padroes.includes(term), `padrões sem ${term}`);
  }
  assert.ok(read('apps/docs/src/components/previews/DialogPreview.astro').includes('ds-dialog--adaptive'));
  assert.ok(read('apps/docs/src/components/previews/MenuPreview.astro').includes('ds-menu--adaptive'));
  assert.ok(read('packages/react/src/Dialog.tsx').includes('adaptive?: boolean'));
  assert.ok(read('packages/react/src/Menu.tsx').includes('adaptive?: boolean'));
  const screen = read('packages/react/src/Screen.tsx');
  assert.ok(screen.includes('CerneScreen') && screen.includes("'list-detail'"), 'CerneScreen ausente');
});

test('painel não herda radius de controle; demo escura sem cor da marca-mãe (27/12/2026)', () => {
  const component = flattenTokens(readJson('packages/tokens/src/component.tokens.json'));
  // painel aberto é superfície: marca pill (Floresta) não vira elipse
  for (const comp of ['autocomplete', 'datePicker', 'treeView']) {
    assert.equal(component.get(`component.${comp}.panelRadius`).$value, '{radius.surface}',
      `${comp}.panelRadius deve ser radius.surface`);
  }
  const css = read('packages/components/src/cerne.css');
  for (const v of ['--ds-component-autocomplete-panel-radius',
    '--ds-component-date-picker-panel-radius', '--ds-component-tree-view-panel-radius']) {
    assert.ok(css.includes(`border-radius: var(${v})`), `CSS sem ${v}`);
  }
  // checkbox nunca círculo, qualquer que seja a marca
  assert.ok(css.includes('border-radius: min(var(--ds-component-checkbox-radius), 40%)'));
  // escuro das demos tingido pela própria família: nada de night/warm/wood
  for (const f of ['demo-floresta.dark', 'demo-terracota.dark']) {
    const tokens = flattenTokens(readJson(`packages/tokens/src/brands/${f}.tokens.json`));
    for (const [name, token] of tokens) {
      assert.ok(!/\{color\.(night|warm|wood)\./.test(String(token.$value)),
        `${f}: ${name} usa cor da marca-mãe (${token.$value})`);
    }
  }
});

test('JS de comportamento: tabs, dialog, toast, contador, accordion, tabela, avatar e loading', () => {
  const js = read('packages/components/src/cerne.js');
  for (const term of ['ArrowRight', 'ArrowLeft', 'Home', 'End', 'aria-selected',
    'showModal', 'data-ds-dialog-open', 'data-ds-toast-dismiss',
    'data-ds-counter-for', 'data-ds-accordion', 'aria-sort', 'data-ds-table',
    'data-ds-avatar-img', 'aria-busy', 'data-ds-menu', 'data-ds-command-palette',
    'data-ds-copy', 'data-ds-slider-readout-for', 'data-ds-search-clear', 'data-ds-autocomplete', 'aria-activedescendant', 'data-ds-datagrid', 'data-ds-datepicker', 'aria-current', 'data-ds-rating', 'data-ds-treeview', 'ds-drawer']) {
    assert.ok(js.includes(term), `comportamento ausente: ${term}`);
  }
});

// ---------- HTML gerado: acessibilidade determinística ----------
const distDir = path.join(root, 'apps/docs/dist');
const registrySlugs = readJson('apps/docs/src/lib/registry.json').map((c) => c.slug);
const pages = [
  'index.html', 'tokens/index.html', 'componentes/index.html', 'padroes/index.html',
  'fundamentos/index.html', 'agentes/index.html',
  ...registrySlugs.map((s) => `componentes/${s}/index.html`),
];

test('site gerado existe (rode npm run ci ou o build antes)', () => {
  assert.ok(existsSync(distDir), 'apps/docs/dist ausente — build do site não rodou');
  for (const page of pages) assert.ok(existsSync(path.join(distDir, page)), `página ausente: ${page}`);
});

for (const page of pages) {
  test(`HTML acessível (regras determinísticas): ${page}`, () => {
    // Remove script/style: comentários e strings não são marcação.
    const html = readFileSync(path.join(distDir, page), 'utf8')
      .replace(/<script[\s\S]*?<\/script>/g, '')
      .replace(/<style[\s\S]*?<\/style>/g, '');
    assert.ok(html.includes('lang="pt-BR"'), 'lang ausente');
    assert.equal((html.match(/<h1[\s>]/g) ?? []).length, 1, 'deve haver exatamente um h1');

    // ids únicos
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `ids duplicados: ${ids.filter((v, i) => ids.indexOf(v) !== i)}`);
    const idSet = new Set(ids);

    // todo label[for] aponta para controle existente
    for (const m of html.matchAll(/<label[^>]*\bfor="([^"]+)"/g)) {
      assert.ok(idSet.has(m[1]), `label for="${m[1]}" sem controle correspondente`);
    }
    // todo campo de formulário tem nome acessível (label for, label ancestral ou aria-label)
    for (const m of html.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) {
      const attrs = m[2];
      if (/type="(hidden|submit)"/.test(attrs)) continue;
      // Espécimes Faça/Não faça são decorativos (aria-hidden + inert, tabindex=-1).
      if (/tabindex="-1"/.test(attrs)) continue;
      const id = attrs.match(/\bid="([^"]+)"/)?.[1];
      const hasLabel = id && html.includes(`for="${id}"`);
      const hasAria = /aria-label(ledby)?=/.test(attrs);
      // checkbox dentro de <label> ancestral: procura o label aberto mais próximo antes
      const before = html.slice(Math.max(0, m.index - 400), m.index);
      const wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label>');
      assert.ok(hasLabel || hasAria || wrapped, `campo sem nome acessível: <${m[1]}${attrs}>`);
    }
    // aria-describedby / aria-labelledby / aria-controls apontam para ids reais
    for (const m of html.matchAll(/aria-(?:describedby|labelledby|controls)="([^"]+)"/g)) {
      for (const ref of m[1].split(/\s+/)) {
        assert.ok(idSet.has(ref), `aria referencia id inexistente: ${ref}`);
      }
    }
    // botões sempre com type explícito
    for (const m of html.matchAll(/<button\b([^>]*)>/g)) {
      assert.ok(/\btype="(button|submit|reset)"/.test(m[1]), `button sem type: <button${m[1]}>`);
    }
    // imagens com alt
    for (const m of html.matchAll(/<img\b([^>]*)>/g)) {
      assert.ok(/\balt=/.test(m[1]), `img sem alt: <img${m[1]}>`);
    }
    // dialog nomeado
    for (const m of html.matchAll(/<dialog\b([^>]*)>/g)) {
      assert.ok(/aria-label(ledby)?=/.test(m[1]), 'dialog sem nome acessível');
    }
    // tabs: tablist com tabs selecionáveis e painéis associados
    if (html.includes('role="tablist"')) {
      assert.ok(html.includes('role="tab"') && html.includes('role="tabpanel"'));
      assert.ok(/aria-selected="true"/.test(html), 'nenhuma aba selecionada');
    }
  });
}

test('previews vivos presentes nas páginas de componente e padrões', () => {
  const expect = {
    'componentes/input/index.html': ['ds-input', 'aria-invalid="true"', 'input-email-error'],
    'componentes/select/index.html': ['ds-select', 'select-cidade-error'],
    'componentes/checkbox/index.html': ['ds-checkbox__box', 'type="checkbox"'],
    'componentes/card/index.html': ['ds-card__title'],
    'componentes/dialog/index.html': ['<dialog', 'data-ds-dialog-open'],
    'componentes/tabs/index.html': ['role="tablist"', 'ArrowRight'],
    'componentes/toast/index.html': ['ds-toast--error', 'role="alert"', 'aria-live'],
    'componentes/radio/index.html': ['ds-radio__circle', 'type="radio"', '<fieldset', 'radio-plano-error'],
    'componentes/switch/index.html': ['ds-switch__track', 'role="switch"'],
    'componentes/textarea/index.html': ['ds-textarea', 'data-ds-counter-for', 'aria-invalid="true"'],
    'componentes/badge/index.html': ['ds-badge--success', 'ds-badge--error', 'nunca é clicável'],
    'componentes/avatar/index.html': ['ds-avatar--overflow', 'ds-visually-hidden', 'online'],
    'componentes/accordion/index.html': ['<details', 'ds-accordion__summary', 'data-ds-accordion="single"'],
    'componentes/breadcrumb/index.html': ['ds-breadcrumb__current', 'aria-current="page"'],
    'componentes/table/index.html': ['<caption', 'scope="col"', 'data-ds-table', 'ds-table__empty'],
    'componentes/button/index.html': ['ds-button--danger', 'aria-busy="true"', 'ds-button__spinner'],
    'componentes/link/index.html': ['ds-link--pending', 'ds-link--external'],
    'componentes/icon-button/index.html': ['ds-icon-button', 'aria-label='],
    'componentes/tag/index.html': ['ds-tag', 'aria-pressed='],
    'componentes/kbd/index.html': ['ds-kbd'],
    'componentes/divider/index.html': ['ds-divider'],
    'componentes/callout/index.html': ['ds-callout', 'ds-blockquote'],
    'componentes/code-block/index.html': ['ds-code-block', 'data-ds-copy'],
    'componentes/figure/index.html': ['ds-figure', 'ds-figure__caption'],
    'componentes/slider/index.html': ['ds-slider__input', 'data-ds-slider-readout-for'],
    'componentes/empty-state/index.html': ['ds-empty-state'],
    'componentes/pagination/index.html': ['ds-pagination'],
    'componentes/menu/index.html': ['ds-menu', 'aria-haspopup="menu"', 'aria-expanded='],
    'componentes/search-field/index.html': ['ds-search-field__input', 'ds-search-field--trigger'],
    'componentes/command-palette/index.html': ['ds-command-palette', 'data-ds-command-filter', 'role="listbox"'],
    'componentes/header/index.html': ['ds-header', 'aria-current="page"'],
    'componentes/footer/index.html': ['ds-footer', 'data-ds-copy'],
    'componentes/sidebar/index.html': ['ds-sidebar', 'ds-sidebar__empty'],
    'componentes/list-row/index.html': ['ds-list-row', 'ds-list-row--empty'],
    'componentes/skip-link/index.html': ['ds-skip-link', 'conteudo-preview'],
    'componentes/media-card/index.html': ['ds-media-card', 'ds-media-card--featured', 'ds-media-card--overlay', 'ds-media-card__tags-text'],
    'componentes/stat/index.html': ['ds-stat__value', '2,8'],
    'componentes/timeline/index.html': ['ds-timeline', '2013–2017'],
    'componentes/description-list/index.html': ['ds-description-list', '<dt', '<dd'],
    'componentes/autocomplete/index.html': ['ds-autocomplete', 'role="combobox"', 'aria-activedescendant'],
    'componentes/skeleton/index.html': ['ds-skeleton--circle', 'aria-hidden="true"', 'role="status"'],
    'componentes/progress/index.html': ['ds-progress__bar', 'value="65"', 'Indeterminado'],
    'componentes/stepper/index.html': ['ds-stepper', 'aria-current="step"', 'concluída'],
    'componentes/data-grid/index.html': ['ds-data-grid', 'data-ds-datagrid', 'Selecionar Autocomplete', 'Página 1 de 3'],
    'componentes/date-picker/index.html': ['ds-date-picker', 'data-ds-datepicker-toggle', 'aria-haspopup="dialog"', '31 de fevereiro não existe'],
    'componentes/rating/index.html': ['ds-rating', 'name="rating-atendimento"', 'Avaliação: 4 de 5'],
    'componentes/tree-view/index.html': ['ds-tree-view', 'role="tree"', 'aria-expanded="true"'],
    'componentes/drawer/index.html': ['ds-drawer', 'ds-drawer--left', 'data-ds-dialog-open="drawer-detalhe"'],
    'padroes/index.html': ['padrao-formulario', 'padrao-dialog-excluir', 'aria-live', 'ds-table', 'ds-breadcrumb__current', 'ds-button--danger', 'Hero com busca', 'Cabeçalho de artigo e de case', 'Página 404', 'Índice editorial', 'ds-command-palette'],
    'tokens/index.html': ['component.button.primary.background', 'Justificativa'],
  };
  for (const [page, terms] of Object.entries(expect)) {
    const html = readFileSync(path.join(distDir, page), 'utf8').replaceAll('<wbr>', '');
    for (const term of terms) assert.ok(html.includes(term), `${page} sem "${term}"`);
    if (page.startsWith('componentes/') || page === 'padroes/index.html') {
      assert.ok(html.includes('data-set-brand="cerne"'), `${page} sem seletor de marca`);
      assert.ok(html.includes('data-set-mode="dark"'), `${page} sem seletor de modo`);
    }
  }
});

// ---------- contrato página ↔ registro ----------
test('registro e páginas cobrem os 48 componentes', () => {
  const registry = readJson('apps/docs/src/lib/registry.json');
  assert.equal(registry.length, 48);
  const files = readdirSync(path.join(root, 'apps/docs/src/content/componentes'));
  for (const c of registry) assert.ok(files.includes(`${c.slug}.md`), `página ausente: ${c.slug}`);
});


// ---------- densidade, alto contraste e camadas (19/12/2026) ----------
test('densidade: confortável é o padrão histórico e compacto aperta', () => {
  const css = read('packages/tokens/dist/themes.css');
  assert.ok(css.includes('[data-density="comfortable"]'), 'bloco confortável ausente');
  assert.ok(css.includes('[data-density="compact"]'), 'bloco compacto ausente');
  const compact = css.split('[data-density="compact"]')[1];
  assert.ok(compact.includes('--ds-component-button-min-height: 32px'), 'Button compacto deveria ter 32px');
  assert.ok(compact.includes('--ds-component-input-min-height: 36px'), 'campo compacto deveria ter 36px');
  const comfortable = css.split('[data-density="comfortable"]')[1].split('[data-density="compact"]')[0];
  assert.ok(comfortable.includes('--ds-component-button-min-height: 40px'), 'padrão do Button mudou');
  assert.ok(comfortable.includes('--ds-component-input-min-height: 44px'), 'padrão do campo mudou');
  // caminho de falha: compacto maior que confortável é rejeitado
  const foundation = flattenTokens(readJson('packages/tokens/src/foundation.tokens.json'));
  const broken = readJson('packages/tokens/src/density.compact.tokens.json');
  broken.density.control.minHeight.$value.value = 48;
  assert.throws(() => densityCss(foundation, broken), /\[DENSITY\]/);
  assert.equal(Object.keys(DENSITY_COMPONENT_MAP).length, 9);
  const componentsCss = read('packages/components/src/cerne.css');
  for (const v of ['--ds-component-button-min-height', '--ds-component-input-padding-block',
    '--ds-component-search-field-min-height', '--ds-component-list-row-padding-block',
    '--ds-component-table-cell-padding-block']) {
    assert.ok(componentsCss.includes(`var(${v},`), `${v} não consumido no CSS`);
  }
});

test('alto contraste: só marca-mãe, AAA para texto validado', () => {
  const css = read('packages/tokens/dist/themes.css');
  assert.ok(css.includes('[data-brand="cerne"][data-mode="contrast"]'), 'seletor contrast ausente');
  assert.ok(!css.includes('demo-terracota"][data-mode="contrast"]'), 'demo não deveria ter contrast');
  assert.ok(!css.includes('demo-floresta"][data-mode="contrast"]'), 'demo não deveria ter contrast');
  assert.equal(contrastMinimum(4.5, 'contrast'), 7);
  assert.equal(contrastMinimum(3, 'contrast'), 4.5);
  assert.equal(contrastMinimum(4.5, 'dark'), 4.5);
  // caminho de falha: enfraquecer o texto quebra o gate AAA
  const primitive = flattenTokens(readJson('packages/tokens/src/primitive.tokens.json'));
  const foundation = flattenTokens(readJson('packages/tokens/src/foundation.tokens.json'));
  const component = flattenTokens(readJson('packages/tokens/src/component.tokens.json'));
  const broken = readJson('packages/tokens/src/brands/cerne.contrast.tokens.json');
  broken.color.text.primary.$value = '{color.warm.500}';
  const result = validateBrand(readJson('packages/tokens/src/brands/cerne.tokens.json'),
    primitive, component, { foundationTokens: foundation, darkOverrides: broken, mode: 'contrast' });
  assert.ok(result.errors.some((e) => e.includes('[THEME_CONTRAST]') && e.includes('alto contraste')),
    'gate AAA deveria bloquear texto fraco');
});

test('camadas de superfície: tokens, classes e contraste de texto', () => {
  const css = read('packages/tokens/dist/themes.css');
  for (const v of ['--ds-color-layer-01', '--ds-color-layer-02', '--ds-color-layer-03']) {
    assert.ok(css.includes(`${v}:`), `${v} ausente no CSS gerado`);
  }
  const componentsCss = read('packages/components/src/cerne.css');
  for (const cls of ['.ds-layer-01', '.ds-layer-02', '.ds-layer-03']) {
    assert.ok(componentsCss.includes(cls), `${cls} ausente`);
  }
  const layerPairs = CONTRAST_PAIRS.filter(([, bg]) => bg.startsWith('color.layer.'));
  assert.equal(layerPairs.length, 6, 'texto primário/secundário × 3 camadas');
  assert.ok(contrastRatio('#000000', '#FFFFFF') >= 7);
});

// ---------- fundação de layout (24/12/2026) ----------
test('layout: tokens existem, CSS consome e media queries espelham breakpoints', () => {
  const foundation = flattenTokens(readJson('packages/tokens/src/foundation.tokens.json'));
  const layout = [...foundation.keys()].filter((k) => k.startsWith('layout.'));
  assert.equal(layout.length, 31, `esperava 31 tokens de layout, há ${layout.length}`);
  for (const p of layout) assert.ok(REQUIRED_TOKENS.includes(p), `${p} fora dos obrigatórios`);
  const css = read('packages/components/src/cerne.css');
  for (const v of ['--ds-layout-surface-dialog', '--ds-layout-surface-drawer',
    '--ds-layout-surface-field', '--ds-layout-surface-sidebar', '--ds-layout-container-max-width',
    '--ds-layout-grid-columns']) {
    assert.ok(css.includes(`var(${v})`), `${v} não consumido no cerne.css`);
  }
  // breakpoint não pode ser var() em media query: literais devem igualar os tokens
  for (const bp of ['sm', 'md', 'lg']) {
    const px = foundation.get(`layout.breakpoint.${bp}`).$value.value;
    assert.ok(css.includes(`@media (min-width: ${px}px)`), `media query de ${bp} (${px}px) divergiu do token`);
  }
  const themes = read('packages/tokens/dist/themes.css');
  assert.ok(themes.includes('--ds-layout-container-max-width: 1180px'));
});

test('ritmo vertical, primeira linha e Switch neutro 31/12/2026', () => {
  const foundation = flattenTokens(readJson('packages/tokens/src/foundation.tokens.json'));
  const v = (k) => foundation.get(`layout.stack.${k}`).$value.value;
  assert.ok(v('fieldGap') < v('gapTight') && v('gapTight') < v('gap')
    && v('gap') < v('gapLoose') && v('gapLoose') < v('gapSection'),
    'relação do ritmo vertical quebrada (campo < correlatos < padrão < grupo < seção)');
  // números do mantenedor (31/12/2026): 4px dentro do campo
  // (rótulo→ajuda→controle→erro), 16px entre um campo e outro
  assert.equal(v('fieldGap'), 4, 'dentro do campo deveria ser 4px');
  assert.equal(v('gap'), 16, 'entre um campo e outro deveria ser 16px');
  const css = read('packages/components/src/cerne.css');
  for (const s of ['.ds-stack { display: grid; grid-template-columns: minmax(0, 1fr); gap: var(--ds-layout-stack-gap);',
    '.ds-stack > * { margin-block: 0; min-width: 0; }', '.ds-cluster {',
    'gap: var(--ds-layout-stack-gap-loose);', '.ds-first-line {',
    '.ds-toast__icon { display: inline-flex; align-items: center; flex: none; height: calc(1em * var(--ds-font-line-height-body)); }',
    'margin-block: calc((1em * var(--ds-font-line-height-body) - 44px) / 2);']) {
    assert.ok(css.includes(s), `regra ausente no CSS: ${s}`);
  }
  // Switch desligado neutro/claro, ligado na ação; pares no gate de contraste
  const comp = flattenTokens(readJson('packages/tokens/src/component.tokens.json'));
  assert.equal(comp.get('component.switch.track.background').$value, '{color.action.secondary.background}');
  assert.equal(comp.get('component.switch.thumb.background').$value, '{color.text.secondary}');
  assert.equal(comp.get('component.switch.checked.background').$value, '{color.action.primary.background}');
  const pares = CONTRAST_PAIRS.map(([f, b]) => `${f}|${b}`);
  for (const par of ['color.text.secondary|color.action.secondary.background',
    'color.action.primary.background|color.action.secondary.background']) {
    assert.ok(pares.includes(par), `par de contraste do Switch fora do gate: ${par}`);
  }
  // primeira linha: o 1em da margem do controle é o tamanho do rótulo —
  // sem font herdada o input usa ~13px do navegador e nasce ~2px alto
  for (const cls of ['.ds-checkbox__box', '.ds-radio__circle', '.ds-switch__track']) {
    const def = css.slice(css.indexOf(cls + ' {\n  /* font herdada'));
    assert.ok(def.slice(0, 400).includes('font: inherit;'), `${cls} sem font herdada (centro da primeira linha quebra)`);
  }
  // docs consomem o ritmo do núcleo, não sobrescrevem o campo
  const globalCss = read('apps/docs/src/styles/global.css');
  assert.ok(!globalCss.includes('--docs-gap'), 'docs voltaram a sobrescrever o ritmo do núcleo');
  assert.ok(!/\.ds-field \{ gap:/.test(globalCss), 'docs sobrescrevendo o gap do ds-field');
  // Checkbox/Radio desmarcados: caixa clara, marcado na ação (inconfundível)
  assert.equal(comp.get('component.checkbox.box.background').$value, '{color.surface.raised}');
  assert.equal(comp.get('component.radio.box.background').$value, '{color.surface.raised}');
});

// ---------- fila diária 30/12/2026 ----------
test('Checkbox/Radio: ajuda fora do nome acessível (núcleo + React)', () => {
  const css = read('packages/components/src/cerne.css');
  // grade do núcleo: caixa/círculo atravessa, rótulo e ajuda na coluna 2
  assert.ok(css.includes('.ds-checkbox > .ds-checkbox__help { grid-column: 2; }'), 'ajuda do Checkbox fora da grade');
  assert.ok(css.includes('.ds-radio > .ds-radio__help { grid-column: 2; }'), 'ajuda do Radio fora da grade');
  // previews: ajuda ligada por aria-describedby, nunca dentro do label
  const checkbox = read('apps/docs/src/components/previews/CheckboxPreview.astro');
  assert.ok(checkbox.includes('aria-describedby="checkbox-novidades-help"'), 'preview do Checkbox sem aria-describedby');
  const radio = read('apps/docs/src/components/previews/RadioPreview.astro');
  assert.ok(radio.includes('aria-describedby="radio-entrega-email-help"'), 'preview do Radio sem aria-describedby');
  for (const preview of [checkbox, radio]) {
    for (const [, inner] of preview.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/g)) {
      assert.ok(!/__(help)/.test(inner), 'ajuda dentro do label no preview');
    }
  }
  // React: campo + botão, ajuda no slot de descrição (como o Switch)
  const reactCheckbox = read('packages/react/src/Checkbox.tsx');
  assert.ok(reactCheckbox.includes('CheckboxField') && reactCheckbox.includes('slot="description"'), 'Checkbox React sem CheckboxField/descrição');
  const reactRadio = read('packages/react/src/Radio.tsx');
  assert.ok(reactRadio.includes('RadioField') && reactRadio.includes('slot="description"'), 'Radio React sem RadioField/descrição');
});

test('cantos concêntricos: raio interno = contêiner − respiro, piso zero', () => {
  const css = read('packages/components/src/cerne.css');
  // contêineres publicam a variável já calculada com o respiro real
  for (const formula of [
    '--ds-nested-radius: max(0px, calc(var(--ds-component-card-radius) - 24px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-dialog-radius) - 28px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-drawer-radius) - 28px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-figure-radius) - 16px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-menu-radius) - 6px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-menu-radius) - 8px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-autocomplete-panel-radius) - 6px));',
    '--ds-nested-radius: max(0px, calc(var(--ds-component-command-palette-radius) - 8px));',
  ]) {
    assert.ok(css.includes(formula), `fórmula concêntrica ausente: ${formula}`);
  }
  // filhos aninhados consomem a variável, não raio solto
  assert.ok(css.includes('.ds-nested-surface { border-radius: var(--ds-nested-radius, var(--ds-radius-surface)); }'), 'utilitário ds-nested-surface ausente');
  assert.ok(css.includes('.ds-figure img, .ds-figure svg { max-width: 100%; height: auto; display: block; border-radius: var(--ds-nested-radius); }'), 'mídia da Figure sem raio concêntrico');
  assert.ok((css.match(/border-radius: var\(--ds-nested-radius, var\(--ds-radius-control\)\);/g) || []).length >= 3, 'item/opção/resultado sem raio concêntrico');
  // respiro zero (MediaCard): recorte pelo overflow, sem raio próprio na mídia
  assert.ok(/\.ds-media-card \{\n  display: grid;\n  overflow: hidden;/.test(css), 'MediaCard sem recorte concêntrico');
  // regra declarada nos fundamentos
  const fundamentos = read('apps/docs/src/pages/fundamentos.astro');
  assert.ok(fundamentos.includes('Cantos concêntricos') && fundamentos.includes('--ds-nested-radius'), 'fundamentos sem a regra concêntrica');
});

test('cantos da tela: declarado vence, aproximação só com sinal, desconhecido é zero', () => {
  // heurística pura: insets de notch/ilha/home indicator ligam a aproximação
  assert.equal(estimateScreenCornerRadius({ top: 59, bottom: 34 }, 40), 40);
  assert.equal(estimateScreenCornerRadius({ left: 59, right: 59, bottom: 20 }, 40), 40);
  assert.equal(estimateScreenCornerRadius({ top: 20, bottom: 0 }, 40), 0, 'tela reta não inventa curva');
  assert.equal(estimateScreenCornerRadius({}, 40), 0);
  assert.equal(estimateScreenCornerRadius({ top: 59 }, 0), 0, 'aproximação zero desliga');
  const css = read('packages/components/src/cerne.css');
  // contrato: variáveis, desligar, utilitários com respiro concêntrico
  for (const trecho of [
    '--ds-screen-radius-resolved: var(--ds-screen-radius);',
    "html[data-ds-screen-corners='off']",
    '--ds-edge-radius-top-left: max(0px, calc(var(--ds-screen-radius-top-left, var(--ds-screen-radius-resolved)) - var(--ds-edge-gap)));',
    '.ds-edge-top { border-radius: var(--ds-edge-radius-top-left) var(--ds-edge-radius-top-right) 0 0; }',
    '.ds-edge-bottom { border-radius: 0 0 var(--ds-edge-radius-bottom-right) var(--ds-edge-radius-bottom-left); }',
    '.ds-edge-fullscreen {',
  ]) assert.ok(css.includes(trecho), `contrato de borda ausente: ${trecho}`);
  // componentes de borda consomem: canto encostado = tela, livre = marca
  assert.ok(css.includes('border-radius: var(--ds-screen-radius-top-left, var(--ds-screen-radius-resolved)) var(--ds-screen-radius-top-right, var(--ds-screen-radius-resolved)) 0 0;'), 'Header sem curva da tela');
  assert.ok(css.includes('border-radius: 0 0 var(--ds-screen-radius-bottom-right, var(--ds-screen-radius-resolved)) var(--ds-screen-radius-bottom-left, var(--ds-screen-radius-resolved));'), 'Footer sem curva da tela');
  assert.ok(css.includes('border-radius: var(--ds-component-drawer-radius) var(--ds-screen-radius-top-right, var(--ds-screen-radius-resolved)) var(--ds-screen-radius-bottom-right, var(--ds-screen-radius-resolved)) var(--ds-component-drawer-radius);'), 'Drawer sem curva no lado encostado');
  const reactCss = read('packages/react/src/react.css');
  assert.ok(reactCss.includes('--ds-screen-radius-bottom-right'), 'React sem paridade de borda');
  // runtime registra a origem e respeita desligado/declarado
  const js = read('packages/components/src/cerne.js');
  for (const origem of ["'declarado'", "'aproximado'", "'desconhecido'", "'desligado'"]) {
    assert.ok(js.includes(origem), `origem ${origem} não registrada`);
  }
  // marca declara a realização; schema e validador conhecem o enum
  assert.ok(read('schemas/brand.schema.json').includes('"cantosDaTela"'), 'schema sem cantosDaTela');
  assert.ok(read('tools/validate-brand.mjs').includes("cantosDaTela: ['adaptativo', 'fixo']"), 'validador sem cantosDaTela');
  const fundamentos = read('apps/docs/src/pages/fundamentos.astro');
  assert.ok(fundamentos.includes('Cantos da tela') && fundamentos.includes('não expõe o'), 'fundamentos sem o contrato/limite honesto');
});
