# ADR-0013 — Interface para agentes: CLI primeiro, MCP como espelho

- **Status:** Proposta — aguardando aprovação do mantenedor
- **Data:** 18 de dezembro de 2026
- **Origem:** execução da fase 3 (diferencial AI-native) a pedido do mantenedor; complementa o ADR-0008

## Contexto

O ADR-0008 propôs arquivos estruturados + CLI central no MVP e MCP depois,
reutilizando a mesma lógica. Com 8 componentes, tokens em três camadas e
auditor de drift estáveis (fase 1), a base para as duas interfaces existe.

## Decisão proposta

1. Uma única biblioteca (`tools/lib/cerne-core.mjs`) concentra leitura das
   fontes, manifesto, consultas, verificação de consumidor, exceções e
   exportações. CLI (`tools/cerne.mjs`) e MCP local (`tools/mcp-server.mjs`,
   stdio, somente leitura/validação) são interfaces sobre ela — nenhuma
   regra duplicada.
2. Artefatos gerados (`cerne.manifest.json`, `llms.txt`, exportação Elyx)
   são verificados pelo auditor: desatualizado bloqueia o CI.
3. Evals determinísticas medem o verificador contra fixtures e declaram
   casos de julgamento como não executados; desempenho de agente só é
   alegado com execução real registrada.
4. MCP não aprova exceção, não altera contrato e não publica. Enforcement
   continua existindo sem MCP (CLI/CI).

## Consequências

- Agentes com ou sem MCP recebem as mesmas regras e os mesmos erros.
- Manifesto e contexto nunca divergem silenciosamente das fontes.
- O servidor MCP é local e sem dependências novas; compatibilidade com
  clientes MCP reais ainda precisa ser confirmada num cliente de verdade.

## Critério de aprovação

Aprovar quando o mantenedor validar o uso da CLI/MCP no fluxo dele
(inclusive o teste com Elyx no Mac). Até lá, permanece proposta — o código
existe e é testado, mas não é contrato público.
