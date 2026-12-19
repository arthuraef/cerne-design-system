# ADRs fundacionais — Cerne

Este diretório reúne os primeiros **Architecture Decision Records (ADRs)** derivados do PRD v0.2.0.

Um ADR registra uma decisão estrutural, seu contexto, as alternativas consideradas, as consequências esperadas e a forma de validar ou revisar a escolha. Ele não substitui o PRD: o PRD define intenção, escopo e critérios do produto; os ADRs registram como decisões arquiteturais específicas serão tomadas e sustentadas.

## Status

Em 18 de dezembro de 2026 o mantenedor respondeu as 15 decisões de fundação:
estão **aceitos** ADR-0001 (DTCG), ADR-0002 (Style Dictionary), ADR-0006
(MIT/publicação), ADR-0007 quanto à meta AA, ADR-0012 (nome, leitura oficial
e símbolo) e ADR-0014 (consolidado das 15). Os demais (0003–0005, 0008–0011,
0013) seguem **propostas** — implementação existente não é aprovação.

## Índice

| ADR | Decisão proposta | Principal validação antes da aprovação |
|---|---|---|
| [ADR-0001](0001-formato-canonico-de-tokens.md) | **Aceita** — DTCG 2025.10 como formato canônico | Implementado e validado no build (18/12/2026) |
| [ADR-0002](0002-transformacao-de-tokens.md) | **Aceita** — Style Dictionary 5.8.1 atrás de comando próprio | Implementado com equivalência conferida (18/12/2026) |
| [ADR-0003](0003-estrutura-do-repositorio-e-pacotes.md) | Usar monorepo enxuto com pacotes apenas quando houver responsabilidade real | Scaffold mínimo e custo de manutenção |
| [ADR-0004](0004-heranca-fallback-e-tokens-obrigatorios.md) | Exigir cobertura semântica completa, sem fallback silencioso para marca inválida | Fixtures válidas e inválidas de tema |
| [ADR-0005](0005-api-do-button.md) | Definir Button como ação, sem polimorfismo amplo nem versão somente com ícone no MVP | Contrato, protótipo React e testes de acessibilidade |
| [ADR-0006](0006-licenca-registry-e-releases.md) | **Aceita** (licença/versão) — MIT, 0.1.0; publicar exige ordem dele | Pronto para publicar; repo proposto `arthuraef/cerne` |
| [ADR-0007](0007-gates-de-acessibilidade.md) | **Aceita quanto à meta** — WCAG 2.2 AA | Matriz em `docs/acessibilidade.md` |
| [ADR-0008](0008-interface-para-agentes-e-mcp.md) | Priorizar arquivos estruturados, schemas e CLI; deixar MCP para depois do MVP | Evals de agentes usando apenas a base do MVP |
| [ADR-0009](0009-escopo-css-e-distribuicao-por-marca.md) | Isolar temas com CSS Custom Properties e `data-brand`, distribuindo CSS por marca | Demo com marcas coexistindo e medição de payload |
| [ADR-0010](0010-contratos-estruturados-como-fonte-normativa.md) | Tratar contratos estruturados como fonte normativa independente do React | Geração/verificação de tipos, docs e exemplos |
| [ADR-0011](0011-excecoes-explicitas-e-expiraveis.md) | Permitir exceções somente com escopo, responsável, aprovação e expiração | Validador reconhecendo exceção ativa, vencida e fora de escopo |
| [ADR-0012](0012-nome-cerne.md) | **Aceita** — Cerne, leitura oficial e símbolo | Decisão do mantenedor em 18/12/2026 |
| [ADR-0013](0013-interface-para-agentes-cli-mcp.md) | CLI primeiro, MCP como espelho (proposta) | Uso validado pelo mantenedor, incl. Elyx no Mac |
| [ADR-0014](0014-decisoes-do-mantenedor-2026-12-18.md) | **Aceita** — as 15 decisões consolidadas | Implementadas localmente em 18/12/2026 |

## Como aprovar um ADR

1. Executar o spike ou a validação indicada.
2. Registrar evidências e limitações encontradas.
3. Atualizar alternativas e consequências se a evidência mudar a recomendação.
4. Alterar o status para **Aceita**, com data e responsável pela aprovação.
5. Se a decisão for rejeitada, manter o arquivo com status **Rejeitada** e registrar o motivo.
6. Se uma decisão aceita mudar no futuro, criar um novo ADR e marcar o anterior como **Substituída por ADR-XXXX**, sem apagar o histórico.

## Regra de precedência proposta

Em caso de conflito:

1. ADRs aceitos e contratos normativos versionados;
2. PRD, para intenção, escopo e critérios de produto;
3. código e testes da versão publicada, quando o contrato for omisso;
4. documentação de uso;
5. exemplos;
6. inferências de humanos ou agentes.

Divergência entre contrato e implementação é um defeito a reportar e corrigir, não uma escolha silenciosa.
