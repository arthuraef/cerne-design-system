// Núcleo compartilhado da interface para agentes do Cerne (fase 3, 18/12/2026).
//
// Uma única lógica alimenta CLI (tools/cerne.mjs), servidor MCP
// (tools/mcp-server.mjs), manifesto (cerne.manifest.json), llms.txt,
// evals e o auditor de drift — nenhuma regra é duplicada entre interfaces
// (ADR-0008, proposta). Tudo é derivado das fontes reais: tokens JSON,
// páginas de componente em markdown, registro de componentes e CSS dos componentes.
// Sem dependências novas: só Node >= 20.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  flattenTokens, validateBrand, validateComponentTokens,
  brandToCss, REQUIRED_TOKENS, CONTRAST_PAIRS, BRAND_IDS, LEGACY_BRAND_IDS, cssValue,
} from '../../packages/tokens/scripts/build.mjs';

export const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const read = (p) => readFileSync(path.join(repoRoot, p), 'utf8');
const readJson = (p) => JSON.parse(read(p));

// ---------- contexto publicado (ponto 6 AI-ready) ----------
// Quem consome de outro repositório não pode depender de cópia local que
// envelhece: manifesto, llms.txt e a skill de consumo são gerados das
// fontes e servidos junto das docs a cada deploy (arquivos gerados em
// apps/docs/public/, com gate de drift no auditor). O hashDasFontes do
// manifesto publicado é a referência de atualidade: a cópia local
// compara o próprio hash com ele (CLI `cerne atualidade`, MCP
// `cerne_atualidade`) e avisa em vez de servir contexto velho calado.
export const CONTEXTO_PUBLICADO = {
  documentacao: 'https://arthuraef.github.io/cerne-design-system/',
  paginaParaAgentes: 'https://arthuraef.github.io/cerne-design-system/agentes/',
  manifesto: 'https://arthuraef.github.io/cerne-design-system/cerne.manifest.json',
  llmsTxt: 'https://arthuraef.github.io/cerne-design-system/llms.txt',
  skill: 'https://arthuraef.github.io/cerne-design-system/skills/cerne-consumidor/SKILL.md',
  repositorio: 'https://github.com/arthuraef/cerne-design-system',
  instalarSkill: 'npx skills add arthuraef/cerne-design-system --skill cerne-consumidor',
  conectarMcp: 'npx -y --package=github:arthuraef/cerne-design-system cerne-mcp',
  cliSemClonar: 'npx -y --package=github:arthuraef/cerne-design-system cerne <comando>',
};

function compararVersao(a, b) {
  const pa = String(a ?? '0').split('.').map((n) => Number.parseInt(n, 10) || 0);
  const pb = String(b ?? '0').split('.').map((n) => Number.parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    if ((pa[i] ?? 0) !== (pb[i] ?? 0)) return (pa[i] ?? 0) < (pb[i] ?? 0) ? -1 : 1;
  }
  return 0;
}

/**
 * Compara a cópia local com o manifesto publicado. Função pura: quem
 * busca a rede é a CLI/MCP. Estados: atual | defasado (versão local
 * menor) | divergente (mesma versão, hash diferente: cópia velha ou
 * trabalho ainda não publicado) | indisponivel (sem manifesto legível).
 */
export function compararAtualidade(local, publicado) {
  const base = {
    versaoLocal: local?.versao ?? null,
    hashLocal: local?.hashDasFontes ?? null,
    versaoPublicada: publicado?.versao ?? null,
    hashPublicado: publicado?.hashDasFontes ?? null,
    manifestoPublicado: CONTEXTO_PUBLICADO.manifesto,
  };
  if (!publicado?.hashDasFontes) {
    return { ...base, estado: 'indisponivel', aviso: 'Não foi possível ler o manifesto publicado; a atualidade desta cópia não foi confirmada. Continue sem presumir que ela é a mais recente.' };
  }
  if (local?.hashDasFontes === publicado.hashDasFontes) {
    return { ...base, estado: 'atual', aviso: 'Esta cópia corresponde ao contexto publicado.' };
  }
  if (compararVersao(local?.versao, publicado.versao) < 0) {
    return { ...base, estado: 'defasado', aviso: `Esta cópia é da versão ${base.versaoLocal} e a publicada é ${base.versaoPublicada}: o contexto servido pode estar velho. Atualize antes de confiar nele (skill: ${CONTEXTO_PUBLICADO.instalarSkill}; MCP/CLI sem clonar: ${CONTEXTO_PUBLICADO.conectarMcp}).` };
  }
  return { ...base, estado: 'divergente', aviso: 'O hash desta cópia difere do manifesto publicado na mesma versão: ou a cópia é antiga, ou há trabalho local ainda não publicado. Não presuma que o contexto é o atual; confira a página para agentes.' };
}

/** Busca o manifesto publicado e compara com as fontes locais. */
export async function verificarAtualidade(sources = loadSources(), { url = CONTEXTO_PUBLICADO.manifesto, timeoutMs = 5000 } = {}) {
  const local = { versao: sources.pkg.version, hashDasFontes: sourcesHash() };
  try {
    const resposta = await fetch(url, { signal: AbortSignal.timeout(timeoutMs), headers: { accept: 'application/json' } });
    if (!resposta.ok) throw new Error(`HTTP ${resposta.status}`);
    return compararAtualidade(local, await resposta.json());
  } catch (error) {
    return { ...compararAtualidade(local, null), erro: String(error?.message ?? error) };
  }
}

export function cssVarName(tokenPath) {
  return `--ds-${tokenPath.replace(/[A-Z]/g, (l) => `-${l.toLowerCase()}`).replaceAll('.', '-')}`;
}

// ---------- leitura das fontes reais ----------

function parsePagina(slug) {
  const raw = read(`apps/docs/src/content/componentes/${slug}.md`);
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const fields = {};
  const lists = {};
  if (match) {
    let currentList = null;
    for (const line of match[1].split('\n')) {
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
  }
  return { fields, lists, body: match ? match[2].trim() : raw };
}

/** Classes ds-* reais, extraídas do CSS dos componentes. */
export function knownClasses() {
  const css = read('packages/components/src/cerne.css');
  const classes = new Set();
  for (const m of css.matchAll(/\.((?:ds)-[a-zA-Z0-9_-]+)/g)) classes.add(m[1]);
  return [...classes].sort();
}

const CLASS_PREFIXES = {
  button: ['ds-button'], input: ['ds-input', 'ds-field'], select: ['ds-select', 'ds-field'],
  checkbox: ['ds-checkbox'], card: ['ds-card'], dialog: ['ds-dialog'],
  tabs: ['ds-tabs'], toast: ['ds-toast'], radio: ['ds-radio'], switch: ['ds-switch'],
  textarea: ['ds-textarea', 'ds-field'], badge: ['ds-badge'], avatar: ['ds-avatar'],
  accordion: ['ds-accordion'], breadcrumb: ['ds-breadcrumb'], table: ['ds-table'],
  link: ['ds-link'], 'icon-button': ['ds-icon-button'], tag: ['ds-tag'], kbd: ['ds-kbd'],
  divider: ['ds-divider'], callout: ['ds-callout', 'ds-blockquote'], 'code-block': ['ds-code-block'],
  figure: ['ds-figure'], slider: ['ds-slider'], 'empty-state': ['ds-empty-state'],
  pagination: ['ds-pagination'], menu: ['ds-menu'], 'search-field': ['ds-search-field'],
  'command-palette': ['ds-command-palette'], header: ['ds-header'], footer: ['ds-footer'],
  sidebar: ['ds-sidebar'], 'list-row': ['ds-list-row'], 'skip-link': ['ds-skip-link'],
  'media-card': ['ds-media-card'], stat: ['ds-stat'], timeline: ['ds-timeline'],
  'description-list': ['ds-description-list'],
  autocomplete: ['ds-autocomplete'], skeleton: ['ds-skeleton'], progress: ['ds-progress'],
  stepper: ['ds-stepper'], 'data-grid': ['ds-data-grid'], 'date-picker': ['ds-date-picker'],
  rating: ['ds-rating'], 'tree-view': ['ds-tree-view'], drawer: ['ds-drawer'],
};


// ---------- exemplos de composição (ponto 3 da análise AI-ready) ----------
//
// Exemplos de tela real com nome descritivo (uso + estado), código
// copiável e busca por nome/tema/componente. Fonte única:
// apps/docs/src/content/exemplos/*.md (frontmatter + cerca html +
// cerca tsx opcional). O mesmo arquivo renderiza vivo nas docs e é
// servido ao agente via MCP/CLI/manifesto — sem cópia divergente.
export function loadExamples() {
  const dir = path.join(repoRoot, 'apps/docs/src/content/exemplos');
  if (!existsSync(dir)) return [];
  const exemplos = [];
  for (const file of readdirSync(dir).sort()) {
    if (!file.endsWith('.md')) continue;
    const slug = file.replace(/\.md$/, '');
    const raw = read(`apps/docs/src/content/exemplos/${file}`);
    const match = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const fields = {};
    const lists = {};
    if (match) {
      let currentList = null;
      for (const line of match[1].split('\n')) {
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
    }
    const body = match ? match[2] : raw;
    const fence = (lang) => body.match(new RegExp('```' + lang + '\\n([\\s\\S]*?)```'))?.[1]?.trim() ?? null;
    exemplos.push({
      slug,
      nome: fields.titulo ?? slug,
      resumo: fields.resumo ?? '',
      ordem: Number(fields.ordem ?? 999),
      componentes: lists.componentes ?? [],
      pagina: `/exemplos/${slug}/`,
      fonte: `apps/docs/src/content/exemplos/${file}`,
      html: fence('html'),
      react: fence('tsx'),
    });
  }
  return exemplos.sort((a, b) => a.ordem - b.ordem || a.slug.localeCompare(b.slug));
}

const semAcento = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

/** Lista exemplos, opcionalmente filtrando por termo e/ou componente. */
export function listExamples({ busca = null, componente = null } = {}, sources = loadSources()) {
  let lista = sources.exemplos ?? loadExamples();
  if (componente) {
    const alvo = semAcento(componente);
    lista = lista.filter((e) => e.componentes.some((c) => semAcento(c) === alvo));
  }
  if (busca) {
    const termos = semAcento(busca).split(/\s+/).filter(Boolean);
    const pontua = (e) => {
      const nome = semAcento(e.nome);
      const slug = semAcento(e.slug.replaceAll('-', ' '));
      const resumo = semAcento(e.resumo);
      const comps = e.componentes.map(semAcento).join(' ');
      let pontos = 0;
      for (const t of termos) {
        if (nome.includes(t)) pontos += 4;
        if (slug.includes(t)) pontos += 3;
        if (comps.includes(t)) pontos += 2;
        if (resumo.includes(t)) pontos += 1;
      }
      return pontos;
    };
    lista = lista.map((e) => ({ e, pontos: pontua(e) }))
      .filter(({ pontos }) => pontos > 0)
      .sort((a, b) => b.pontos - a.pontos || a.e.ordem - b.e.ordem)
      .map(({ e }) => e);
  }
  return lista.map(({ slug, nome, resumo, componentes, pagina }) => ({ slug, nome, resumo, componentes, pagina }));
}

/** Um exemplo pelo slug exato ou pelo melhor termo de busca, com o código. */
export function getExample(slugOuTermo, sources = loadSources()) {
  const exemplos = sources.exemplos ?? loadExamples();
  const exato = exemplos.find((e) => e.slug === slugOuTermo
    || semAcento(e.nome) === semAcento(slugOuTermo));
  if (exato) return exato;
  const [melhor] = listExamples({ busca: slugOuTermo }, sources);
  if (melhor) return exemplos.find((e) => e.slug === melhor.slug);
  throw new Error(`exemplo não encontrado: ${slugOuTermo}. Disponíveis: ${exemplos.map((e) => e.slug).join(', ')}`);
}

export function loadSources() {
  const pkg = readJson('package.json');
  const registry = readJson('apps/docs/src/lib/registry.json');
  const primitiveTokens = flattenTokens(readJson('packages/tokens/src/primitive.tokens.json'));
  const foundationTokens = flattenTokens(readJson('packages/tokens/src/foundation.tokens.json'));
  const componentTokens = flattenTokens(readJson('packages/tokens/src/component.tokens.json'));
  const classes = knownClasses();
  const deprecations = loadDeprecations().depreciacoes;

  const brands = BRAND_IDS.map((id) => {
    const brand = readJson(`packages/tokens/src/brands/${id}.tokens.json`);
    const dark = readJson(`packages/tokens/src/brands/${id}.dark.tokens.json`);
    const light = validateBrand(brand, primitiveTokens, componentTokens, { foundationTokens, mode: 'light' });
    const darkResult = validateBrand(brand, primitiveTokens, componentTokens, { foundationTokens, darkOverrides: dark, mode: 'dark' });
    const modes = { light, dark: darkResult };
    if (id === 'cerne') {
      const contrast = readJson(`packages/tokens/src/brands/${id}.contrast.tokens.json`);
      modes.contrast = validateBrand(brand, primitiveTokens, componentTokens, { foundationTokens, darkOverrides: contrast, mode: 'contrast' });
    }
    for (const result of Object.values(modes)) {
      if (result.errors.length > 0) throw new Error(result.errors.join('\n'));
    }
    return { file: `${id}.tokens.json`, brand, ...light, modes };
  });

  const components = registry.map((entry) => {
    const pagina = parsePagina(entry.slug);
    const prefixes = CLASS_PREFIXES[entry.slug] ?? [`ds-${entry.slug}`];
    return {
      slug: entry.slug,
      nome: entry.nome,
      status: pagina.fields.status ?? 'experimental',
      resumo: pagina.fields.resumo ?? '',
      anatomia: pagina.lists.anatomia ?? [],
      variantes: pagina.lists.variantes ?? [],
      tamanhos: pagina.lists.tamanhos ?? [],
      estados: pagina.lists.estados ?? [],
      acessibilidade: pagina.lists.acessibilidade ?? [],
      tokens: pagina.lists.tokens ?? [],
      quandoUsar: pagina.lists.quandoUsar ?? [],
      quandoNaoUsar: pagina.lists.quandoNaoUsar ?? [],
      relacionados: pagina.lists.relacionados ?? [],
      faca: pagina.lists.faca ?? [],
      naoFaca: pagina.lists.naoFaca ?? [],
      classes: classes.filter((c) => prefixes.some((p) => c === p || c.startsWith(`${p}--`) || c.startsWith(`${p}__`) || c.startsWith(`${p}-`))),
      documentacao: `apps/docs/src/content/componentes/${entry.slug}.md`,
      pagina: `/componentes/${entry.slug}/`,
    };
  });

  return { pkg, registry, primitiveTokens, foundationTokens, componentTokens, brands, components, classes, deprecations, exemplos: loadExamples() };
}

// ---------- manifesto legível por máquina (MVP-401) ----------

const SOURCE_FILES = [
  'package.json', 'LICENSE', 'apps/docs/src/lib/registry.json',
  'packages/tokens/src/primitive.tokens.json', 'packages/tokens/src/foundation.tokens.json',
  'packages/tokens/src/component.tokens.json', 'packages/tokens/src/density.compact.tokens.json',
  'packages/components/src/cerne.css', 'packages/components/src/cerne.js',
  'assets/brand/cerne-symbol.svg', 'governance/deprecations.json',
];

export function sourcesHash() {
  const hash = createHash('sha256');
  const files = [...SOURCE_FILES];
  for (const f of readdirSync(path.join(repoRoot, 'packages/tokens/src/brands')).sort()) {
    if (f.endsWith('.json')) files.push(`packages/tokens/src/brands/${f}`);
  }
  for (const f of readdirSync(path.join(repoRoot, 'apps/docs/src/content/componentes')).sort()) {
    if (f.endsWith('.md')) files.push(`apps/docs/src/content/componentes/${f}`);
  }
  const exemplosDir = path.join(repoRoot, 'apps/docs/src/content/exemplos');
  if (existsSync(exemplosDir)) {
    for (const f of readdirSync(exemplosDir).sort()) {
      if (f.endsWith('.md')) files.push(`apps/docs/src/content/exemplos/${f}`);
    }
  }
  for (const f of files) { hash.update(f); hash.update(read(f)); }
  return hash.digest('hex');
}


// Presets de tela como dado (aprovado por Arthur em 25/12/2026; fila
// diária 27/12/2026): a intenção — regiões, ordem de leitura, o que
// empilha em cada faixa — é do núcleo e viaja no manifesto para agente
// consumir sem ler CSS. A realização padrão são as classes ds-screen*;
// a marca troca proporção/superfície dentro dos tokens layout.*, nunca
// a ordem do DOM nem esconde região sem caminho de volta.
export const SCREEN_PRESETS = [
  {
    id: 'painel-unico', nome: 'Painel único',
    intencao: 'Uma tarefa ou leitura por vez, sem região concorrente.',
    classe: 'ds-screen ds-screen--single',
    regioes: [{ papel: 'main', classe: 'ds-screen__main', obrigatoria: true }],
    faixas: {
      compacto: 'coluna única, gutter compacto',
      medio: 'coluna única centrada (container narrow)',
      expandido: 'coluna única centrada; main limitada à largura de leitura',
    },
    quandoUsar: 'Formulário, confirmação, artigo, fluxo passo a passo.',
    quandoNaoUsar: 'Quando comparar ou consultar outra região faz parte da tarefa — use lista-detalhe ou painel de apoio.',
    limitesDaMarca: 'Largura dentro de layout.container.* e layout.surface.reading; nunca duas colunas disfarçadas.',
  },
  {
    id: 'lista-detalhe', nome: 'Lista-detalhe',
    intencao: 'Escolher um item na lista e ler/editar o detalhe sem perder a lista.',
    classe: 'ds-screen ds-screen--list-detail',
    regioes: [
      { papel: 'list', classe: 'ds-screen__list', obrigatoria: true },
      { papel: 'detail', classe: 'ds-screen__detail', obrigatoria: true },
    ],
    faixas: {
      compacto: 'empilha na ordem do DOM: lista, depois detalhe (detalhe pode começar oculto até a seleção, com volta visível para a lista)',
      medio: 'empilha como no compacto',
      expandido: 'duas colunas a partir de layout.breakpoint.lg: lista entre layout.surface.sidebar e layout.surface.drawer, detalhe flexível',
    },
    quandoUsar: 'Caixa de entrada, catálogo com ficha, configurações por seção.',
    quandoNaoUsar: 'Detalhe que é decisão modal — isso é Dialog adaptativo, não região.',
    limitesDaMarca: 'Proporção das colunas dentro dos tokens de layout; ordem lista→detalhe e foco após selecionar são do núcleo.',
  },
  {
    id: 'painel-de-apoio', nome: 'Painel de apoio',
    intencao: 'Conteúdo principal com apoio consultável ao lado (resumo, ajuda, metadados).',
    classe: 'ds-screen ds-screen--support',
    regioes: [
      { papel: 'main', classe: 'ds-screen__main', obrigatoria: true },
      { papel: 'support', classe: 'ds-screen__support', obrigatoria: true },
    ],
    faixas: {
      compacto: 'empilha: principal primeiro, apoio depois — apoio nunca empurra a tarefa para fora da primeira tela',
      medio: 'empilha como no compacto',
      expandido: 'principal flexível + apoio de 16–22rem a partir de layout.breakpoint.lg',
    },
    quandoUsar: 'Checkout com resumo, editor com propriedades, artigo com sumário.',
    quandoNaoUsar: 'Apoio que vira segunda tarefa — aí são dois painéis pares (tela dividida).',
    limitesDaMarca: 'Superfície e largura do apoio dentro dos tokens; apoio não recebe a ação primária da tela.',
  },
  {
    id: 'tela-dividida', nome: 'Tela dividida',
    intencao: 'Dois painéis pares para comparar ou transferir entre eles.',
    classe: 'ds-screen ds-screen--split',
    regioes: [
      { papel: 'pane', classe: 'ds-screen__pane', obrigatoria: true },
      { papel: 'pane', classe: 'ds-screen__pane', obrigatoria: true },
    ],
    faixas: {
      compacto: 'empilha os dois painéis na ordem do DOM',
      medio: 'dois painéis iguais a partir de layout.breakpoint.md',
      expandido: 'dois painéis iguais com gutter largo',
    },
    quandoUsar: 'Antes/depois, origem/destino, código e prévia.',
    quandoNaoUsar: 'Um lado é só apoio do outro — use painel de apoio e declare a hierarquia.',
    limitesDaMarca: 'Divisor e superfície dos painéis; igualdade de largura é a intenção — proporção desigual muda o preset.',
  },
];

// Componentes adaptativos por contexto (fila diária 27/12/2026): mesma
// intenção e mesma semântica; a realização muda com a faixa. Compacto =
// abaixo de layout.breakpoint.sm (640px).
export const ADAPTIVE_CONTEXTS = [
  {
    id: 'decisao-modal', nome: 'Decisão modal',
    componente: 'dialog', classe: 'ds-dialog ds-dialog--adaptive',
    realizacoes: {
      compacto: 'tela cheia: sem margem de overlay, ações empilhadas no fim da tela',
      medioEExpandido: 'dialog centrado na largura de layout.surface.dialog*',
    },
    invariantes: 'Esc cancela sem confirmar, foco preso, foco inicial na ação segura e retorno de foco à origem — em qualquer faixa.',
  },
  {
    id: 'selecao', nome: 'Seleção',
    componente: 'menu', classe: 'ds-menu ds-menu--adaptive',
    realizacoes: {
      compacto: 'folha ancorada na base da tela, título visível, itens com alvo de 48px',
      medioEExpandido: 'menu ancorado ao botão que abriu',
    },
    invariantes: 'Setas percorrem, Esc fecha e devolve o foco, selecionado anunciado com aria-checked — em qualquer faixa. Escolha em formulário é o Select, com painel próprio do Cerne (folha na base no compacto).',
  },
];

export function listScreenPresets() {
  return SCREEN_PRESETS;
}

export function buildManifest(sources = loadSources()) {
  const { pkg, primitiveTokens, foundationTokens, componentTokens, brands, components } = sources;
  // Descrição de uso do token semântico: fundação ou marca-mãe (claro);
  // o papel é o mesmo em toda marca/modo, só o valor muda.
  const semanticDescriptions = new Map([
    ...[...foundationTokens.entries()].map(([p, t]) => [p, t.$description ?? '']),
    ...[...flattenTokens(brands[0].brand).entries()].map(([p, t]) => [p, t.$description ?? '']),
  ]);
  const valueOf = (result, tokenPath) => String(
    result.resolved.get(tokenPath) ?? result.componentResolved.get(tokenPath) ?? '',
  );
  const brandValues = (tokenPath) => Object.fromEntries(brands.map((b) => [b.brandId, valueOf(b, tokenPath)]));
  const brandModeValues = (tokenPath) => Object.fromEntries(
    brands.map((b) => [b.brandId, Object.fromEntries(
      Object.entries(b.modes).map(([mode, result]) => [mode, valueOf(result, tokenPath)]),
    )]),
  );
  return {
    $schema: 'schemas/manifest.schema.json',
    nome: 'Cerne',
    descricao: 'Design System AI-native: infraestrutura de decisões e contratos verificáveis para humanos e agentes.',
    versao: pkg.version,
    status: 'experimental',
    licenca: 'MIT',
    idioma: 'pt-BR',
    geradoDe: 'fontes reais do repositório (tokens JSON, páginas de componente, registro, CSS) via tools/generate-manifest.mjs — não editar à mão',
    hashDasFontes: sourcesHash(),
    contextoPublicado: {
      ...CONTEXTO_PUBLICADO,
      comoSaberSeEstaAtual: 'Compare o hashDasFontes desta cópia com o do manifesto publicado (CLI: cerne atualidade; MCP: cerne_atualidade). Hash igual = contexto atual; diferente = aviso explícito, nunca silêncio.',
    },
    principios: [
      'Decisões explícitas: resolvida, delegável, julgamento e exceção são categorias visíveis.',
      'Marca escolhe valores dentro da superfície configurável; não redefine semântica, comportamento ou acessibilidade.',
      'Componentes consomem tokens semânticos ou de componente, nunca valores brutos.',
      'Button executa ação; navegação usa link.',
      'Divergência entre contrato, código e documentação é defeito, não escolha silenciosa.',
      'Exceção exige registro, escopo, responsável, aprovação e expiração; agente propõe, nunca aprova.',
    ],
    limites: [
      'Versão 0.1.0 experimental: contratos e APIs podem mudar em minor 0.x; fixe a versão que consome.',
      'Núcleo CSS/HTML + JS, com camada React sobre os mesmos contratos; a intenção e os limites são do núcleo, a realização visual é da marca.',
      'Acessibilidade: contraste validado nos pares declarados e regras determinísticas testadas; não alegue conformidade global nem revisão manual com tecnologia assistiva.',
      'MCP de leitura/validação (local ou via npx do repositório); não aprova exceção, não altera contrato, não publica. Contexto de cópia antiga não é atual: confira com cerne atualidade.',
    ],
    marcas: brands.map((b) => ({
      id: b.brandId, nome: b.metadata.name, tipo: b.metadata.kind, status: b.metadata.status,
      descricao: b.metadata.description ?? '', seletor: `[data-brand="${b.brandId}"]`,
      modos: Object.keys(b.modes),
      seletorEscuro: `[data-brand="${b.brandId}"][data-mode="dark"]`,
      ...(b.modes.contrast ? { seletorAltoContraste: `[data-brand="${b.brandId}"][data-mode="contrast"]` } : {}),
    })),
    compatibilidadeDeMarcas: LEGACY_BRAND_IDS,
    politicaDeVersao: {
      documento: 'docs/versionamento.md', esquema: 'semver',
      regra: 'patch = correção sem quebra; minor = adição compatível e deprecações anunciadas; major (em 0.x, minor) = remoção do que foi depreciado na versão anterior. Depreciado gera aviso na CLI verificadora até a remoção.',
    },
    depreciacoes: sources.deprecations ?? loadDeprecations().depreciacoes,
    identidade: {
      leituraDoNome: 'cerne = núcleo vivo da madeira',
      simbolo: 'assets/brand/cerne-symbol.svg',
      fontes: [
        { papel: 'display', familia: 'Sora', licenca: 'OFL 1.1' },
        { papel: 'ui', familia: 'Gabarito', licenca: 'OFL 1.1', nota: 'brasileira, Naipe Foundry' },
        { papel: 'mono', familia: 'Chivo Mono', licenca: 'OFL 1.1' },
      ],
      icones: { biblioteca: 'Lucide', licenca: 'ISC', diretorio: 'assets/icons/' },
    },
    tokensFormato: { formato: 'DTCG', versao: '2025.10', transformador: 'Style Dictionary 5.8.1' },
    densidade: {
      atributo: 'data-density', padrao: 'comfortable (sem atributo; padrão)',
      valores: ['comfortable', 'compact'],
      regra: 'compact aperta altura/padding de Button, Input, Select, SearchField, ListRow e Table via tokens density.*; comfortable reseta aninhado. Compacto é para ponteiro denso, não substitui alvo de toque em ação primária móvel.',
    },
    camadasDeSuperficie: {
      tokens: ['color.surface.default', 'color.layer.01', 'color.layer.02', 'color.layer.03'],
      classes: ['ds-layer-01', 'ds-layer-02', 'ds-layer-03'],
      regra: 'Página em surface.default; cada nível aninhado sobe uma camada (01 = surface.raised). Nunca pular nem repetir a camada adjacente; texto primário/secundário validado em todas.',
    },
    acessibilidade: {
      meta: 'WCAG 2.2 AA',
      garantidoPorConstrucao: 'pares de contraste declarados validados no build, claro e escuro nas 3 marcas; modo contrast da marca-mãe com mínimo AAA para texto (7:1) e 4,5:1 para não-texto',
      naoGarantido: 'conformidade global nem revisão manual com tecnologia assistiva — não alegue além dos pares e regras testados',
    },
    componentes: components,
    padroes: [
      { nome: 'Formulário com validação', pagina: '/padroes/', resumo: 'Input, Select, Radio, Textarea, Switch e Checkbox; erro em texto, foco no primeiro problema, sucesso via Toast.' },
      { nome: 'Confirmação destrutiva', pagina: '/padroes/', resumo: 'Card + Dialog com foco inicial na ação segura, confirmação em Button danger + Toast de resultado.' },
      { nome: 'Lista de dados com trilha e detalhes', pagina: '/padroes/', resumo: 'Breadcrumb, Avatar, Badge, Table ordenável e Accordion compostos com dados reais do Cerne.' },
      { nome: 'Hero com busca', pagina: '/padroes/', resumo: 'Eyebrow, título display, manifesto, SearchField gatilho da CommandPalette e Tags de exploração.' },
      { nome: 'Cabeçalho de artigo e de case', pagina: '/padroes/', resumo: 'Breadcrumb, eyebrow, título, resumo em essência, Avatar, Badge, Tag, Stat e DescriptionList.' },
      { nome: 'Página 404', pagina: '/padroes/', resumo: 'Erro nomeado com busca, links de saída e Callout — nunca beco sem saída.' },
      { nome: 'Índice editorial', pagina: '/padroes/', resumo: 'ListRow para domínios e índice A–Z, com seção vazia explicada.' },
    ],
    exemplos: (sources.exemplos ?? []).map(({ slug, nome, resumo, componentes, pagina }) => ({
      slug, nome, resumo, componentes, pagina,
      comoBuscar: `cerne example ${slug} ou MCP cerne_get_example (código HTML copiável; React quando houver)`,
    })),
    presetsDeTela: SCREEN_PRESETS,
    adaptativosPorContexto: ADAPTIVE_CONTEXTS,
    tokens: {
      primitivos: [...primitiveTokens.entries()].sort(([a], [b]) => a.localeCompare(b))
        .map(([p, t]) => ({ caminho: p, tipo: t.$type ?? null, valor: cssValue(t.$value, t.$type), descricao: t.$description ?? '' })),
      semanticos: REQUIRED_TOKENS.map((p) => ({
        caminho: p, variavelCss: cssVarName(p), descricao: semanticDescriptions.get(p) ?? '',
        valoresPorMarca: brandValues(p),
        valoresPorMarcaModo: brandModeValues(p),
      })),
      componente: [...componentTokens.entries()].sort(([a], [b]) => a.localeCompare(b))
        .map(([p, t]) => ({
          caminho: p, variavelCss: cssVarName(p), alias: String(t.$value),
          tipo: t.$type ?? null, justificativa: t.$description ?? '',
          valoresPorMarca: brandValues(p), valoresPorMarcaModo: brandModeValues(p),
        })),
    },
    paresDeContrasteValidados: CONTRAST_PAIRS.map(([fg, bg, min, label]) => ({
      texto: fg, fundo: bg, minimo: min, rotulo: label,
    })),
    comandos: {
      ci: 'npm run ci',
      auditoria: 'npm run audit',
      cli: 'npm run cerne -- <comando> (audit | components | component <slug> | examples [termo] | example <slug> | presets | tokens | token <caminho> | context | verify <arquivo> | evals | exceptions | manifest | atualidade)',
      mcp: 'npm run mcp (stdio, JSON-RPC; somente leitura/validação)',
      instalarSkill: CONTEXTO_PUBLICADO.instalarSkill,
      conectarMcpSemClonar: CONTEXTO_PUBLICADO.conectarMcp,
      cliSemClonar: CONTEXTO_PUBLICADO.cliSemClonar,
      verificarAtualidade: 'cerne atualidade (CLI) ou cerne_atualidade (MCP): compara o hashDasFontes local com o manifesto publicado',
      evals: 'npm run evals',
      manifesto: 'npm run manifest (regenera) / npm run manifest:check (falha se desatualizado)',
    },
    interfacesParaAgentes: {
      manifesto: CONTEXTO_PUBLICADO.manifesto,
      llmsTxt: CONTEXTO_PUBLICADO.llmsTxt,
      skillDeConsumo: CONTEXTO_PUBLICADO.skill,
      paginaParaAgentes: CONTEXTO_PUBLICADO.paginaParaAgentes,
      cli: 'tools/cerne.mjs',
      mcp: 'tools/mcp-server.mjs',
      schemas: 'schemas/',
      evals: 'evals/',
      excecoes: 'governance/exceptions/',
    },
  };
}

export function manifestText(sources) {
  return `${JSON.stringify(buildManifest(sources), null, 2)}\n`;
}

// ---------- llms.txt (contexto público sem login) ----------

export function buildLlmsTxt(sources = loadSources()) {
  const m = buildManifest(sources);
  const lines = [
    '# Cerne — Design System AI-native',
    '',
    '> Infraestrutura de decisões e contratos verificáveis para humanos e agentes.',
    '> Versão 0.1.0 experimental, licença MIT. Tokens DTCG 2025.10 + Style Dictionary.',
    '',
    '## Regras que um agente deve seguir',
    '',
    ...m.principios.map((p) => `- ${p}`),
    '',
    '## Componentes',
    '',
    ...m.componentes.map((c) => `- [${c.nome}](${c.pagina}) (${c.status}): ${c.resumo} Classes: ${c.classes.join(', ')}.`),
    '',
    '## Padrões',
    '',
    ...m.padroes.map((p) => `- [${p.nome}](${p.pagina}): ${p.resumo}`),
    '',
    '## Exemplos de composição (procure um antes de montar tela do zero)',
    '',
    ...m.exemplos.map((e) => `- [${e.nome}](${e.pagina}): ${e.resumo} Componentes: ${e.componentes.join(', ')}. Código: ${e.comoBuscar}.`),
    '',
    '## Presets de tela e adaptativos por contexto',
    '',
    ...m.presetsDeTela.map((p) => `- ${p.nome} (\`${p.classe}\`): ${p.intencao} Regiões: ${p.regioes.map((r) => r.classe).join(', ')}. Compacto: ${p.faixas.compacto}. Expandido: ${p.faixas.expandido}.`),
    ...m.adaptativosPorContexto.map((a) => `- ${a.nome} (\`${a.classe}\`): compacto = ${a.realizacoes.compacto}; demais faixas = ${a.realizacoes.medioEExpandido}. ${a.invariantes}`),
    '',
    '## Tokens',
    '',
    `- ${m.tokens.primitivos.length} primitivos, ${m.tokens.semanticos.length} semânticos obrigatórios, ${m.tokens.componente.length} de componente (com justificativa).`,
    `- Marcas: ${m.marcas.map((b) => `${b.nome} (${b.seletor}, modos ${b.modos.join('/')})`).join('; ')}. Demos não são marcas reais; alto contraste (data-mode="contrast", AAA para texto) existe só na marca-mãe.`,
    '- Densidade: data-density="compact" aperta altura/padding de controles, campos, busca, lista e tabela; sem atributo = confortável (padrão). Camadas de superfície: ds-layer-01/02/03 sobre a página, sem pular nem repetir a camada adjacente.',
    '- Fontes próprias: Sora (display), Gabarito (UI, brasileira), Chivo Mono (mono). Ícones Lucide. Motion via tokens, com prefers-reduced-motion.',
    '- Consumidores usam variáveis CSS `--ds-*` geradas por marca; nunca valores brutos de cor/raio.',
    '- Página de tokens: /tokens/ (gerada dos JSON reais, com contraste validado nos pares declarados).',
    '',
    '## Tokens semânticos — quando usar',
    '',
    ...m.tokens.semanticos.map((t) => `- \`${t.caminho}\` (${t.variavelCss}): ${t.descricao}`),
    '',
    '## Instalar e conectar (projeto consumidor, sem clonar)',
    '',
    `- Skill de consumo (um comando): \`${CONTEXTO_PUBLICADO.instalarSkill}\``,
    `- MCP sempre da versão publicada do repositório: \`${CONTEXTO_PUBLICADO.conectarMcp}\``,
    `- CLI sem clonar: \`${CONTEXTO_PUBLICADO.cliSemClonar}\``,
    `- Manifesto publicado (gerado das fontes a cada deploy): ${CONTEXTO_PUBLICADO.manifesto}`,
    `- Skill publicada: ${CONTEXTO_PUBLICADO.skill}`,
    '- Atualidade: compare o hashDasFontes da sua cópia com o do manifesto publicado (CLI `cerne atualidade`, MCP `cerne_atualidade`). Diferente = contexto possivelmente velho; atualize em vez de confiar.',
    '',
    '## Como verificar (sem login, sem MCP obrigatório)',
    '',
    `- Auditoria completa: \`${m.comandos.ci}\``,
    `- CLI: \`${m.comandos.cli}\``,
    `- MCP local (opcional, leitura/validação): \`${m.comandos.mcp}\``,
    `- Evals determinísticas: \`${m.comandos.evals}\``,
    `- Página para agentes: ${CONTEXTO_PUBLICADO.paginaParaAgentes}`,
    '',
    '## Limites',
    '',
    ...m.limites.map((l) => `- ${l}`),
    '',
  ];
  return lines.join('\n');
}

// ---------- consultas (CLI e MCP compartilham) ----------

export function listComponents(sources = loadSources()) {
  return sources.components.map(({ slug, nome, status, resumo, classes }) => ({ slug, nome, status, resumo, classes }));
}

export function getComponent(slug, sources = loadSources()) {
  const found = sources.components.find((c) => c.slug === slug || c.nome.toLowerCase() === String(slug).toLowerCase());
  if (!found) throw new Error(`componente não encontrado: ${slug}. Disponíveis: ${sources.components.map((c) => c.slug).join(', ')}`);
  return found;
}

export function listTokens(layer = 'all', sources = loadSources()) {
  const m = buildManifest(sources);
  if (layer === 'primitive' || layer === 'primitivos') return m.tokens.primitivos;
  if (layer === 'semantic' || layer === 'semanticos') return m.tokens.semanticos;
  if (layer === 'component' || layer === 'componente') return m.tokens.componente;
  if (layer === 'all' || layer === 'todos') return m.tokens;
  throw new Error(`camada desconhecida: ${layer} (use primitive|semantic|component|all)`);
}

export function getToken(tokenPath, sources = loadSources()) {
  const m = buildManifest(sources);
  for (const layer of ['primitivos', 'semanticos', 'componente']) {
    const found = m.tokens[layer].find((t) => t.caminho === tokenPath);
    if (found) return { camada: layer, ...found };
  }
  throw new Error(`token não encontrado: ${tokenPath}`);
}

/** Pacote de contexto em markdown para colar num agente. */
export function buildContext({ component = null } = {}, sources = loadSources()) {
  const m = buildManifest(sources);
  const comps = component ? [getComponent(component, sources)] : m.componentes;
  const lines = [
    '# Contexto Cerne para agente',
    '',
    `Status: ${m.status}, licença ${m.licenca}, versão ${m.versao}. Hash das fontes: ${m.hashDasFontes}.`,
    `Contexto publicado: manifesto ${CONTEXTO_PUBLICADO.manifesto} · llms.txt ${CONTEXTO_PUBLICADO.llmsTxt} · skill ${CONTEXTO_PUBLICADO.skill}. Se o hash desta cópia diferir do manifesto publicado, ela pode estar velha: rode \`cerne atualidade\` (CLI) ou \`cerne_atualidade\` (MCP) e atualize antes de confiar.`,
    '',
    '## Regras obrigatórias',
    '',
    ...m.principios.map((p) => `- ${p}`),
    '- Use apenas classes ds-* e variáveis --ds-* existentes; não invente variante, token ou classe.',
    '- Antes de entregar, rode `npm run cerne -- verify <arquivo>` e `npm run ci`.',
    '- Julgamento e exceção: escale para o mantenedor; não improvise padrão novo.',
    '- Antes de montar uma tela do zero, procure um exemplo de composição (MCP cerne_list_examples / cerne_get_example, CLI cerne examples [termo] / cerne example <slug>) e adapte o código dele.',
    '',
    '## Marcas',
    '',
    ...m.marcas.map((b) => `- ${b.nome}: \`data-brand="${b.id}"\` (${b.tipo}), modos ${b.modos.join('/')} via \`data-mode\``),
    '- Densidade: \`data-density="compact"\` aperta controles/campos/listas/tabelas; sem atributo = confortável. Camadas: \`ds-layer-01/02/03\` sobre \`surface.default\`, sem pular nem repetir camada adjacente.',
    '',
    '## Presets de tela (intenção no núcleo, realização da marca dentro dos limites)',
    '',
    ...m.presetsDeTela.map((p) => `- ${p.nome} (\`${p.classe}\`): ${p.intencao} Quando usar: ${p.quandoUsar} Limites da marca: ${p.limitesDaMarca}`),
    ...m.adaptativosPorContexto.map((a) => `- Adaptativo ${a.nome} (\`${a.classe}\`): compacto = ${a.realizacoes.compacto}; demais faixas = ${a.realizacoes.medioEExpandido}.`),
    '',
  ];
  const exemplosContexto = component
    ? (sources.exemplos ?? []).filter((e) => e.componentes.includes(comps[0].slug))
    : (sources.exemplos ?? []);
  if (exemplosContexto.length > 0) {
    lines.push(
      '## Exemplos de composição', '',
      ...(component ? [`Exemplos que usam ${comps[0].nome}:`] : ['Telas reais montadas só com componentes do Cerne; busque o código pelo slug:']),
      '',
      ...exemplosContexto.map((e) => `- ${e.nome} (${e.slug}): ${e.resumo} Componentes: ${e.componentes.join(', ')}.`),
      '',
    );
  }
  for (const c of comps) {
    lines.push(
      `## ${c.nome} (${c.slug}, ${c.status})`, '', c.resumo, '',
      `Classes: ${c.classes.map((x) => `\`${x}\``).join(', ')}`, '',
      'Quando usar:', ...c.quandoUsar.map((v) => `- ${v}`), '',
      'Quando não usar:', ...c.quandoNaoUsar.map((v) => `- ${v}`), '',
      'Relacionados:', ...c.relacionados.map((v) => `- ${v}`), '',
      'Variantes:', ...c.variantes.map((v) => `- ${v}`), '',
      'Acessibilidade:', ...c.acessibilidade.map((v) => `- ${v}`), '',
      'Faça:', ...c.faca.map((v) => `- ${v}`), '',
      'Não faça:', ...c.naoFaca.map((v) => `- ${v}`), '',
      `Tokens: ${c.tokens.join(', ')}`, '',
    );
  }
  lines.push('## Limites', '', ...m.limites.map((l) => `- ${l}`), '');
  return lines.join('\n');
}

// ---------- contexto do agente sem histórico (ponto 4 AI-ready) ----------
//
// Histórico de decisões, changelog e bugs conhecidos rendem menos para o
// agente consumidor em todas as métricas do tutorial AI-ready do
// Storybook: gastam contexto e voltas sem ajudar a construir a tela.
// O histórico continua no repositório para humanos (ADRs, CHANGELOG,
// docs de governança); o que é servido ao agente — manifesto, llms.txt,
// pacote de contexto, respostas MCP/CLI derivadas deles e skill de
// consumo — só traz instrução atual. Deprecação acionável fica, escrita
// como regra do presente (use o substituto), sem narrativa do passado.
// Este gate falha se o histórico voltar a qualquer superfície servida.
export const AGENT_CONTEXT_HISTORY_PATTERNS = [
  /decisoesTomadas|decisoesPendentes|publicoPrioritario|"publicado"\s*:|"origem"\s*:/,
  /changelog/i,
  /bugs? conhecidos|known issues|histórico de decisões/i,
  /\bTODO\b|\bFIXME\b/,
  /\d{2}\/\d{2}\/20\d{2}/,
  /ordem do mantenedor|aprovad[oa] (pelo mantenedor|em \d)|decisão de \d/i,
  /ainda não publicad|não publicado|busca de emprego/i,
  /valores históricos|expansão \d{2}\/|cobertura portfólio/i,
  /\bElyx\b/,
];

/** Superfícies servidas ao agente consumidor, como texto. */
export function agentContextSurfaces(sources = loadSources()) {
  return {
    manifesto: manifestText(sources),
    'llms.txt': buildLlmsTxt(sources),
    contexto: buildContext({}, sources),
    'skill de consumo': read('skills/cerne-consumidor/SKILL.md'),
  };
}

/** Ocorrências de histórico/bugs nas superfícies do agente (vazio = limpo). */
export function findHistoryInAgentContext(sources = loadSources(), extraSurfaces = {}) {
  const surfaces = { ...agentContextSurfaces(sources), ...extraSurfaces };
  const hits = [];
  for (const [surface, text] of Object.entries(surfaces)) {
    for (const line of String(text).split('\n')) {
      for (const pattern of AGENT_CONTEXT_HISTORY_PATTERNS) {
        if (pattern.test(line)) {
          hits.push({ surface, pattern: String(pattern), excerpt: line.trim().slice(0, 160) });
          break;
        }
      }
    }
  }
  return hits;
}

// ---------- verificação de arquivo consumidor (MVP-404/405/408) ----------

export function verifyContent(content, filename = 'arquivo.html', sources = loadSources()) {
  const problems = [];
  const warnings = [];
  const add = (code, message, index) => {
    const line = index === undefined ? null : content.slice(0, index).split('\n').length;
    problems.push({ code, message, file: filename, line });
  };
  const known = new Set(sources.classes);
  const knownVars = new Set([
    ...REQUIRED_TOKENS.map(cssVarName),
    ...[...sources.componentTokens.keys()].map(cssVarName),
  ]);
  // Remove comentários e fragmentos href="#..." para não confundir com cor.
  const cleaned = content
    .replace(/<!--[\s\S]*?-->/g, (s) => ' '.repeat(s.length))
    .replace(/\/\*[\s\S]*?\*\//g, (s) => ' '.repeat(s.length))
    .replace(/href\s*=\s*"#[^"]*"/g, (s) => ' '.repeat(s.length));

  for (const m of cleaned.matchAll(/#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\)/g)) {
    add('RAW_COLOR', `cor bruta "${m[0]}" — use token semântico/de componente via var(--ds-…)`, m.index);
  }
  for (const m of cleaned.matchAll(/border-radius\s*:\s*([0-9][^;"}]*)/g)) {
    if (!m[1].includes('var(')) add('RAW_VALUE', `raio bruto "${m[1].trim()}" — use var(--ds-radius-…) ou token de componente`, m.index);
  }
  for (const m of cleaned.matchAll(/class\s*=\s*"([^"]*)"/g)) {
    for (const cls of m[1].split(/\s+/).filter(Boolean)) {
      if (cls.startsWith('ds-') && !known.has(cls)) {
        add('UNKNOWN_CLASS', `classe desconhecida "${cls}" — classes reais: ${[...known].join(', ')}`, m.index);
      }
    }
  }
  for (const m of cleaned.matchAll(/var\(\s*(--ds-[a-zA-Z0-9-]+)/g)) {
    if (!knownVars.has(m[1])) add('UNKNOWN_TOKEN_VAR', `variável de token desconhecida "${m[1]}"`, m.index);
  }
  for (const m of cleaned.matchAll(/data-brand\s*=\s*"([^"]+)"/g)) {
    if (!BRAND_IDS.includes(m[1])) {
      const legacy = LEGACY_BRAND_IDS[m[1]];
      add('UNKNOWN_BRAND', legacy
        ? `data-brand legado "${m[1]}" — use "${legacy}" (compatibilidade documentada, ID antigo não é suportado)`
        : `data-brand desconhecido "${m[1]}" — marcas reais: ${BRAND_IDS.join(', ')}`, m.index);
    }
  }
  for (const m of cleaned.matchAll(/data-mode\s*=\s*"([^"]+)"/g)) {
    if (!['light', 'dark', 'contrast'].includes(m[1])) add('UNKNOWN_MODE', `data-mode desconhecido "${m[1]}" — use light, dark ou contrast (contrast só na marca-mãe cerne)`, m.index);
  }
  for (const m of cleaned.matchAll(/data-density\s*=\s*"([^"]+)"/g)) {
    if (!['comfortable', 'compact'].includes(m[1])) add('UNKNOWN_DENSITY', `data-density desconhecido "${m[1]}" — use comfortable ou compact`, m.index);
  }
  const primaries = [...cleaned.matchAll(/ds-button--primary/g)];
  if (primaries.length > 1) {
    add('MULTIPLE_PRIMARY', `${primaries.length} ações primárias no mesmo arquivo/contexto — no máximo uma dominante por contexto de decisão`, primaries[1].index);
  }
  for (const m of cleaned.matchAll(/<button\b([^>]*)>/g)) {
    if (/\bhref\s*=|\bdata-href\s*=|onclick\s*=\s*"[^"]*location/.test(m[1])) {
      add('BUTTON_NAVIGATION', 'Button usado para navegar — navegação usa link (<a href>)', m.index);
    }
    if (!/\btype\s*=\s*"(button|submit|reset)"/.test(m[1])) {
      add('BUTTON_NO_TYPE', '<button> sem type explícito (button|submit|reset)', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<(input|select|textarea)\b([^>]*)>/g)) {
    const attrs = m[2];
    if (/type\s*=\s*"(hidden|submit)"/.test(attrs)) continue;
    if (/ds-(slider__input|search-field__input|autocomplete__input|date-picker__input|rating__input)/.test(attrs) || attrs.includes('data-ds-datagrid-select')) continue; // códigos próprios abaixo
    if (!/class\s*=\s*"[^"]*\bds-(input|select|checkbox|radio|switch|textarea)/.test(attrs) && !attrs.includes('ds-')) continue;
    const id = attrs.match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    const hasLabel = id && cleaned.includes(`for="${id}"`);
    const hasAria = /aria-label(ledby)?\s*=/.test(attrs);
    const before = cleaned.slice(Math.max(0, m.index - 400), m.index);
    const wrapped = before.lastIndexOf('<label') > before.lastIndexOf('</label>');
    if (!hasLabel && !hasAria && !wrapped) {
      add('FIELD_NO_LABEL', `campo <${m[1]}> do Cerne sem rótulo associado (label for/id, label ancestral ou aria-label)`, m.index);
    }
  }
  for (const m of cleaned.matchAll(/<dialog\b([^>]*)>/g)) {
    if (!/aria-label(ledby)?\s*=/.test(m[1])) add('DIALOG_NO_NAME', '<dialog> sem nome acessível (aria-labelledby)', m.index);
  }
  for (const m of cleaned.matchAll(/class\s*=\s*"[^"]*\bds-toast(?![\w-])[^"]*"/g)) {
    const tagStart = cleaned.lastIndexOf('<', m.index);
    const tag = cleaned.slice(tagStart, cleaned.indexOf('>', m.index) + 1);
    if (!/role\s*=\s*"(status|alert)"/.test(tag)) {
      add('TOAST_NO_LIVE', 'Toast sem role="status" ou role="alert" (anúncio sem roubar foco)', m.index);
    }
  }

  // Expansão 18/12/2026: contratos dos 8 novos + Button danger/loading.
  for (const m of cleaned.matchAll(/<(a|button)\b([^>]*\bds-badge\b[^>]*)>/g)) {
    add('BADGE_CLICKABLE', 'Badge clicável — Badge é status em palavras; ação é Button, navegação é link', m.index);
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-badge(?![\w-])[^>]*)>/g)) {
    if (/\btabindex\s*=|\bonclick\s*=|role\s*=\s*"button"/.test(m[2])) {
      add('BADGE_CLICKABLE', 'Badge focável/clicável — Badge não tem interação nem foco', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-avatar(?![\w-])[^>]*)>/g)) {
    const attrs = m[2];
    if (/aria-hidden\s*=\s*"true"/.test(attrs)) continue;
    const rest = cleaned.slice(m.index, m.index + 600);
    const imgAlt = rest.match(/<img\b[^>]*\balt\s*=\s*"([^"]+)"/)?.[1];
    if (!/aria-label(ledby)?\s*=\s*"[^"]+"/.test(attrs) && !imgAlt) {
      add('AVATAR_NO_NAME', 'Avatar sem nome acessível — nome visível ao lado com aria-hidden, aria-label, ou alt da foto', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<table\b([^>]*\bds-table(?![\w-])[^>]*)>([\s\S]*?)<\/table>/g)) {
    if (!/<caption[\s>]/.test(m[2])) {
      add('TABLE_NO_CAPTION', 'Table sem <caption> nomeando os dados', m.index);
    }
    for (const th of m[2].matchAll(/<th\b([^>]*)>/g)) {
      if (!/\bscope\s*=\s*"(col|row|colgroup|rowgroup)"/.test(th[1])) {
        add('TABLE_NO_SCOPE', '<th> sem scope="col|row" — célula precisa saber sua coluna/linha', m.index + th.index);
      }
    }
    if (/ds-table__sort/.test(m[2]) && !/aria-sort\s*=/.test(cleaned.slice(m.index, m.index + m[0].length)) && !/data-ds-table/.test(m[1])) {
      add('TABLE_SORT_NO_STATE', 'Cabeçalho ordenável sem data-ds-table nem aria-sort inicial', m.index);
    }
  }
  for (const m of cleaned.matchAll(/ds-breadcrumb/g)) {
    const block = cleaned.slice(Math.max(0, m.index - 200), m.index + 1600);
    if (!/aria-current\s*=\s*"page"/.test(block)) {
      add('BREADCRUMB_NO_CURRENT', 'Breadcrumb sem aria-current="page" no item atual', m.index);
      break;
    }
  }
  for (const m of cleaned.matchAll(/<a\b([^>]*)>/g)) {
    if (/ds-breadcrumb__current/.test(m[1])) {
      add('BREADCRUMB_CURRENT_LINK', 'Página atual do Breadcrumb como link — atual é texto com aria-current, sem link', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-radio__circle\b[^>]*)>/g)) {
    const before = cleaned.slice(0, m.index);
    const inFieldset = before.lastIndexOf('<fieldset') > before.lastIndexOf('</fieldset>');
    if (!inFieldset) {
      add('RADIO_NO_GROUP', 'Radio fora de <fieldset> com <legend> nomeando a pergunta do grupo', m.index);
    }
    if (!/\bname\s*=\s*"[^"]+"/.test(m[1])) {
      add('RADIO_NO_GROUP', 'Radio sem name compartilhado — o grupo é definido pelo name', m.index);
    }
  }
  // Ajuda dentro do <label> entra no nome acessível (Switch 29/12,
  // Checkbox/Radio 30/12): nome é só o rótulo, ajuda é descrição
  // ligada por aria-describedby fora do label.
  for (const m of cleaned.matchAll(/<label\b[^>]*>([\s\S]*?)<\/label>/g)) {
    if (/ds-(checkbox|radio|switch)__help/.test(m[1])) {
      add('HELP_IN_ACCESSIBLE_NAME', 'Ajuda dentro do <label> vira parte do nome acessível — tire a ajuda do rótulo e ligue por aria-describedby', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-switch__track\b[^>]*)>/g)) {
    if (!/role\s*=\s*"switch"/.test(m[1])) {
      add('SWITCH_NO_ROLE', 'Switch sem role="switch" — leitor de tela precisa ouvir ligado/desligado', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-accordion__item\b[^>]*)>/g)) {
    if (m[1] !== 'details') {
      add('ACCORDION_NO_STATE', 'Item de Accordion sem <details> — estado expandido vem do disclosure nativo', m.index);
    } else {
      const rest = cleaned.slice(m.index, m.index + 900);
      if (!/<summary[\s>]/.test(rest)) {
        add('ACCORDION_NO_STATE', 'Item de Accordion sem <summary> nomeando a seção', m.index);
      }
    }
  }
  for (const m of cleaned.matchAll(/ds-button__spinner/g)) {
    const before = cleaned.slice(Math.max(0, m.index - 300), m.index);
    if (!/aria-busy\s*=\s*"true"/.test(before)) {
      add('BUTTON_LOADING_NO_BUSY', 'Spinner de Button sem aria-busy="true" no botão — loading precisa ser anunciado', m.index);
    }
  }

  // Cobertura portfólio+Grimoar (18/12/2026): contratos dos demais componentes.
  for (const m of cleaned.matchAll(/<(button|a)\b([^>]*\bds-icon-button\b[^>]*)>/g)) {
    if (!/aria-label(ledby)?\s*=\s*"[^"]+"/.test(m[2])) {
      add('ICON_BUTTON_NO_LABEL', 'IconButton sem aria-label nomeando a ação', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<button\b([^>]*\bds-tag(?![\w-])[^>]*)>/g)) {
    if (!/aria-pressed\s*=/.test(m[1])) {
      add('TAG_FILTER_NO_STATE', 'Tag interativa sem aria-pressed — filtro precisa anunciar o estado', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<a\b([^>]*\bds-link--pending\b[^>]*)>/g)) {
    add('LINK_PENDING_CLICKABLE', 'WikiLink pendente como link — pendente não tem destino, é span com explicação', m.index);
  }
  for (const m of cleaned.matchAll(/<figure\b([^>]*\bds-figure(?![\w-])[^>]*)>([\s\S]*?)<\/figure>/g)) {
    if (!/<figcaption[\s>]/.test(m[2])) {
      add('FIGURE_NO_CAPTION', 'Figure sem <figcaption> dizendo o que olhar', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-(slider__input|search-field__input)\b[^>]*)>/g)) {
    const id = m[1].match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    const hasLabel = id && cleaned.includes(`for="${id}"`);
    if (!hasLabel && !/aria-label(ledby)?\s*=/.test(m[1])) {
      add(m[2].startsWith('slider') ? 'SLIDER_NO_LABEL' : 'SEARCH_FIELD_NO_LABEL',
        `campo ${m[2]} sem rótulo associado`, m.index);
    }
  }
  for (const m of cleaned.matchAll(/<button\b([^>]*aria-haspopup\s*=\s*"menu"[^>]*)>/g)) {
    if (!/aria-expanded\s*=/.test(m[1])) {
      add('MENU_NO_STATE', 'Botão de Menu sem aria-expanded anunciando aberto/fechado', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<dialog\b([^>]*\bds-command-palette\b[^>]*)>/g)) {
    if (!/aria-label(ledby)?\s*=/.test(m[1])) {
      add('COMMAND_PALETTE_NO_NAME', 'CommandPalette sem nome acessível (aria-label)', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<a\b([^>]*\bds-media-card(?![\w-])[^>]*)>([\s\S]*?)<\/a>/g)) {
    if (/<(button|a)\b/.test(m[2])) {
      add('MEDIA_CARD_NESTED', 'MediaCard clicável com link/botão aninhado — um link só por cartão', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<a\b([^>]*\bds-list-row--empty\b[^>]*)>/g)) {
    add('LIST_ROW_EMPTY_LINK', 'ListRow vazia como link — vazio explica, não finge destino', m.index);
  }
  for (const m of content.matchAll(/<a\b([^>]*\bds-skip-link\b[^>]*)>/g)) {
    const href = m[1].match(/href\s*=\s*"#([^"]+)"/)?.[1];
    if (!href || !content.includes(`id="${href}"`)) {
      add('SKIP_LINK_NO_TARGET', 'SkipLink sem destino existente na página', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-timeline(?![\w-])[^>]*)>/g)) {
    if (m[1] !== 'ol') {
      add('TIMELINE_NOT_LIST', 'Timeline fora de <ol> — a ordem temporal é informação', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-description-list(?![\w-])[^>]*)>([\s\S]*?)<\/\1>/g)) {
    if (m[1] !== 'dl' || !/<dt[\s>]/.test(m[3]) || !/<dd[\s>]/.test(m[3])) {
      add('DESCRIPTION_LIST_STRUCTURE', 'DescriptionList precisa ser <dl> com <dt> e <dd> — termo/valor é estrutura', m.index);
    }
  }
  // Expansão 19/12/2026: contratos dos 9 componentes novos.
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-autocomplete__input\b[^>]*)>/g)) {
    if (!/role\s*=\s*"combobox"/.test(m[1]) || !/aria-expanded\s*=/.test(m[1]) || !/aria-controls\s*=/.test(m[1])) {
      add('AUTOCOMPLETE_NO_COMBOBOX', 'Autocomplete sem role="combobox" + aria-expanded + aria-controls — sugestão precisa ser anunciada', m.index);
    }
    const id = m[1].match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    if (!(id && cleaned.includes(`for="${id}"`)) && !/aria-label(ledby)?\s*=\s*"[^"]+"/.test(m[1])) {
      add('AUTOCOMPLETE_NO_LABEL', 'Autocomplete sem rótulo associado', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-skeleton(?![\w-])[^>]*)>/g)) {
    const hidden = /aria-hidden\s*=\s*"true"/.test(m[2])
      || /aria-hidden\s*=\s*"true"/.test(cleaned.slice(Math.max(0, m.index - 300), m.index));
    if (!hidden || /\btabindex\s*=|\bonclick\s*=/.test(m[2])) {
      add('SKELETON_NOT_HIDDEN', 'Skeleton visível à tecnologia assistiva ou focável — bloco é decorativo; anuncie com role="status" em texto', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<progress\b([^>]*\bds-progress__bar\b[^>]*)>/g)) {
    const id = m[1].match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    const hasLabel = id && cleaned.includes(`for="${id}"`);
    if (!hasLabel && !/aria-label(ledby)?\s*=\s*"[^"]+"/.test(m[1])) {
      add('PROGRESS_NO_LABEL', 'Progress sem rótulo associado — a barra precisa dizer o que está progredindo', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-stepper(?![\w-])[^>]*)>([\s\S]*?)<\/\1>/g)) {
    if (m[1] !== 'ol') {
      add('STEPPER_NOT_LIST', 'Stepper fora de <ol> — a ordem das etapas é informação', m.index);
    }
    if (!/aria-current\s*=\s*"step"/.test(m[3])) {
      add('STEPPER_NO_CURRENT', 'Stepper sem aria-current="step" na etapa atual', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*data-ds-datagrid-select[^>]*)>/g)) {
    if (!/aria-label(ledby)?\s*=\s*"[^"]+"/.test(m[1])) {
      add('DATAGRID_SELECT_NO_LABEL', 'Checkbox de seleção da DataGrid sem nome da linha (aria-label)', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-date-picker__input\b[^>]*)>/g)) {
    const id = m[1].match(/\bid\s*=\s*"([^"]+)"/)?.[1];
    const hasLabel = id && cleaned.includes(`for="${id}"`);
    if (!hasLabel && !/aria-label(ledby)?\s*=\s*"[^"]+"/.test(m[1])) {
      add('DATEPICKER_NO_LABEL', 'DatePicker sem rótulo associado com o formato esperado', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<button\b([^>]*data-ds-datepicker-toggle[^>]*)>/g)) {
    if (!/aria-haspopup\s*=\s*"dialog"/.test(m[1]) || !/aria-expanded\s*=/.test(m[1])) {
      add('DATEPICKER_NO_STATE', 'Botão do calendário sem aria-haspopup="dialog" + aria-expanded', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<input\b([^>]*\bds-rating__input\b[^>]*)>/g)) {
    const before = cleaned.slice(0, m.index);
    const inFieldset = before.lastIndexOf('<fieldset') > before.lastIndexOf('</fieldset>');
    if (!inFieldset || !/\bname\s*=\s*"[^"]+"/.test(m[1])) {
      add('RATING_NO_GROUP', 'Rating fora de <fieldset> com <legend> ou sem name compartilhado — avaliação é grupo de radios', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-tree-view(?![\w-])[^>]*)>/g)) {
    if (!/role\s*=\s*"tree"/.test(m[2])) {
      add('TREEVIEW_NO_TREE', 'TreeView sem role="tree" nomeada — hierarquia precisa ser anunciada', m.index);
    }
  }
  for (const m of cleaned.matchAll(/<([a-z]+)\b([^>]*\bds-drawer(?![\w-])[^>]*)>/g)) {
    if (m[1] !== 'dialog') {
      add('DRAWER_NOT_DIALOG', 'Drawer fora de <dialog> — Esc, foco preso e retorno de foco vêm do dialog nativo', m.index);
    }
  }
  // Deprecações: aviso (não reprova) com substituto e versão de remoção.
  for (const dep of sources.deprecations ?? []) {
    const patterns = {
      marca: new RegExp(`data-brand\\s*=\\s*"${dep.id}"`),
      classe: new RegExp(`\\b${dep.id}\\b`),
      componente: new RegExp(`\\bds-${dep.id}\\b`),
      token: new RegExp(`(${dep.id.replaceAll('.', '\\.')}|${cssVarName(dep.id).replaceAll('-', '\\-')})`),
    };
    const match = cleaned.match(patterns[dep.tipo] ?? new RegExp(dep.id));
    if (match) {
      warnings.push({
        code: 'DEPRECATED', file: filename,
        line: cleaned.slice(0, match.index).split('\n').length,
        message: `${dep.tipo} depreciado "${dep.id}" desde ${dep.desde}, remoção em ${dep.remocaoEm} — use "${dep.substituto}". ${dep.motivo}`,
      });
    }
  }
  return { ok: problems.length === 0, file: filename, problems, warnings };
}

export function verifyFile(filePath, sources = loadSources()) {
  const content = readFileSync(filePath, 'utf8');
  return verifyContent(content, path.relative(repoRoot, path.resolve(filePath)) || filePath, sources);
}

// ---------- exceções expirávéis (MVP-406) ----------

export const EXCEPTION_REQUIRED = ['id', 'regra', 'escopo', 'responsavel', 'aprovadoPor', 'expiraEm', 'motivo'];

export function validateException(record, today = new Date()) {
  const errors = [];
  const warnings = [];
  for (const field of EXCEPTION_REQUIRED) {
    if (!record?.[field] || String(record[field]).trim() === '') {
      errors.push(`exceção incompleta: campo obrigatório ausente: ${field}`);
    }
  }
  if (record?.expiraEm) {
    const expiry = new Date(`${record.expiraEm}T23:59:59`);
    if (Number.isNaN(expiry.getTime())) errors.push(`exceção ${record.id ?? '?'}: expiraEm inválido: ${record.expiraEm}`);
    else if (expiry < today) errors.push(`exceção vencida: ${record.id} expirou em ${record.expiraEm} — renove com aprovação ou remova o desvio`);
    else warnings.push(`exceção ativa: ${record.id} (${record.regra}) em ${record.escopo}, expira em ${record.expiraEm}`);
  }
  return { errors, warnings };
}

export function loadExceptions(today = new Date()) {
  const dir = path.join(repoRoot, 'governance/exceptions');
  const records = [];
  const errors = [];
  const warnings = [];
  if (existsSync(dir)) {
    for (const file of readdirSync(dir).sort()) {
      if (!file.endsWith('.json') || file.endsWith('.example.json')) continue;
      try {
        const record = JSON.parse(readFileSync(path.join(dir, file), 'utf8'));
        records.push({ file, ...record });
        const result = validateException(record, today);
        errors.push(...result.errors.map((e) => `${file}: ${e}`));
        warnings.push(...result.warnings);
      } catch (error) {
        errors.push(`${file}: JSON inválido: ${error.message}`);
      }
    }
  }
  return { records, errors, warnings };
}

// ---------- deprecações (governance/deprecations.json) ----------

export const DEPRECATION_REQUIRED = ['id', 'tipo', 'desde', 'remocaoEm', 'substituto', 'motivo'];
const SEMVER = /^[0-9]+\.[0-9]+\.[0-9]+$/;

export function validateDeprecation(entry) {
  const errors = [];
  for (const field of DEPRECATION_REQUIRED) {
    if (!entry?.[field] || String(entry[field]).trim() === '') errors.push(`deprecação incompleta: campo obrigatório ausente: ${field}`);
  }
  if (entry?.tipo && !['marca', 'token', 'classe', 'componente'].includes(entry.tipo)) errors.push(`deprecação ${entry.id}: tipo desconhecido: ${entry.tipo}`);
  for (const field of ['desde', 'remocaoEm']) {
    if (entry?.[field] && !SEMVER.test(entry[field])) errors.push(`deprecação ${entry.id}: ${field} não é semver: ${entry[field]}`);
  }
  if (entry?.desde && entry?.remocaoEm && SEMVER.test(entry.desde) && SEMVER.test(entry.remocaoEm)) {
    const cmp = entry.remocaoEm.split('.').map(Number);
    const from = entry.desde.split('.').map(Number);
    const later = cmp[0] > from[0] || (cmp[0] === from[0] && (cmp[1] > from[1] || (cmp[1] === from[1] && cmp[2] > from[2])));
    if (!later) errors.push(`deprecação ${entry.id}: remocaoEm (${entry.remocaoEm}) precisa ser posterior a desde (${entry.desde})`);
  }
  return errors;
}

export function loadDeprecations() {
  const file = path.join(repoRoot, 'governance/deprecations.json');
  if (!existsSync(file)) return { depreciacoes: [], errors: [] };
  try {
    const data = JSON.parse(readFileSync(file, 'utf8'));
    const depreciacoes = data.depreciacoes ?? [];
    const errors = depreciacoes.flatMap((e) => validateDeprecation(e));
    const seen = new Set();
    for (const e of depreciacoes) {
      const key = `${e.tipo}:${e.id}`;
      if (seen.has(key)) errors.push(`deprecação duplicada: ${key}`);
      seen.add(key);
    }
    return { depreciacoes, errors };
  } catch (error) {
    return { depreciacoes: [], errors: [`governance/deprecations.json inválido: ${error.message}`] };
  }
}

// ---------- auditoria do projeto (reutiliza o auditor de drift) ----------

export function auditProject() {
  const result = spawnSync('node', ['apps/docs/scripts/audit.mjs'], {
    cwd: repoRoot, encoding: 'utf8',
  });
  return {
    ok: result.status === 0,
    exitCode: result.status ?? 1,
    output: `${result.stdout ?? ''}${result.stderr ?? ''}`.trim(),
  };
}

// ---------- exportação preparatória (Elyx) ----------

export function buildElyxExport(sources = loadSources()) {
  const m = buildManifest(sources);
  const tokens = {
    aviso: 'Exportação preparatória do Cerne para consumo em canvas/React (ex.: Elyx). NÃO é o formato .elyx e compatibilidade com o Elyx ainda não foi testada — validação depende da instalação no Mac do mantenedor.',
    geradoDe: 'packages/tokens (fontes reais) via tools/export-elyx.mjs',
    marcas: m.marcas,
    tokensSemanticos: m.tokens.semanticos,
    tokensDeComponente: m.tokens.componente,
    componentes: m.componentes.map(({ slug, nome, status, resumo, classes, tokens: t }) => ({ slug, nome, status, resumo, classes, tokens: t })),
  };
  const css = sources.brands.flatMap((b) => [brandToCss(b.modes.light), brandToCss(b.modes.dark)]).join('\n');
  return { tokensJson: `${JSON.stringify(tokens, null, 2)}\n`, css };
}


export { validateComponentTokens };
