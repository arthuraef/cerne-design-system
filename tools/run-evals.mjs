#!/usr/bin/env node
// Runner das evals determinísticas (MVP-407/408).
// Honestidade: pontua o VERIFICADOR contra fixtures válidas/inválidas.
// Nenhum LLM é executado — isto não mede desempenho de agente. Casos de
// julgamento aparecem como "não executado", nunca como aprovados.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { repoRoot, loadSources, verifyContent } from './lib/cerne-core.mjs';

export function runEvals(sources = loadSources()) {
  const spec = JSON.parse(readFileSync(path.join(repoRoot, 'evals/cases.json'), 'utf8'));
  const linhas = ['Evals determinísticas do Cerne — medem o verificador/fixtures, não um agente (nenhum LLM executado).'];
  const resultados = [];
  let falhas = 0;
  for (const caso of spec.casos) {
    if (!caso.fixture) {
      resultados.push({ id: caso.id, estado: 'nao-executado', nota: caso.nota });
      linhas.push(`  ○ ${caso.id}: não executado — ${caso.nota}`);
      continue;
    }
    const content = readFileSync(path.join(repoRoot, 'evals', caso.fixture), 'utf8');
    const result = verifyContent(content, caso.fixture, sources);
    const codes = [...new Set(result.problems.map((p) => p.code))].sort();
    const expected = [...caso.codigosEsperados].sort();
    const pass = caso.esperado === 'passa'
      ? result.ok
      : !result.ok && JSON.stringify(codes) === JSON.stringify(expected);
    if (!pass) falhas += 1;
    resultados.push({ id: caso.id, estado: pass ? 'passou' : 'falhou', esperado: caso.esperado, codigos: codes, codigosEsperados: expected });
    linhas.push(pass
      ? `  ✓ ${caso.id}: ${caso.esperado === 'passa' ? 'fixture válida aceita' : `fixture inválida detectada (${codes.join(', ')})`}`
      : `  ✗ ${caso.id}: esperado ${caso.esperado} [${expected.join(', ')}], obtido ok=${result.ok} [${codes.join(', ')}]`);
  }
  const executados = resultados.filter((r) => r.estado !== 'nao-executado').length;
  const naoExecutados = resultados.length - executados;
  linhas.push(`Resultado: ${executados - falhas}/${executados} casos executados passaram; ${naoExecutados} de julgamento não executados (exigem agente real).`);
  return { ok: falhas === 0, executados, naoExecutados, falhas, resultados, linhas };
}

if (process.argv[1] && import.meta.url === new URL(`file://${process.argv[1]}`).href) {
  const result = runEvals();
  console.log(result.linhas.join('\n'));
  if (!result.ok) process.exit(1);
}
