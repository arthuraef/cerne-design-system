// Cliente MCP REAL (@modelcontextprotocol/sdk, transporte stdio oficial)
// contra tools/mcp-server.mjs — não é JSON-RPC escrito à mão.
// Prova: handshake initialize, tools/list, tools/call (context, verify,
// list_components, get_component) e erro de tool desconhecida.
// Limite honesto: prova o protocolo com o SDK oficial; Claude Code/Cursor
// usam o mesmo transporte, mas não foram executados neste ambiente.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

async function conectar() {
  const transport = new StdioClientTransport({
    command: 'node',
    args: ['tools/mcp-server.mjs'],
    cwd: repoRoot,
    stderr: 'pipe',
  });
  const client = new Client({ name: 'cerne-test-client', version: '0.1.0' });
  await client.connect(transport); // faz o handshake initialize de verdade
  return client;
}

function texto(result) {
  assert.ok(Array.isArray(result.content), 'content deve ser array');
  assert.equal(result.content[0].type, 'text');
  return result.content[0].text;
}

test('MCP cliente real: handshake, tools/list e calls provadas', async () => {
  const client = await conectar();
  try {
    const server = client.getServerVersion();
    assert.equal(server.name, 'cerne');

    const { tools } = await client.listTools();
    const names = tools.map((t) => t.name).sort();
    assert.deepEqual(names, [
      'cerne_atualidade', 'cerne_audit', 'cerne_context', 'cerne_get_component', 'cerne_get_example',
      'cerne_get_token', 'cerne_list_components', 'cerne_list_examples',
      'cerne_list_tokens', 'cerne_manifest', 'cerne_verify',
    ]);
    for (const tool of tools) assert.ok(tool.inputSchema, `${tool.name} sem inputSchema`);

    const componentes = JSON.parse(texto(await client.callTool({ name: 'cerne_list_components', arguments: {} })));
    assert.ok(Array.isArray(componentes) && componentes.length >= 39, 'lista de componentes');

    const button = JSON.parse(texto(await client.callTool({ name: 'cerne_get_component', arguments: { slug: 'button' } })));
    assert.ok(JSON.stringify(button).toLowerCase().includes('button'));

    const exemplos = JSON.parse(texto(await client.callTool({ name: 'cerne_list_examples', arguments: { busca: 'checkout' } })));
    assert.ok(exemplos.length >= 1 && exemplos[0].slug === 'checkout-com-resumo-do-pedido', JSON.stringify(exemplos).slice(0, 300));

    const exemplo = JSON.parse(texto(await client.callTool({ name: 'cerne_get_example', arguments: { slug: 'login' } })));
    assert.ok(exemplo.html.includes('ds-') && exemplo.componentes.includes('input'), JSON.stringify(exemplo).slice(0, 300));

    const contexto = JSON.parse(texto(await client.callTool({ name: 'cerne_context', arguments: { component: 'button' } })));
    assert.ok(typeof contexto.contexto === 'string' && contexto.contexto.length > 200);

    const ok = JSON.parse(texto(await client.callTool({
      name: 'cerne_verify',
      arguments: { content: '<button type="button" class="ds-button ds-button--primary">Salvar</button>', filename: 'ok.html' },
    })));
    assert.equal(ok.ok, true, JSON.stringify(ok).slice(0, 300));

    const ruim = JSON.parse(texto(await client.callTool({
      name: 'cerne_verify',
      arguments: { content: '<div style="color:#ff0000" class="ds-inventada">x</div>', filename: 'ruim.html' },
    })));
    assert.equal(ruim.ok, false); assert.ok(ruim.problems.some((p) => p.code === 'RAW_COLOR'),
      JSON.stringify(ruim).slice(0, 300));

    await assert.rejects(
      client.callTool({ name: 'cerne_nao_existe', arguments: {} }),
      /desconhecida|Unknown|not found|-32602/i,
    );
  } finally {
    await client.close();
  }
});
