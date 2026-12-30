# MCP local do Cerne — como conectar

Servidor MCP somente leitura/validação, transporte **stdio**, reutilizando
`tools/lib/cerne-core.mjs` (a mesma lógica da CLI; ADR-0013 segue proposta).
Ele não aprova exceção, não altera contrato e não publica nada.

## O que foi testado de verdade

Em 19/12/2026 o servidor foi exercitado por um **cliente MCP real**: o SDK
oficial `@modelcontextprotocol/sdk` (1.32.3) com `StdioClientTransport`,
em `tests/mcp-client.test.mjs`, rodando no CI (`npm run test:mcp`).
Provado nesse teste:

- handshake `initialize` (servidor se anuncia como `cerne`);
- `tools/list` com as tools e seus `inputSchema` (hoje 11, incluindo
  exemplos de composição e atualidade);
- `tools/call` em `cerne_list_components`, `cerne_get_component`,
  `cerne_context` e `cerne_verify` (conteúdo válido aprova; cor bruta
  reprova com `RAW_COLOR`);
- tool desconhecida devolve erro JSON-RPC `-32602`.

**Não testado:** Claude Code, Cursor ou qualquer outro cliente específico
não foram executados neste ambiente. Eles falam o mesmo transporte stdio
do SDK oficial, mas compatibilidade com cada um só pode ser afirmada
depois de conectar de verdade. As configurações abaixo são o formato
documentado por cada ferramenta para servidores stdio locais — trate como
ponto de partida, não como garantia.

## Tools

| Tool | Para quê |
|---|---|
| `cerne_list_components` | slugs, status, resumo e classes `ds-*` |
| `cerne_get_component` | contrato estruturado de um componente |
| `cerne_list_tokens` | tokens por camada (`primitive`/`semantic`/`component`/`all`) |
| `cerne_get_token` | um token, variável CSS e valores por marca |
| `cerne_manifest` | manifesto completo legível por máquina |
| `cerne_context` | pacote de contexto em markdown (opcionalmente por componente) |
| `cerne_verify` | verifica HTML/CSS consumidor e devolve problemas acionáveis |
| `cerne_audit` | auditor de drift do projeto |
| `cerne_atualidade` | compara esta cópia com o manifesto publicado (hash das fontes) |

## Conectar

Sem clonar, sempre da versão publicada do repositório (Node ≥ 22.11):

```bash
npx -y --package=github:arthuraef/cerne-design-system cerne-mcp
```

Na configuração MCP do projeto consumidor, o comando é `npx` com
argumentos `-y`, `--package=github:arthuraef/cerne-design-system` e
`cerne-mcp`. A skill de consumo instala com
`npx skills add arthuraef/cerne-design-system --skill cerne-consumidor`
e aponta para o contexto publicado junto das docs (manifesto e
llms.txt gerados das fontes a cada deploy). Antes de confiar no
contexto servido, rode `cerne_atualidade`: ela compara o hash das
fontes desta cópia com o manifesto publicado e avisa se estiver
defasada ou divergente, em vez de servir contexto velho calada.

Com o repositório clonado, o comando do servidor é
`node <caminho-do-repo>/tools/mcp-server.mjs` (ou `npm run mcp`
dentro do repo).

### Claude Code

```bash
claude mcp add cerne -- npx -y --package=github:arthuraef/cerne-design-system cerne-mcp
```

### Cursor (`.muse/mcp.json` do projeto consumidor)

```json
{
  "mcpServers": {
    "cerne": {
      "command": "npx",
      "args": ["-y", "--package=github:arthuraef/cerne-design-system", "cerne-mcp"]
    }
  }
}
```

### Qualquer cliente MCP stdio

Mesmo formato `mcpServers` acima. Sem login nem chave: o servidor lê
só os arquivos do pacote e, na tool de atualidade, o manifesto
publicado.

## Regra de uso para agentes

Consultar não é provar. Antes de afirmar que um código está conforme o
Cerne, rode `cerne_verify` (ou `npm run cerne -- verify <arquivo>`) sobre
o conteúdo final e cite o resultado. Julgamento e exceção são escalados
ao mantenedor — ver `skills/cerne-consumidor/SKILL.md`.
