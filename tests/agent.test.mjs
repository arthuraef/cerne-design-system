// Testes da fase 3 (interface para agentes, 18/12/2026): manifesto, CLI,
// MCP, evals, exceções e llms.txt. Determinísticos, sem rede.
// O MCP também é testado com cliente real do SDK oficial em
// tests/mcp-client.test.mjs; aqui é JSON-RPC direto. Evals medem o verificador.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { spawnSync, spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  repoRoot, loadSources, buildManifest, manifestText, buildLlmsTxt,
  verifyContent, validateException, buildContext, listExamples, getExample,
  findHistoryInAgentContext, CONTEXTO_PUBLICADO, compararAtualidade,
} from '../tools/lib/cerne-core.mjs';
import { runEvals } from '../tools/run-evals.mjs';

const sources = loadSources();
const read = (p) => readFileSync(path.join(repoRoot, p), 'utf8');
const schemaPresetsRequired = () => JSON.parse(read('schemas/manifest.schema.json')).properties.presetsDeTela.items.required;

test('manifesto gerado das fontes, em dia e conforme o schema', () => {
  const manifest = buildManifest(sources);
  assert.equal(manifest.nome, 'Cerne');
  assert.equal(manifest.status, 'experimental');
  assert.equal(manifest.componentes.length, 48);
  assert.equal(manifest.padroes.length, 7);
  assert.ok(manifest.exemplos.length >= 8, 'exemplos de composição no manifesto');
  for (const e of manifest.exemplos) assert.ok(e.slug && e.nome && e.componentes.length >= 2 && e.pagina.startsWith('/exemplos/'));
  assert.deepEqual(manifest.presetsDeTela.map((p) => p.id),
    ['painel-unico', 'lista-detalhe', 'painel-de-apoio', 'tela-dividida']);
  for (const preset of manifest.presetsDeTela) {
    for (const field of schemaPresetsRequired()) assert.ok(field in preset, `${preset.id} sem ${field}`);
    assert.ok(preset.regioes.length >= 1 && preset.faixas.compacto && preset.faixas.expandido);
  }
  assert.deepEqual(manifest.adaptativosPorContexto.map((a) => a.id), ['decisao-modal', 'selecao']);
  assert.equal(manifest.tokens.componente.length, 396);
  assert.equal(manifest.licenca, 'MIT');
  assert.equal(read('cerne.manifest.json'), manifestText(sources), 'manifesto desatualizado — rode npm run manifest');
  const schema = JSON.parse(read('schemas/manifest.schema.json'));
  for (const field of schema.required) assert.ok(field in manifest, `campo do schema ausente: ${field}`);
  for (const c of manifest.componentes) {
    for (const field of schema.properties.componentes.items.required) {
      assert.ok(field in c, `${c.slug} sem campo ${field}`);
    }
  }
  for (const name of ['theme', 'component-contract', 'exception']) {
    assert.ok(existsSync(path.join(repoRoot, `schemas/${name}.schema.json`)), `schema ausente: ${name}`);
    JSON.parse(read(`schemas/${name}.schema.json`));
  }
});

test('llms.txt gerado e em dia', () => {
  const llms = read('apps/docs/public/llms.txt');
  assert.equal(llms, buildLlmsTxt(sources));
  assert.ok(llms.includes('Button executa ação'));
  assert.ok(llms.includes('/agentes/'));
});

test('verificador: aceita válido e detecta cada anti-padrão', () => {
  const valid = '<button class="ds-button ds-button--primary" type="button">Salvar</button>';
  assert.equal(verifyContent(valid, 'ok.html', sources).ok, true);
  const cases = [
    ['<p style="color:#fff">x</p>', 'RAW_COLOR'],
    ['<button class="ds-button--roxo" type="button">x</button>', 'UNKNOWN_CLASS'],
    ['<p style="color:var(--ds-inventada)">x</p>', 'UNKNOWN_TOKEN_VAR'],
    ['<button type="button" data-href="/x">ir</button>', 'BUTTON_NAVIGATION'],
    ['<button>sem tipo</button>', 'BUTTON_NO_TYPE'],
    ['<input class="ds-input" type="text">', 'FIELD_NO_LABEL'],
    ['<button class="ds-badge ds-badge--success" type="button">Ativo</button>', 'BADGE_CLICKABLE'],
    ['<span class="ds-avatar">AE</span>', 'AVATAR_NO_NAME'],
    ['<table class="ds-table"><tr><th>Nome</th></tr></table>', 'TABLE_NO_CAPTION'],
    ['<ol class="ds-breadcrumb__list"><li><a class="ds-breadcrumb__current" aria-current="page" href="/x/">X</a></li></ol>', 'BREADCRUMB_CURRENT_LINK'],
    ['<label><input class="ds-radio__circle" type="radio">E-mail</label>', 'RADIO_NO_GROUP'],
    ['<label><input class="ds-switch__track" type="checkbox">Notificações</label>', 'SWITCH_NO_ROLE'],
    ['<label class="ds-checkbox"><input class="ds-checkbox__box" type="checkbox"><span><span class="ds-checkbox__label">Novidades</span><span class="ds-checkbox__help">Uma vez por mês</span></span></label>', 'HELP_IN_ACCESSIBLE_NAME'],
    ['<div class="ds-accordion__item"><p>Detalhes</p></div>', 'ACCORDION_NO_STATE'],
    ['<button class="ds-icon-button" type="button">x</button>', 'ICON_BUTTON_NO_LABEL'],
    ['<button class="ds-tag" type="button">Filtro</button>', 'TAG_FILTER_NO_STATE'],
    ['<a class="ds-link ds-link--pending" href="/x/">X</a>', 'LINK_PENDING_CLICKABLE'],
    ['<figure class="ds-figure"><img alt="x"></figure>', 'FIGURE_NO_CAPTION'],
    ['<input class="ds-slider__input" type="range">', 'SLIDER_NO_LABEL'],
    ['<button type="button" aria-haspopup="menu">PT</button>', 'MENU_NO_STATE'],
    ['<dialog class="ds-command-palette"></dialog>', 'COMMAND_PALETTE_NO_NAME'],
    ['<a class="ds-media-card" href="/x/"><button type="button">Salvar</button></a>', 'MEDIA_CARD_NESTED'],
    ['<a class="ds-list-row ds-list-row--empty" href="/x/">Vazio</a>', 'LIST_ROW_EMPTY_LINK'],
    ['<a class="ds-skip-link" href="#nao-existe">Pular</a>', 'SKIP_LINK_NO_TARGET'],
    ['<div class="ds-timeline"></div>', 'TIMELINE_NOT_LIST'],
    ['<div class="ds-description-list"><p>Empresa</p></div>', 'DESCRIPTION_LIST_STRUCTURE'],
  ];
  for (const [html, code] of cases) {
    const result = verifyContent(html, 'x.html', sources);
    assert.equal(result.ok, false, html);
    assert.ok(result.problems.some((p) => p.code === code), `${code} não detectado em ${html}`);
  }
});

test('CLI: comandos válidos exit 0, inválidos exit != 0', () => {
  const run = (args) => spawnSync('node', ['tools/cerne.mjs', ...args], { cwd: repoRoot, encoding: 'utf8' });
  assert.equal(run(['components']).status, 0);
  assert.equal(run(['component', 'button']).status, 0);
  assert.equal(run(['component', 'inexistente']).status, 1);
  assert.equal(run(['examples']).status, 0);
  assert.equal(run(['examples', 'checkout']).status, 0);
  assert.equal(run(['example', 'checkout-com-resumo-do-pedido']).status, 0);
  assert.equal(run(['example', 'nao-existe']).status, 1);
  assert.equal(run(['token', 'color.action.primary.background']).status, 0);
  assert.equal(run(['verify', 'examples/cabecalho-de-artigo/index.html']).status, 0);
  assert.equal(run(['verify', 'evals/fixtures/invalido-cor-bruta.html']).status, 1);
  assert.equal(run(['comando-que-nao-existe']).status, 2);
  const json = JSON.parse(run(['components', '--json']).stdout);
  assert.equal(json.length, 48);
});

test('orientação de escolha presente nos 48 componentes', () => {
  const slugs = new Set(sources.components.map((c) => c.slug));
  for (const c of sources.components) {
    assert.ok(c.quandoUsar.length >= 2 && c.quandoUsar.length <= 4, `${c.slug}: quandoUsar`);
    assert.ok(c.quandoNaoUsar.length >= 2, `${c.slug}: quandoNaoUsar`);
    assert.ok(c.relacionados.length >= 2, `${c.slug}: relacionados`);
    for (const r of c.relacionados) {
      const slugRel = r.split(' — ')[0];
      assert.ok(slugs.has(slugRel) && slugRel !== c.slug, `${c.slug}: relacionado ${r}`);
    }
  }
  const context = buildContext({ component: 'dialog' }, sources);
  assert.ok(context.includes('Quando usar:'));
  assert.ok(context.includes('use Drawer'));
});

test('faça / não faça presente e específico nos 48 componentes', () => {
  const donoDaRegra = new Map();
  for (const c of sources.components) {
    assert.ok(c.faca.length >= 3 && c.faca.length <= 4, `${c.slug}: faca`);
    assert.ok(c.naoFaca.length >= 3 && c.naoFaca.length <= 4, `${c.slug}: naoFaca`);
    for (const regra of c.naoFaca) assert.ok(regra.startsWith('Não '), `${c.slug}: ${regra}`);
    for (const regra of [...c.faca, ...c.naoFaca]) {
      assert.ok(!c.quandoUsar.includes(regra) && !c.quandoNaoUsar.includes(regra), `${c.slug}: repete escolha`);
      const dono = donoDaRegra.get(regra);
      assert.ok(!dono || dono === c.slug, `regra genérica repetida: ${regra}`);
      donoDaRegra.set(regra, c.slug);
    }
  }
  const context = buildContext({ component: 'dialog' }, sources);
  assert.ok(context.includes('Faça:'));
  assert.ok(context.includes('Não empilhe dialog sobre dialog'));
});

test('contexto para agente traz regras e limites', () => {
  const context = buildContext({ component: 'button' }, sources);
  assert.ok(context.includes('Button executa ação'));
  assert.ok(context.includes('experimental'));
  assert.ok(context.includes('ds-button--primary'));
});

test('evals: executadas passam, julgamento não executado', () => {
  const result = runEvals(sources);
  assert.equal(result.ok, true, result.linhas.join('\n'));
  assert.equal(result.executados, 19);
  assert.equal(result.naoExecutados, 2);
});

test('exceções: ativa avisa, vencida e incompleta bloqueiam', () => {
  const base = {
    id: 'exc-teste', regra: 'RAW_COLOR', escopo: 'x.html', responsavel: 'a',
    aprovadoPor: 'mantenedor', motivo: 'teste',
  };
  const active = validateException({ ...base, expiraEm: '2099-01-01' });
  assert.deepEqual(active.errors, []);
  assert.equal(active.warnings.length, 1);
  const expired = validateException({ ...base, expiraEm: '2020-01-01' });
  assert.ok(expired.errors.some((e) => e.includes('vencida')));
  const incomplete = validateException({ id: 'x' });
  assert.ok(incomplete.errors.length >= 5);
});

test('verificador conhece marcas/modos e rejeita ID legado', () => {
  assert.equal(verifyContent('<section data-brand="cerne" data-mode="dark"></section>', 'x.html', sources).ok, true);
  const legacy = verifyContent('<section data-brand="brand-a"></section>', 'x.html', sources);
  assert.ok(legacy.problems.some((p) => p.code === 'UNKNOWN_BRAND' && p.message.includes('cerne')));
  const mode = verifyContent('<section data-brand="cerne" data-mode="sepia"></section>', 'x.html', sources);
  assert.ok(mode.problems.some((p) => p.code === 'UNKNOWN_MODE'));
});

test('MCP: initialize, tools/list e tools/call via stdio', async () => {
  const child = spawn('node', ['tools/mcp-server.mjs'], { cwd: repoRoot });
  const responses = [];
  let buffer = '';
  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    buffer += chunk;
    let idx;
    while ((idx = buffer.indexOf('\n')) >= 0) {
      const line = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 1);
      if (line.trim()) responses.push(JSON.parse(line));
    }
  });
  const send = (msg) => child.stdin.write(`${JSON.stringify(msg)}\n`);
  send({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2024-11-05', capabilities: {}, clientInfo: { name: 'teste', version: '0' } } });
  send({ jsonrpc: '2.0', method: 'notifications/initialized' });
  send({ jsonrpc: '2.0', id: 2, method: 'tools/list' });
  send({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: { name: 'cerne_list_components', arguments: {} } });
  send({ jsonrpc: '2.0', id: 4, method: 'tools/call', params: { name: 'cerne_verify', arguments: { content: '<p style="color:#000">x</p>' } } });
  send({ jsonrpc: '2.0', id: 5, method: 'tools/call', params: { name: 'tool-que-nao-existe', arguments: {} } });
  send({ jsonrpc: '2.0', id: 6, method: 'metodo/inexistente' });

  const deadline = Date.now() + 10000;
  while (responses.length < 6 && Date.now() < deadline) {
    await new Promise((resolve) => setTimeout(resolve, 25));
  }
  child.stdin.end();
  child.kill();
  assert.equal(responses.length, 6, JSON.stringify(responses));
  const byId = Object.fromEntries(responses.map((r) => [r.id, r]));
  assert.equal(byId[1].result.serverInfo.name, 'cerne');
  const toolNames = byId[2].result.tools.map((t) => t.name);
  for (const name of ['cerne_list_components', 'cerne_get_component', 'cerne_list_tokens', 'cerne_audit', 'cerne_context', 'cerne_verify']) {
    assert.ok(toolNames.includes(name), `tool ausente: ${name}`);
  }
  const components = JSON.parse(byId[3].result.content[0].text);
  assert.equal(components.length, 48);
  const verify = JSON.parse(byId[4].result.content[0].text);
  assert.equal(verify.ok, false);
  assert.ok(byId[5].error, 'tool desconhecida deveria dar erro JSON-RPC');
  assert.ok(byId[6].error, 'método desconhecido deveria dar erro JSON-RPC');
});


test('exemplos de composição: nome descritivo, busca e código verificável', () => {
  const todos = listExamples({}, sources);
  assert.ok(todos.length >= 8, `esperava >=8 exemplos, tem ${todos.length}`);
  const nomes = new Set(todos.map((e) => e.nome));
  assert.equal(nomes.size, todos.length, 'nomes de exemplo repetidos');
  for (const e of todos) {
    assert.ok(e.nome.split(/\s+/).length >= 3, `${e.slug}: nome pouco descritivo`);
    const completo = getExample(e.slug, sources);
    assert.ok(completo.html && completo.html.includes('ds-'), `${e.slug}: sem HTML copiável`);
    assert.equal(verifyContent(completo.html, completo.fonte, sources).ok, true,
      `${e.slug} viola o verificador: ${JSON.stringify(verifyContent(completo.html, completo.fonte, sources).problems)}`);
  }
  // Busca por tema, por componente e por termo com acento.
  assert.equal(listExamples({ busca: 'checkout' }, sources)[0].slug, 'checkout-com-resumo-do-pedido');
  assert.ok(listExamples({ busca: 'validação' }, sources).some((e) => e.slug.includes('validacao')));
  assert.ok(listExamples({ componente: 'dialog' }, sources).every((e) => e.componentes.includes('dialog')));
  assert.ok(listExamples({ componente: 'dialog' }, sources).length >= 1);
  assert.equal(getExample('login', sources).slug, 'login-com-erro-de-credencial');
  assert.throws(() => getExample('xyzzy-inexistente', sources), /exemplo não encontrado/);
  // Contexto manda procurar exemplo antes de montar do zero.
  assert.ok(buildContext({}, sources).includes('cerne_list_examples'));
  assert.ok(buildLlmsTxt(sources).includes('Exemplos de composição'));
});

test('contexto do agente sem histórico de decisões nem bugs conhecidos', () => {
  // Ponto 4 AI-ready: histórico fica para humanos no repositório;
  // manifesto, llms.txt, contexto e skill só trazem instrução atual.
  assert.deepEqual(findHistoryInAgentContext(sources), []);
  const manifest = buildManifest(sources);
  for (const campo of ['decisoesTomadasEm20261218', 'decisoesPendentesDoMantenedor', 'publicoPrioritario', 'publicado']) {
    assert.ok(!(campo in manifest), `campo histórico no manifesto: ${campo}`);
  }
  for (const c of manifest.componentes) assert.ok(!('origem' in c), `${c.slug}: origem histórica servida`);
  // Deprecação acionável fica, como regra atual com substituto.
  assert.ok(manifest.depreciacoes.length >= 1);
  for (const d of manifest.depreciacoes) assert.ok(d.substituto && d.remocaoEm && !/\d{2}\/\d{2}\/20\d{2}/.test(d.motivo));
  // O gate detecta histórico se ele voltar a qualquer superfície.
  const hits = findHistoryInAgentContext(sources, {
    teste: 'Decisões tomadas em 18/12/2026\nBug conhecido: ver changelog',
  });
  assert.equal(hits.length, 2);
});

test('contexto publicado: skill instalável, MCP sem clonar e atualidade por hash', () => {
  // Ponto 6 AI-ready: quem consome de outro repositório instala a skill
  // com um comando, conecta o MCP da versão publicada e sabe se a cópia
  // local está velha — sem depender de cópia que envelhece calada.
  const manifest = buildManifest(sources);
  assert.equal(manifest.contextoPublicado.manifesto, CONTEXTO_PUBLICADO.manifesto);
  assert.match(manifest.comandos.instalarSkill, /npx skills add arthuraef\/cerne-design-system/);
  assert.match(manifest.comandos.conectarMcpSemClonar, /cerne-mcp/);
  // Arquivos gerados servidos junto das docs, em dia com as fontes.
  assert.equal(read('apps/docs/public/cerne.manifest.json'), manifestText(sources),
    'manifesto publicado desatualizado — rode npm run manifest');
  assert.equal(read('apps/docs/public/skills/cerne-consumidor/SKILL.md'),
    read('skills/cerne-consumidor/SKILL.md'), 'skill publicada divergente da fonte');
  // Skill aponta para a fonte publicada e manda conferir a atualidade.
  const skill = read('skills/cerne-consumidor/SKILL.md');
  for (const trecho of ['npx skills add arthuraef/cerne-design-system', CONTEXTO_PUBLICADO.manifesto,
    CONTEXTO_PUBLICADO.llmsTxt, 'cerne_atualidade', 'cerne-mcp']) {
    assert.ok(skill.includes(trecho), `skill sem: ${trecho}`);
  }
  assert.ok(buildLlmsTxt(sources).includes('Instalar e conectar'));
  assert.ok(buildContext({}, sources).includes('cerne atualidade'));
  // Pacote carrega o bin do MCP e as fontes que ele lê, para o npx do
  // repositório funcionar fora do clone.
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.bin['cerne-mcp'], 'tools/mcp-server.mjs');
  for (const f of ['apps/docs/src/content', 'apps/docs/src/lib/registry.json', 'packages/tokens/scripts/build.mjs', 'skills', 'tools']) {
    assert.ok(pkg.files.includes(f), `package.json files sem ${f}: MCP/CLI quebrariam fora do clone`);
  }
  // Atualidade: estados puros, sem rede.
  const local = { versao: '0.1.0', hashDasFontes: 'abc' };
  assert.equal(compararAtualidade(local, { versao: '0.1.0', hashDasFontes: 'abc' }).estado, 'atual');
  assert.equal(compararAtualidade(local, { versao: '0.2.0', hashDasFontes: 'xyz' }).estado, 'defasado');
  assert.equal(compararAtualidade(local, { versao: '0.1.0', hashDasFontes: 'xyz' }).estado, 'divergente');
  assert.equal(compararAtualidade(local, null).estado, 'indisponivel');
  assert.match(compararAtualidade(local, { versao: '0.2.0', hashDasFontes: 'xyz' }).aviso, /velho/);
});
