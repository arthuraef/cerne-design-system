// Build de tokens do Cerne — decisões do mantenedor de 18/12/2026:
// fonte canônica em DTCG 2025.10 (*.tokens.json), Style Dictionary 5.8.1
// como transformador oficial, gates próprios (cobertura, contraste AA,
// justificativa de token de componente) antes de gerar qualquer CSS.
// Marcas: Cerne (mãe) + Demo Terracota + Demo Floresta, claro e escuro.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// Style Dictionary é importado sob demanda em styleDictionaryCss():
// o site de docs importa os helpers puros deste módulo sem instalar
// as dependências da raiz (job Deploy docs só instala apps/docs).

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageDir = path.resolve(scriptDir, '..');
const srcDir = path.join(packageDir, 'src');
const brandsDir = path.join(srcDir, 'brands');
const distDir = path.join(packageDir, 'dist');
const distBrandsDir = path.join(distDir, 'brands');

export const BRAND_IDS = ['cerne', 'demo-terracota', 'demo-floresta'];
export const MODES = ['light', 'dark'];
/** Modos extras por marca: alto contraste existe só na marca-mãe. */
export const EXTRA_MODES = { cerne: ['contrast'] };
/** Compatibilidade documentada: IDs antigos (pré-decisão) → IDs atuais. */
export const LEGACY_BRAND_IDS = { 'brand-a': 'cerne', 'brand-b': 'demo-terracota', 'brand-c': 'demo-floresta' };

export const FOUNDATION_TOKENS = [
  'font.family.display', 'font.family.ui', 'font.family.mono', 'font.family.base',
  'font.size.caption', 'font.size.small', 'font.size.body', 'font.size.lede',
  'font.size.title', 'font.size.display',
  'font.weight.regular', 'font.weight.medium', 'font.weight.semibold', 'font.weight.bold',
  'font.lineHeight.tight', 'font.lineHeight.body',
  'motion.duration.fast', 'motion.duration.base', 'motion.duration.slow',
  'motion.easing.standard', 'motion.easing.emphasized',
  'icon.size.small', 'icon.size.base', 'icon.size.large', 'icon.strokeWidth',
  'density.control.minHeight', 'density.control.paddingInline',
  'density.field.minHeight', 'density.field.paddingBlock', 'density.field.paddingInline',
  'density.search.minHeight', 'density.list.paddingBlock',
  'density.table.paddingBlock', 'density.table.paddingInline',
  'layout.breakpoint.sm', 'layout.breakpoint.md', 'layout.breakpoint.lg',
  'layout.breakpoint.xl', 'layout.breakpoint.2xl',
  'layout.container.maxWidth', 'layout.container.narrow', 'layout.container.wide',
  'layout.container.gutterCompact', 'layout.container.gutter', 'layout.container.gutterWide',
  'layout.grid.columnsCompact', 'layout.grid.columnsMedium', 'layout.grid.columns',
  'layout.grid.gutter', 'layout.grid.gutterWide',
  'layout.surface.dialogSmall', 'layout.surface.dialog', 'layout.surface.dialogLarge',
  'layout.surface.drawer', 'layout.surface.sidebar', 'layout.surface.menu',
  'layout.surface.field', 'layout.surface.controlWide', 'layout.surface.reading',
  'layout.surface.headerHeight',
  'layout.stack.fieldGap', 'layout.stack.gapTight', 'layout.stack.gap',
  'layout.stack.gapLoose', 'layout.stack.gapSection',
  'border.width.hairline', 'border.width.subtle', 'border.width.standard',
  'border.width.strong', 'border.width.emphasis',
];

export const BRAND_TOKENS = [
  'color.surface.default', 'color.surface.raised', 'color.surface.inverse',
  'color.layer.01', 'color.layer.02', 'color.layer.03',
  'color.text.primary', 'color.text.secondary', 'color.text.inverse', 'color.text.onColor',
  'color.action.primary.background', 'color.action.primary.backgroundHover',
  'color.action.primary.backgroundPressed', 'color.action.primary.text',
  'color.action.secondary.background', 'color.action.secondary.backgroundHover',
  'color.action.secondary.backgroundPressed', 'color.action.secondary.text',
  'color.action.secondary.border', 'color.action.ghost.text',
  'color.action.ghost.backgroundHover', 'color.action.ghost.backgroundPressed',
  'color.action.danger.background', 'color.action.danger.backgroundHover',
  'color.action.danger.backgroundPressed',
  'color.action.danger.text',
  'color.focus.ring', 'color.focus.inverse',
  'color.disabled.background', 'color.disabled.text',
  'color.border.default', 'color.border.strong', 'color.border.selected',
  'color.chart.category.01', 'color.chart.category.02', 'color.chart.category.03',
  'color.chart.category.04', 'color.chart.category.05', 'color.chart.category.06',
  'color.chart.category.07', 'color.chart.category.08',
  'color.identity.01', 'color.identity.02', 'color.identity.03', 'color.identity.04',
  'color.identity.05', 'color.identity.06', 'color.identity.07', 'color.identity.08',
  'color.identity.text',
  'color.feedback.error.background', 'color.feedback.error.text', 'color.feedback.error.border',
  'color.feedback.success.background', 'color.feedback.success.text', 'color.feedback.success.border',
  'color.feedback.warning.background', 'color.feedback.warning.text', 'color.feedback.warning.border',
  'color.feedback.info.background', 'color.feedback.info.text', 'color.feedback.info.border',
  'color.overlay.background', 'radius.control', 'radius.surface', 'radius.pill', 'radius.screenFallback',
];

/** Todos os semânticos obrigatórios (fundação + marca). */
export const REQUIRED_TOKENS = [...BRAND_TOKENS, ...FOUNDATION_TOKENS];

export const CONTRAST_PAIRS = [
  ['color.text.primary', 'color.surface.default', 4.5, 'texto principal sobre superfície'],
  ['color.action.primary.text', 'color.action.primary.background', 4.5, 'texto do Button primário'],
  ['color.action.primary.text', 'color.action.primary.backgroundHover', 4.5, 'texto do Button primário em hover'],
  ['color.action.secondary.text', 'color.action.secondary.background', 4.5, 'texto do Button secundário'],
  // Estados de interação (rotina 24/12/2026): pressed em todas as variantes
  // e hover que faltava em secondary/ghost — cada par texto×fundo validado.
  ['color.action.primary.text', 'color.action.primary.backgroundPressed', 4.5, 'texto do Button primário pressionado'],
  ['color.action.secondary.text', 'color.action.secondary.backgroundHover', 4.5, 'texto do Button secundário em hover'],
  ['color.action.secondary.text', 'color.action.secondary.backgroundPressed', 4.5, 'texto do Button secundário pressionado'],
  ['color.action.ghost.text', 'color.action.ghost.backgroundHover', 4.5, 'texto do Button ghost em hover'],
  ['color.action.ghost.text', 'color.action.ghost.backgroundPressed', 4.5, 'texto do Button ghost pressionado'],
  ['color.action.danger.text', 'color.action.danger.backgroundPressed', 4.5, 'texto do Button danger pressionado'],
  ['color.text.inverse', 'color.action.primary.backgroundHover', 4.5, 'texto invertido sobre hover do MediaCard destaque'],
  ['color.action.ghost.text', 'color.surface.default', 4.5, 'texto do Button ghost'],
  ['color.focus.ring', 'color.surface.default', 3, 'anel de foco sobre superfície'],
  ['color.action.secondary.border', 'color.surface.default', 3, 'borda essencial do Button secundário'],
  ['color.text.secondary', 'color.surface.default', 4.5, 'texto secundário sobre superfície'],
  ['color.text.secondary', 'color.surface.raised', 4.5, 'texto secundário sobre superfície elevada'],
  ['color.text.primary', 'color.surface.raised', 4.5, 'texto principal sobre superfície elevada'],
  ['color.border.strong', 'color.surface.default', 3, 'borda essencial de campo sobre superfície'],
  ['color.feedback.error.text', 'color.feedback.error.background', 4.5, 'texto de erro sobre fundo de erro'],
  ['color.feedback.success.text', 'color.feedback.success.background', 4.5, 'texto de sucesso sobre fundo de sucesso'],
  ['color.feedback.warning.text', 'color.feedback.warning.background', 4.5, 'texto de aviso sobre fundo de aviso'],
  ['color.feedback.info.text', 'color.feedback.info.background', 4.5, 'texto informativo sobre fundo informativo'],
  ['color.feedback.error.text', 'color.surface.default', 4.5, 'mensagem de erro de campo sobre superfície'],
  // Expansão 18/12/2026 (39 componentes): combinações novas declaradas.
  ['color.action.danger.text', 'color.action.danger.background', 4.5, 'texto do Button danger'],
  ['color.action.danger.text', 'color.action.danger.backgroundHover', 4.5, 'texto do Button danger em hover'],
  ['color.feedback.success.border', 'color.surface.default', 3, 'ponto de presença e borda de sucesso sobre superfície'],
  ['color.feedback.success.border', 'color.surface.raised', 3, 'ponto de presença sobre superfície elevada'],
  ['color.feedback.error.border', 'color.surface.default', 3, 'borda de Badge de erro sobre superfície'],
  ['color.feedback.warning.border', 'color.surface.default', 3, 'borda de Badge de aviso sobre superfície'],
  ['color.feedback.info.border', 'color.surface.default', 3, 'borda de Badge informativo sobre superfície'],
  ['color.action.secondary.border', 'color.surface.default', 3, 'borda de Badge neutro e Avatar excedente sobre superfície'],
  ['color.text.primary', 'color.action.secondary.background', 4.5, 'cabeçalho de Table e iniciais de Avatar sobre fundo secundário'],
  ['color.text.secondary', 'color.action.secondary.background', 4.5, 'texto secundário sobre fundo secundário (linha zebra de Table)'],
  ['color.action.primary.background', 'color.surface.default', 3, 'trilho/ponto marcados de Radio e Switch sobre superfície'],
  ['color.action.primary.background', 'color.surface.raised', 3, 'marcador de Radio e Switch sobre superfície elevada'],
  ['color.text.secondary', 'color.action.secondary.background', 3, 'polegar do Switch desligado sobre o trilho neutro'],
  ['color.action.primary.background', 'color.action.secondary.background', 3, 'trilho ligado distinto do desligado neutro'],
  ['color.disabled.text', 'color.surface.default', 3, 'ponto de presença offline sobre superfície'],
  ['color.text.inverse', 'color.surface.inverse', 4.5, 'texto invertido sobre superfície invertida (destaque, código)'],
  // Camadas de superfície (modelo Carbon): texto legível em qualquer camada.
  ['color.text.primary', 'color.layer.01', 4.5, 'texto principal sobre camada 01'],
  ['color.text.primary', 'color.layer.02', 4.5, 'texto principal sobre camada 02'],
  ['color.text.primary', 'color.layer.03', 4.5, 'texto principal sobre camada 03'],
  ['color.text.secondary', 'color.layer.01', 4.5, 'texto secundário sobre camada 01'],
  ['color.text.secondary', 'color.layer.02', 4.5, 'texto secundário sobre camada 02'],
  ['color.text.secondary', 'color.layer.03', 4.5, 'texto secundário sobre camada 03'],
  // Auditoria externa (designsystems.surf, 24/12/2026): pares que faltavam.
  // onColor é o texto/ícone sobre preenchimento forte (feedback, primário,
  // perigo): branco no claro, tinta escura no escuro — nunca presumir branco.
  ['color.text.onColor', 'color.feedback.info.border', 4.5, 'texto/ícone on-color sobre info forte'],
  ['color.text.onColor', 'color.feedback.error.border', 4.5, 'texto/ícone on-color sobre erro forte'],
  ['color.text.onColor', 'color.feedback.success.border', 4.5, 'texto/ícone on-color sobre sucesso forte'],
  ['color.text.onColor', 'color.feedback.warning.border', 4.5, 'texto/ícone on-color sobre aviso forte'],
  ['color.text.onColor', 'color.action.primary.background', 4.5, 'texto/ícone on-color sobre ação primária'],
  ['color.text.onColor', 'color.action.danger.background', 4.5, 'texto/ícone on-color sobre perigo'],
  ['color.focus.inverse', 'color.surface.inverse', 3, 'anel de foco invertido sobre superfície invertida'],
  ['color.focus.inverse', 'color.action.primary.background', 3, 'anel de foco invertido sobre ação primária'],
  ['color.border.selected', 'color.surface.default', 3, 'borda de seleção sobre superfície'],
  ['color.border.selected', 'color.surface.raised', 3, 'borda de seleção sobre superfície elevada'],
  // Borda negativa/positiva/aviso/info também sobre superfície elevada e
  // sobre o próprio fundo suave (badge/callout aninhado) — auditoria
  // designsystems.surf 24/12/2026 apontou border.intent.negative a 2,97:1;
  // o par real (feedback.error.border × superfície) já passava em todos os
  // modos, e o primitivo escuro foi aprofundado para passar também sobre
  // canvas claro. Estes pares travam a regressão nos dois aninhamentos.
  ...['error', 'success', 'warning', 'info'].flatMap((intent) => [
    [`color.feedback.${intent}.border`, 'color.surface.raised', 3, `borda de ${intent} sobre superfície elevada`],
    [`color.feedback.${intent}.border`, `color.feedback.${intent}.background`, 3, `borda de ${intent} sobre fundo de ${intent}`],
  ]),
  ...['01', '02', '03', '04', '05', '06', '07', '08'].map((n) => [
    `color.chart.category.${n}`, 'color.surface.default', 3, `categoria ${n} de gráfico sobre superfície`,
  ]),
  // Identidade do Avatar sem foto (regras de avatar, 25/12/2026): iniciais
  // sobre cada cor de hash, em toda marca/modo; alto contraste sobe p/ 7:1.
  ...['01', '02', '03', '04', '05', '06', '07', '08'].map((n) => [
    'color.identity.text', `color.identity.${n}`, 4.5, `iniciais de Avatar sobre identidade ${n}`,
  ]),
  // Rotina 31/12/2026: hover de Checkbox/Radio/Tabs/Accordion.
  ['color.action.primary.backgroundHover', 'color.surface.default', 3, 'contorno/ponto de Radio marcado em hover sobre superfície'],
  ['color.action.primary.backgroundHover', 'color.surface.raised', 3, 'contorno/ponto de Radio marcado em hover sobre superfície elevada'],
  ['color.text.primary', 'color.action.ghost.backgroundHover', 4.5, 'título de Accordion em hover'],
  ['color.text.secondary', 'color.action.ghost.backgroundHover', 4.5, 'segmento não ativo de Tabs em hover'],
  // Rotina 02/01/2027: Menu disabled/pressed no núcleo.
  ['color.text.primary', 'color.action.secondary.backgroundPressed', 4.5, 'item de Menu pressionado'],
  ['color.disabled.text', 'color.surface.raised', 3, 'item de Menu desabilitado sobre superfície elevada'],
];

/** No modo contrast o mínimo sobe: texto AAA (7:1), não-texto 4,5:1. */
export function contrastMinimum(minimum, mode) {
  if (mode !== 'contrast') return minimum;
  return minimum >= 4.5 ? 7 : 4.5;
}

/** Tokens de componente que a densidade move (semântico -> componentes). */
export const DENSITY_COMPONENT_MAP = {
  'density.control.minHeight': ['component.button.minHeight'],
  'density.control.paddingInline': ['component.button.paddingInline'],
  'density.field.minHeight': ['component.input.minHeight', 'component.select.minHeight'],
  'density.field.paddingBlock': ['component.input.paddingBlock', 'component.select.paddingBlock'],
  'density.field.paddingInline': ['component.input.paddingInline', 'component.select.paddingInline'],
  'density.search.minHeight': ['component.searchField.minHeight'],
  'density.list.paddingBlock': ['component.listRow.paddingBlock'],
  'density.table.paddingBlock': ['component.table.cellPaddingBlock'],
  'density.table.paddingInline': ['component.table.cellPaddingInline'],
};

function isToken(value) {
  return value && typeof value === 'object' && '$value' in value;
}

export function flattenTokens(node, prefix = '', output = new Map(), inheritedType = null) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const tokenPath = prefix ? `${prefix}.${key}` : key;
    if (isToken(value)) {
      output.set(tokenPath, value.$type ? value : { ...value, $type: inheritedType });
    } else if (value && typeof value === 'object') {
      flattenTokens(value, tokenPath, output, value.$type ?? inheritedType);
    }
  }
  return output;
}

export function tokenMetadata(doc) {
  return doc?.$extensions?.['com.cerne'] ?? doc?.$metadata ?? {};
}

const DTCG_TYPES = new Set(['color', 'dimension', 'fontFamily', 'fontWeight', 'duration', 'cubicBezier', 'number']);

/** Valida a forma DTCG 2025.10 de um token (valor estruturado, não string legada). */
export function validateDtcgToken(tokenPath, token) {
  const errors = [];
  const v = token.$value;
  if (typeof v === 'string' && /^\{[^}]+\}$/.test(v)) return errors; // alias
  if (!DTCG_TYPES.has(token.$type)) {
    errors.push(`[DTCG] ${tokenPath}: $type ausente ou fora do DTCG 2025.10: ${token.$type ?? '(nenhum)'}`);
    return errors;
  }
  const bad = (expected) => errors.push(`[DTCG] ${tokenPath}: valor fora da forma 2025.10 para ${token.$type} (esperado ${expected}): ${JSON.stringify(v)}`);
  switch (token.$type) {
    case 'color':
      if (!v || typeof v !== 'object' || v.colorSpace !== 'srgb' || !Array.isArray(v.components) || v.components.length !== 3 || !/^#[0-9A-Fa-f]{6}$/.test(v.hex ?? '')) bad('{colorSpace:"srgb",components:[r,g,b],hex:"#RRGGBB"}');
      break;
    case 'dimension':
      if (!v || typeof v !== 'object' || typeof v.value !== 'number' || !['px', 'rem'].includes(v.unit)) bad('{value:number,unit:"px"|"rem"}');
      break;
    case 'duration':
      if (!v || typeof v !== 'object' || typeof v.value !== 'number' || !['ms', 's'].includes(v.unit)) bad('{value:number,unit:"ms"|"s"}');
      break;
    case 'fontFamily':
      if (!(typeof v === 'string' || (Array.isArray(v) && v.every((x) => typeof x === 'string')))) bad('string ou lista de strings');
      break;
    case 'fontWeight':
      if (!(typeof v === 'number' && v >= 1 && v <= 1000)) bad('número 1–1000');
      break;
    case 'cubicBezier':
      if (!(Array.isArray(v) && v.length === 4 && v.every((x) => typeof x === 'number') && v[0] >= 0 && v[0] <= 1 && v[2] >= 0 && v[2] <= 1)) bad('[x1,y1,x2,y2] com x em 0–1');
      break;
    case 'number':
      if (typeof v !== 'number') bad('número');
      break;
    default:
      break;
  }
  return errors;
}

export function resolveToken(tokenPath, tokens, stack = []) {
  if (stack.includes(tokenPath)) {
    throw new Error(`[TOKEN_CYCLE] Ciclo de alias: ${[...stack, tokenPath].join(' -> ')}`);
  }
  const token = tokens.get(tokenPath);
  if (!token) throw new Error(`[TOKEN_NOT_FOUND] Token não encontrado: ${tokenPath}`);
  const value = token.$value;
  if (typeof value === 'string') {
    const alias = value.match(/^\{([^}]+)\}$/);
    if (alias) return resolveToken(alias[1], tokens, [...stack, tokenPath]);
  }
  return value;
}

/** Converte um valor DTCG resolvido para a string CSS equivalente. */
export function cssValue(value, type) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    if ('hex' in value) return value.hex.toUpperCase();
    if ('value' in value && 'unit' in value) return `${value.value}${value.unit}`;
  }
  if (Array.isArray(value)) {
    if (type === 'cubicBezier') return `cubic-bezier(${value.join(', ')})`;
    return value.map((name) => (/\s/.test(name) && !/^(sans-serif|serif|monospace|system-ui|ui-monospace)$/.test(name) ? `'${name}'` : name)).join(', ');
  }
  return String(value);
}

export function resolveCssValue(tokenPath, tokens) {
  const token = tokens.get(tokenPath);
  return cssValue(resolveToken(tokenPath, tokens), token?.$type);
}

function hexToRgb(hex) {
  const match = /^#([0-9a-f]{6})$/i.exec(hex);
  if (!match) throw new Error(`[COLOR_FORMAT] Cor fora do formato #RRGGBB: ${hex}`);
  const value = Number.parseInt(match[1], 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function relativeLuminance(hex) {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function okLab(hex) {
  const [r, g, bl] = hexToRgb(hex).map((channel) => {
    const n = channel / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * bl);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * bl);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * bl);
  return [
    0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s,
  ];
}

/** ΔE em OKLab entre dois hex (distinguibilidade de categorias de gráfico). */
export function deltaEOkLab(a, b) {
  const [x, y] = [okLab(a), okLab(b)];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]);
}

/** Luminosidade percebida OKLCH (L) de um hex, em pontos 0–100. */
export function oklchLightness(hex) {
  return okLab(hex)[0] * 100;
}

/**
 * Distância percebida mínima entre degraus vizinhos de uma rampa
 * primitiva (rotina 28/12/2026, aprovado por Arthur em 25/12): degrau
 * novo a menos de 3 pontos OKLCH do vizinho é redundante — ou funde com
 * ele, ou os valores se afastam até o degrau ser percebido. O alvo de
 * contraste dos pares semânticos (CONTRAST_PAIRS) continua mandando:
 * afastar degrau nunca pode reprovar par validado.
 * Fora da regra: séries categóricas de gráfico (chartLight/Dark/Contrast
 * distinguem por matiz, não por escada de luminosidade) e conjuntos de
 * papéis sem numeração de degrau (feedbackDark).
 */
export const RAMP_MIN_STEP = 3;
export const RAMP_EXEMPT_FAMILIES = ['chartLight', 'chartDark', 'chartContrast'];

export function validatePrimitiveRamps(primitiveTokens) {
  const errors = [];
  const families = new Map();
  for (const [tokenPath, token] of primitiveTokens) {
    const match = /^color\.([^.]+)\.(\d+)$/.exec(tokenPath);
    if (!match || RAMP_EXEMPT_FAMILIES.includes(match[1])) continue;
    const hex = token.$value?.hex ?? token.$value;
    if (typeof hex !== 'string') continue;
    if (!families.has(match[1])) families.set(match[1], []);
    families.get(match[1]).push({ step: Number(match[2]), tokenPath, hex });
  }
  for (const steps of families.values()) {
    steps.sort((a, b) => a.step - b.step);
    for (let i = 1; i < steps.length; i += 1) {
      const delta = Math.abs(oklchLightness(steps[i].hex) - oklchLightness(steps[i - 1].hex));
      if (delta < RAMP_MIN_STEP) {
        errors.push(
          `[RAMP_STEP] ${steps[i - 1].tokenPath} (${steps[i - 1].hex}) e ${steps[i].tokenPath} (${steps[i].hex}) distam ${delta.toFixed(1)} pontos de luminosidade OKLCH (< ${RAMP_MIN_STEP}): degrau redundante. Funda os degraus ou afaste os valores mantendo os pares de contraste.`,
        );
      }
    }
  }
  return errors;
}

export function contrastRatio(foreground, background) {
  const lighter = Math.max(relativeLuminance(foreground), relativeLuminance(background));
  const darker = Math.min(relativeLuminance(foreground), relativeLuminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Valida uma marca num modo. `brand` é o documento da marca (claro) e
 * `darkOverrides` o documento escuro (só cores) quando mode === 'dark'.
 * Valores resolvidos são strings CSS (equivalentes aos DTCG de origem).
 */
export function validateBrand(brand, primitiveTokens, componentTokens = new Map(), { foundationTokens = new Map(), darkOverrides = null, mode = 'light' } = {}) {
  const metadata = tokenMetadata(brand);
  const brandId = metadata.id ?? 'marca-sem-id';
  const brandTokens = flattenTokens(brand);
  const darkTokens = darkOverrides ? flattenTokens(darkOverrides) : new Map();
  const allTokens = new Map([...primitiveTokens, ...foundationTokens, ...brandTokens, ...darkTokens, ...componentTokens]);
  const resolved = new Map();
  const errors = [];

  for (const [p, t] of [...brandTokens, ...darkTokens]) errors.push(...validateDtcgToken(p, t));

  for (const tokenPath of BRAND_TOKENS) {
    if (!brandTokens.has(tokenPath)) {
      errors.push(`[THEME_COVERAGE] ${brandId}: token obrigatório ausente: ${tokenPath}`);
    }
  }
  if (mode === 'dark' || mode === 'contrast') {
    for (const tokenPath of BRAND_TOKENS.filter((p) => p.startsWith('color.'))) {
      if (!darkTokens.has(tokenPath)) {
        errors.push(`[THEME_COVERAGE] ${brandId} (${mode}): cor obrigatória sem valor no modo: ${tokenPath}`);
      }
    }
  }

  for (const tokenPath of REQUIRED_TOKENS) {
    try {
      resolved.set(tokenPath, resolveCssValue(tokenPath, allTokens));
    } catch (error) {
      errors.push(`[THEME_ALIAS] ${brandId} (${mode}): ${tokenPath}: ${error.message}`);
    }
  }

  const componentResolved = new Map();
  if (errors.length === 0) {
    for (const tokenPath of componentTokens.keys()) {
      try {
        componentResolved.set(tokenPath, resolveCssValue(tokenPath, allTokens));
      } catch (error) {
        errors.push(`[COMPONENT_TOKEN] ${brandId} (${mode}): ${tokenPath}: ${error.message}`);
      }
    }
  }

  if (errors.length === 0) {
    for (const [foregroundPath, backgroundPath, minimum, label] of CONTRAST_PAIRS) {
      const foreground = resolved.get(foregroundPath);
      const background = resolved.get(backgroundPath);
      const ratio = contrastRatio(foreground, background);
      const required = contrastMinimum(minimum, mode);
      if (ratio < required) {
        errors.push(
          `[THEME_CONTRAST] ${brandId} (${mode}): ${label}. Par: ${foregroundPath} (${foreground}) sobre ${backgroundPath} (${background}). Esperado: >= ${required}:1 (${mode === 'contrast' ? 'alto contraste' : 'WCAG 2.2 AA'}). Obtido: ${ratio.toFixed(2)}:1. Correção: ajuste fundo/texto ou escolha um par semântico aprovado.`,
        );
      }
    }
  }

  if (errors.length === 0) {
    // Camadas no escuro clareiam ao subir (superfície < 01 < 02 < 03).
    if (mode === 'dark') {
      const steps = ['color.surface.default', 'color.layer.01', 'color.layer.02', 'color.layer.03'];
      for (let i = 1; i < steps.length; i += 1) {
        if (relativeLuminance(resolved.get(steps[i])) <= relativeLuminance(resolved.get(steps[i - 1]))) {
          errors.push(`[LAYER_STEP] ${brandId} (${mode}): ${steps[i]} (${resolved.get(steps[i])}) não é mais clara que ${steps[i - 1]} (${resolved.get(steps[i - 1])}); no escuro cada camada clareia ao subir.`);
        }
      }
    }
    // Categorias 05 e 08 de gráfico precisam se distinguir (ΔE OKLab).
    const chartDelta = deltaEOkLab(resolved.get('color.chart.category.05'), resolved.get('color.chart.category.08'));
    if (chartDelta < 0.1) {
      errors.push(`[CHART_DELTA] ${brandId} (${mode}): categorias 05 e 08 de gráfico quase iguais (ΔE ${chartDelta.toFixed(3)} < 0.100); legenda não distingue.`);
    }
    // Pesos de borda sobem em degrau: hairline < subtle < standard < strong < emphasis.
    const widths = ['hairline', 'subtle', 'standard', 'strong', 'emphasis']
      .map((n) => Number.parseFloat(resolved.get(`border.width.${n}`)));
    for (let i = 1; i < widths.length; i += 1) {
      if (!(widths[i] > widths[i - 1])) {
        errors.push(`[BORDER_WEIGHT] pesos de borda sem degrau: ${widths.join('/')}px; cada nível deve ser mais pesado que o anterior.`);
        break;
      }
    }
  }

  return { brandId, metadata, mode, resolved, componentResolved, errors, allTokens };
}

/**
 * Cobertura de descrição de uso (AI readiness, auditoria designsystems.surf
 * 24/12/2026): token semântico/fundação/densidade sem $description dizendo
 * quando usar falha o build — nome sem explicação faz agente chutar valor.
 * Recebe mapas achatados {rótulo: Map<caminho, token>}.
 */
export function validateDescriptions(tokenMaps) {
  const errors = [];
  for (const [label, tokens] of Object.entries(tokenMaps)) {
    for (const [tokenPath, token] of tokens) {
      if (!token.$description || String(token.$description).trim() === '') {
        errors.push(`[TOKEN_DESCRIPTION] ${label}: ${tokenPath} sem $description de uso (quando usar / quando não / vizinho parecido).`);
      }
    }
  }
  return errors;
}

export function validateComponentTokens(componentTokens) {
  const errors = [];
  for (const [tokenPath, token] of componentTokens) {
    if (!token.$description || String(token.$description).trim() === '') {
      errors.push(`[COMPONENT_TOKEN] ${tokenPath}: justificativa ausente ($description é obrigatório).`);
    }
    const alias = String(token.$value).match(/^\{([^}]+)\}$/);
    if (!alias) {
      errors.push(`[COMPONENT_TOKEN] ${tokenPath}: valor deve ser alias para token semântico, não valor bruto (${token.$value}).`);
    } else if (!REQUIRED_TOKENS.includes(alias[1])) {
      errors.push(`[COMPONENT_TOKEN] ${tokenPath}: referencia ${alias[1]}, que não é token semântico obrigatório (primitivo direto é proibido).`);
    }
  }
  return errors;
}

async function readJson(filePath) {
  return JSON.parse(await readFile(filePath, 'utf8'));
}

export async function loadTokenDocs() {
  const primitive = await readJson(path.join(srcDir, 'primitive.tokens.json'));
  const foundation = await readJson(path.join(srcDir, 'foundation.tokens.json'));
  const component = await readJson(path.join(srcDir, 'component.tokens.json'));
  const densityCompact = await readJson(path.join(srcDir, 'density.compact.tokens.json'));
  const brands = {};
  for (const id of BRAND_IDS) {
    brands[id] = {
      light: await readJson(path.join(brandsDir, `${id}.tokens.json`)),
      dark: await readJson(path.join(brandsDir, `${id}.dark.tokens.json`)),
    };
    for (const extra of EXTRA_MODES[id] ?? []) {
      brands[id][extra] = await readJson(path.join(brandsDir, `${id}.${extra}.tokens.json`));
    }
  }
  return { primitive, foundation, component, densityCompact, brands };
}

export function cssVariableName(tokenPath) {
  return `--ds-${tokenPath.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`).replaceAll('.', '-')}`;
}

/** CSS de uma marca/modo a partir dos valores resolvidos (usado em exportações). */
export function brandToCss({ brandId, metadata, mode = 'light', resolved, componentResolved = new Map() }) {
  const selector = mode === 'light' ? `[data-brand="${brandId}"]` : `[data-brand="${brandId}"][data-mode="${mode}"]`;
  const modeLabel = { light: 'claro', dark: 'escuro', contrast: 'alto contraste' }[mode] ?? mode;
  const lines = [
    `/* ${metadata.name ?? brandId} (${modeLabel}) — gerado. Não editar manualmente. */`,
    `${selector} {`,
  ];
  for (const tokenPath of REQUIRED_TOKENS) lines.push(`  ${cssVariableName(tokenPath)}: ${resolved.get(tokenPath)};`);
  for (const [tokenPath, value] of componentResolved) lines.push(`  ${cssVariableName(tokenPath)}: ${value};`);
  lines.push('}', '');
  return lines.join('\n');
}

// ---------- Style Dictionary (transformador oficial) ----------

let sdRegistered = false;
function registerCerneTransforms(StyleDictionary) {
  if (sdRegistered) return;
  sdRegistered = true;
  StyleDictionary.registerTransform({
    name: 'name/cerne',
    type: 'name',
    transform: (token) => cssVariableName(token.path.join('.')).slice(2),
  });
  StyleDictionary.registerTransform({
    name: 'value/cerne-dtcg',
    type: 'value',
    transitive: true,
    transform: (token) => cssValue(token.$value ?? token.value, token.$type),
  });
}

async function styleDictionaryCss(brandId, mode) {
  const specifier = 'style-dictionary';
  const { default: StyleDictionary } = await import(/* @vite-ignore */ specifier);
  registerCerneTransforms(StyleDictionary);
  const source = [
    path.join(srcDir, 'primitive.tokens.json'),
    path.join(srcDir, 'foundation.tokens.json'),
    path.join(brandsDir, `${brandId}.tokens.json`),
    ...(mode !== 'light' ? [path.join(brandsDir, `${brandId}.${mode}.tokens.json`)] : []),
    path.join(srcDir, 'component.tokens.json'),
  ];
  const selector = mode === 'light' ? `[data-brand="${brandId}"]` : `[data-brand="${brandId}"][data-mode="${mode}"]`;
  const sd = new StyleDictionary({
    source,
    log: { verbosity: 'silent' },
    platforms: {
      css: {
        transforms: ['name/cerne', 'value/cerne-dtcg'],
        buildPath: `${distBrandsDir}/`,
        files: [{
          destination: `${brandId}${mode === 'light' ? '' : `.${mode}`}.css`,
          format: 'css/variables',
          filter: (token) => REQUIRED_TOKENS.includes(token.path.join('.')) || token.path[0] === 'component',
          options: { selector, outputReferences: false },
        }],
      },
    },
  });
  await sd.buildAllPlatforms();
  const file = path.join(distBrandsDir, `${brandId}${mode === 'light' ? '' : `.${mode}`}.css`);
  return readFile(file, 'utf8');
}

/** Confere que o CSS do Style Dictionary bate com os valores validados. */
export function assertCssEquivalence(css, result) {
  const errors = [];
  const vars = new Map([...css.matchAll(/(--ds-[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
  const expected = new Map();
  for (const p of REQUIRED_TOKENS) expected.set(cssVariableName(p), result.resolved.get(p));
  for (const [p, v] of result.componentResolved) expected.set(cssVariableName(p), v);
  for (const [name, value] of expected) {
    const got = vars.get(name);
    const norm = (s) => String(s).replace(/\s+/g, ' ').replace(/'/g, '').toLowerCase();
    if (got === undefined) errors.push(`[SD_EQUIVALENCE] ${result.brandId} (${result.mode}): ${name} ausente no CSS do Style Dictionary`);
    else if (norm(got) !== norm(value)) errors.push(`[SD_EQUIVALENCE] ${result.brandId} (${result.mode}): ${name} = "${got}", esperado "${value}"`);
  }
  for (const name of vars.keys()) {
    if (!expected.has(name)) errors.push(`[SD_EQUIVALENCE] ${result.brandId} (${result.mode}): variável inesperada ${name}`);
  }
  return errors;
}

/** CSS de densidade: confortável é o padrão (valores da fundação, repetidos
 * para reset aninhado); compacto sobrescreve semânticos e componentes. */
export function densityCss(foundationTokens, densityCompactDoc) {
  const compactTokens = flattenTokens(densityCompactDoc);
  const errors = [];
  const block = (density, tokens) => {
    const lines = [`[data-density="${density}"] {`];
    for (const [semantic, components] of Object.entries(DENSITY_COMPONENT_MAP)) {
      const value = resolveCssValue(semantic, tokens);
      lines.push(`  ${cssVariableName(semantic)}: ${value};`);
      for (const component of components) lines.push(`  ${cssVariableName(component)}: ${value};`);
    }
    lines.push('}');
    return lines.join('\n');
  };
  for (const semantic of Object.keys(DENSITY_COMPONENT_MAP)) {
    if (!compactTokens.has(semantic)) {
      errors.push(`[DENSITY] density.compact: token ausente: ${semantic}`);
      continue;
    }
    const comfortable = Number.parseFloat(resolveCssValue(semantic, foundationTokens));
    const compact = Number.parseFloat(resolveCssValue(semantic, compactTokens));
    if (!(compact < comfortable)) {
      errors.push(`[DENSITY] ${semantic}: compacto (${compact}px) deve ser menor que confortável (${comfortable}px)`);
    }
  }
  if (errors.length > 0) throw new Error(errors.join('\n'));
  return [
    '/* Densidade: sem atributo = confortável (padrão histórico). data-density="compact"',
    '   aperta controles/campos/listas/tabelas; data-density="comfortable" reseta aninhado. */',
    block('comfortable', foundationTokens),
    block('compact', compactTokens),
    '',
  ].join('\n');
}

export async function buildTokens() {
  const docs = await loadTokenDocs();
  const primitiveTokens = flattenTokens(docs.primitive);
  const foundationTokens = flattenTokens(docs.foundation);
  const componentTokens = flattenTokens(docs.component);

  const descriptionMaps = {
    fundacao: foundationTokens,
    'densidade-compacta': flattenTokens(docs.densityCompact),
  };
  for (const id of BRAND_IDS) {
    descriptionMaps[`${id}-claro`] = flattenTokens(docs.brands[id].light);
    descriptionMaps[`${id}-escuro`] = flattenTokens(docs.brands[id].dark);
    for (const extra of EXTRA_MODES[id] ?? []) {
      descriptionMaps[`${id}-${extra}`] = flattenTokens(docs.brands[id][extra]);
    }
  }
  const gateErrors = [
    ...[...primitiveTokens, ...foundationTokens].flatMap(([p, t]) => validateDtcgToken(p, t)),
    ...validateComponentTokens(componentTokens),
    ...validatePrimitiveRamps(primitiveTokens),
    ...validateDescriptions(descriptionMaps),
  ];

  const results = [];
  for (const id of BRAND_IDS) {
    for (const mode of MODES) {
      const result = validateBrand(docs.brands[id].light, primitiveTokens, componentTokens, {
        foundationTokens,
        darkOverrides: mode === 'dark' ? docs.brands[id].dark : null,
        mode,
      });
      results.push(result);
      gateErrors.push(...result.errors);
    }
    for (const mode of EXTRA_MODES[id] ?? []) {
      const result = validateBrand(docs.brands[id].light, primitiveTokens, componentTokens, {
        foundationTokens,
        darkOverrides: docs.brands[id][mode],
        mode,
      });
      results.push(result);
      gateErrors.push(...result.errors);
    }
  }
  if (gateErrors.length > 0) throw new Error(gateErrors.join('\n'));

  await rm(distBrandsDir, { recursive: true, force: true });
  await mkdir(distBrandsDir, { recursive: true });

  const combined = [
    '/* Cerne — temas gerados por Style Dictionary 5.8.1 a partir dos tokens DTCG 2025.10.',
    '   Não editar manualmente: edite packages/tokens/src/*.tokens.json e rode npm run build:tokens. */',
    '',
  ];
  for (const result of results) {
    const css = await styleDictionaryCss(result.brandId, result.mode);
    const equivalence = assertCssEquivalence(css, result);
    if (equivalence.length > 0) throw new Error(equivalence.join('\n'));
    combined.push(css.trim(), '');
    if (result.mode === 'dark') {
      const mediaSelector = `[data-brand="${result.brandId}"]:not([data-mode="light"]):not([data-mode="contrast"]), [data-mode="dark"] [data-brand="${result.brandId}"]:not([data-mode="light"]):not([data-mode="contrast"])`;
      const mediaCss = css.replace(`[data-brand="${result.brandId}"][data-mode="dark"]`, mediaSelector);
      combined.push('@media (prefers-color-scheme: dark) {', mediaCss.trim(), '}', '');
    }
  }
  combined.push(densityCss(foundationTokens, docs.densityCompact));
  await writeFile(path.join(distDir, 'themes.css'), combined.join('\n'));
  await writeFile(
    path.join(distDir, 'themes.json'),
    `${JSON.stringify(
      results.map(({ brandId, metadata, mode, resolved, componentResolved }) => ({
        id: brandId,
        name: metadata.name,
        kind: metadata.kind,
        status: metadata.status,
        mode,
        tokens: Object.fromEntries(resolved),
        componentTokens: Object.fromEntries(componentResolved),
      })),
      null,
      2,
    )}\n`,
  );
  return results;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    const results = await buildTokens();
    for (const result of results) console.log(`OK ${result.brandId} (${result.mode}): ${result.metadata.name}`);
    console.log(`CSS gerado por Style Dictionary em ${path.relative(process.cwd(), distDir)}`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
