// Ponto 5 AI-ready: o comando "só o que mudou" mapeia arquivos para o
// escopo afetado (dependentes incluídos) e falha com saída compacta.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rodar = (...a) => spawnSync('node', ['scripts/test-changed.mjs', ...a], { cwd: root, encoding: 'utf8' });

test('test:changed --listar mapeia componente, dependentes e verificações', () => {
  const r = rodar('--listar', 'apps/docs/src/content/componentes/button.md');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /componentes: button/);
  assert.match(r.stdout, /exemplos: .*login-com-erro-de-credencial/);
  assert.match(r.stdout, /rodaria: auditor/);
  assert.match(r.stdout, /rodaria: axe em \d+ página/);
});

test('test:changed --listar mapeia tokens e núcleo', () => {
  const r = rodar('--listar', 'packages/tokens/src/component.tokens.json', 'packages/components/src/cerne.css');
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /tokens/);
  assert.match(r.stdout, /rodaria: tokens \(build \+ testes\)/);
  assert.match(r.stdout, /rodaria: testes de contrato/);
});

test('test:changed sem base git e sem arquivos falha com instrução', () => {
  const r = rodar('--desde', 'ref-inexistente-xyz');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /arquivos explícitos/);
});
