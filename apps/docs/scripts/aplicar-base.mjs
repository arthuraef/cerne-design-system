#!/usr/bin/env node
// Aplica o base path (CERNE_BASE, ex.: /cerne-design-system no GitHub Pages
// de projeto) aos caminhos absolutos internos do HTML/CSS/JS gerado.
// Por quê: o Astro não reescreve href="/..." escrito à mão nos templates;
// sem isto, navegação, favicon e a busca Pagefind apontam para a raiz do
// domínio e quebram no Pages (foi a causa da busca inativa). Idempotente:
// rodar duas vezes não duplica o prefixo. Sem CERNE_BASE, não faz nada.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = (process.env.CERNE_BASE || '').replace(/\/$/, '');
const dist = fileURLToPath(new URL('../dist', import.meta.url));
if (!base) { console.log('aplicar-base: sem CERNE_BASE, nada a fazer.'); process.exit(0); }

function* arquivos(dir) {
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) yield* arquivos(caminho);
    else yield caminho;
  }
}
const escapado = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let alterados = 0;
for (const arquivo of arquivos(dist)) {
  if (!/\.(html|css|js|txt|json|svg)$/.test(arquivo)) continue;
  if (arquivo.includes('/pagefind/')) continue; // índice gerado depois, já com base
  const antes = readFileSync(arquivo, 'utf8');
  const depois = antes
    .replace(new RegExp(`(href|src|action)="/(?!${escapado.slice(1)}/|/)`, 'g'), `$1="${base}/`)
    .replace(new RegExp(`(href|src|action)='/(?!${escapado.slice(1)}/|/)`, 'g'), `$1='${base}/`)
    .replace(new RegExp(`url\\(/(?!${escapado.slice(1)}/|/)`, 'g'), `url(${base}/`)
    .replace(new RegExp(`url\\('/(?!${escapado.slice(1)}/|/)`, 'g'), `url('${base}/`)
    .replace(new RegExp(`url\\("/(?!${escapado.slice(1)}/|/)`, 'g'), `url("${base}/`);
  if (depois !== antes) { writeFileSync(arquivo, depois); alterados += 1; }
}
console.log(`aplicar-base: base ${base} aplicada em ${alterados} arquivo(s).`);
