import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildTokens, contrastRatio, flattenTokens, validateBrand, loadTokenDocs } from './build.mjs';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const packageDir = path.resolve(scriptDir, '..');
const docs = await loadTokenDocs();
const primitiveTokens = flattenTokens(docs.primitive);
const foundationTokens = flattenTokens(docs.foundation);
const componentTokens = flattenTokens(docs.component);

const results = await buildTokens();
assert.equal(results.length, 7, '3 marcas × claro/escuro + alto contraste da marca-mãe');
assert.ok(results.every((r) => r.errors.length === 0), 'Marcas/modos válidos não devem ter erros');
assert.ok(contrastRatio('#000000', '#FFFFFF') > 20, 'Contraste preto/branco deve ser alto');

const invalid = JSON.parse(
  await readFile(path.resolve(packageDir, '../../examples/invalid/brand-low-contrast.json'), 'utf8'),
);
const opts = { foundationTokens, mode: 'light' };
const invalidResult = validateBrand(invalid, primitiveTokens, componentTokens, opts);
assert.ok(invalidResult.errors.some((e) => e.includes('[THEME_CONTRAST]')), 'Contraste insuficiente deve falhar');

const incomplete = structuredClone(invalid);
delete incomplete.color.focus;
const incompleteResult = validateBrand(incomplete, primitiveTokens, componentTokens, opts);
assert.ok(incompleteResult.errors.some((e) => e.includes('[THEME_COVERAGE]')), 'Token obrigatório ausente deve falhar');

// Gate novo: dark sem cor obrigatória / com contraste ruim bloqueia.
const darkBroken = structuredClone(docs.brands.cerne.dark);
delete darkBroken.color.text;
const darkResult = validateBrand(docs.brands.cerne.light, primitiveTokens, componentTokens,
  { foundationTokens, darkOverrides: darkBroken, mode: 'dark' });
assert.ok(darkResult.errors.some((e) => e.includes('(dark)')), 'Dark incompleto deve falhar');

console.log('OK: 3 marcas × claro/escuro + alto contraste gerados por Style Dictionary');
console.log('OK: contraste insuficiente bloqueado');
console.log('OK: token obrigatório ausente bloqueado');
console.log('OK: dark incompleto bloqueado');
