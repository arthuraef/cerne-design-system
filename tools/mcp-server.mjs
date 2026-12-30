#!/usr/bin/env node
// Servidor MCP local do Cerne (stdio, JSON-RPC 2.0, mensagens delimitadas
// por linha). Somente leitura/validação, reutilizando tools/lib/cerne-core.mjs
// — a mesma lógica da CLI, sem regra paralela (ADR-0008, proposta).
// Não aprova exceção, não altera contrato, não publica nada.
// Uso: npm run mcp   (um cliente MCP conecta via stdio)
import { createInterface } from 'node:readline';
import {
  loadSources, listComponents, getComponent, listTokens, getToken,
  buildContext, verifyContent, auditProject, buildManifest, listExamples, getExample, verificarAtualidade,
} from './lib/cerne-core.mjs';

const sources = loadSources();

const TOOLS = [
  {
    name: 'cerne_list_components',
    description: 'Lista os componentes do Cerne (slug, nome, status, resumo, classes ds-*).',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => listComponents(sources),
  },
  {
    name: 'cerne_get_component',
    description: 'Contrato estruturado de um componente: quando usar, quando não usar (com a alternativa), relacionados, anatomia, variantes, estados, acessibilidade, tokens, faça/não faça.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
    run: ({ slug }) => getComponent(slug, sources),
  },
  {
    name: 'cerne_list_examples',
    description: 'Lista exemplos de composição em tela real (nome descritivo de uso+estado, resumo, componentes). Filtre por busca (nome/tema) e/ou componente (slug). Procure um exemplo antes de montar uma tela do zero.',
    inputSchema: { type: 'object', properties: { busca: { type: 'string' }, componente: { type: 'string' } } },
    run: ({ busca = null, componente = null }) => listExamples({ busca, componente }, sources),
  },
  {
    name: 'cerne_get_example',
    description: 'Um exemplo de composição pelo slug ou termo de busca, com o código HTML copiável (e React quando houver), resumo de quando serve e componentes usados.',
    inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
    run: ({ slug }) => getExample(slug, sources),
  },
  {
    name: 'cerne_list_tokens',
    description: 'Lista tokens por camada: primitive, semantic, component ou all (com valores por marca).',
    inputSchema: { type: 'object', properties: { layer: { type: 'string', enum: ['primitive', 'semantic', 'component', 'all'] } } },
    run: ({ layer = 'semantic' }) => listTokens(layer, sources),
  },
  {
    name: 'cerne_get_token',
    description: 'Um token pelo caminho (ex.: color.action.primary.background), com variável CSS e valores por marca.',
    inputSchema: { type: 'object', properties: { path: { type: 'string' } }, required: ['path'] },
    run: ({ path: p }) => getToken(p, sources),
  },
  {
    name: 'cerne_manifest',
    description: 'Manifesto completo legível por máquina: princípios, limites, marcas, componentes, tokens e comandos.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => buildManifest(sources),
  },
  {
    name: 'cerne_context',
    description: 'Pacote de contexto em markdown para um agente (opcionalmente focado num componente).',
    inputSchema: { type: 'object', properties: { component: { type: 'string' } } },
    run: ({ component = null }) => ({ contexto: buildContext({ component }, sources) }),
  },
  {
    name: 'cerne_verify',
    description: 'Verifica conteúdo HTML/CSS consumidor: cor/raio bruto, classe ds-* ou variável --ds-* desconhecida, Button de navegação, múltiplas ações primárias, campo sem rótulo, dialog sem nome, toast sem role.',
    inputSchema: {
      type: 'object',
      properties: { content: { type: 'string' }, filename: { type: 'string' } },
      required: ['content'],
    },
    run: ({ content, filename = 'conteudo.html' }) => verifyContent(content, filename, sources),
  },
  {
    name: 'cerne_atualidade',
    description: 'Compara esta cópia do Cerne com o manifesto publicado (hash das fontes): atual, defasado, divergente ou indisponivel. Rode antes de confiar no contexto servido; se não estiver atual, avise e atualize em vez de usar contexto velho.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => verificarAtualidade(sources),
  },
  {
    name: 'cerne_audit',
    description: 'Roda o auditor de drift do projeto (doc ↔ registro ↔ tokens ↔ manifesto ↔ llms.txt) e devolve o relatório.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
    run: () => auditProject(),
  },
];

function send(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

async function handle(request) {
  const { id, method, params = {} } = request;
  const reply = (result) => { if (id !== undefined) send({ jsonrpc: '2.0', id, result }); };
  const replyError = (code, message) => { if (id !== undefined) send({ jsonrpc: '2.0', id, error: { code, message } }); };

  switch (method) {
    case 'initialize':
      reply({
        protocolVersion: params.protocolVersion ?? '2024-11-05',
        capabilities: { tools: {} },
        serverInfo: { name: 'cerne', version: sources.pkg.version },
        instructions: 'Cerne experimental, somente leitura/validação. Antes de confiar no contexto, rode cerne_atualidade: se esta cópia estiver defasada ou divergente do manifesto publicado, avise e atualize. Use as tools para consultar componentes, exemplos e tokens e verificar código consumidor. Julgamento e exceção devem ser escalados ao mantenedor; este servidor não aprova exceções nem publica.',
      });
      break;
    case 'notifications/initialized':
    case 'notifications/cancelled':
      break; // notificações não têm resposta
    case 'ping':
      reply({});
      break;
    case 'tools/list':
      reply({ tools: TOOLS.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })) });
      break;
    case 'tools/call': {
      const tool = TOOLS.find((t) => t.name === params.name);
      if (!tool) { replyError(-32602, `tool desconhecida: ${params.name}`); break; }
      try {
        const result = await tool.run(params.arguments ?? {});
        reply({ content: [{ type: 'text', text: JSON.stringify(result, null, 2) }], isError: false });
      } catch (error) {
        reply({ content: [{ type: 'text', text: error.message }], isError: true });
      }
      break;
    }
    default:
      replyError(-32601, `método não suportado: ${method}`);
  }
}

// Teto de entrada: mensagem gigante não derruba o servidor nem estoura a
// memória do cliente; devolve erro acionável e segue vivo (resiliencia.md).
const MAX_LINHA_BYTES = 1_000_000;
let fila = Promise.resolve();
const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  if (!line.trim()) return;
  if (Buffer.byteLength(line, 'utf8') > MAX_LINHA_BYTES) {
    send({ jsonrpc: '2.0', id: null, error: { code: -32600, message: `mensagem acima de ${MAX_LINHA_BYTES} bytes: divida o conteúdo (ex.: verifique um arquivo por vez) ou use a CLI "cerne verify <arquivo>".` } });
    return;
  }
  let request;
  try {
    request = JSON.parse(line);
  } catch {
    send({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'JSON inválido' } });
    return;
  }
  // Fila sequencial: a tool de atualidade faz rede e não pode responder
  // fora de ordem nem travar as seguintes além do próprio timeout.
  fila = fila.then(() => handle(request)).catch(() => {});
});
