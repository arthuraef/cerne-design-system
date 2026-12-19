# ADR-0010 — Contratos estruturados como fonte normativa

- **Status:** Proposta — aguardando contrato do Button e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 1, 11, 14, 15 e 16
- **Decisões relacionadas:** DE-01, DE-04, DE-07 e DE-14

## Contexto

O Design System é uma infraestrutura de decisões, não apenas uma biblioteca React. Se a especificação viver somente em tipos TypeScript, Storybook ou documentação em prosa, ela ficará acoplada à primeira implementação e será difícil de verificar por agentes e futuras plataformas.

Ao mesmo tempo, duplicar manualmente contrato, tipos, documentação e exemplos cria divergência. A arquitetura precisa de uma fonte normativa e de mecanismos para gerar ou verificar representações derivadas.

## Decisão proposta

Tratar **contratos estruturados versionados** como fonte normativa de API, semântica, estados, acessibilidade, composição, limites e categorias de decisão de cada padrão.

Regras decorrentes:

1. React e TypeScript implementam o contrato; não o definem sozinhos.
2. Tipos TypeScript devem ser derivados do contrato quando viável ou verificados contra ele.
3. Tabelas de props, estados e tokens na documentação devem ser geradas dos artefatos canônicos quando viável.
4. Storybook demonstra a implementação, mas não substitui contrato nem guia de decisão.
5. Documentação editorial explica problema, contexto, julgamento e alternativas; ela não altera silenciosamente regras normativas.
6. Exemplos oficiais compilam e passam nas validações, exceto exemplos inválidos isolados e claramente marcados.
7. Divergência entre contrato, código, testes e documentação é defeito.
8. Contrato mínimo inclui identificador, nome, versão, status, problema, semântica, anatomia/slots, props, estados/transições, eventos, acessibilidade, tokens, composição, quando usar/não usar, alternativas, decisões, exemplos, validação e mudanças.
9. Mudanças incompatíveis em contrato público exigem versionamento, changelog, migração e ADR quando afetarem arquitetura ou garantias.
10. Agentes consultam o contrato antes de implementar e escalam casos fora dele.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Contrato estruturado independente | Verificável, reutilizável e legível por agentes | Exige schema e sincronização | **Recomendada** |
| Tipos TypeScript como única fonte | Integração direta com React | Acopla especificação à implementação | Rejeitada |
| Documentação em prosa como fonte | Boa para contexto e julgamento | Ambígua para enforcement | Complementar, não única fonte |
| Storybook como fonte | Demonstração visual forte | Não expressa todos os limites e decisões | Complementar |
| Código como fonte implícita | Menos artefatos | Decisões ficam escondidas e difíceis de auditar | Rejeitada |

## Consequências

### Positivas

- Futuras implementações podem compartilhar a mesma especificação.
- Agentes conseguem localizar regras e limites com menos ambiguidade.
- Testes e documentação podem ser verificados contra uma fonte comum.
- Avaliadores conseguem inspecionar decisões sem depender apenas do código.

### Negativas e riscos

- Schema excessivo pode virar burocracia e atrasar o MVP.
- Geração automática pode produzir documentação correta formalmente, mas pouco útil editorialmente.
- Contrato incompleto pode criar falsa sensação de cobertura.
- Manter compatibilidade de schema exige governança.

## Validação necessária

- Contrato completo do Button revisado contra o PRD.
- Schema rejeitando campos desconhecidos e valores inválidos quando aplicável.
- Tipos React derivados ou verificados contra o contrato.
- Página de documentação gerando ou conferindo props, estados e tokens.
- Exemplos válidos passando e inválidos falhando pelo motivo esperado.
- Eval de agente usando o contrato para escolher, implementar e validar o Button.
- Teste de divergência intencional detectado pelo CI.

## Critério de aprovação

Aprovar quando o contrato do Button sustentar implementação, documentação, testes e eval sem duplicação manual relevante. Se o schema ficar maior que o valor entregue, simplificar antes de expandir para outros componentes.

## Reversão ou revisão

Revisar se o custo de manutenção superar o benefício ou se outra representação provar melhor equilíbrio entre precisão, legibilidade e enforcement. A independência conceitual em relação ao React deve ser preservada.
