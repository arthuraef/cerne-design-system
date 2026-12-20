// Governança/distribuição: deprecação exercitada, migração simulada, SRI.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import {
  repoRoot, loadSources, loadDeprecations, validateDeprecation,
  verifyContent, buildManifest,
} from '../tools/lib/cerne-core.mjs';
import { sriOf } from '../scripts/sri.mjs';

const sources = loadSources();

test('registro de deprecações válido e publicado no manifesto', () => {
  const { depreciacoes, errors } = loadDeprecations();
  assert.deepEqual(errors, []);
  assert.ok(depreciacoes.length >= 3);
  const manifest = buildManifest(sources);
  assert.deepEqual(manifest.depreciacoes, depreciacoes);
  assert.equal(manifest.politicaDeVersao.esquema, 'semver');
});

test('deprecação inválida é rejeitada (campos, tipo, ordem de versões)', () => {
  assert.ok(validateDeprecation({ id: 'x' }).length > 0);
  assert.ok(validateDeprecation({
    id: 'x', tipo: 'coisa', desde: '0.1.0', remocaoEm: '0.2.0', substituto: 'y', motivo: 'm',
  }).some((e) => e.includes('tipo')));
  assert.ok(validateDeprecation({
    id: 'x', tipo: 'token', desde: '0.2.0', remocaoEm: '0.2.0', substituto: 'y', motivo: 'm',
  }).some((e) => e.includes('posterior')));
});

test('uso depreciado gera aviso com substituto e remoção, sem reprovar sozinho', () => {
  // Token hipotético depreciado numa versão futura, injetado no registro.
  const simulado = {
    ...sources,
    deprecations: [{
      id: 'color.text.primary', tipo: 'token', desde: '0.2.0', remocaoEm: '0.3.0',
      substituto: 'color.text.default', motivo: 'renomeação simulada para teste de migração',
    }],
  };
  const antes = verifyContent(
    '<p style="color: var(--ds-color-text-primary)">Olá</p>', 'consumidor.html', simulado,
  );
  assert.equal(antes.ok, true, 'aviso de deprecação não reprova');
  assert.equal(antes.warnings.length, 1);
  assert.equal(antes.warnings[0].code, 'DEPRECATED');
  assert.match(antes.warnings[0].message, /remocao|remoção em 0\.3\.0/);
  assert.match(antes.warnings[0].message, /color\.text\.default/);
});

test('migração simulada de consumidor: trocar pelo substituto limpa o aviso', () => {
  // Consumidor em 0.2.0 usando marca depreciada de verdade (brand-a → cerne).
  const vAntiga = '<html data-brand="brand-a" data-mode="light"><body>'
    + '<button type="button" class="ds-button ds-button--primary">Salvar</button></body></html>';
  const antes = verifyContent(vAntiga, 'consumidor.html', sources);
  assert.ok(antes.warnings.some((w) => w.code === 'DEPRECATED' && w.message.includes('"cerne"')));
  // Migração: substituto aplicado, como manda docs/versionamento.md.
  const vNova = vAntiga.replace('data-brand="brand-a"', 'data-brand="cerne"');
  const depois = verifyContent(vNova, 'consumidor.html', sources);
  assert.equal(depois.ok, true);
  assert.deepEqual(depois.warnings, []);
});

test('SRI gerado confere com os arquivos e o doc de CDN', () => {
  for (const file of [
    'packages/tokens/dist/themes.css',
    'packages/components/src/cerne.css',
    'packages/components/src/fonts.css',
    'packages/components/src/cerne.js',
  ]) {
    assert.match(sriOf(file), /^sha384-[A-Za-z0-9+/]+={0,2}$/);
  }
  const cdn = readFileSync(path.join(repoRoot, 'docs/cdn.md'), 'utf8');
  assert.ok(cdn.includes(sriOf('packages/components/src/cerne.css')), 'hash do cerne.css no doc confere');
  assert.ok(cdn.includes('@v0.1.0'), 'versão fixa documentada');
});

test('governança presente: CONTRIBUTING, templates, políticas', () => {
  for (const file of [
    'CONTRIBUTING.md',
    '.github/ISSUE_TEMPLATE/proposta-componente.md',
    '.github/ISSUE_TEMPLATE/proposta-token.md',
    '.github/ISSUE_TEMPLATE/bug.md',
    '.github/pull_request_template.md',
    'docs/versionamento.md',
    'docs/cdn.md',
    'schemas/deprecation.schema.json',
  ]) {
    assert.ok(existsSync(path.join(repoRoot, file)), `falta ${file}`);
  }
});
