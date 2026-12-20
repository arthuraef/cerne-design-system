// Prepara o build (apps/docs/dist) para a branch gh-pages.
//
// Por quê: o conector GitHub só empurra arquivos de texto UTF-8 e não
// cria/edita .github/workflows. Então o site é publicado como build
// estático na branch gh-pages, com dois ajustes:
// 1. Os <style> gigantes inline (temas + componentes, ~470 KB/página)
//    viram arquivos CSS compartilhados linkados uma vez.
// 2. Caminhos absolutos ganham o base /cerne-design-system e as fontes
//    woff2 (binárias) são referenciadas via jsDelivr da tag v0.1.0.
//
// Uso:
//   CERNE_BASE=/cerne-design-system npm run build
//   node scripts/preparar-gh-pages.mjs [diretorio-de-saida]
// Saída padrão: /tmp/cerne-gh-pages
//
// Limitação conhecida: o índice binário do Pagefind (gzip/wasm) não sobe
// por esse caminho; a busca só volta com deploy via workflow do GitHub.
import { cpSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = '/cerne-design-system';
const FONTES_CDN = 'https://cdn.jsdelivr.net/gh/arthuraef/cerne-design-system@v0.1.0/assets/fonts';
const dist = fileURLToPath(new URL('../dist', import.meta.url));
const saida = process.argv[2] || '/tmp/cerne-gh-pages';

rmSync(saida, { recursive: true, force: true });
mkdirSync(saida, { recursive: true });
cpSync(dist, saida, { recursive: true });

// Binários não sobem pelo conector: fontes (vão via CDN) e índice Pagefind.
rmSync(join(saida, 'fonts'), { recursive: true, force: true });
for (const nome of readdirSync(join(saida, 'pagefind'))) {
  if (/\.(pf_meta|pf_index|pf_fragment|pagefind)$/.test(nome)) {
    rmSync(join(saida, 'pagefind', nome), { recursive: true, force: true });
  }
}
for (const sub of ['fragment', 'index']) {
  rmSync(join(saida, 'pagefind', sub), { recursive: true, force: true });
}

function* arquivos(dir) {
  for (const nome of readdirSync(dir)) {
    const caminho = join(dir, nome);
    if (statSync(caminho).isDirectory()) yield* arquivos(caminho);
    else yield caminho;
  }
}

// 1. Externaliza os <style> inline grandes, deduplicando por conteúdo.
const estilos = new Map();
let contador = 0;
for (const arquivo of arquivos(saida)) {
  if (!arquivo.endsWith('.html')) continue;
  let html = readFileSync(arquivo, 'utf8');
  html = html.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (trecho, css) => {
    if (css.length < 5000) return trecho;
    if (!estilos.has(css)) {
      contador += 1;
      const nome = `cerne-inline-${contador}.css`;
      estilos.set(css, nome);
      writeFileSync(join(saida, nome), css);
    }
    return `<link rel="stylesheet" href="${BASE}/${estilos.get(css)}">`;
  });
  writeFileSync(arquivo, html);
}

// 2. Reescreve caminhos absolutos e fontes.
for (const arquivo of arquivos(saida)) {
  if (!/\.(html|css|js|txt|json|svg)$/.test(arquivo)) continue;
  const antes = readFileSync(arquivo, 'utf8');
  let depois = antes
    .replaceAll(`url('${BASE}/fonts/`, `url('${FONTES_CDN}/`)
    .replaceAll(`url("${BASE}/fonts/`, `url("${FONTES_CDN}/`)
    .replaceAll(`url(${BASE}/fonts/`, `url(${FONTES_CDN}/`)
    .replaceAll(`url('/fonts/`, `url('${FONTES_CDN}/`)
    .replaceAll(`url("/fonts/`, `url("${FONTES_CDN}/`)
    .replaceAll(`url(/fonts/`, `url(${FONTES_CDN}/`)
    .replace(/(href|src)="\/(?!cerne-design-system\/)/g, `$1="${BASE}/`)
    .replace(/(href|src)='\/(?!cerne-design-system\/)/g, `$1='${BASE}/`);
  if (depois !== antes) writeFileSync(arquivo, depois);
}

writeFileSync(join(saida, '.nojekyll'), '');
const lista = [...arquivos(saida)].map((a) => relative(saida, a));
console.log(`gh-pages pronto em ${saida}: ${lista.length} arquivos, ${estilos.size} CSS externalizados`);
