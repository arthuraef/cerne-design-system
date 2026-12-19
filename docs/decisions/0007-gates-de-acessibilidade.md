# ADR-0007 — Gates de acessibilidade bloqueantes, informativos e manuais

- **Status:** Aceita quanto à meta — WCAG 2.2 AA decidida pelo mantenedor em 18 de dezembro de 2026 (decisão 12)
- **Data:** 14 de dezembro de 2026
- **Origem:** PRD v0.2.0, seções 13, 14, 17 e 22
- **Decisões relacionadas:** DE-08, DE-09 e DE-14; pendências D-05 e D-08

## Contexto

WCAG 2.2 AA é a referência de acessibilidade do projeto. Parte dos critérios pode ser verificada automaticamente, parte exige inspeção visual e parte depende de julgamento humano, conteúdo e tecnologias assistivas.

Tratar todo resultado automatizado como prova de acessibilidade seria uma garantia falsa. Por outro lado, deixar verificações objetivas apenas como avisos permitiria que marcas ou componentes quebrassem contratos conhecidos.

## Decisão proposta

Separar a verificação de acessibilidade em três categorias: **bloqueante**, **informativa** e **manual obrigatória para declarar suporte**.

### Bloqueantes no caminho suportado

- Schema, cobertura, alias e faixas de tema inválidos.
- Contraste insuficiente nos pares declarados de texto, ícone essencial, borda essencial e foco.
- Semântica ou nome acessível incorretos nos cenários automatizados do contrato.
- Falha de ativação por teclado ou ação executada em estado que deveria impedi-la.
- Foco invisível nos cenários automatizados e estilos computados verificáveis.
- Alvo abaixo do mínimo interno do contrato nos cenários suportados.
- Violação automatizável detectada por axe-core dentro do escopo configurado.
- Divergência entre contrato, implementação e exemplos oficiais.

### Informativas ou de regressão

- Diferenças visuais detectadas por testes de regressão, quando adotados.
- Avisos de ferramentas que exigem interpretação de contexto.
- Métricas de cobertura e tendências, sem transformá-las em prova de qualidade.
- Exceções ativas dentro do escopo aprovado, sempre visíveis como aviso.

### Manuais para declarar suporte

- Clareza de rótulos e ordem lógica do fluxo.
- Comportamento com leitores de tela e outras tecnologias assistivas declaradas.
- Foco não obscurecido em composições reais.
- Zoom, aumento de fonte e responsividade nos cenários suportados.
- Loading e disabled compreensíveis no contexto.
- Revisão de conteúdo, risco e confirmação em ações destrutivas.

Regras decorrentes:

1. O CI distingue falha bloqueante, aviso e teste não executado.
2. Teste não executado nunca é apresentado como aprovado.
3. Declarações públicas informam componente, marca/modo, navegador, tecnologia assistiva, método e limitações.
4. Nunca declarar genericamente que o sistema é “totalmente acessível” com base em pipeline.
5. Preferência estética de marca não aprova exceção de acessibilidade.
6. Quebra de contrato de acessibilidade bloqueia release do componente afetado.
7. Correção inclui teste de regressão quando o defeito for automatizável.
8. Limitação conhecida e não corrigida deve ser pública, com escopo e plano.

## Alternativas consideradas

| Alternativa | Vantagens | Desvantagens | Avaliação |
|---|---|---|---|
| Gates por categoria | Enforcement forte sem garantia falsa | Exige matriz e disciplina de declaração | **Recomendada** |
| Tudo bloqueante | Aparência de rigor | Ferramentas geram falsos positivos e não julgam contexto | Rejeitada |
| Tudo informativo | Menos atrito de build | Contratos conhecidos podem quebrar silenciosamente | Rejeitada |
| Apenas revisão manual | Julgamento humano | Não escala e não protege temas gerados | Rejeitada |
| Apenas automação | Rápida e repetível | Não prova clareza, fluxo ou tecnologia assistiva | Rejeitada |

## Consequências

### Positivas

- Marcas inválidas falham antes da publicação.
- Avaliadores conseguem distinguir evidência automatizada, inspeção e julgamento.
- Agentes recebem erros objetivos para corrigir sem inventar conformidade.
- Limitações ficam explícitas e revisáveis.

### Negativas e riscos

- Manter a matriz exige trabalho contínuo.
- Ferramentas podem produzir falsos positivos e falsos negativos.
- Revisão manual pode virar gargalo se não houver roteiro e registro.
- Critérios e técnicas precisam ser conferidos contra a WCAG 2.2, não apenas copiados de uma tabela.

## Validação necessária

Executar a matriz inicial do Button nas três marcas, incluindo:

- contraste de texto, bordas e foco;
- teclado, foco visível e ordem de navegação;
- nome, função e estados;
- alvo mínimo;
- `prefers-reduced-motion`;
- loading e disabled;
- zoom e viewports suportados;
- revisão manual registrada;
- fixtures intencionalmente inválidas para provar que os gates bloqueiam.

## Critério de aprovação

Aprovar quando cada verificação tiver categoria, método, escopo e evidência definidos, e quando uma falha conhecida bloquear o fluxo correto sem gerar declaração de conformidade indevida.

## Reversão ou revisão

Revisar quando novos componentes, navegadores, tecnologias assistivas ou critérios entrarem no escopo, ou quando dados de falsos positivos/negativos mostrarem que um gate está na categoria errada.

## Registro de aceitação (18/12/2026)

Meta **WCAG 2.2 AA**. Garantido por construção: 16 pares de contraste
validados no build nas 3 marcas, claro e escuro. Matriz honesta do que é
garantido/testado/não garantido em `docs/acessibilidade.md` — axe em
navegador e revisão manual com tecnologia assistiva continuam pendentes e
nenhuma conformidade global é prometida.
