#!/usr/bin/env node
// Auditor de drift documentação ↔ código/tokens (estilo curador do Grimoar:
// determinístico, sem LLM). Sai com código != 0 listando problemas.
//
// Checa:
//  1. componente registrado (src/lib/registry.json) sem página;
//  2. página sem registro (página órfã);
//  3. token documentado no frontmatter que não existe em packages/tokens;
//  4. token semântico obrigatório sem uso documentado em nenhuma página;
//  5. página sem campo obrigatório no frontmatter ou sem seção obrigatória;
//  6. primitivos não referenciados por nenhuma marca (aviso, não bloqueia);
//  7. token de componente sem justificativa, referenciando primitivo ou
//     sem uso documentado em página (MVP-104);
//  8. componente registrado sem preview vivo;
//  9. cor/raio bruto no CSS dos componentes (MVP-208);
// 10. manifesto/llms.txt/exportação Elyx desatualizados vs fontes (fase 3);
// 11. exemplo consumidor inválido e exceções vencidas/incompletas (MVP-405/406);
// 12. exemplos de composição válidos (ponto 3 AI-ready);
// 13. contexto do agente sem histórico de decisões/bugs (ponto 4 AI-ready).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { flattenTokens, REQUIRED_TOKENS, BRAND_TOKENS, FOUNDATION_TOKENS, validateComponentTokens } from '../../../packages/tokens/scripts/build.mjs';
import {
  loadSources, manifestText, buildLlmsTxt, buildElyxExport,
  verifyFile, loadExceptions, verifyContent, findHistoryInAgentContext,
} from '../../../tools/lib/cerne-core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const docsRoot = path.resolve(here, '..');
const repoRoot = path.resolve(docsRoot, '../..');
const contentDir = path.join(docsRoot, 'src/content/componentes');

const REQUIRED_FIELDS = ['titulo', 'resumo', 'status', 'anatomia', 'variantes', 'tamanhos',
  'estados', 'acessibilidade', 'tokens', 'quandoUsar', 'quandoNaoUsar', 'relacionados', 'faca', 'naoFaca'];
const REQUIRED_SECTIONS = ['Anatomia', 'Variantes', 'Estados', 'Acessibilidade', 'Tokens', 'Faça / Não faça'];

const errors = [];
const warnings = [];

// --- tokens reais ---
const primitive = JSON.parse(readFileSync(path.join(repoRoot, 'packages/tokens/src/primitive.tokens.json'), 'utf8'));
const foundation = JSON.parse(readFileSync(path.join(repoRoot, 'packages/tokens/src/foundation.tokens.json'), 'utf8'));
const primitiveTokens = flattenTokens(primitive);
const componentJson = JSON.parse(readFileSync(path.join(repoRoot, 'packages/tokens/src/component.tokens.json'), 'utf8'));
const componentTokens = flattenTokens(componentJson);
const knownTokens = new Set([...primitiveTokens.keys(), ...REQUIRED_TOKENS, ...componentTokens.keys()]);
for (const e of validateComponentTokens(componentTokens)) errors.push(e);

// primitivos referenciados pelas marcas
const referencedPrimitives = new Set();
for (const file of readdirSync(path.join(repoRoot, 'packages/tokens/src/brands'))) {
  if (!file.endsWith('.json')) continue;
  const brand = JSON.parse(readFileSync(path.join(repoRoot, 'packages/tokens/src/brands', file), 'utf8'));
  for (const token of flattenTokens(brand).values()) {
    const alias = String(token.$value).match(/^\{([^}]+)\}$/);
    if (alias) referencedPrimitives.add(alias[1]);
  }
}
for (const token of flattenTokens(foundation).values()) {
  const alias = String(token.$value).match(/^\{([^}]+)\}$/);
  if (alias) referencedPrimitives.add(alias[1]);
}
for (const p of primitiveTokens.keys()) {
  if (!referencedPrimitives.has(p)) warnings.push(`primitivo sem uso em marca/fundação: ${p}`);
}
// Fundação documentada na página de Fundamentos (tipografia/motion/ícones).
const fundamentos = readFileSync(path.join(docsRoot, 'src/pages/fundamentos.astro'), 'utf8');
for (const prefix of ['font.family.', 'font.size.', 'motion.duration.', 'motion.easing.', 'icon.size.', 'icon.strokeWidth']) {
  if (!fundamentos.includes(prefix)) errors.push(`fundação sem documentação em /fundamentos/: ${prefix}*`);
}
void FOUNDATION_TOKENS;

// --- páginas de componente ---
function parsePagina(file) {
  const raw = readFileSync(path.join(contentDir, file), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { file, fields: {}, lists: {}, body: raw, frontmatterOk: false };
  const [, fm, body] = match;
  const fields = {};
  const lists = {};
  let currentList = null;
  for (const line of fm.split('\n')) {
    const key = line.match(/^([a-zA-Z]+):\s*(.*)$/);
    const item = line.match(/^\s+-\s+"?([^"]*)"?\s*$/);
    if (key) {
      currentList = key[2] === '' ? key[1] : null;
      if (currentList) lists[currentList] = [];
      else fields[key[1]] = key[2].replace(/^"|"$/g, '');
    } else if (item && currentList) {
      lists[currentList].push(item[1]);
    }
  }
  return { file, fields, lists, body, frontmatterOk: true };
}

const registry = JSON.parse(readFileSync(path.join(docsRoot, 'src/lib/registry.json'), 'utf8'));
const paginaFiles = existsSync(contentDir)
  ? readdirSync(contentDir).filter((f) => f.endsWith('.md')) : [];
const paginas = paginaFiles.map(parsePagina);
const paginaSlugs = new Set(paginaFiles.map((f) => f.replace(/\.md$/, '')));

// 1 e 2: registro ↔ páginas
for (const c of registry) {
  if (!paginaSlugs.has(c.slug)) {
    errors.push(`componente sem página: "${c.nome}" (${c.slug}) está no registro mas não tem página em src/content/componentes/${c.slug}.md`);
  }
}
for (const slug of paginaSlugs) {
  if (!registry.some((c) => c.slug === slug)) {
    errors.push(`página órfã: "${slug}" existe mas o componente não está em src/lib/registry.json`);
  }
}

// 3, 5: campos, seções e tokens documentados
const documentedTokens = new Set();
for (const v of paginas) {
  if (!v.frontmatterOk) { errors.push(`${v.file}: frontmatter ausente ou inválido`); continue; }
  for (const field of REQUIRED_FIELDS) {
    const value = v.fields[field] ?? v.lists[field];
    if (value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
      errors.push(`${v.file}: campo obrigatório ausente ou vazio no frontmatter: ${field}`);
    }
  }
  for (const section of REQUIRED_SECTIONS) {
    if (!new RegExp(`^##\\s+${section.replace('/', '\\/')}`, 'm').test(v.body)) {
      errors.push(`${v.file}: seção obrigatória ausente no corpo: "## ${section}"`);
    }
  }
  // Orientação de escolha: 2–4 usos, alternativas reais nomeadas e
  // relacionados apontando para componentes existentes do registro.
  const slugPagina = v.file.replace(/\.md$/, '');
  const usos = v.lists.quandoUsar ?? [];
  if (usos.length < 2 || usos.length > 4) {
    errors.push(`${v.file}: quandoUsar precisa de 2 a 4 itens (tem ${usos.length})`);
  }
  const nomesReais = registry.map((c) => c.nome).filter((n) => n !== v.fields.titulo);
  for (const item of v.lists.quandoNaoUsar ?? []) {
    if (!nomesReais.some((n) => new RegExp(`\\b${n}\\b`).test(item))) {
      errors.push(`${v.file}: quandoNaoUsar sem alternativa real nomeada: "${item}"`);
    }
  }
  for (const item of v.lists.relacionados ?? []) {
    const slugRel = item.split(' — ')[0];
    if (!registry.some((c) => c.slug === slugRel) || slugRel === slugPagina) {
      errors.push(`${v.file}: relacionado inválido (slug inexistente ou o próprio): "${item}"`);
    }
  }
  // Faça / Não faça: 3–4 regras por lado, proibição nomeada como tal e
  // nenhuma regra repetindo a orientação de escolha do próprio componente.
  for (const campo of ['faca', 'naoFaca']) {
    const regras = v.lists[campo] ?? [];
    if (regras.length < 3 || regras.length > 4) {
      errors.push(`${v.file}: ${campo} precisa de 3 a 4 itens (tem ${regras.length})`);
    }
    for (const regra of regras) {
      if (campo === 'naoFaca' && !regra.startsWith('Não ')) {
        errors.push(`${v.file}: naoFaca sem proibição explícita: "${regra}"`);
      }
      if ([...(v.lists.quandoUsar ?? []), ...(v.lists.quandoNaoUsar ?? [])].includes(regra)) {
        errors.push(`${v.file}: ${campo} repete a orientação de escolha: "${regra}"`);
      }
    }
  }
  for (const tokenPath of v.lists.tokens ?? []) {
    documentedTokens.add(tokenPath);
    if (!knownTokens.has(tokenPath)) {
      errors.push(`${v.file}: token documentado inexistente em packages/tokens: ${tokenPath}`);
    }
  }
}

// Faça / Não faça genérico: a mesma regra em dois componentes é conselho
// vago, não regra do componente — cada regra pertence a um só.
{
  const donoDaRegra = new Map();
  for (const v of paginas) {
    for (const campo of ['faca', 'naoFaca']) {
      for (const regra of v.lists[campo] ?? []) {
        const chave = regra.toLowerCase().replace(/[^a-zà-ÿ0-9 ]/gi, '').trim();
        const dono = donoDaRegra.get(chave);
        if (dono && dono !== v.file) {
          errors.push(`${v.file}: regra de ${campo} repetida de ${dono} (genérica): "${regra}"`);
        } else donoDaRegra.set(chave, v.file);
      }
    }
  }
}

// 4: semântico obrigatório sem uso documentado (direto ou via token de componente)
const usedSemantics = new Set(documentedTokens);
for (const tokenPath of documentedTokens) {
  const alias = String(componentTokens.get(tokenPath)?.$value ?? '').match(/^\{([^}]+)\}$/);
  if (alias) usedSemantics.add(alias[1]);
}
for (const tokenPath of BRAND_TOKENS) {
  if (!usedSemantics.has(tokenPath)) {
    errors.push(`token semântico obrigatório sem uso documentado: ${tokenPath} (nenhuma página o referencia, nem via token de componente)`);
  }
}

// 7: token de componente sem uso documentado
for (const tokenPath of componentTokens.keys()) {
  if (!documentedTokens.has(tokenPath)) {
    errors.push(`token de componente sem uso documentado: ${tokenPath} (nenhuma página o referencia)`);
  }
}

// 8: preview vivo por componente registrado
for (const c of registry) {
  const preview = path.join(docsRoot, 'src/components/previews', `${c.nome}Preview.astro`);
  if (!existsSync(preview)) {
    errors.push(`componente sem preview vivo: "${c.nome}" (${c.slug}) — esperado src/components/previews/${c.nome}Preview.astro`);
  }
}

// 9: valores visuais brutos no CSS dos componentes
const componentsCss = readFileSync(path.join(repoRoot, 'packages/components/src/cerne.css'), 'utf8');
for (const [i, line] of componentsCss.split('\n').entries()) {
  if (/#[0-9a-f]{3,8}\b|rgba?\(|hsla?\(/i.test(line) && !line.trim().startsWith('*')) {
    errors.push(`valor de cor bruto em packages/components/src/cerne.css:${i + 1}: ${line.trim()}`);
  }
}

// 10 e 11: artefatos gerados em dia, exemplo válido, exceções válidas
try {
  const sources = loadSources();
  const generated = [
    ['cerne.manifest.json', manifestText(sources)],
    ['apps/docs/public/llms.txt', buildLlmsTxt(sources)],
    ['apps/docs/public/cerne.manifest.json', manifestText(sources)],
    ['apps/docs/public/skills/cerne-consumidor/SKILL.md', readFileSync(path.join(repoRoot, 'skills/cerne-consumidor/SKILL.md'), 'utf8')],
    ['exports/elyx/tokens.json', buildElyxExport(sources).tokensJson],
    ['exports/elyx/tokens.css', buildElyxExport(sources).css],
  ];
  for (const [relative, content] of generated) {
    const dest = path.join(repoRoot, relative);
    const current = existsSync(dest) ? readFileSync(dest, 'utf8') : null;
    if (current !== content) {
      errors.push(`artefato gerado desatualizado: ${relative} — rode "npm run manifest" e/ou "npm run export:elyx" e revise o diff`);
    }
  }
  const example = verifyFile(path.join(repoRoot, 'examples/cabecalho-de-artigo/index.html'), sources);
  for (const problem of example.problems) {
    errors.push(`exemplo consumidor inválido [${problem.code}] ${problem.file}:${problem.line ?? '?'} ${problem.message}`);
  }
  const exceptions = loadExceptions();
  for (const e of exceptions.errors) errors.push(e);
  for (const w of exceptions.warnings) warnings.push(w);
} catch (error) {
  errors.push(`falha ao verificar artefatos da fase 3: ${error.message}`);
}

// 12: exemplos de composição (ponto 3 AI-ready): nome descritivo único,
// componentes declarados reais e presentes na marcação, HTML copiável
// que passa no verificador do próprio Cerne, sem lorem ipsum.
{
  const sources = loadSources();
  const exemplos = sources.exemplos ?? [];
  if (exemplos.length < 8) {
    errors.push(`exemplos de composição insuficientes: ${exemplos.length} (mínimo 8 fluxos)`);
  }
  const nomes = new Map();
  const ordens = new Map();
  for (const e of exemplos) {
    if (!e.nome || e.nome.split(/\s+/).length < 3) {
      errors.push(`exemplo ${e.slug}: nome pouco descritivo (uso + estado): "${e.nome}"`);
    }
    if (nomes.has(e.nome)) errors.push(`exemplo ${e.slug}: nome repetido de ${nomes.get(e.nome)}: "${e.nome}"`);
    nomes.set(e.nome, e.slug);
    if (ordens.has(e.ordem)) errors.push(`exemplo ${e.slug}: ordem repetida (${e.ordem}) com ${ordens.get(e.ordem)}`);
    ordens.set(e.ordem, e.slug);
    if (!e.resumo || e.resumo.length < 20) errors.push(`exemplo ${e.slug}: resumo de quando serve ausente/curto`);
    if (!e.html) { errors.push(`exemplo ${e.slug}: sem cerca html copiável`); continue; }
    if (/lorem ipsum/i.test(e.html)) errors.push(`exemplo ${e.slug}: lorem ipsum no código`);
    for (const slug of e.componentes) {
      if (!registry.some((c) => c.slug === slug)) {
        errors.push(`exemplo ${e.slug}: componente declarado inexistente: ${slug}`);
      } else if (!e.html.includes(`ds-${slug}`) && !e.html.includes('ds-field')) {
        errors.push(`exemplo ${e.slug}: componente declarado sem marcação no HTML: ${slug}`);
      }
    }
    // ritmo vertical (31/12/2026): a raiz do exemplo empilha pela regra
    // (ds-stack/ds-screen/ds-card) — elemento solto encosta no vizinho.
    const raiz = e.html.trim().match(/^<(\w+)([^>]*)>/);
    if (!raiz || !/class="[^"]*\bds-(stack|screen|card)\b/.test(raiz[2])) {
      errors.push(`exemplo ${e.slug}: raiz sem ds-stack/ds-screen/ds-card — respiro entre elementos não garantido`);
    }
    for (const m of e.html.matchAll(/<form([^>]*)>/g)) {
      if (!/class="[^"]*\bds-(stack|screen|search-field)\b/.test(m[1])) {
        errors.push(`exemplo ${e.slug}: <form> sem ds-stack — campos encostam um no outro`);
      }
    }
    const result = verifyContent(e.html, e.fonte, sources);
    for (const problem of result.problems) {
      errors.push(`exemplo ${e.slug} viola o verificador [${problem.code}] linha ${problem.line ?? '?'}: ${problem.message}`);
    }
  }
}

// 13: contexto servido ao agente sem histórico de decisões, changelog
// ou bugs conhecidos (ponto 4 AI-ready). Histórico fica para humanos no
// repositório; manifesto/llms.txt/contexto/skill só instrução atual.
for (const hit of findHistoryInAgentContext(loadSources())) {
  errors.push(`histórico no contexto do agente (${hit.surface}): "${hit.excerpt}" — reescreva como regra atual ou remova da superfície servida`);
}

// --- relatório ---
console.log(`Auditoria de drift — ${paginas.length} página(s), ${registry.length} componente(s) registrado(s), ${knownTokens.size} tokens conhecidos`);
for (const w of warnings) console.log(`  aviso: ${w}`);
if (errors.length > 0) {
  console.error(`\n${errors.length} problema(s):`);
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}
console.log('OK: nenhum drift entre documentação, registro e tokens.');
