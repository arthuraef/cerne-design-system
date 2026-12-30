#!/usr/bin/env node
// CLI do Cerne (MVP-404): enforcement independente de MCP/modelo.
// Uso: npm run cerne -- <comando> [args] [--json]
// Exit code 0 = ok; 1 = problema encontrado; 2 = uso incorreto.
import { writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  repoRoot, loadSources, listComponents, getComponent, listTokens, getToken,
  buildContext, listScreenPresets, ADAPTIVE_CONTEXTS, verifyFile, auditProject, loadExceptions, loadDeprecations, manifestText, listExamples, getExample, verificarAtualidade,
} from './lib/cerne-core.mjs';
import { runEvals } from './run-evals.mjs';

const args = process.argv.slice(2);
const json = args.includes('--json');
const positional = args.filter((a) => a !== '--json');
const [command, ...rest] = positional;

function out(value, human) {
  if (json) console.log(JSON.stringify(value, null, 2));
  else console.log(human);
}
function fail(message, code = 1) {
  if (json) console.log(JSON.stringify({ ok: false, erro: message }, null, 2));
  else console.error(`✗ ${message}`);
  process.exit(code);
}

const HELP = `Cerne — CLI local (leitura e validação; nada é publicado)

  npm run cerne -- audit                     auditoria de drift do projeto
  npm run cerne -- components                lista os componentes
  npm run cerne -- component <slug>          contrato estruturado de um componente
  npm run cerne -- examples [termo]          exemplos de composição (busca por nome/tema/componente)
  npm run cerne -- example <slug>            um exemplo com o código HTML copiável (e React quando houver)
  npm run cerne -- presets                   presets de tela e adaptativos por contexto (dado do manifesto)
  npm run cerne -- tokens [camada]           tokens (primitive|semantic|component|all)
  npm run cerne -- token <caminho>           um token, com valores por marca
  npm run cerne -- context [--component s]   pacote de contexto markdown p/ agente
  npm run cerne -- verify <arquivo...>       verifica HTML/CSS consumidor
  npm run cerne -- evals                     roda as evals determinísticas
  npm run cerne -- exceptions                lista exceções registradas e validade
  npm run cerne -- deprecations              lista deprecações e versão de remoção
  npm run cerne -- manifest                  imprime o manifesto (JSON)
  npm run cerne -- atualidade                compara esta cópia com o manifesto publicado (hash das fontes)

  --json em qualquer comando para saída legível por máquina.`;

try {
  const sources = loadSources();
  switch (command) {
    case undefined:
    case '--help':
    case 'help':
      console.log(HELP);
      break;
    case 'audit': {
      const result = auditProject();
      out(result, result.output);
      if (!result.ok) process.exit(1);
      break;
    }
    case 'components': {
      const list = listComponents(sources);
      out(list, list.map((c) => `${c.slug} — ${c.nome} (${c.status}): ${c.resumo}`).join('\n'));
      break;
    }
    case 'component': {
      if (!rest[0]) fail('uso: cerne component <slug>', 2);
      const c = getComponent(rest[0], sources);
      out(c, [
        `${c.nome} (${c.slug}, ${c.status})`, c.resumo, '',
        `Classes: ${c.classes.join(', ')}`,
        'Quando usar:', ...c.quandoUsar.map((v) => `  - ${v}`),
        'Quando não usar:', ...c.quandoNaoUsar.map((v) => `  - ${v}`),
        'Relacionados:', ...c.relacionados.map((v) => `  - ${v}`),
        'Variantes:', ...c.variantes.map((v) => `  - ${v}`),
        'Acessibilidade:', ...c.acessibilidade.map((v) => `  - ${v}`),
        'Faça:', ...c.faca.map((v) => `  - ${v}`),
        'Não faça:', ...c.naoFaca.map((v) => `  - ${v}`),
        `Tokens: ${c.tokens.join(', ')}`,
      ].join('\n'));
      break;
    }
    case 'examples': {
      const componenteIdx = args.indexOf('--component');
      const componente = componenteIdx >= 0 ? args[componenteIdx + 1] : null;
      const busca = rest.filter((a) => !a.startsWith('--') && a !== componente).join(' ') || null;
      const list = listExamples({ busca, componente }, sources);
      out(list, list.length === 0
        ? 'Nenhum exemplo encontrado para esse termo/componente.'
        : list.map((e) => `${e.slug} — ${e.nome}: ${e.resumo} [${e.componentes.join(', ')}]`).join('\n'));
      break;
    }
    case 'example': {
      if (!rest[0]) fail('uso: cerne example <slug>', 2);
      const e = getExample(rest.join(' '), sources);
      out(e, [
        `${e.nome} (${e.slug})`, e.resumo, '',
        `Componentes: ${e.componentes.join(', ')}`, `Página: ${e.pagina}`, '',
        'HTML:', e.html ?? '(sem código HTML)',
        ...(e.react ? ['', 'React:', e.react] : []),
      ].join('\n'));
      break;
    }
    case 'presets': {
      const presets = listScreenPresets();
      out({ presetsDeTela: presets, adaptativosPorContexto: ADAPTIVE_CONTEXTS }, [
        ...presets.map((p) => `${p.id} — ${p.nome} (${p.classe}): ${p.intencao}`),
        ...ADAPTIVE_CONTEXTS.map((a) => `adaptativo ${a.id} (${a.classe}): compacto = ${a.realizacoes.compacto}`),
      ].join('\n'));
      break;
    }
    case 'tokens': {
      const tokens = listTokens(rest[0] ?? 'semantic', sources);
      const flat = Array.isArray(tokens) ? tokens : [...tokens.semanticos, ...tokens.componente];
      out(tokens, flat.map((t) => `${t.caminho}${t.variavelCss ? `  ${t.variavelCss}` : ''}`).join('\n'));
      break;
    }
    case 'token': {
      if (!rest[0]) fail('uso: cerne token <caminho>', 2);
      const t = getToken(rest[0], sources);
      out(t, JSON.stringify(t, null, 2));
      break;
    }
    case 'context': {
      const idx = args.indexOf('--component');
      const component = idx >= 0 ? args[idx + 1] : null;
      const outIdx = args.indexOf('--out');
      const text = buildContext({ component }, sources);
      if (outIdx >= 0 && args[outIdx + 1]) {
        const dest = path.resolve(args[outIdx + 1]);
        writeFileSync(dest, text);
        out({ ok: true, arquivo: dest }, `Contexto escrito em ${dest}`);
      } else if (json) {
        out({ contexto: text }, text);
      } else {
        console.log(text);
      }
      break;
    }
    case 'verify': {
      const files = rest.filter((a) => !a.startsWith('--'));
      if (files.length === 0) fail('uso: cerne verify <arquivo...>', 2);
      const results = files.map((f) => verifyFile(path.resolve(f), sources));
      const ok = results.every((r) => r.ok);
      out({ ok, resultados: results }, results.map((r) => [
        r.ok ? `OK ${r.file}: nenhum problema` : `${r.file}:`,
        ...r.problems.map((p) => `  ✗ [${p.code}]${p.line ? ` linha ${p.line}:` : ''} ${p.message}`),
        ...(r.warnings ?? []).map((w) => `  aviso: [${w.code}]${w.line ? ` linha ${w.line}:` : ''} ${w.message}`),
      ].join('\n')).join('\n'));
      if (!ok) process.exit(1);
      break;
    }
    case 'evals': {
      const result = runEvals(sources);
      out(result, result.linhas.join('\n'));
      if (!result.ok) process.exit(1);
      break;
    }
    case 'exceptions': {
      const result = loadExceptions();
      out(result, [
        result.records.length === 0 ? 'Nenhuma exceção registrada.' : `${result.records.length} exceção(ões) registrada(s).`,
        ...result.warnings.map((w) => `  aviso: ${w}`),
        ...result.errors.map((e) => `  ✗ ${e}`),
      ].join('\n'));
      if (result.errors.length > 0) process.exit(1);
      break;
    }
    case 'deprecations': {
      const result = loadDeprecations();
      out(result, [
        result.depreciacoes.length === 0 ? 'Nenhuma deprecação registrada.' : `${result.depreciacoes.length} deprecação(ões) registrada(s) (política: docs/versionamento.md).`,
        ...result.depreciacoes.map((d) => `  ${d.tipo} "${d.id}" desde ${d.desde}, remoção em ${d.remocaoEm} — use "${d.substituto}"`),
        ...result.errors.map((e) => `  ✗ ${e}`),
      ].join('\n'));
      if (result.errors.length > 0) process.exit(1);
      break;
    }
    case 'manifest':
      console.log(manifestText(sources).trimEnd());
      break;
    case 'atualidade': {
      const r = await verificarAtualidade(sources);
      out(r, [
        `Estado: ${r.estado} (local ${r.versaoLocal} · publicado ${r.versaoPublicada ?? '?'})`,
        r.aviso,
        `Manifesto publicado: ${r.manifestoPublicado}`,
      ].join('\n'));
      // Indisponível (sem rede) não bloqueia o trabalho offline; defasado
      // ou divergente sai com erro para o agente não confiar calado.
      if (r.estado === 'defasado' || r.estado === 'divergente') process.exit(1);
      break;
    }
    default:
      console.error(`comando desconhecido: ${command}\n\n${HELP}`);
      process.exit(2);
  }
} catch (error) {
  fail(error.message);
}
void repoRoot;
