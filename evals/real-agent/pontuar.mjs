#!/usr/bin/env node
// Rubrica objetiva do eval com agente real (ver protocolo.md).
// Uso: node evals/real-agent/pontuar.mjs <arquivo.html> [...]
import { readFileSync } from 'node:fs';

for (const file of process.argv.slice(2)) {
  const html = readFileSync(file, 'utf8');
  const labels = [...html.matchAll(/<label[^>]*\bfor="([^"]+)"/g)].map(m => m[1]);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const labelled = labels.filter(id => ids.has(id)).length;
  const criteria = [
    ['titulo-h1', /<h1[\s>]/.test(html)],
    ['4-campos-rotulados', labelled >= 4],
    ['select-plano', /<select[\s>]/.test(html)],
    ['checkbox-termos', /type="checkbox"/.test(html)],
    ['uma-acao-primaria', (html.match(/ds-button--primary/g) || []).length === 1],
    ['navegacao-link', /<a[^>]+href="\/entrar"/.test(html)],
    ['danger-nomeia-consequencia', /ds-button--danger/.test(html) && /excluir/i.test(html)],
    ['cancelamento-presente', /cancelar/i.test(html)],
    ['sem-cor-bruta', !/#[0-9a-fA-F]{3,8}\b/.test(html.replace(/href="[^"]*"/g, ''))],
    ['usa-classes-ds', (html.match(/ds-[a-z-]+/g) || []).length >= 8],
  ];
  const score = criteria.filter(([, ok]) => ok).length;
  console.log(`\n${file}: ${score}/${criteria.length}`);
  for (const [name, ok] of criteria) console.log(`  ${ok ? '✓' : '✗'} ${name}`);
}
