#!/usr/bin/env node
// Teste "só o que mudou" — loop de autocorreção do agente (ponto 5 AI-ready).
//
//   npm run test:changed                      # arquivos alterados vs HEAD (+ não rastreados)
//   npm run test:changed -- --desde <ref>     # desde uma referência git
//   npm run test:changed -- <arquivo> [...]   # arquivos explícitos
//   npm run test:changed -- --listar [...]    # só mostra o plano, não roda
//
// Detecta os componentes/exemplos/tokens afetados (dependentes incluídos:
// exemplos que usam o componente e componentes que o citam em Relacionados)
// e roda só as verificações que a mudança aciona: build de tokens/docs,
// auditor de drift (orientação de escolha, Faça/Não faça, exemplos,
// contexto sem histórico), testes determinísticos do escopo e axe nas
// páginas afetadas. Saída compacta, pensada para agente: resumo e só as
// falhas, com arquivo/regra/motivo. Exit != 0 se algo falhar.
import { spawnSync } from 'node:child_process';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const listar = args.includes('--listar');
const desdeIdx = args.indexOf('--desde');
const desde = desdeIdx >= 0 ? args[desdeIdx + 1] : null;
const explicitos = args.filter((a, i) => !a.startsWith('--') && !(desdeIdx >= 0 && i === desdeIdx + 1));

function git(...a) {
  const r = spawnSync('git', a, { cwd: root, encoding: 'utf8' });
  return r.status === 0 ? r.stdout.trim().split('\n').filter(Boolean) : null;
}

let arquivos = explicitos.map((f) => f.replace(/^\.\//, ''));
if (!arquivos.length) {
  const base = desde || 'HEAD';
  const diff = git('diff', '--name-only', base);
  if (diff === null) {
    console.error(`test:changed: sem base git (${base}) para detectar mudanças. Passe arquivos explícitos: npm run test:changed -- <arquivo> [...]`);
    process.exit(2);
  }
  arquivos = [...new Set([...diff, ...(desde ? [] : git('ls-files', '--others', '--exclude-standard') || [])])];
}
arquivos = arquivos.filter((f) => !f.startsWith('apps/docs/dist/') && !f.includes('node_modules/'));
if (!arquivos.length) { console.log('test:changed: nada mudou — nenhum teste acionado.'); process.exit(0); }

// --- escopo afetado -------------------------------------------------------
const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
const componentes = new Set(); const exemplos = new Set();
let tokens = false, nucleo = false, docs = false, auditor = false, agente = false, react = false;
for (const f of arquivos) {
  let m;
  if ((m = f.match(/content\/componentes\/([\w-]+)\.md$/))) { componentes.add(m[1]); docs = auditor = agente = true; }
  else if ((m = f.match(/content\/exemplos\/([\w-]+)\.md$/))) { exemplos.add(m[1]); docs = auditor = agente = true; }
  else if ((m = f.match(/packages\/react\/src\/(\w+)\.tsx$/))) { componentes.add(kebab(m[1])); react = true; }
  else if (/packages\/tokens\//.test(f)) { tokens = docs = auditor = true; }
  else if (/packages\/components\/src\/(cerne\.(css|js)|fonts\.css)$/.test(f)) { nucleo = docs = auditor = true; }
  else if (/^(tools|skills|schemas|governance|brands)\//.test(f) || /cerne\.manifest\.json|llms\.txt$/.test(f)) { auditor = agente = true; }
  else if (/^apps\/docs\//.test(f)) { docs = auditor = true; }
  else if (/^tests\//.test(f)) { agente = true; }
}
// Dependentes: exemplos que usam o componente; componentes que o relacionam.
const fmLista = (raw, campo) => {
  const bloco = raw.match(new RegExp(`^${campo}:\\n((?:\\s+-.*\\n?)+)`, 'm'));
  return bloco ? [...bloco[1].matchAll(/-\s*"?([\w-]+)/g)].map((x) => x[1]) : [];
};
if (componentes.size) {
  const exDir = path.join(root, 'apps/docs/src/content/exemplos');
  for (const f of readdirSync(exDir)) {
    const usa = fmLista(readFileSync(path.join(exDir, f), 'utf8'), 'componentes');
    if (usa.some((c) => componentes.has(c))) exemplos.add(f.replace(/\.md$/, ''));
  }
  const compDir = path.join(root, 'apps/docs/src/content/componentes');
  for (const f of readdirSync(compDir)) {
    const slug = f.replace(/\.md$/, '');
    if (componentes.has(slug)) continue;
    const rel = fmLista(readFileSync(path.join(compDir, f), 'utf8'), 'relacionados');
    if (rel.some((c) => componentes.has(c))) componentes.add(slug);
  }
  docs = true;
}
const paginasAxe = nucleo
  ? ['index.html', 'componentes/button/index.html', 'componentes/tabs/index.html', 'componentes/menu/index.html', 'exemplos/index.html']
  : [...[...componentes].map((s) => `componentes/${s}/index.html`), ...[...exemplos].map((s) => `exemplos/${s}/index.html`)];

const plano = [];
if (tokens) plano.push(['tokens (build + testes)', 'node', ['packages/tokens/scripts/build.mjs']], ['testes de tokens', 'node', ['packages/tokens/scripts/test.mjs']]);
if (docs) plano.push(['build das docs', 'npm', ['--prefix', 'apps/docs', 'run', 'build']]);
if (auditor) plano.push(['auditor (escolha, faça/não faça, exemplos, contexto)', 'node', ['apps/docs/scripts/audit.mjs']]);
if (nucleo || componentes.size) plano.push(['testes de contrato/CSS/HTML', 'node', ['--test', 'tests/cerne.test.mjs']]);
if (agente) plano.push(['testes de agente (CLI/MCP/contexto)', 'node', ['--test', 'tests/agent.test.mjs', 'tests/decisions.test.mjs']]);
if (react) plano.push(['testes React', 'npm', ['--prefix', 'packages/react', 'test']]);
if (paginasAxe.length && docs) plano.push([`axe em ${paginasAxe.length} página(s) afetada(s)`, null, paginasAxe]);

console.log(`test:changed: ${arquivos.length} arquivo(s) · componentes: ${[...componentes].join(', ') || '—'} · exemplos: ${[...exemplos].join(', ') || '—'}${tokens ? ' · tokens' : ''}${nucleo ? ' · núcleo CSS/JS' : ''}`);
if (listar) { for (const [nome] of plano) console.log(`  rodaria: ${nome}`); process.exit(0); }
if (!plano.length) { console.log('Nenhuma verificação acionada por esses arquivos.'); process.exit(0); }

// --- execução com saída compacta ------------------------------------------
function falhasDe(saida, max = 12) {
  const linhas = saida.split('\n');
  const uteis = linhas.filter((l) => /✖|not ok|AssertionError|erro|error|✗|FAIL|viola/i.test(l) && l.trim());
  return (uteis.length ? uteis : linhas.filter((l) => l.trim()).slice(-8)).slice(0, max).map((l) => `    ${l.trim().slice(0, 200)}`);
}
let aprovadas = 0; const reprovadas = [];
for (const [nome, cmd, cmdArgs] of plano) {
  if (cmd === null) { // axe nas páginas afetadas, neste processo
    const { JSDOM, VirtualConsole } = await import('jsdom');
    const axe = (await import('axe-core')).default;
    const problemas = [];
    for (const rel of cmdArgs) {
      const file = path.join(root, 'apps/docs/dist', rel);
      if (!existsSync(file)) { problemas.push(`${rel}: página ausente no build`); continue; }
      const dom = new JSDOM(readFileSync(file, 'utf8'), { url: 'http://localhost/', runScripts: 'outside-only', virtualConsole: new VirtualConsole() });
      dom.window.eval(axe.source);
      const r = await dom.window.axe.run(dom.window.document, { resultTypes: ['violations'] });
      for (const v of r.violations) problemas.push(`${rel}: [${v.id}] ${v.help} — ${v.nodes[0]?.target?.join(' ') || ''}`);
    }
    if (problemas.length) reprovadas.push([nome, problemas.slice(0, 12).map((p) => `    ${p.slice(0, 200)}`)]);
    else aprovadas++;
    continue;
  }
  const r = spawnSync(cmd, cmdArgs, { cwd: root, encoding: 'utf8', timeout: 5 * 60_000 });
  if (r.status === 0) aprovadas++;
  else reprovadas.push([nome, falhasDe(`${r.stdout || ''}\n${r.stderr || ''}`)]);
}
console.log(`Resultado: ${aprovadas} verificação(ões) ok, ${reprovadas.length} com falha.`);
for (const [nome, linhas] of reprovadas) { console.log(`✗ ${nome}`); console.log(linhas.join('\n')); }
process.exit(reprovadas.length ? 1 : 0);
