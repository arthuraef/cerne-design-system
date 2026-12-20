#!/usr/bin/env node
// CI local do Cerne: um comando, todas as etapas, falha em qualquer uma.
//   npm run ci
// Etapas: tokens -> build do site -> testes -> auditor de drift.
// O workflow do GitHub Actions equivalente está em .github/workflows/ci.yml
// (ativado localmente; só roda após publicação ordenada pelo mantenedor).
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const steps = [
  ['Tokens (build + contraste + camada de componente)', 'node', ['packages/tokens/scripts/build.mjs']],
  ['Site de documentação (Astro + Pagefind)', 'npm', ['--prefix', 'apps/docs', 'run', 'build']],
  ['Testes de tokens', 'node', ['packages/tokens/scripts/test.mjs']],
  ['Testes determinísticos (contrato, CSS/JS, HTML acessível, CLI/MCP/evals)', 'node', ['--test', 'tests/cerne.test.mjs', 'tests/agent.test.mjs', 'tests/decisions.test.mjs', 'tests/governance.test.mjs', 'tests/palette.test.mjs']],
  ['Axe + teclado (jsdom sobre o HTML gerado)', 'node', ['--test', 'tests/axe.test.mjs']],
  ['MCP com cliente real (SDK oficial, stdio)', 'node', ['--test', 'tests/mcp-client.test.mjs']],
  ['Evals determinísticas (verificador × fixtures)', 'node', ['tools/run-evals.mjs']],
  ['CLI verifica o exemplo consumidor', 'node', ['tools/cerne.mjs', 'verify', 'examples/verbete-card/index.html']],
  ['Consumo fora do monorepo (só artefatos copiados)', 'node', ['scripts/test-external-consumer.mjs']],
  ['Auditor de drift (doc ↔ registro ↔ tokens ↔ manifesto/llms/Elyx)', 'node', ['apps/docs/scripts/audit.mjs']],
];

for (const [label, cmd, args] of steps) {
  console.log(`\n=== CI: ${label} ===`);
  const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit' });
  if (result.status !== 0) {
    console.error(`\nCI FALHOU em: ${label} (exit ${result.status ?? 'sinal'})`);
    process.exit(result.status ?? 1);
  }
}
console.log('\nCI OK: tokens, site, testes, axe/teclado, MCP cliente real, evals, CLI e auditor verdes.');
