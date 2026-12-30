#!/usr/bin/env node
// Revisão visual agrupada — fim de rodada (ponto 7 AI-ready).
//
//   npm run revisao-visual -- <arquivo> [...]        # superfícies dos arquivos
//   npm run revisao-visual -- --desde <ref>          # desde uma referência git
//   npm run revisao-visual                           # alterados vs HEAD
//   opções: --titulo "..." --explicacao "..."        # cabeçalho da rodada
//           --nota <slug>=<texto>     (repetível)    # o que mudou na superfície
//           --tipo <slug>=<tipo>      (repetível)    # novo|ajuste-visual|acessibilidade|documentacao
//           --grupo <tipo>=<texto>    (repetível)    # explicação do grupo (o porquê)
//           --novo <slug>             (repetível)    # marca superfície como nova
//           --saida <caminho>  --listar              # destino / só imprime o plano
//
// Testes verdes garantem funcionamento, não aparência. Este comando usa a
// mesma detecção do test:changed (componentes, exemplos dependentes,
// páginas de docs tocadas) e grava o manifesto da rodada em
// apps/docs/src/data/revisao.json; a página /revisao/ das docs renderiza
// as superfícies ao vivo, agrupadas por tipo de mudança, para a pessoa
// aprovar olhando — marca, claro/escuro e largura mobile/desktop.
// Rode depois do test:changed verde e entregue o link /revisao/ para
// aprovação humana antes de publicar.
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (nome) => { const i = argv.indexOf(nome); return i >= 0 ? argv[i + 1] : null; };
const opts = (nome) => argv.flatMap((a, i) => (a === nome ? [argv[i + 1]] : []));
const listar = argv.includes('--listar');
const desde = opt('--desde');
const comValor = new Set(['--desde', '--titulo', '--explicacao', '--nota', '--tipo', '--grupo', '--novo', '--saida']);
const explicitos = argv.filter((a, i) => !a.startsWith('--') && !comValor.has(argv[i - 1]));
const mapa = (lista) => Object.fromEntries(lista.filter(Boolean).map((s) => {
  const i = s.indexOf('='); return [s.slice(0, i), s.slice(i + 1)];
}));
const notas = mapa(opts('--nota'));
const tipos = mapa(opts('--tipo'));
const explicacoesGrupo = mapa(opts('--grupo'));
const novos = new Set(opts('--novo'));

function git(...a) {
  const r = spawnSync('git', a, { cwd: root, encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim().split('\n').filter(Boolean) : null;
}
const temHead = git('rev-parse', '--verify', 'HEAD') !== null;

let arquivos = explicitos.map((f) => f.replace(/^\.\//, ''));
let base = 'arquivos explícitos';
if (!arquivos.length) {
  base = desde || 'HEAD';
  const diff = git('diff', '--name-only', base);
  if (diff === null) {
    console.error(`revisao-visual: sem base git (${base}) para detectar mudanças. Passe arquivos explícitos: npm run revisao-visual -- <arquivo> [...]`);
    process.exit(2);
  }
  arquivos = [...new Set([...diff, ...(desde ? [] : git('ls-files', '--others', '--exclude-standard') || [])])];
}
arquivos = arquivos.filter((f) => !f.startsWith('apps/docs/dist/') && !f.includes('node_modules/')
  && f !== 'apps/docs/src/data/revisao.json');
if (!arquivos.length) { console.error('revisao-visual: nada mudou — nenhuma superfície para revisar.'); process.exit(2); }
// Arquivo novo de verdade só com HEAD: sem commit, tudo é "não rastreado".
if (temHead && !desde) {
  for (const f of git('ls-files', '--others', '--exclude-standard') || []) {
    const m = f.match(/content\/(?:componentes|exemplos)\/([\w-]+)\.md$/);
    if (m) novos.add(m[1]);
  }
}

// --- superfícies afetadas (mesma detecção do test:changed) -----------------
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const componentes = new Set(); const exemplos = new Set(); const paginas = new Set();
const soMd = new Set(); // slugs tocados só no markdown (documentação)
let tokens = false, nucleo = false;
const PAGINAS = {
  index: ['/', 'Visão geral'], fundamentos: ['/fundamentos/', 'Fundamentos'],
  marca: ['/marca/', 'Definidor de marca'], padroes: ['/padroes/', 'Padrões'],
  playground: ['/playground/', 'Playground'], escrita: ['/escrita/', 'Escrita'],
  governanca: ['/governanca/', 'Governança'], agentes: ['/agentes/', 'Para agentes'],
  busca: ['/busca/', 'Busca'], tokens: ['/tokens/', 'Tokens'],
};
for (const f of arquivos) {
  let m;
  if ((m = f.match(/content\/componentes\/([\w-]+)\.md$/))) { componentes.add(m[1]); soMd.add(m[1]); }
  else if ((m = f.match(/content\/exemplos\/([\w-]+)\.md$/))) exemplos.add(m[1]);
  else if ((m = f.match(/packages\/react\/src\/(\w+)\.tsx$/))) componentes.add(kebab(m[1]));
  else if (/packages\/tokens\//.test(f)) { tokens = true; paginas.add('tokens'); }
  else if (/packages\/components\/src\/(cerne\.(css|js)|fonts\.css)$/.test(f)) nucleo = true;
  else if ((m = f.match(/apps\/docs\/src\/pages\/([\w-]+)(?:\/|\.astro)/))) { if (PAGINAS[m[1]]) paginas.add(m[1]); }
  else if (/^(tools|skills|schemas|governance|brands)\//.test(f) || /cerne\.manifest\.json|llms\.txt$/.test(f)) paginas.add('agentes');
  else if (/^apps\/docs\//.test(f)) paginas.add('index');
}
// Dependentes: exemplos que usam um componente afetado entram na revisão.
const fmLista = (raw, campo) => {
  const bloco = raw.match(new RegExp(`^${campo}:\\n((?:\\s+-.*\\n?)+)`, 'm'));
  return bloco ? [...bloco[1].matchAll(/-\s*"?([\w-]+)/g)].map((x) => x[1]) : [];
};
const dependentes = new Map();
if (componentes.size) {
  const exDir = path.join(root, 'apps/docs/src/content/exemplos');
  for (const f of readdirSync(exDir)) {
    const slug = f.replace(/\.md$/, '');
    if (exemplos.has(slug)) continue;
    const usa = fmLista(readFileSync(path.join(exDir, f), 'utf8'), 'componentes')
      .filter((c) => componentes.has(c));
    if (usa.length) { exemplos.add(slug); dependentes.set(slug, usa); }
  }
}
// Núcleo/tokens sem componente nomeado: superfícies representativas.
const representativas = new Set();
if ((nucleo || tokens) && !componentes.size) {
  for (const s of ['button', 'tabs', 'menu']) { componentes.add(s); representativas.add(s); }
}

// --- agrupamento por tipo de mudança ---------------------------------------
const A11Y = /acessib|aria|contraste|foco|leitor de tela|teclado|alvo de toque/i;
const ORDEM = ['novo', 'ajuste-visual', 'acessibilidade', 'documentacao'];
const TITULOS = {
  novo: 'Novo', 'ajuste-visual': 'Ajuste visual',
  acessibilidade: 'Correção de acessibilidade', documentacao: 'Documentação',
};
const registry = JSON.parse(readFileSync(path.join(root, 'apps/docs/src/lib/registry.json'), 'utf8'));
const nomeComponente = (slug) => registry.find((c) => c.slug === slug)?.nome ?? slug;
const tituloExemplo = (slug) => {
  const file = path.join(root, 'apps/docs/src/content/exemplos', `${slug}.md`);
  return existsSync(file)
    ? readFileSync(file, 'utf8').match(/^titulo:\s*"?([^"\n]+)"?/m)?.[1] ?? slug : slug;
};
const tipoDe = (slug, padrao) => {
  if (tipos[slug] && ORDEM.includes(tipos[slug])) return tipos[slug];
  if (novos.has(slug)) return 'novo';
  if (notas[slug] && A11Y.test(notas[slug])) return 'acessibilidade';
  return padrao;
};
const grupos = new Map(ORDEM.map((t) => [t, []]));
const empurra = (tipo, superficie) => grupos.get(tipo).push(superficie);
for (const slug of [...componentes].sort()) {
  const padrao = soMd.has(slug) && !nucleo && !tokens ? 'documentacao' : 'ajuste-visual';
  empurra(tipoDe(slug, padrao), {
    tipo: 'componente', slug, nome: nomeComponente(slug), href: `/componentes/${slug}/`,
    nota: notas[slug] ?? (representativas.has(slug)
      ? 'Superfície representativa: o núcleo (CSS/JS ou tokens) mudou e ela mostra o efeito.'
      : ''),
  });
}
for (const slug of [...exemplos].sort()) {
  const dep = dependentes.get(slug);
  empurra(tipoDe(slug, 'ajuste-visual'), {
    tipo: 'exemplo', slug, nome: tituloExemplo(slug), href: `/exemplos/${slug}/`,
    nota: notas[slug] ?? (dep ? `Dependente: compõe com ${dep.map(nomeComponente).join(', ')}, que mudou nesta rodada.` : ''),
  });
}
for (const slug of [...paginas].sort()) {
  const [href, nome] = PAGINAS[slug];
  empurra(tipoDe(slug, 'documentacao'), {
    tipo: 'pagina', slug, nome, href, nota: notas[slug] ?? '',
  });
}
const explicacaoPadrao = {
  novo: 'Superfície nova nesta rodada: confira se nasce no padrão da casa (marca, claro/escuro, mobile).',
  'ajuste-visual': 'Aparência ou composição mudou: confira o renderizado nas três marcas, claro e escuro, desktop e mobile.',
  acessibilidade: 'Correção de acessibilidade: confira foco, nome acessível e contraste no renderizado — o teste prova a regra, o olho prova a percepção.',
  documentacao: 'Texto ou página de docs mudou: confira se a explicação continua verdadeira diante do componente renderizado ao lado.',
};
const manifesto = {
  titulo: opt('--titulo') || 'Revisão visual da rodada',
  explicacao: opt('--explicacao') || 'Superfícies afetadas pela mudança, agrupadas por tipo. Aprove olhando: alterne marca, claro/escuro e largura antes de publicar.',
  geradaEm: new Date().toISOString().slice(0, 10),
  base,
  arquivos,
  grupos: ORDEM.filter((t) => grupos.get(t).length).map((t) => ({
    tipo: t, titulo: TITULOS[t],
    explicacao: explicacoesGrupo[t] || explicacaoPadrao[t],
    superficies: grupos.get(t),
  })),
};
if (!manifesto.grupos.length) { console.error('revisao-visual: nenhuma superfície visual nesses arquivos.'); process.exit(2); }

if (listar) { console.log(JSON.stringify(manifesto, null, 2)); process.exit(0); }
const saida = opt('--saida') || 'apps/docs/src/data/revisao.json';
const destino = path.isAbsolute(saida) ? saida : path.join(root, saida);
mkdirSync(path.dirname(destino), { recursive: true });
writeFileSync(destino, JSON.stringify(manifesto, null, 2) + '\n');
const total = manifesto.grupos.reduce((n, g) => n + g.superficies.length, 0);
console.log(`revisao-visual: ${total} superfície(s) em ${manifesto.grupos.length} grupo(s) — ${manifesto.grupos.map((g) => `${g.titulo} (${g.superficies.length})`).join(' · ')}`);
console.log(`Manifesto: ${path.relative(root, destino)} · página: /revisao/ (npm run build:docs para renderizar; entregue o link para aprovação antes de publicar)`);
