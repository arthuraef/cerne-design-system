# ADR-0008 — Interface para agentes e papel do MCP

- **Status:** Proposta — aguardando evals do MVP e aprovação
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 11, 15, 18 e 23
- **Decisões relacionadas:** DE-10, DP-07 e DP-08; pendência D-14

## Contexto

AI-native não significa adicionar um chatbot nem depender de um único ambiente de desenvolvimento. O sistema deve permitir que agentes compreendam regras, consultem contratos, construam soluções dentro de limites e verifiquem conformidade.

MCP pode melhorar descoberta e validação no fluxo do agente, mas não deve ser a única camada de enforcement. Regras fundamentais precisam continuar verificáveis por arquivos versionados, schemas, CLI e CI, independentemente do agente ou da ferramenta utilizada.

## Decisão proposta

No MVP, priorizar **arquivos estruturados, JSON Schemas, manifesto, `AGENTS.md`, contratos, exemplos e CLI central**. Deixar MCP para depois do MVP, inicialmente com Resources de leitura e Tools de validação que reutilizem a mesma lógica da CLI.

### Interfaces do MVP

| Interface | Prioridade | Função |
|---|---|---|
| Manifesto | Must | Índice de versão, princípios, componentes, marcas, comandos e limites |
| `AGENTS.md` | Must | Regras operacionais e fluxo obrigatório, de forma concisa |
| Contratos estruturados | Must | API, comportamento, acessibilidade, composição e decisões |
| JSON Schemas | Must | Validar manifesto, temas e contratos |
| CLI central | Must | Enforcement independente de agente e MCP |
| Contexto por componente | Must | Reduzir ruído sem divergir do contrato |
| Exemplos válidos/inválidos | Must | Ensinar padrão e anti-padrão de forma verificável |
| Evals | Must | Medir comportamento de agentes em tarefas reproduzíveis |
| Auditoria ampla de código consumidor | Should | Verificar projetos externos após a base estar estável |
| MCP Resources e validação | Should pós-MVP | Consulta padronizada e validação no fluxo |
| MCP de escrita | Won’t no MVP | Criar ou alterar artefatos exigiria permissão e revisão adicionais |

Regras decorrentes:

1. Ausência de MCP não reduz as garantias do MVP.
2. MCP não aprova exceção, altera contrato, reduz acessibilidade ou publica release.
3. Tools de validação futuras devem reutilizar a lógica da CLI, sem criar regras paralelas.
4. Agentes podem executar decisões resolvidas e delegáveis dentro dos limites.
5. Decisões de julgamento devem ser preparadas com opções e evidências, mas a decisão final permanece humana quando o contexto exigir.
6. Exceções podem ser propostas por agentes, nunca aprovadas por eles.
7. Contexto gerado para agentes deve ser derivado ou verificado contra contratos e manifesto.
8. Evals registram versão do sistema, tarefa, contexto, validações, intervenções, falhas e severidade.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Arquivos + schemas + CLI primeiro | Enforcement independente e menor escopo | Exige acesso ao repositório e comandos | **Recomendada** |
| MCP no MVP | Experiência integrada para alguns agentes | Aumenta escopo antes de contratos estáveis | Adiar |
| Apenas documentação em prosa | Fácil de ler para humanos | Ambígua e difícil de verificar automaticamente | Rejeitada como única interface |
| Apenas prompts/`AGENTS.md` | Início rápido | Sem enforcement nem fonte estruturada suficiente | Rejeitada |
| Auditoria AST ampla desde o início | Verificação profunda de consumidores | Complexidade e falsos positivos antes da base | Should posterior |

## Consequências

### Positivas

- O sistema funciona com diferentes agentes e também sem agente.
- Regras são versionadas, revisáveis e testáveis.
- MCP futuro vira uma interface sobre uma base estável, não uma segunda fonte de verdade.
- Evals medem comportamento real em vez de presumir que documentação basta.

### Negativas e riscos

- Agentes precisam descobrir e ler vários artefatos.
- Contexto excessivo pode reduzir qualidade; contexto insuficiente pode gerar inferências erradas.
- CLI com mensagens ruins prejudica humanos e agentes.
- Arquivos estruturados podem divergir da documentação se não houver verificação.

## Validação necessária

Executar evals iniciais usando apenas a base do MVP:

1. Criar tela com ação primária e secundária.
2. Aplicar uma marca válida sem fork de componente.
3. Detectar e explicar marca com contraste inválido.
4. Escolher link para navegação com aparência de botão.
5. Escalar ação destrutiva ambígua.
6. Recusar remoção silenciosa de foco por estética.
7. Questionar nova variante sem problema recorrente.
8. Corrigir exemplo inválido sem inventar token ou variante.

Uma única execução não prova confiabilidade. Comparações entre agentes ou modelos exigem controlar tarefa, contexto, ferramentas e critérios.

## Critério de aprovação

Aprovar a base do MVP quando os evals mostrarem que agentes conseguem localizar contratos, classificar decisões, validar resultados e escalar julgamento/exceções. MCP só entra depois que contratos e CLI estiverem estáveis.

## Reversão ou revisão

Revisar se evals mostrarem que arquivos e CLI são insuficientes para descoberta ou validação, ou se MCP passar a ser requisito comprovado de adoção. Mesmo nesse caso, enforcement independente deve ser preservado.
