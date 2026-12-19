# ADR-0011 — Exceções explícitas e expirávéis

- **Status:** Proposta — aguardando implementação no validador e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 3, 8, 15, 18 e 23; Apêndice B
- **Decisões relacionadas:** DE-13 e DP-15

## Contexto

Nenhum padrão cobre todos os contextos. Sem um mecanismo formal de exceção, desvios tendem a acontecer de forma silenciosa, permanente e difícil de auditar. Com um mecanismo permissivo demais, exceções viram uma forma de contornar governança, acessibilidade e contratos.

O sistema precisa distinguir decisão resolvida, decisão delegável, decisão de julgamento e exceção. Agentes podem identificar e propor exceções, mas não aprová-las autonomamente.

## Decisão proposta

Permitir exceções somente como registros versionados, com escopo limitado, justificativa, responsável, aprovador, impacto, revisão e condição de saída. A revisão padrão proposta é de **até 90 dias**, salvo justificativa aprovada.

Registro mínimo:

- identificador e título;
- status;
- contexto e problema;
- padrão ou regra afetada;
- justificativa;
- alternativas avaliadas;
- escopo exato;
- impacto em acessibilidade, manutenção, compatibilidade e usuários;
- responsável;
- aprovador;
- data de revisão ou expiração;
- condição de saída ou incorporação ao padrão.

Regras decorrentes:

1. O validador reconhece exceção ativa apenas dentro do escopo declarado e emite aviso visível.
2. Exceção vencida volta a bloquear o fluxo correspondente.
3. Exceção fora de escopo não autoriza desvio semelhante em outro contexto.
4. Exceção não dispensa regras centrais de acessibilidade, semântica ou segurança.
5. Preferência estética de marca não é justificativa suficiente para reduzir acessibilidade.
6. Agente pode propor exceção com evidências, mas não aprovar nem implementar desvio antes da aprovação quando a regra exigir.
7. Exceções recorrentes indicam possível falha do padrão e devem gerar proposta de evolução.
8. Exceção incorporada ao sistema deve atualizar contrato, documentação, testes e changelog.
9. Exceção removida ou rejeitada permanece rastreável no histórico.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Exceção formal e expirável | Flexibilidade com governança e auditoria | Processo adicional | **Recomendada** |
| Desvio livre com comentário no código | Rápido | Invisível para governança e agentes | Rejeitada |
| Proibir qualquer exceção | Consistência máxima | Ignora contexto e incentiva contornos informais | Rejeitada |
| Exceção permanente | Menos revisões | Vira regra paralela sem contrato | Rejeitada |
| Aprovação apenas verbal | Baixo atrito | Sem escopo, expiração ou rastreabilidade | Rejeitada |

## Consequências

### Positivas

- Desvios ficam explícitos e revisáveis.
- Agentes sabem quando escalar em vez de improvisar.
- Padrões podem evoluir a partir de exceções recorrentes.
- Garantias condicionais permanecem honestas.

### Negativas e riscos

- Processo pode ser percebido como burocracia se o registro for pesado demais.
- Validador precisa entender escopo e expiração sem gerar falsos positivos.
- Exceções podem se acumular se revisões não tiverem responsável real.
- Prazo padrão de 90 dias pode não servir para todos os contextos.

## Validação necessária

Criar fixtures e testes para:

- exceção ativa dentro do escopo, gerando aviso e não bloqueio;
- exceção vencida, voltando a bloquear;
- exceção aplicada fora do escopo, bloqueando;
- tentativa de dispensar regra central de acessibilidade, semântica ou segurança;
- registro incompleto ou sem aprovador;
- exceção recorrente gerando sinal para revisão do padrão;
- agente propondo exceção sem implementá-la silenciosamente.

## Critério de aprovação

Aprovar quando registro, validador e fluxo de revisão funcionarem com exemplos reais do Button ou de tema. O prazo padrão de 90 dias pode ser ajustado com base na operação, desde que expiração e responsável permaneçam obrigatórios.

## Reversão ou revisão

Revisar se o processo bloquear casos legítimos de forma desproporcional ou se exceções forem usadas para contornar governança. Qualquer relaxamento deve preservar escopo, aprovação humana, expiração e proteção de acessibilidade, semântica e segurança.
