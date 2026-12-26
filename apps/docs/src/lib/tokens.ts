// Páginas de tokens GERADAS dos *.tokens.json reais (DTCG 2025.10).
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// @ts-ignore - módulo JS sem tipos
import { flattenTokens, resolveCssValue, contrastRatio, cssValue, tokenMetadata, REQUIRED_TOKENS, BRAND_TOKENS, FOUNDATION_TOKENS, BRAND_IDS, CONTRAST_PAIRS as BUILD_CONTRAST_PAIRS } from '../../../../packages/tokens/scripts/build.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const tokensRoot = path.resolve(here, '../../../../packages/tokens');
const readJson = (p: string) => JSON.parse(readFileSync(p, 'utf8'));

export interface BrandInfo {
  id: string; name: string; kind: string; description: string; status: string;
  resolved: Record<string, string>;
  resolvedDark: Record<string, string>;
  aliases: Record<string, string>;
}

const primitiveTokens = flattenTokens(readJson(path.join(tokensRoot, 'src/primitive.tokens.json')));
const foundationTokens = flattenTokens(readJson(path.join(tokensRoot, 'src/foundation.tokens.json')));
const componentTokens = flattenTokens(readJson(path.join(tokensRoot, 'src/component.tokens.json')));

export const primitives = [...primitiveTokens.entries()]
  .map(([p, t]: [string, any]) => ({ path: p, type: t.$type ?? '—', value: cssValue(t.$value, t.$type) }))
  .sort((a, b) => a.path.localeCompare(b.path, 'pt-BR', { numeric: true }));

export const semanticTokenPaths: string[] = [...BRAND_TOKENS];
export const foundationTokenPaths: string[] = [...FOUNDATION_TOKENS];
// Descrição de uso ($description) por token semântico/fundação: o papel é o
// mesmo em toda marca/modo; a fonte é a fundação ou a marca-mãe (claro).
const motherBrandTokens = flattenTokens(readJson(path.join(tokensRoot, 'src/brands/cerne.tokens.json')));
export const tokenDescriptions: Record<string, string> = Object.fromEntries(
  [...foundationTokens.entries(), ...motherBrandTokens.entries()]
    .map(([p, t]: [string, any]) => [p, String(t.$description ?? '—')]),
);
export const componentTokenPaths: string[] = [...componentTokens.keys()].sort();
export const componentTokenInfo = componentTokenPaths.map((p) => ({
  path: p,
  alias: String(componentTokens.get(p)?.$value ?? '—'),
  description: String(componentTokens.get(p)?.$description ?? '—'),
  type: String(componentTokens.get(p)?.$type ?? '—'),
}));

export const brands: BrandInfo[] = BRAND_IDS.map((id: string) => {
  const light = readJson(path.join(tokensRoot, `src/brands/${id}.tokens.json`));
  const dark = readJson(path.join(tokensRoot, `src/brands/${id}.dark.tokens.json`));
  const meta = tokenMetadata(light);
  const resolveAll = (extra: Map<string, any>) => {
    const all = new Map([...primitiveTokens, ...foundationTokens, ...flattenTokens(light), ...extra, ...componentTokens]);
    const out: Record<string, string> = {};
    for (const p of [...REQUIRED_TOKENS, ...componentTokenPaths]) out[p] = resolveCssValue(p, all);
    return out;
  };
  const aliases: Record<string, string> = {};
  for (const [p, t] of flattenTokens(light) as Map<string, any>) aliases[p] = String(t.$value);
  return {
    id, name: meta.name, kind: meta.kind, description: meta.description ?? '', status: meta.status ?? '',
    resolved: resolveAll(new Map()),
    resolvedDark: resolveAll(flattenTokens(dark)),
    aliases,
  };
});

const CONTRAST_PAIRS: [string, string, number, string][] = BUILD_CONTRAST_PAIRS;
export const contrastResults = brands.flatMap((brand) =>
  (['light', 'dark'] as const).flatMap((mode) => {
    const values = mode === 'dark' ? brand.resolvedDark : brand.resolved;
    return CONTRAST_PAIRS.map(([fg, bg, min, label]) => {
      const ratio = contrastRatio(values[fg], values[bg]);
      return { brand: brand.name, mode: mode === 'dark' ? 'escuro' : 'claro', label, fg, bg, min, ratio, pass: ratio >= min };
    });
  }),
);

const componentsRoot = path.resolve(here, '../../../../packages/components');
export const componentsCss = readFileSync(path.join(componentsRoot, 'src/cerne.css'), 'utf8');
export const componentsJs = readFileSync(path.join(componentsRoot, 'src/cerne.js'), 'utf8')
  .replace('export function initCerne', 'function initCerne')
  .replace(/^export \{[^}]*\};?$/m, '');
export const themesCss = readFileSync(path.join(tokensRoot, 'dist/themes.css'), 'utf8');
export const symbolSvg = readFileSync(path.resolve(here, '../../../../assets/brand/cerne-symbol.svg'), 'utf8');

export function cssVarName(tokenPath: string) {
  return `--ds-${tokenPath.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`).replaceAll('.', '-')}`;
}
