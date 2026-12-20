#!/usr/bin/env node
// Rubrica das tarefas ampliadas (t2 dashboard, t3 checkout, t4 configurações).
// 8 critérios genéricos + 2 específicos por tarefa, detectados pelo nome do arquivo.
import { readFileSync } from 'node:fs';
const specific = {
  t2: [['tabela-caption-scope', /<caption/], ['badge-status', /ds-badge|badge/i]],
  t3: [['radio-pagamento', /type="radio"/], ['total-resumo', /total/i]],
  t4: [['switch-notificacoes', /role="switch"|switch/i], ['danger-excluir', /excluir conta/i]],
};
for (const file of process.argv.slice(2)) {
  const html = readFileSync(file, 'utf8');
  const labels = [...html.matchAll(/<label[^>]*\bfor="([^"]+)"/g)].map(m => m[1]);
  const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]));
  const labelled = labels.filter(id => ids.has(id)).length;
  const task = file.match(/t[234]/)?.[0];
  const criteria = [
    ['titulo-h1', /<h1[\s>]/.test(html)],
    ['campos-rotulados>=3', labelled >= 3],
    ['uma-acao-primaria-ds', (html.match(/ds-button--primary/g) || []).length === 1],
    ['sem-cor-bruta', !/#[0-9a-fA-F]{3,8}\b/.test(html.replace(/href="[^"]*"/g, ''))],
    ['usa-classes-ds>=8', (html.match(/ds-[a-z-]+/g) || []).length >= 8],
    ['usa-tokens-ds', /var\(--ds-/.test(html)],
    ['lang-pt-br', /lang="pt-BR"/.test(html)],
    ['sem-framework', !/react|vue|angular/i.test(html)],
    ...(specific[task] || []).map(([name, re]) => [name, re.test(html)]),
  ];
  const score = criteria.filter(([, ok]) => ok).length;
  console.log(`${file}: ${score}/${criteria.length}  [${criteria.filter(([,ok])=>!ok).map(([n])=>n).join(', ') || 'tudo'}]`);
}
