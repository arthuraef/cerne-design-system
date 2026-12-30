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

// Timeout por etapa: etapa travada falha rápido com dica, em vez de
// queimar o teto do GitHub Actions (6 h/job) ou travar a máquina local.
const TIMEOUT_MS = Number(process.env.CERNE_CI_TIMEOUT_MS || 5 * 60_000);
const DICAS = {
  drift: 'Artefato gerado desatualizado? Rode "npm run manifest" (e "npm run export:penpot" se for Penpot) e revise o diff.',
  rede: 'Se a falha é de rede/registry, reexecute: instalação tem retry nos workflows preparados (docs/resiliencia.md).',
};
const steps = [
  ['Tokens (build + contraste + camada de componente)', 'node', ['packages/tokens/scripts/build.mjs']],
  ['Arquivo da marca (brands/*.brand.json: schema, tokens, contraste)', 'node', ['tools/validate-brand.mjs']],
  ['Site de documentação (Astro + Pagefind)', 'npm', ['--prefix', 'apps/docs', 'run', 'build']],
  ['Testes de tokens', 'node', ['packages/tokens/scripts/test.mjs']],
  ['Testes determinísticos (contrato, CSS/JS, HTML acessível, CLI/MCP/evals)', 'node', ['--test', 'tests/cerne.test.mjs', 'tests/agent.test.mjs', 'tests/decisions.test.mjs', 'tests/governance.test.mjs', 'tests/palette.test.mjs', 'tests/resiliencia.test.mjs', 'tests/test-changed.test.mjs tests/revisao-visual.test.mjs']],
  ['Axe + teclado (jsdom sobre o HTML gerado)', 'node', ['--test', 'tests/axe.test.mjs']],
  ['MCP com cliente real (SDK oficial, stdio)', 'node', ['--test', 'tests/mcp-client.test.mjs']],
  ['Evals determinísticas (verificador × fixtures)', 'node', ['tools/run-evals.mjs']],
  ['CLI verifica o exemplo consumidor', 'node', ['tools/cerne.mjs', 'verify', 'examples/cabecalho-de-artigo/index.html']],
  ['Consumo fora do monorepo (só artefatos copiados)', 'node', ['scripts/test-external-consumer.mjs']],
  ['Auditor de drift (doc ↔ registro ↔ tokens ↔ manifesto/llms/Elyx)', 'node', ['apps/docs/scripts/audit.mjs']],
  ['Gate de limites (CDN/Pages/npm/workflows — docs/resiliencia.md)', 'node', ['scripts/verificar-limites.mjs']],
];

for (const [label, cmd, args] of steps) {
  console.log(`\n=== CI: ${label} ===`);
  const inicio = Date.now();
  const result = spawnSync(cmd, args, { cwd: root, stdio: 'inherit', timeout: TIMEOUT_MS });
  const segundos = ((Date.now() - inicio) / 1000).toFixed(1);
  if (result.error?.code === 'ETIMEDOUT') {
    console.error(`\nCI FALHOU em: ${label} — timeout de ${TIMEOUT_MS / 1000}s. Rode a etapa isolada para ver onde trava; aumente com CERNE_CI_TIMEOUT_MS só se for legítimo.`);
    process.exit(1);
  }
  if (result.status !== 0) {
    console.error(`\nCI FALHOU em: ${label} (exit ${result.status ?? 'sinal'}, ${segundos}s)`);
    if (/drift|Auditor/.test(label)) console.error(`Dica: ${DICAS.drift}`);
    console.error(`Dica: ${DICAS.rede}`);
    process.exit(result.status ?? 1);
  }
  console.log(`--- ok (${segundos}s)`);
}
console.log('\nCI OK: tokens, site, testes, axe/teclado, MCP cliente real, evals, CLI e auditor verdes.');
