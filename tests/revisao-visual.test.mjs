// Ponto 7 AI-ready: revisão visual agrupada mapeia arquivos para
// superfícies (dependentes incluídos) agrupadas por tipo de mudança.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rodar = (...a) => spawnSync('node', ['scripts/revisao-visual.mjs', ...a], { cwd: root, encoding: 'utf8' });
const manifesto = (...a) => {
  const r = rodar('--listar', ...a);
  assert.equal(r.status, 0, r.stderr);
  return JSON.parse(r.stdout);
};
const grupo = (m, tipo) => m.grupos.find((g) => g.tipo === tipo);
const slugs = (g) => g.superficies.map((s) => s.slug);

test('revisao-visual agrupa componente, dependentes e página por tipo', () => {
  const m = manifesto(
    'packages/react/src/Button.tsx',
    'apps/docs/src/pages/fundamentos.astro',
    '--titulo', 'Rodada de teste',
    '--nota', 'button=Hover mais escuro para manter contraste no pressed',
  );
  assert.equal(m.titulo, 'Rodada de teste');
  // Nota com "contraste" classifica como correção de acessibilidade.
  assert.ok(slugs(grupo(m, 'acessibilidade')).includes('button'));
  // Exemplos que compõem com Button entram como dependentes.
  const ajuste = grupo(m, 'ajuste-visual');
  assert.ok(slugs(ajuste).includes('login-com-erro-de-credencial'));
  assert.match(ajuste.superficies.find((s) => s.slug === 'login-com-erro-de-credencial').nota, /Dependente/);
  // Página de docs tocada é documentação, com href real.
  const docs = grupo(m, 'documentacao');
  assert.deepEqual(slugs(docs), ['fundamentos']);
  assert.equal(docs.superficies[0].href, '/fundamentos/');
});

test('revisao-visual: markdown sozinho é documentação; --novo e --tipo vencem', () => {
  const m = manifesto('apps/docs/src/content/componentes/tabs.md');
  assert.ok(slugs(grupo(m, 'documentacao')).includes('tabs'));

  const novo = manifesto('apps/docs/src/content/componentes/tabs.md', '--novo', 'tabs');
  assert.ok(slugs(grupo(novo, 'novo')).includes('tabs'));

  const forcado = manifesto(
    'apps/docs/src/content/componentes/tabs.md',
    '--tipo', 'tabs=ajuste-visual',
    '--grupo', 'ajuste-visual=Segmentado virou apresentação do mesmo contrato.',
  );
  assert.ok(slugs(grupo(forcado, 'ajuste-visual')).includes('tabs'));
  assert.match(grupo(forcado, 'ajuste-visual').explicacao, /mesmo contrato/);
});

test('revisao-visual: núcleo sem componente nomeado usa superfícies representativas', () => {
  const m = manifesto('packages/components/src/cerne.css');
  const ajuste = grupo(m, 'ajuste-visual');
  assert.deepEqual(slugs(ajuste), ['button', 'menu', 'tabs']);
  assert.match(ajuste.superficies[0].nota, /representativa/);
});

test('revisao-visual grava o manifesto no destino e resume no console', () => {
  const saida = path.join(mkdtempSync(path.join(tmpdir(), 'cerne-revisao-')), 'revisao.json');
  const r = rodar('apps/docs/src/content/componentes/button.md', '--saida', saida);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /superfície\(s\) em \d+ grupo\(s\)/);
  const m = JSON.parse(readFileSync(saida, 'utf8'));
  assert.ok(m.grupos.length >= 1);
  assert.ok(m.arquivos.includes('apps/docs/src/content/componentes/button.md'));
});

test('revisao-visual sem base git e sem arquivos falha com instrução', () => {
  const r = rodar('--desde', 'ref-inexistente-xyz');
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /arquivos explícitos/);
});
