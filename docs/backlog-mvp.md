# Backlog do MVP — Design System AI-native

- **Versão:** 0.1.0
- **Data:** 14 de dezembro de 2026
- **Fontes:** PRD v0.2.0 e ADRs fundacionais 0001–0011
- **Status:** Backlog proposto para execução e aprovação
- **Objetivo do MVP:** Provar, com um único vertical slice, que tokens multimarcas, contrato estruturado, componente React, acessibilidade, documentação e validação por agentes funcionam de ponta a ponta.

## 1. Regras do backlog

1. **Must** bloqueia a conclusão do MVP.
2. **Should** entra apenas se não comprometer o vertical slice.
3. **Could/Won’t** fica fora do MVP, mesmo que seja tecnicamente interessante.
4. Nenhuma tarefa deve expandir o sistema para uma biblioteca extensa antes do gate do Button.
5. Decisões propostas nos ADRs só viram decisões aceitas depois do spike/validação e da aprovação do mantenedor.
6. Estimativas de prazo só devem ser feitas depois dos spikes de tokens, validação e acessibilidade e da definição da capacidade semanal real.
7. Toda tarefa concluída precisa de evidência verificável: teste, fixture, build, documento revisado, eval ou registro de decisão.
8. Divergência entre PRD, ADR aceito, contrato, código, testes e documentação é defeito, não escolha silenciosa.

## 2. Definição de pronto para começar

Uma tarefa está pronta para execução quando:

- objetivo e resultado esperado estão claros;
- dependências foram concluídas ou explicitamente dispensadas;
- decisão bloqueadora possui ADR, spike ou pergunta registrada;
- critério de aceitação é verificável;
- escopo excluído está claro quando houver risco de expansão;
- responsável pela aprovação está identificado quando a tarefa envolver decisão pública, acessibilidade ou contrato.

## 3. Definição de concluído

Uma tarefa só está concluída quando:

- o resultado foi implementado ou documentado;
- critérios de aceitação foram verificados;
- testes/fixtures relevantes passam;
- documentação e contrato foram atualizados quando aplicável;
- limitações e itens não executados estão declarados;
- evidência foi registrada no repositório;
- nenhuma métrica, compatibilidade ou garantia foi inventada.

## 4. Mapa de fases e gates

| Fase | Objetivo | Gate de saída |
|---|---|---|
| 0 — Fundação | Reduzir incerteza e criar base reproduzível | Decisões bloqueadoras registradas e scaffold validado |
| 1 — Tokens e marcas | Provar white-label sem fork | Três marcas compilam; marca inválida falha no build |
| 2 — Button | Provar o vertical slice | Button conforme ao contrato nas três marcas |
| 3 — Qualidade e acessibilidade | Provar comportamento e limites | Matriz WCAG, testes e revisão manual registrados |
| 4 — Agent-ready | Provar consumo e validação por agentes | Agente executa tarefa delegável e escala julgamento/exceção |
| 5 — Publicação experimental | Tornar o MVP instalável e compreensível | Instalação limpa e onboarding reproduzíveis |

## 5. Fase 0 — Fundação

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-001 | Versionar PRD, princípios e categorias de decisão no repositório | Must | — | PRD v0.2.0 acessível e referenciado pelo README | Arquivo versionado |
| MVP-002 | Executar spike de formato de tokens e revisar o ADR-0001 | Must | MVP-001 | Primitivos, semânticos, aliases e metadados do Button representados; limitações registradas | Spike e ADR atualizado |
| MVP-003 | Executar spike de transformação de tokens e revisar o ADR-0002 | Must | MVP-002 | Build gera CSS por marca; erros são acionáveis; repetição é determinística | Spike e ADR atualizado |
| MVP-004 | Criar scaffold enxuto do monorepo conforme ADR-0003 | Must | MVP-003 | Clone limpo instala, valida, testa e executa a base sem pacotes vazios | Scaffold e comandos documentados |
| MVP-005 | Definir matriz inicial de navegadores, dispositivos e tecnologias assistivas | Must | MVP-001 | Cenários suportados e não suportados declarados sem promessa genérica | Matriz versionada |
| MVP-006 | Definir convenções de nomes, versionamento e changelog | Must | MVP-001 | Regras para tokens, contratos, SemVer e breaking changes registradas | Guia de governança |
| MVP-007 | Criar CI mínimo com lint, tipos, testes e build | Must | MVP-004 | CI distingue falha bloqueante, aviso e teste não executado | Pipeline executado |
| MVP-008 | Importar ADRs propostos e templates de exceção e tarefa de agente | Must | MVP-004 | ADRs 0001–0011 rastreáveis; templates utilizáveis | Diretório de decisões |

### Gate G0 — Fundação

- [ ] ADR-0001 e ADR-0002 aprovados, rejeitados ou substituídos com base nos spikes.
- [ ] Estrutura do repositório validada sem pacotes decorativos.
- [ ] Matriz inicial de suporte declarada.
- [ ] CI mínimo executando em clone limpo.
- [ ] Nenhuma decisão pendente está sendo tratada como aprovada.

## 6. Fase 1 — Tokens e marcas

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-101 | Definir schema do manifesto de marca | Must | MVP-002, MVP-004 | Manifesto exige ID, nome, versão do schema, modos e status | Schema e fixtures |
| MVP-102 | Criar tokens primitivos mínimos para o Button | Must | MVP-002 | Apenas valores necessários ao slice; sem escala especulativa extensa | Arquivos de tokens |
| MVP-103 | Definir tokens semânticos obrigatórios e pares de contraste | Must | MVP-102 | Significados, estados e pares suportados estão declarados | Contrato de tema |
| MVP-104 | Definir tokens de componente seletivos do Button | Must | MVP-103 | Cada token de componente possui justificativa e referencia semântica | Tokens e justificativas |
| MVP-105 | Criar três marcas simuladas distintas | Must | MVP-101, MVP-103 | Mesma composição muda perceptivelmente sem alterar componente | Três temas versionados |
| MVP-106 | Validar schema, tipos, aliases, ausências e ciclos | Must | MVP-101, MVP-103 | Fixtures inválidas falham com erro localizado | Testes do validador |
| MVP-107 | Implementar allowlist e faixas de personalização | Must | MVP-106 | Propriedade proibida ou fora da faixa bloqueia o build | Fixtures inválidas |
| MVP-108 | Validar contraste dos pares suportados no build | Must | MVP-103, MVP-107 | Par insuficiente falha indicando par, razão, mínimo e correção | Relatório de validação |
| MVP-109 | Gerar CSS Custom Properties escopadas por marca e metadados | Must | MVP-003, MVP-105, MVP-108 | Artefatos por marca gerados de forma reproduzível | CSS e metadados |
| MVP-110 | Criar fixtures de temas inválidos e mensagens de erro acionáveis | Must | MVP-106, MVP-107, MVP-108 | Cada falha identifica marca, regra, valor e correção provável | Suíte de fixtures |
| MVP-111 | Demonstrar coexistência de marcas e medir baseline de payload | Must | MVP-109 | Duas ou três marcas coexistem sem vazamento; tamanho registrado sem meta inventada | Demo e baseline |

### Gate G1 — Tema

- [ ] Três marcas compilam a partir da mesma fonte canônica.
- [ ] Nova marca válida não exige alterar componente.
- [ ] Tema incompleto, alias inválido e contraste insuficiente bloqueiam o build.
- [ ] Marca não consegue alterar comportamento, semântica ou acessibilidade.
- [ ] CSS por marca e coexistência por escopo estão demonstrados.

## 7. Fase 2 — Contrato e Button

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-201 | Definir schema de contrato de componente | Must | MVP-004 | Schema cobre problema, semântica, anatomia, props, estados, acessibilidade, decisões e validação | Schema e fixtures |
| MVP-202 | Especificar o contrato completo do Button | Must | MVP-201, MVP-103 | Contrato valida contra schema e classifica decisões nas quatro categorias | Contrato do Button |
| MVP-203 | Derivar ou verificar tipos React a partir do contrato | Must | MVP-202 | Divergência entre contrato e tipos é detectada | Tipos e teste de divergência |
| MVP-204 | Implementar Button React com variantes, tamanhos e estados | Must | MVP-109, MVP-202 | Primary, secondary, ghost; sm, md, lg; estados aprovados funcionam nas três marcas | Componente e Storybook |
| MVP-205 | Validar comportamento de loading e disabled | Must | MVP-204, MVP-005 | Sem ativação duplicada ou indevida; foco e progresso seguem contrato validado | Testes e registro manual |
| MVP-206 | Implementar ícones decorativos, `type` e `fullWidth` | Must | MVP-204 | Ícone não substitui rótulo nem entra indevidamente no nome acessível | Testes de interação |
| MVP-207 | Formalizar hierarquia de ações e ação versus navegação | Must | MVP-202 | Regras e exemplos distinguem Button de link | Guia de composição |
| MVP-208 | Detectar valores visuais brutos no sistema e exemplos oficiais | Must | MVP-104, MVP-204 | Cor, raio e espaçamento brutos são detectados no caminho suportado | Lint ou validação |
| MVP-209 | Criar Storybook com matriz, marcas e composição realista | Must | MVP-204, MVP-207 | Troca de marca, estados e fluxo simples funcionam | Storybook executável |

### Gate G2 — Componente

- [ ] Contrato do Button valida contra schema.
- [ ] Button funciona nas três marcas sem fork.
- [ ] Variantes, tamanhos e estados aprovados estão implementados.
- [ ] Loading e disabled possuem comportamento testado e limitações declaradas.
- [ ] Ação e navegação estão claramente separadas.
- [ ] Storybook demonstra composição realista, não apenas grade de botões.

## 8. Fase 3 — Qualidade e acessibilidade

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-301 | Criar testes unitários e de interação do Button | Must | MVP-204 | Clique, teclado, disabled, loading e nome acessível cobertos | Suíte de testes |
| MVP-302 | Criar testes de navegador para foco, teclado, viewport e movimento reduzido | Must | MVP-209, MVP-005 | Fluxos críticos passam nos cenários suportados | Testes Playwright ou equivalente aprovado |
| MVP-303 | Executar verificações automatizáveis de acessibilidade | Must | MVP-209 | Violações no escopo são corrigidas ou registradas com plano e limite | Relatório axe-core ou equivalente |
| MVP-304 | Publicar matriz WCAG 2.2 AA do Button e das marcas | Must | MVP-108, MVP-301, MVP-302, MVP-303 | Cobertura automatizada, manual e não verificada está distinguida | Matriz de acessibilidade |
| MVP-305 | Executar revisão manual registrada | Must | MVP-304 | Rótulos, ordem, foco, zoom e tecnologias assistivas declaradas foram revisados | Registro de revisão |
| MVP-306 | Detectar divergência entre contrato, documentação e código no CI | Must | MVP-202, MVP-209 | Divergência intencional em campo obrigatório é apontada | Teste de CI |
| MVP-307 | Auditar licenças de dependências, fontes e ativos | Must | MVP-105, MVP-209 | Incompatibilidades identificadas antes da publicação | Relatório de licenças |

### Gate G3 — Acessibilidade e qualidade

- [ ] Testes unitários, interação, navegador e acessibilidade automatizável passam nos cenários definidos.
- [ ] Matriz WCAG declara cobertura e limites.
- [ ] Revisão manual está registrada.
- [ ] Nenhuma declaração genérica de conformidade foi feita.
- [ ] Divergências entre fontes são detectadas pelo CI.

## 9. Fase 4 — Agent-ready

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-401 | Publicar manifesto estruturado do sistema | Must | MVP-202, MVP-209 | Manifesto lista versão, princípios, componentes, marcas, comandos e limites | Manifesto validado |
| MVP-402 | Criar `AGENTS.md` operacional e conciso | Must | MVP-401 | Define leitura, delegação, validação, escalonamento e proibições | `AGENTS.md` revisado |
| MVP-403 | Publicar schemas de manifesto, tema e contrato | Must | MVP-101, MVP-201, MVP-401 | Arquivos oficiais passam; fixtures inválidas falham | Schemas versionados |
| MVP-404 | Implementar CLI central de validação independente de MCP | Must | MVP-403, MVP-106, MVP-108 | CLI valida tokens, temas, contratos e exemplos com exit code correto | CLI e testes |
| MVP-405 | Criar exemplos válidos e inválidos executáveis | Must | MVP-207, MVP-404 | Válidos passam; inválidos são detectados e explicados | Exemplos verificados |
| MVP-406 | Implementar registro e validação de exceções expirávéis | Must | MVP-404 | Exceção ativa avisa; vencida ou fora de escopo bloqueia; incompleta é rejeitada | Fixtures de exceção |
| MVP-407 | Definir evals iniciais e rubrica de avaliação | Must | MVP-402, MVP-404, MVP-405 | Oito tarefas do PRD possuem contexto, critério e severidade | Suíte de evals |
| MVP-408 | Executar evals, registrar baseline e corrigir lacunas críticas | Must | MVP-407 | Tarefa delegável é concluída ou falha registrada; julgamento é escalado | Relatório de evals |

### Gate G4 — AI-native

- [ ] Manifesto, `AGENTS.md`, contratos e schemas estão coerentes.
- [ ] CLI e CI validam sem MCP.
- [ ] Exemplos válidos passam e inválidos são detectados.
- [ ] Exceções possuem escopo, aprovação e expiração operantes.
- [ ] Evals iniciais foram executados e registrados sem alegar confiabilidade a partir de uma única execução.

## 10. Fase 5 — Publicação experimental

| ID | Tarefa | Prioridade | Depende de | Critério de aceitação | Evidência |
|---|---|---|---|---|---|
| MVP-501 | Escrever README com tese, instalação, exemplo e limites | Must | MVP-209, MVP-404 | Pessoa nova entende o que o MVP prova e o que não promete | README revisado |
| MVP-502 | Publicar documentação de onboarding, marca, Button, agentes e governança | Must | MVP-501, MVP-304 | Fluxos de designer, desenvolvedor, agente e avaliador estão cobertos | Documentação publicada |
| MVP-503 | Decidir nome público, licença, registry e escopo de pacotes | Must | MVP-307 | ADR-0006 aprovado com nome e licença confirmados | ADR aceito |
| MVP-504 | Empacotar CSS e React e testar instalação externa | Must | MVP-503, MVP-109, MVP-204 | Projeto externo instala e usa o Button seguindo apenas a documentação | Prova de instalação |
| MVP-505 | Preparar release experimental com SemVer e changelog | Must | MVP-504, MVP-306 | Gates obrigatórios aprovados; mudanças e limitações comunicadas | Release candidata |
| MVP-506 | Testar onboarding com uma pessoa sem orientação informal | Must | MVP-502, MVP-504 | Pessoa descobre, compreende, aplica e valida ou lacunas são registradas | Registro de onboarding |
| MVP-507 | Revisar critérios de aceitação e não aceitação do MVP | Must | MVP-408, MVP-505, MVP-506 | Checklist final do PRD é verificado item a item | Registro de aceite |

### Gate G5 — Publicação

- [ ] Instalação limpa e exemplo reproduzível funcionam fora do monorepo.
- [ ] Licença definida e dependências auditadas.
- [ ] Documentação declara limites e garantias condicionais.
- [ ] Release experimental possui versão, changelog e evidências.
- [ ] Nenhuma métrica, benchmark ou compatibilidade inventada foi publicada.

## 11. Caminho crítico

```text
MVP-001 PRD
→ MVP-002 spike de tokens
→ MVP-003 spike de transformação
→ MVP-004 scaffold
→ MVP-101 schema de marca
→ MVP-103 tokens semânticos
→ MVP-105 três marcas
→ MVP-108 contraste no build
→ MVP-109 CSS por marca
→ MVP-202 contrato do Button
→ MVP-204 Button React
→ MVP-209 Storybook
→ MVP-301/302/303 testes
→ MVP-404 CLI
→ MVP-407/408 evals
→ MVP-504 instalação externa
→ MVP-507 aceite final
```

## 12. Trabalho que pode avançar em paralelo

Depois que as dependências mínimas estiverem claras, podem avançar em paralelo:

- matriz de navegadores e tecnologias assistivas;
- convenções de nomes, SemVer e changelog;
- schema de contrato enquanto os tokens mínimos são definidos;
- guia de hierarquia de ações enquanto o Button é implementado;
- matriz WCAG enquanto os testes são construídos;
- manifesto e `AGENTS.md` enquanto a CLI é implementada;
- README e documentação enquanto a publicação é preparada.

Paralelizar não significa duplicar fontes. Contrato, tokens e manifesto continuam sendo as referências normativas.

## 13. Primeira sequência recomendada

1. Versionar PRD e ADRs propostos.
2. Executar o spike de tokens com apenas os valores necessários ao Button.
3. Executar o spike de transformação e geração de CSS.
4. Aprovar, rejeitar ou revisar ADR-0001 e ADR-0002 com base nas evidências.
5. Criar o scaffold mínimo e o CI.
6. Definir tokens semânticos obrigatórios e pares de contraste.
7. Criar as três marcas simuladas.
8. Implementar validação de tema e contraste.
9. Especificar o contrato do Button antes de finalizar a implementação.
10. Implementar Button, Storybook e testes nas três marcas.

## 14. Itens Should após o núcleo do MVP

| Item | Condição para entrar |
|---|---|
| `intent=danger` | Contraste, testes e padrão de confirmação definidos sem atrasar o slice central |
| Modo escuro | Marcas claras e validação de contraste estáveis |
| Fallback previsível em runtime | Comportamento documentado sem mascarar erro de build |
| Auditoria ampla de código consumidor | CLI central estável e fixtures de projeto externo |
| Testes visuais de regressão | Marcas e estados estáveis |
| MCP Resources e Tools de validação | Contratos e CLI estáveis; mesma lógica de validação |
| Depreciação formal completa | Primeiro contrato público estabilizado |

## 15. Fora do MVP

- Biblioteca extensa de componentes.
- Segundo componente antes do gate do MVP.
- `IconButton` sem contrato próprio.
- Polimorfismo irrestrito com `asChild`.
- Editor visual de temas.
- Múltiplos frameworks.
- Sincronização bidirecional com Figma.
- MCP de escrita ou aprovação autônoma de exceção.
- Marketplace de temas.
- Telemetria de consumidores.
- SaaS.
- Promessa global de conformidade ou acessibilidade.

## 16. Rastreabilidade resumida

| Área do PRD | Tarefas principais |
|---|---|
| Tokens e marcas | MVP-101 a MVP-111 |
| Componentes e contratos | MVP-201 a MVP-209 |
| AI-native e verificação | MVP-401 a MVP-408 |
| Documentação | MVP-501, MVP-502, MVP-506 |
| Qualidade e acessibilidade | MVP-301 a MVP-307 |
| Governança e ADRs | MVP-001, MVP-006, MVP-008, MVP-406, MVP-503 |
| Publicação | MVP-503 a MVP-507 |

## 17. Decisões que exigem aprovação do mantenedor

- Aceitar ou rejeitar DTCG após o spike.
- Aceitar ou rejeitar Style Dictionary após o spike.
- Confirmar estrutura final de pacotes.
- Confirmar matriz inicial de suporte.
- Aprovar contrato e API pública do Button.
- Decidir se `intent=danger` entra no MVP ou logo depois.
- Confirmar nome público, licença, registry e escopo.
- Aprovar release experimental.

## 18. Critério final de conclusão do MVP

O MVP estará concluído quando uma pessoa ou agente conseguir, usando apenas os artefatos publicados:

1. compreender a tese e os limites do sistema;
2. instalar o pacote fora do monorepo;
3. aplicar uma das três marcas sem alterar o Button;
4. criar uma composição válida com hierarquia de ações;
5. distinguir ação de navegação;
6. validar tema, contrato e exemplo pela CLI;
7. receber erro acionável para tema ou uso inválido;
8. consultar contrato, acessibilidade e decisões sem depender de orientação informal;
9. escalar julgamento e exceção em vez de improvisar;
10. verificar quais garantias foram testadas e quais permanecem fora do escopo.

## 19. Registro de execução — Fase 1 "provar que escala" (18/12/2026)

Executada a pedido do mantenedor ("Executa a fase 1 automaticamente"),
expandindo além do gate do Button por decisão explícita dele — a regra de
não expandir antes do gate fica registrada como superada por esta ordem,
não como esquecida. Nada foi publicado; licença, DTCG e Style Dictionary
continuam pendentes.

| Item | Estado em 18/12/2026 | Evidência |
|---|---|---|
| MVP-104 tokens de componente | **Concluído** — camada em `packages/tokens/src/component.json` (65 tokens), cada um referenciando semântico com justificativa em `$description`; build bloqueia sem justificativa ou apontando para primitivo | `npm run build:tokens`, página `/tokens/` gerada |
| MVP-103 semânticos e contraste | Expandido — superfícies, texto secundário, bordas, feedback (erro/sucesso/aviso/info), overlay e raio de superfície; 16 pares de contraste validados por marca | build de tokens |
| MVP-106/108/109 validação e CSS | Expandidos para a nova camada — CSS por marca inclui `--ds-component-*` | `packages/tokens/dist/themes.css` |
| Componentes além do Button | **Entregues (experimentais)** — Input, Select, Checkbox, Card, Dialog, Tabs e Toast em HTML/CSS acessível + JS sem dependências (`packages/components/`), cada um com página validada por schema e preview vivo com seletor de marca | site local, `npm run audit` |
| Padrões de composição | **Entregues** — formulário com validação e confirmação destrutiva, compostos dos componentes reais | página `/padroes/` |
| MVP-201 schema de contrato | Parcial — o formato de página de componente (frontmatter Zod + seções obrigatórias) cobre anatomia/variantes/estados/acessibilidade/tokens/do-don't; contrato estruturado completo segue pendente | `apps/docs/src/content.config.ts` |
| MVP-207 hierarquia de ações | Parcial — regras registradas nas páginas de Button, Card e Dialog e no padrão de confirmação destrutiva | páginas e `/padroes/` |
| MVP-208 valores brutos | Parcial — auditor e testes bloqueiam cor bruta no CSS dos componentes | `npm run audit`, `tests/cerne.test.mjs` |
| MVP-301/303 testes | Parcial — 20 testes determinísticos (contrato, tokens, CSS/JS, HTML gerado: labels, aria, roles, ids, foco); **sem axe/jsdom/Playwright neste ambiente**, limite declarado | `npm test` |
| MVP-306 divergência no CI | **Concluído localmente** — `npm run ci` roda tokens, site, testes e auditor e falha em qualquer etapa | `scripts/ci.mjs` |
| MVP-007 CI mínimo | Parcial — CI local pronto; workflow do GitHub Actions preparado em `docs/github-actions-ci.yml`, **não ativado** (publicação é decisão do mantenedor) | arquivo preparado |

Continuam abertos, entre outros: MVP-203/204/209 (React/Storybook — sem
framework novo sem necessidade), MVP-302/304/305 (navegador, matriz WCAG,
revisão manual), MVP-401–408 (manifesto, CLI/MCP, evals — fase 3) e
MVP-501–507 (publicação — fase 2 depende das decisões do mantenedor).

## 20. Registro de execução — Fase 3 "diferencial AI-native" + preparação da Fase 2 (18/12/2026)

Executada a pedido do mantenedor ("Vc consegue prosseguir com as demais
fases?"), apenas no que **não** depende de decisão dele. Nada publicado;
licença, DTCG oficial, Style Dictionary, publicação, dark mode, tipografia,
iconografia, motion, idiomas e fonte de verdade continuam pendentes —
organizados com recomendação e consequência em
`docs/decisoes-pendentes.md`, aguardando as respostas dele.

| Item | Estado em 18/12/2026 | Evidência |
|---|---|---|
| MVP-401 manifesto | **Concluído localmente** — `cerne.manifest.json` gerado das fontes reais (tokens, páginas de componente, registro, CSS) com hash das fontes; desatualizado bloqueia auditoria/CI | `npm run manifest`, `npm run manifest:check`, auditor |
| MVP-402 AGENTS.md | Expandido — comandos da fase 3 e regra de lógica única CLI/MCP | `AGENTS.md` |
| MVP-403 schemas | **Concluído localmente** — manifesto, tema, contrato e exceção em `schemas/`; manifesto validado estruturalmente nos testes | `tests/agent.test.mjs` |
| MVP-404 CLI | **Concluído localmente** — `npm run cerne --` com audit, components/component, tokens/token, context, verify, evals, exceptions, manifest; `--json` e exit codes testados (válido 0, inválido 1, uso errado 2) | `tools/cerne.mjs`, testes |
| MVP-405 exemplos | **Concluído localmente** — fixtures válidas/inválidas em `evals/fixtures/` + exemplo consumidor real em `examples/cabecalho-de-artigo/` verificado pela CLI no CI | `npm run evals`, CI |
| MVP-406 exceções | **Concluído localmente** — registro em `governance/exceptions/`, schema, ativa avisa, vencida/incompleta bloqueia auditoria | `npm run cerne -- exceptions`, testes |
| MVP-407/408 evals | Parcial honesto — 10 casos determinísticos executados e verdes medindo o **verificador**; 2 casos de julgamento marcados não executados (exigem agente real com registro). Nenhum desempenho de modelo é alegado | `evals/`, `npm run evals` |
| MCP (Should pós-MVP) | **Entregue localmente** — servidor stdio JSON-RPC somente leitura/validação, mesma lógica da CLI (`tools/lib/cerne-core.mjs`); handshake/tools/list/tools/call testados deterministicamente. Não testado num cliente MCP real | `npm run mcp`, testes |
| Contexto público sem login | **Entregue localmente** — `llms.txt` gerado das fontes e servido pelo site de docs + página `/agentes/` | build do site, auditor |
| Ponte Elyx | Preparatória — `exports/elyx/tokens.json` + `tokens.css` gerados e auditados; `docs/ponte-elyx.md` marca o que só valida no Mac após a instalação. Compatibilidade **não** testada, formato `.elyx` não inventado | `npm run export:elyx` |
| Spike DTCG | Reversível e não oficial — exportação por marca com round-trip provado em `spikes/dtcg/`; fonte oficial inalterada | `npm run spike:dtcg` |
| ADR-0013 | Proposta registrada (CLI primeiro, MCP espelho) — aguardando aprovação, não é decisão aceita | `docs/decisions/0013-*.md` |

Continuam abertos: as 15 decisões do mantenedor (fase 2) e, por
consequência, MVP-501–507 (publicação); MVP-203/204/209 (React/Storybook);
MVP-302/304/305 (navegador, matriz WCAG, revisão manual); evals com agente
real; teste do MCP num cliente real e da ponte Elyx no Mac.

## 21. Registro de execução — as 15 decisões do mantenedor (18/12/2026, 21:40 -03)

Arthur respondeu as 15 decisões e elas foram implementadas localmente na
mesma noite (registro completo em `docs/decisoes-pendentes.md`, ADR-0014).
**Nada foi publicado**: a decisão 4 condiciona a publicação aos 8
componentes (cumprido), mas publicar exige um "publica" explícito dele.

| Decisão | Estado | Evidência |
|---|---|---|
| 1 MIT | **Concluído** — LICENSE, package.json, auditoria de terceiros | `LICENSE`, `docs/licencas.md` |
| 2 DTCG | **Concluído** — fonte canônica DTCG 2025.10, gate de forma | `packages/tokens/src/*.tokens.json`, testes |
| 3 Style Dictionary | **Concluído** — 5.8.1 fixado gera CSS, equivalência conferida | `npm run build:tokens` |
| 4 Publicação | **Pronto, não publicado** — 0.1.0, changelog, workflow, README EN, consumo externo testado | `docs/publicacao.md` |
| 5 CSS/HTML + React depois | Registrado; React não construído | ADR-0014 |
| 6 Cerne mãe + 2 demos | **Concluído** — IDs novos, mapeamento legado no manifesto | manifesto, CSS gerado |
| 7 Dark mode | **Concluído** — 3 marcas, AA nos 16 pares claro/escuro | build de tokens, testes |
| 8 Fontes próprias | **Proposta implementada** — Fraunces/Hanken Grotesk/IBM Plex Mono (OFL, self-hosted), aguardando aprovação visual | `assets/fonts/`, tokens |
| 9 Lucide | **Concluído** — ícones com uso real e regra aria | `assets/icons/`, /fundamentos/ |
| 10 Motion dentro | **Concluído** — tokens + reduced-motion | CSS dos componentes/site |
| 11 Prova pública > open-source | README reposicionado | `README.md` |
| 12 WCAG 2.2 AA | Meta declarada + matriz honesta | `docs/acessibilidade.md` |
| 13 pt-BR, inglês na publicação | `README.en.md` pronto | raiz |
| 14 Código fonte, Elyx canvas | Registrado; ponte atualizada, validação no Mac pendente | `docs/ponte-elyx.md` |
| 15 Leitura oficial + símbolo | **Proposta implementada** — SVG monocromático em header/favicon/README, folha de apresentação | `assets/brand/` |

Equivalência da migração: Demo Terracota/Floresta no claro mantêm os
valores anteriores (só a fonte mudou); a marca-mãe Cerne mudou de propósito
(azul corporativo da antiga Marca A → papel/madeira). ADR-0013 segue
proposta — as respostas não a aprovam por tabela.


## 22. Registro de execução — expansão de cobertura portfólio + Grimoar (18/12/2026, 21:48/21:50 -03)

Arthur ordenou mais 8 componentes/variações antes da publicação e, minutos
depois, ampliou o critério: quantidade suficiente para abranger todos os
elementos de interface do portfólio arthuraef.com e do Design Grimoar.
Auditoria somente leitura dos dois projetos (clone local do portfólio e
código do Grimoar; nenhum dos dois foi alterado). Matriz completa em
`docs/cobertura-portfolio-grimoar.md`: **120 elementos auditados** (58 do
Grimoar + 62 do portfólio, este conferido também ao vivo), cobertos por 28
componentes, 47 variações, 15 padrões e 20 fundações, com 10 exceções declaradas de conteúdo/arte específica
de cada site (primitivos existentes). **Nada foi publicado**; versão continua
0.1.0 experimental e publicar exige “publica” explícito.

| Item | Estado em 18/12/2026 | Evidência |
|---|---|---|
| Primeiros 8 novos | **Entregues** — Radio, Switch, Textarea, Badge, Avatar, Accordion, Breadcrumb, Table, no padrão completo (página, preview marca+dark, tokens DTCG justificados, CSS/JS só com tokens, Lucide, motion por token, AA/teclado) | páginas, previews, `npm run ci` |
| Button danger + loading | **Entregues** — danger semântico nas 3 marcas claro/escuro, loading com `aria-busy`, spinner por token de motion, largura estável e clique bloqueado sem perder foco; padrão destrutivo usa danger | página do Button, `/padroes/` |
| Cobertura além dos 16 | **Entregue** — Link, IconButton, Tag, Kbd, Divider, Callout, CodeBlock, Figure, Slider, EmptyState, Pagination, Menu, SearchField, CommandPalette, Header, Footer, Sidebar, ListRow, SkipLink, MediaCard, Stat, Timeline, DescriptionList + fundação de prosa/eyebrow. Total: **39 componentes, 266 tokens de componente** | matriz de cobertura, registro, manifesto |
| Não criado de propósito | SegmentedControl, Tooltip customizado, Progress e Skeleton: nenhum elemento auditado os pede (idioma é Menu, tema é IconButton toggle, pendente é Link pending) | matriz, seção “Não criado de propósito” |
| Padrões | **7 padrões** — formulário, confirmação destrutiva, lista de dados, hero com busca, cabeçalho de artigo/case, página 404 e índice editorial, só com componentes do Cerne | `/padroes/`, manifesto |
| Verificação | CLI/MCP/manifesto/llms/Elyx regenerados das fontes; evals com fixtures válidas/inválidas dos contratos novos; auditor sem drift | `npm run ci`, `npm run evals`, `npm run audit` |

## 23. Registro — revisão no Mac (19/12/2026)

Elyx instalado e aberto no Mac do mantenedor; Cerne copiado para
`~/Documents/Work/Projetos/Design System/design-system-ai-native` e revisado
em `localhost:4321`. Correções pedidas na revisão: header desalinhado
(navegação centrada, botão de modo 36px) e tabelas de Tokens sem scroll
lateral (quebram a coluna de texto até 1380px, layout fixo por tabela).
Benchmark Cerne × Carbon × Spectrum 2 em `docs/benchmark-carbon-spectrum.md`.
React Aria como primitivas da camada React: mantenedor decidiu em 19/12/2026
**deixar para depois de publicar** — spike Dialog/Menu é o primeiro passo
quando a camada React for ordenada.
Identidade aprovada em 19/12/2026: símbolo A1 (anéis abertos r20/r12, núcleo
r4, grade 48, traço 4) e trio tipográfico Sora (display) + Gabarito
(interface, brasileira — Naipe Foundry) + Chivo Mono (código, Omnibus-Type),
substituindo a proposta Fraunces/Hanken Grotesk/IBM Plex Mono e o símbolo de
anéis deslocados. Aplicado em tokens, fonts.css, assets/brand, favicon,
site de docs e READMEs.
