#!/usr/bin/env node
// Gate de limites: falha ANTES de bater no limite da ferramenta externa,
// com margem e mensagem acionável. Mapa completo em docs/resiliencia.md.
// Orçamentos internos são bem menores que os limites documentados —
// estourar o orçamento é sinal para otimizar, não para pedir aumento.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MB = 1024 * 1024;
const problemas = [];
const avisos = [];
const fmt = (n) => `${(n / MB).toFixed(2)} MB`;

function* arquivos(dir) {
  if (!existsSync(dir)) return;
  for (const nome of readdirSync(dir)) {
    const c = path.join(dir, nome);
    if (statSync(c).isDirectory()) yield* arquivos(c);
    else yield c;
  }
}
const tamanho = (dir) => [...arquivos(dir)].reduce((s, f) => s + statSync(f).size, 0);

// 1. jsDelivr: arquivo único do GitHub > 20 MB não é servido por padrão
//    (github.com/jsdelivr/jsdelivr). Orçamento interno: 1 MB por arquivo
//    de consumo via CDN — acima disso, dividir/minificar antes de publicar.
for (const rel of ['packages/tokens/dist/themes.css', 'packages/components/src/cerne.css',
  'packages/components/src/fonts.css', 'packages/components/src/cerne.js']) {
  const f = path.join(root, rel);
  if (!existsSync(f)) { problemas.push(`${rel} ausente — rode "npm run build:tokens" antes do gate.`); continue; }
  const n = statSync(f).size;
  if (n > 20 * MB) problemas.push(`${rel} tem ${fmt(n)}: acima dos 20 MB do jsDelivr (arquivo único do GitHub). Divida o arquivo.`);
  else if (n > 1 * MB) problemas.push(`${rel} tem ${fmt(n)}: acima do orçamento interno de 1 MB p/ CDN. Minifique/dividida por marca antes de crescer.`);
}

// 2. CDN aponta para o repositório certo (erro real corrigido em 21/12/2026:
//    sri.mjs e docs/cdn.md apontavam para arthuraef/cerne, inexistente).
for (const rel of ['scripts/sri.mjs', 'docs/cdn.md']) {
  const texto = readFileSync(path.join(root, rel), 'utf8');
  if (/cdn\.jsdelivr\.net\/gh\/arthuraef\/cerne@/.test(texto)) {
    problemas.push(`${rel} aponta para arthuraef/cerne (inexistente). O repositório é arthuraef/cerne-design-system.`);
  }
}

// 3. Pacote npm: sem limite oficial documentado de tamanho; o teto prático
//    é o do jsDelivr p/ pacote (150 MB). Orçamento interno da allowlist
//    "files": 10 MB descompactado — estourar = algo pesado entrou sem querer.
const pkg = JSON.parse(readFileSync(path.join(root, 'package.json'), 'utf8'));
let pacote = 0;
for (const entrada of pkg.files ?? []) {
  const alvo = path.join(root, entrada);
  pacote += existsSync(alvo) && statSync(alvo).isDirectory() ? tamanho(alvo) : (existsSync(alvo) ? statSync(alvo).size : 0);
}
if (pacote > 10 * MB) problemas.push(`allowlist "files" soma ${fmt(pacote)} (orçamento 10 MB). Rode "npm pack --dry-run" e tire o peso antes de publicar.`);
else console.log(`limites: pacote npm (allowlist) ${fmt(pacote)} / orçamento 10 MB`);

// 4. GitHub Pages: site publicado <= 1 GB, deploy timeout 10 min
//    (docs.github.com/en/pages/.../github-pages-limits).
//    Orçamento interno do dist: 100 MB. E a busca precisa do índice:
//    dist sem pagefind/ = busca morta no deploy (degrada, mas é defeito).
const dist = path.join(root, 'apps/docs/dist');
if (existsSync(dist)) {
  const n = tamanho(dist);
  const qtd = [...arquivos(dist)].length;
  console.log(`limites: dist da documentação ${fmt(n)}, ${qtd} arquivos / orçamento 100 MB (Pages: 1 GB)`);
  if (n > 100 * MB) problemas.push(`apps/docs/dist tem ${fmt(n)} (orçamento 100 MB; Pages aceita 1 GB). Externalize CSS inline e comprima fontes/imagens.`);
  if (!existsSync(path.join(dist, 'pagefind/pagefind-ui.js'))) {
    problemas.push('apps/docs/dist sem pagefind/pagefind-ui.js: a busca degradaria no deploy. Rode "npm run build:docs" (astro + aplicar-base + pagefind).');
  }
  // A fonte nunca pode fixar /pagefind/ absoluto: com base do Pages isso
  // aponta para a raiz do domínio. (No dist local, sem base, /pagefind/ é
  // o caminho certo — por isso o gate olha a fonte, não o dist.)
  const buscaSrc = readFileSync(path.join(root, 'apps/docs/src/pages/busca.astro'), 'utf8');
  if (/["']\/pagefind\//.test(buscaSrc)) {
    problemas.push('busca.astro fixa /pagefind/ absoluto sem base: quebra no GitHub Pages. Use BASE_URL + aplicar-base.');
  }
} else {
  avisos.push('apps/docs/dist ausente: rode "npm run build:docs" para o gate medir o site.');
}

// 5. Workflows preparados (o conector não escreve .github/workflows):
//    precisam existir com timeout e cache, prontos p/ o mantenedor copiar.
for (const rel of ['docs/workflows-preparados/ci.yml', 'docs/workflows-preparados/deploy-docs.yml']) {
  const f = path.join(root, rel);
  if (!existsSync(f)) { problemas.push(`${rel} ausente: workflow preparado sumiu (ver docs/resiliencia.md).`); continue; }
  const texto = readFileSync(f, 'utf8');
  if (!/timeout-minutes:/.test(texto)) problemas.push(`${rel} sem timeout-minutes: job travado queimaria até o teto de 6 h do Actions.`);
  if (!/cache: npm/.test(texto)) problemas.push(`${rel} sem cache de npm: cada run baixaria tudo de novo (cota/tempo).`);
}

for (const a of avisos) console.log(`  aviso: ${a}`);
if (problemas.length) {
  console.error(`\nGate de limites FALHOU (${problemas.length}):`);
  for (const x of problemas) console.error(`  ✗ ${x}`);
  process.exit(1);
}
console.log('limites: OK — nenhum orçamento estourado; longe dos tetos das ferramentas.');
