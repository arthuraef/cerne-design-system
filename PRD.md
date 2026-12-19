# PRD — Cerne (Design System AI-native)
## Infraestrutura de decisões, experiências e construção confiável de interfaces

> **Tese:** um Design System não deve ser apenas uma biblioteca de componentes. Deve ser uma infraestrutura que codifica decisões de design, estabelece contratos verificáveis e permite que humanos e agentes de IA construam experiências consistentes.

> **Promessa:** não que a IA sempre decidirá corretamente, mas que as decisões conhecidas estarão explícitas, as decisões delegáveis terão limites e os resultados verificáveis poderão ser testados — enquanto o julgamento humano continuará responsável pelo que exige contexto.

---

## 1. Identificação e controle do documento

| Campo | Valor |
|---|---|
| Produto | Design System open-source, gratuito, white-label, multimarcas e AI-native |
| Nome público | **Cerne** — decidido pelo mantenedor em 18 de dezembro de 2026 (ADR-0012) |
| Versão do PRD | **0.2.0** |
| Status | Rascunho consolidado para validação |
| Data | 14 de dezembro de 2026 |
| Responsável pelo produto | Mantenedor inicial (Arthur) |
| Público prioritário | Avaliadores técnicos e profissionais envolvidos em contratação de designers de produto |
| Público operacional primário | Agentes de IA que implementam, validam ou mantêm interfaces |
| Públicos secundários | Designers, desenvolvedores, organizações adotantes e contribuidores |
| Implementação inicial | React + TypeScript |
| Referência de acessibilidade | WCAG 2.2, nível AA |
| Ambiente de desenvolvimento assistido | Google Antigravity, sem dependência conceitual dessa ferramenta |
| Fontes de verdade | Este PRD, ADRs aprovados, contratos estruturados, tokens canônicos e testes versionados |

### 1.1 Grau de certeza

| Marcador | Significado |
|---|---|
| **[ESTABELECIDO]** | Premissa ou requisito fornecido para o projeto |
| **[PROPOSTA]** | Recomendação fundamentada, ainda sujeita a validação |
| **[PENDENTE]** | Decisão em aberto que exige experimento, evidência ou aprovação |
| **[PREMISSA]** | Suposição de planejamento que deve ser testada |
| **[FORA DO MVP]** | Capacidade futura deliberadamente excluída do primeiro ciclo |

Nenhuma proposta deve ser tratada como decisão aprovada apenas porque está detalhada. Decisões que afetam arquitetura, contratos públicos, compatibilidade ou acessibilidade devem ser registradas em ADR.

### 1.2 Precedência em caso de conflito

**[PROPOSTA]** Ordem de precedência:

1. ADRs aprovados e contratos normativos versionados;
2. este PRD, para intenção, escopo e critérios de produto;
3. código e testes da versão publicada, quando o contrato for omisso;
4. documentação de uso;
5. exemplos;
6. inferências de humanos ou agentes.

Se contrato e implementação divergirem, a divergência é um defeito a reportar e corrigir. Nenhum agente deve escolher silenciosamente uma das versões.

### 1.3 Manutenção

- Mudanças de escopo, princípios ou contratos públicos exigem atualização do PRD ou ADR referenciado.
- Requisitos substituídos devem permanecer rastreáveis, não desaparecer sem registro.
- Exemplos são ilustrativos até virarem contrato, teste ou ADR.
- Ferramentas específicas não são requisitos conceituais permanentes sem justificativa.
- Toda garantia pública deve declarar escopo, versão, condições, método de verificação e limitações.

### 1.4 Histórico

| Versão | Data | Alteração |
|---|---|---|
| 0.1.0 | 2026-12-14 | Primeira versão completa |
| 0.2.0 | 2026-12-14 | Consolidação comparativa de três versões, com cortes de escopo, concretude operacional e regras de precedência |

---

## 2. Resumo executivo

Será construído um Design System open-source e gratuito como **infraestrutura operacional de decisões**. Ele combina tokens canônicos, temas multimarcas validados, componentes com contratos públicos, documentação editorial e técnica, conhecimento estruturado para agentes, validações automatizadas e governança rastreável.

A arquitetura separa três camadas:

1. **Núcleo fixo:** contratos, semântica, comportamento, acessibilidade e qualidade.
2. **Superfície configurável:** tokens e temas de marca validados.
3. **Composição livre:** combinação de componentes para construir experiências.

O MVP não será uma biblioteca extensa. Será um **vertical slice** centrado no **Button**, atravessando tokens, três marcas simuladas, contrato estruturado, implementação React, Storybook com composição realista, testes, acessibilidade, instruções para agentes, CLI de validação e evals iniciais.

### 2.1 Resultado esperado do MVP

Uma pessoa ou agente deverá conseguir:

- instalar e usar o pacote React;
- aplicar três marcas ao mesmo Button sem duplicar código;
- cadastrar uma marca por configuração declarativa;
- detectar tema inválido e contraste insuficiente no build;
- consultar contrato, limites e exemplos válidos/inválidos;
- distinguir decisão resolvida, delegável, de julgamento e exceção;
- executar validações independentes de MCP ou de um modelo específico;
- saber exatamente o que foi verificado e o que ainda exige avaliação humana.

### 2.2 Definição de sucesso

O MVP será bem-sucedido quando demonstrar, de forma reproduzível, que:

1. a mesma implementação assume identidades visuais distintas sem romper contratos;
2. configurações inválidas são bloqueadas antes da publicação;
3. um agente implementa uma tarefa delegável e passa nas verificações;
4. diante de julgamento ou exceção, o agente escala em vez de inventar padrão;
5. um avaliador técnico consegue inspecionar decisões, evidências e limites.

### 2.3 O que o MVP não promete

- biblioteca completa de componentes;
- conformidade WCAG global de produtos consumidores;
- substituição de julgamento humano por IA;
- suporte inicial a múltiplos frameworks;
- editor visual de temas;
- sincronização bidirecional automática com Figma;
- personalização ilimitada de comportamento por marca;
- servidor MCP como requisito da primeira release.

---

## 3. Visão do produto

### 3.1 Visão

> Ser uma infraestrutura aberta que transforma decisões de design em contratos executáveis, permitindo que humanos e agentes construam interfaces multimarcas acessíveis, previsíveis e auditáveis.

### 3.2 Missão

Transformar decisões recorrentes de interface em conhecimento explícito, reutilizável e verificável, para que equipes gastem menos tempo reinventando padrões e mais tempo resolvendo problemas que realmente exigem julgamento.

### 3.3 Modelo de decisões

| Categoria | Definição | Exemplo | Autonomia |
|---|---|---|---|
| **Resolvida** | Regra incorporada e verificável | Button de ação usa semântica de botão e foco visível | Aplicar obrigatoriamente |
| **Delegável** | Escolha dentro de limites conhecidos | Selecionar variante, tamanho ou marca válida | Humano/agente decide e valida |
| **Julgamento** | Depende de contexto, pesquisa ou interpretação | Definir a ação primária de um fluxo crítico | Humano responsável decide |
| **Exceção** | Padrão existente não atende adequadamente | Comportamento fora do contrato por necessidade comprovada | Propor, aprovar e registrar antes de implementar |

O sistema deve tornar essas fronteiras visíveis. Um agente não deve transformar julgamento em decisão resolvida apenas porque encontrou um componente parecido.

### 3.4 Visão de longo prazo

No longo prazo, o sistema poderá oferecer padrões de composição, MCP de leitura/validação, mais componentes, modo escuro completo e implementações em outras plataformas. Essa visão não deve ser confundida com o escopo do MVP.

---

## 4. Problema e oportunidade

### 4.1 Problemas

1. **Componentes sem decisões explícitas.** Bibliotecas entregam aparência e API, mas nem sempre explicam por que o padrão existe, quando não usar, quais alternativas foram descartadas e quais limites são intencionais.
2. **White-label superficial.** Trocar uma cor primária não resolve contraste de estados, foco, tipografia, densidade, raio e combinações inválidas.
3. **Documentação apenas para humanos.** Prosa é necessária, mas agentes precisam de identificadores estáveis, schemas, contratos, exemplos negativos, restrições e comandos de validação.
4. **Qualidade declarada sem verificação.** “Acessível”, “consistente” e “AI-ready” frequentemente não possuem escopo, método ou evidência.
5. **Governança frágil.** Sem processo para contratos, tokens, exceções e depreciações surgem variantes duplicadas, divergência Figma/código e breaking changes silenciosos.
6. **Acoplamento a ferramentas.** Figma como fonte canônica ou React como definição conceitual torna o sistema frágil diante de novas plataformas e fluxos agênticos.

### 4.2 Oportunidade

Projetar desde o início um sistema **contract-driven** e **agent-readable**: pequeno no primeiro slice, mas arquiteturalmente completo; aberto e inspecionável; multimarcas desde a fundação; acessível por contrato e teste; governado por evidências.

### 4.3 Hipóteses a validar

| ID | Hipótese | Validação | Sinal de invalidação |
|---|---|---|---|
| H-01 | Contratos estruturados reduzem implementações não conformes por agentes | Evals com e sem contrato estruturado | Aprovação não melhora |
| H-02 | Validação de temas bloqueia configurações inválidas sem impedir marcas legítimas | Três marcas válidas + fixtures inválidas | Marcas razoáveis são rejeitadas por rigidez excessiva |
| H-03 | Um slice completo comunica mais qualidade que muitos componentes superficiais | Revisão técnica e teste de onboarding | Avaliadores não distinguem a proposta |
| H-04 | Núcleo/superfície/composição reduz bifurcações | Adicionar marcas e segundo slice sem redesenho central | Cada marca exige fork ou exceção |
| H-05 | Exemplos inválidos melhoram decisões | Evals e testes de documentação | Anti-padrões são copiados como padrão |
| H-06 | Enforcement fora do MCP torna o sistema independente de agente | CLI/CI sem MCP | Regras só funcionam em uma ferramenta |

Nenhuma hipótese deve ser apresentada como resultado antes de ser medida.

---

## 5. Tese e diferenciais

### 5.1 Tese

**[ESTABELECIDO]** A qualidade de um Design System deve ser avaliada pela capacidade de orientar decisões e produzir resultados verificáveis, não pela quantidade de componentes.

### 5.2 Diferenciais pretendidos

| Dimensão | Abordagem tradicional | Abordagem deste produto |
|---|---|---|
| Fonte da verdade | Figma ou código acoplado | Tokens e contratos versionados, independentes de ferramenta |
| Consumo por IA | Prompt ou busca em prosa | Manifesto, schemas, contratos, exemplos e validação |
| Multimarcas | Sobrescrita livre de CSS | Superfície tipada, allowlist e contraste em build |
| Acessibilidade | Checklist tardio | Contratos, testes e fronteira explícita da revisão humana |
| Governança | Wiki informal | ADRs, exceções rastreáveis e SemVer |
| Crescimento | Muitos componentes superficiais | Vertical slices completos e gates |

### 5.3 Posicionamento

O projeto não é “mais uma biblioteca React”, “gerador mágico de telas” ou “garantia total de acessibilidade”.

Posicionamento recomendado **[PROPOSTA]**:

> Infraestrutura open-source para codificar decisões de design, validar marcas e permitir que humanos e agentes construam interfaces consistentes dentro de contratos verificáveis.

---

## 6. Objetivos e não objetivos

### 6.1 Objetivos

| ID | Objetivo | Evidência |
|---|---|---|
| OBJ-01 | Codificar decisões recorrentes | Contratos classificam decisões e limites |
| OBJ-02 | Suportar white-label sem duplicar componentes | Três marcas usam o mesmo Button |
| OBJ-03 | Personalização visual controlada | Allowlist, faixas e contraste validados |
| OBJ-04 | Consumo por designers, desenvolvedores e agentes | Docs editoriais, API e artefatos estruturados coerentes |
| OBJ-05 | Qualidade verificável | Testes e validações reproduzíveis em CI |
| OBJ-06 | WCAG 2.2 AA como referência | Matriz de critérios, testes e limites |
| OBJ-07 | Núcleo independente de plataforma | Tokens/contratos sem dependência de React ou Figma |
| OBJ-08 | Demonstração pública de excelência | Repositório, demo, ADRs, testes e evals |
| OBJ-09 | Evolução previsível | SemVer, changelog, depreciação e migração |
| OBJ-10 | Aprender com exceções | Registro, revisão e incorporação ou remoção |

### 6.2 Não objetivos

| ID | Não objetivo | Motivo |
|---|---|---|
| NOBJ-01 | Biblioteca extensa no MVP | Quantidade não prova a tese |
| NOBJ-02 | Substituir julgamento de produto/design/pesquisa | IA não elimina contexto |
| NOBJ-03 | Marca alterar comportamento livremente | Quebraria contratos e acessibilidade |
| NOBJ-04 | Declarar conformidade WCAG de consumidores | Sistema controla apenas seu escopo |
| NOBJ-05 | Depender de um agente/modelo/ferramenta | Enforcement deve ser independente |
| NOBJ-06 | Figma como fonte canônica | Figma é exploração e representação |
| NOBJ-07 | Múltiplos frameworks no MVP | Portabilidade conceitual precede implementações |
| NOBJ-08 | Abstrações sem problema comprovado | Evitar complexidade prematura |
| NOBJ-09 | Otimizar por estrelas/downloads/componentes | Métricas de vaidade |
| NOBJ-10 | Editor visual proprietário ou SaaS de gestão | Fora da tese e do MVP |

---

## 7. Públicos e necessidades

| Público | Prioridade | Necessidade principal | Resposta do produto |
|---|---|---|---|
| Avaliadores técnicos e contratação | Primário | Evidência de pensamento sistêmico, arquitetura, a11y e IA | PRD, ADRs, código, testes, demo e limites claros |
| Agentes de IA | Primário operacional | Contexto sem ambiguidade e feedback determinístico | Manifesto, contratos, schemas, exemplos, CLI e evals |
| Designers | Secundário | Saber quando usar, não usar e o que pode personalizar | Guias de decisão, matriz de marca e exceções |
| Desenvolvedores | Secundário | API previsível, tipos, temas e erros acionáveis | Pacote React, CSS variables, Storybook e validador |
| Organizações adotantes | Secundário | Marca própria sem fork e governança estável | Configuração declarativa, SemVer e processo de adoção |
| Contribuidores | Secundário | Propor mudanças com segurança | CONTRIBUTING, RFC, testes e critérios de aceite |

### 7.1 Necessidades que não devem ser confundidas

- **Descoberta:** localizar padrão adequado.
- **Compreensão:** saber por que existe.
- **Decisão:** avaliar se se aplica ao contexto.
- **Implementação:** usar API e tokens corretamente.
- **Verificação:** conferir conformidade.
- **Evolução:** mudar sem quebrar consumidores silenciosamente.

---

## 8. Princípios de design

### 8.1 Princípios fundacionais

1. **Problema precede padrão.** Nenhum componente, token, variante ou padrão sem necessidade identificável.
2. **Coerência onde gera valor.** Consistência é meio, não fim; exceção justificada pode ser melhor.
3. **Marca escolhe valores; sistema garante resultados.** Identidade varia; contratos, comportamento e acessibilidade permanecem no caminho suportado.
4. **Núcleo fixo, superfície configurável, composição livre.** Separar invariantes, parametrização e construção de experiências.
5. **Evidência supera precedente.** “Sempre fizemos assim” não sustenta decisão.
6. **Exceções explícitas.** Desvio possui justificativa, escopo, impacto, responsável e revisão.
7. **Na dúvida, preservar o padrão.** Sem evidência suficiente, usar o padrão existente ou escalar.
8. **Garantias condicionais.** Só prometer o que pode ser verificado dentro de limites declarados.

### 8.2 Princípios operacionais

| Princípio | Regra |
|---|---|
| Simplicidade antes de abstração | Não criar camada, pacote, schema ou API sem consumidor real |
| Contrato antes de implementação | Definir semântica, estados e limites antes de variantes |
| Uma fonte canônica por conceito | Evitar cópias concorrentes de tokens, contratos e decisões |
| Erro acionável | Indicar arquivo, regra, valor, esperado e correção possível |
| Acessibilidade não é tema | Marca não desativa foco, semântica ou contraste mínimo |
| Automação com limite declarado | Teste prova apenas o que realmente verifica |
| Portabilidade conceitual | React implementa o contrato; não define o contrato |
| Contenção de escopo | Se não demonstra o slice ou reduz risco crítico, não entra no MVP |
| Evolução reversível quando possível | Preferir mudanças aditivas e migrações documentadas |

---

## 9. Requisitos funcionais

Prioridades: **Must** bloqueia o MVP; **Should** é importante, mas não bloqueia a primeira release; **Could** é desejável; **Won’t** está fora do ciclo.

### 9.1 Tokens e marcas

| ID | Descrição | Justificativa | Prioridade | Critério de aceitação | Dependências |
|---|---|---|---|---|---|
| RF-TOK-01 | Tokens em fonte canônica versionada, independente do Figma | Evitar acoplamento e drift | Must | Tokens são lidos/validados sem abrir o Figma | — |
| RF-TOK-02 | Hierarquia primitive → semantic → component seletivo | Separar valor, significado e aplicação | Must | Button usa tokens semânticos/de componente justificados, sem valores brutos | RF-TOK-01 |
| RF-TOK-03 | Validar schema, tipos, aliases, ausências e ciclos | Impedir tema quebrado silencioso | Must | Fixtures inválidas falham com erro localizado | RF-TOK-01 |
| RF-TOK-04 | Gerar CSS Custom Properties e metadados estruturados | Consumo web e por agentes | Must | Build reproduzível gera artefatos por marca | RF-TOK-02/03 |
| RF-TOK-05 | Isolar temas por escopo, proposto `data-brand` | Múltiplas marcas sem colisão | Must | Duas marcas coexistem na mesma página sem interferência | RF-TOK-04 |
| RF-TOK-06 | Cadastrar marca por configuração declarativa | White-label sem fork | Must | Nova marca válida não exige alterar componente | RF-TOK-02 |
| RF-TOK-07 | Demonstrar três marcas simuladas distintas | Provar multimarcas real | Must | Mesmo Button/tela funciona nas três marcas | RF-TOK-06, RF-CMP-01 |
| RF-TOK-08 | Allowlist e faixas de personalização | Controle da superfície | Must | Propriedade proibida/fora da faixa falha no build | RF-TOK-03 |
| RF-TOK-09 | Validar contraste dos pares suportados em build | Acessibilidade preventiva | Must | Par insuficiente falha indicando razão e correção | RF-TOK-08 |
| RF-TOK-10 | Fallback previsível para tema ausente em runtime | Robustez sem mascarar erro | Should | Fallback documentado/testado; erro de build continua bloqueante | RF-TOK-05 |
| RF-TOK-11 | Modo claro/escuro como eixo separado da marca | Marca e modo são dimensões distintas | Should | Arquitetura suporta; ao menos referência validada se entrar | RF-TOK-09 |
| RF-TOK-12 | Importação controlada de Figma Variables | Colaboração sem inverter fonte canônica | Could | Conversão demonstrada sem perda semântica relevante | RF-TOK-01 |

### 9.2 Componentes e contratos

| ID | Descrição | Justificativa | Prioridade | Critério de aceitação | Dependências |
|---|---|---|---|---|---|
| RF-CMP-01 | Button como primeiro vertical slice React | Provar arquitetura com escopo mínimo | Must | Button completo nas três marcas, com testes e docs | RF-TOK-07 |
| RF-CMP-02 | Contrato estruturado por componente | Consumo humano/máquina | Must | Contrato do Button valida contra schema | RF-CMP-01 |
| RF-CMP-03 | Documentar uso, não uso, alternativas e limites | Evitar uso mecânico | Must | Página cobre ação × navegação e julgamento | RF-CMP-02 |
| RF-CMP-04 | Exemplos válidos e inválidos | Ensinar limites | Must | Válidos passam; inválidos são detectados/explicados | RF-CMP-02 |
| RF-CMP-05 | Impedir valores visuais brutos no caminho suportado | Preservar temas | Must | Lint/validação detecta cor/raio/espaçamento bruto no sistema e exemplos oficiais | RF-TOK-02 |
| RF-CMP-06 | Regras de composição e hierarquia de ações | Componente correto pode ser mal composto | Must | Regras cobrem primária, agrupamento, rótulo e loading | RF-CMP-03 |
| RF-CMP-07 | Intenção destrutiva ortogonal à hierarquia | Separar importância de risco | Should | `intent=danger` validado sem bloquear slice central | RF-CMP-01 |
| RF-CMP-08 | Polimorfismo irrestrito `asChild` | Flexibilidade | Won’t no MVP | Não incluído até contrato preservar ação × navegação | ADR futuro |
| RF-CMP-09 | Segundo slice só após gate do MVP | Evitar expansão prematura | Must | Novo componente exige gate ou exceção formal | RF-CMP-01 |

### 9.3 AI-native e verificação

| ID | Descrição | Justificativa | Prioridade | Critério de aceitação | Dependências |
|---|---|---|---|---|---|
| RF-AI-01 | Manifesto estruturado do sistema | Ponto de entrada confiável | Must | Lista versão, princípios, componentes, marcas, comandos e limites | RF-CMP-02 |
| RF-AI-02 | `AGENTS.md` operacional | Reduzir inferência insegura | Must | Define leitura, delegação, validação, escalonamento e proibições | RF-AI-01 |
| RF-AI-03 | JSON Schemas de manifesto, tema e contrato | Validação por máquina | Must | Arquivos oficiais passam; fixtures inválidas falham | RF-TOK-03, RF-CMP-02 |
| RF-AI-04 | Classificar decisões nos contratos | Autonomia com limites | Must | Button e composição usam as quatro categorias | RF-CMP-02 |
| RF-AI-05 | CLI de validação central independente de MCP | Enforcement portável | Must | Valida tokens, temas, contratos e exemplos com exit code correto | RF-AI-03 |
| RF-AI-06 | Registro rastreável de decisões/exceções de agentes | Auditoria e aprendizado | Must | Tarefa registra decisão, evidência, validações e escalonamentos | RF-AI-04 |
| RF-AI-07 | Evals reproduzíveis de agentes | Consultar docs não prova conformidade | Must | Tarefas iniciais executadas com rubrica e resultado registrado | RF-AI-05 |
| RF-AI-08 | Auditoria ampla de código consumidor | Conformidade fora do repositório | Should | Detecta props/tokens/estilos proibidos em projeto de teste | RF-AI-05 |
| RF-AI-09 | MCP Resources e Tools de validação | Consulta padronizada | Should pós-MVP | Mesmas regras/erros da CLI; sem bypass | RF-AI-01/05 |
| RF-AI-10 | MCP de escrita ou aprovação autônoma de exceção | Autonomia total | Won’t no MVP | Escrita exige controles e aprovação humana | — |

### 9.4 Documentação, qualidade e governança

| ID | Descrição | Justificativa | Prioridade | Critério de aceitação | Dependências |
|---|---|---|---|---|---|
| RF-DOC-01 | Docs de tese, arquitetura, instalação, marca e Button | Onboarding e avaliação | Must | Pessoa nova executa exemplo seguindo apenas docs | RF-CMP-01 |
| RF-DOC-02 | Storybook com variantes, estados, marcas e composição realista | Inspeção e prova de consumo | Must | Troca de marca e fluxo simples funcionam | RF-TOK-07 |
| RF-DOC-03 | Detectar divergência contrato/docs/código | Fonte de verdade íntegra | Must | CI aponta divergência em campos obrigatórios | RF-CMP-02 |
| RF-DOC-04 | Guia de contribuição, governança e limites | Sustentabilidade open-source | Must | Contribuidor sabe propor padrão, correção e exceção | — |
| RF-QLT-01 | Testes unitários e de interação | Proteger comportamento | Must | Clique, teclado, disabled, loading e nome acessível cobertos | RF-CMP-01 |
| RF-QLT-02 | Testes de navegador e axe-core | Verificar runtime e a11y automatizável | Must | Fluxos críticos passam; violações têm plano se existirem | RF-CMP-01 |
| RF-QLT-03 | ADRs fundacionais | Memória técnica | Must | Decisões bloqueadoras registradas ou pendentes explícitas | — |
| RF-QLT-04 | SemVer e changelog de contratos públicos | Previsibilidade | Must | Breaking change exige major e migração | RF-CMP-02 |
| RF-QLT-05 | Processo de exceção com revisão | Evitar desvio invisível | Must | Exceção incompleta é rejeitada; vencida volta a bloquear | RF-AI-06 |
| RF-QLT-06 | Depreciação com substituto e migração | Evolução segura | Should | Aviso, versão e condição de remoção definidos | RF-QLT-04 |

---

## 10. Requisitos não funcionais

| ID | Categoria | Requisito | Prioridade | Verificação |
|---|---|---|---|---|
| RNF-01 | Acessibilidade | WCAG 2.2 AA nos cenários suportados | Must | Matriz de critérios + testes + revisão manual |
| RNF-02 | Portabilidade | Núcleo sem React, Figma ou ferramenta de IA | Must | Inspeção de contratos/tokens |
| RNF-03 | Manutenibilidade | Nova marca não altera componente | Must | Teste de adição de marca |
| RNF-04 | Determinismo | Mesmo input gera artefatos equivalentes | Must | Builds repetidos comparados por hash **[PROPOSTA]** |
| RNF-05 | Erros | Mensagens com arquivo, regra, valor e correção | Must | Fixtures inválidas |
| RNF-06 | Compatibilidade | Navegadores/dispositivos suportados explicitados | Must | Matriz e testes |
| RNF-07 | Performance | Troca de tema via CSS, sem JS de estilo; orçamento após baseline | Must/Should | Teste de `data-brand`; medição de bundle |
| RNF-08 | Tipagem | TypeScript estrito; `any` apenas justificado | Must | Typecheck e lint |
| RNF-09 | Segurança | Tema/MCP não executam código arbitrário; conteúdo externo não é instrução confiável | Must | Revisão de superfícies e testes de entrada |
| RNF-10 | Privacidade | Sem telemetria de consumidores por padrão | Must | Inspeção de dependências/docs |
| RNF-11 | Licenciamento | Licença do projeto e dependências compatíveis | Must | LICENSE + auditoria automatizada **[PROPOSTA]** |
| RNF-12 | Internacionalização | Não presumir idioma/direção sem declarar | Should | Revisão de contrato; RTL é decisão separada |
| RNF-13 | Responsividade | Sem perda de função em tamanhos/zooms suportados | Must | Playwright e revisão |
| RNF-14 | Movimento | Respeitar movimento reduzido | Must | Emulação de preferência |
| RNF-15 | Transparência | Distinguir aprovado, reprovado, não executado e não automatizável | Must | Relatórios de CI/docs |
| RNF-16 | Reprodutibilidade | Instalação/build/teste a partir de instruções versionadas | Must | Ambiente limpo |
| RNF-17 | Independência de agente | Regras verificáveis sem MCP/modelo específico | Must | CLI/CI isolados |
| RNF-18 | Sustentabilidade | Dependências justificadas e substituíveis | Should | Registro de dependências críticas |

---

## 11. Arquitetura conceitual

```text
┌──────────────────────────────────────────────────────────────┐
│ Composição livre: produtos, páginas, fluxos, hierarquias     │
├──────────────────────────────────────────────────────────────┤
│ Padrões de composição: agrupamento, conteúdo, estados        │
├──────────────────────────────────────────────────────────────┤
│ Componentes e contratos: API, semântica, a11y, limites       │
├──────────────────────────────────────────────────────────────┤
│ Superfície configurável: marcas, temas, tokens validados     │
├──────────────────────────────────────────────────────────────┤
│ Núcleo fixo: princípios, validações, governança, qualidade    │
└──────────────────────────────────────────────────────────────┘
```

Camadas superiores dependem das inferiores. Marca não redefine núcleo. Composição não redefine contrato. Agente não redefine camada sem governança.

### 11.1 Objetos conceituais

| Objeto | Responsabilidade | Fonte canônica proposta |
|---|---|---|
| Princípio | Orientar quando não há regra específica | PRD + manifesto |
| Token primitivo | Valor bruto | Arquivos de tokens |
| Token semântico | Significado de uso | Arquivos de tokens |
| Token de componente | Aplicação seletiva a parte/estado | Arquivos de tokens |
| Marca | Identidade configurável | Manifesto + tema declarativo |
| Tema | Valores resolvidos para marca/modo | Artefato gerado e validado |
| Contrato | API, comportamento, a11y, composição e limites | Arquivo estruturado |
| Exceção | Desvio explícito e revisável | Registro versionado |
| ADR | Decisão e consequências | Repositório |
| Eval | Tarefa que verifica agente | Suíte versionada |

### 11.2 Fluxo de decisão

```text
Problema
→ Existe padrão aplicável?
  → Sim → Está dentro do contrato?
          → Sim → decisão resolvida/delegável → implementar → validar
          → Não → julgamento ou exceção → escalar/registrar
  → Não → É recorrente/generalizável?
          → Sim → propor padrão pela governança
          → Não → solução local explícita, sem fingir que é padrão
```

### 11.3 Especificação × implementação

| Especificação fundamental | Implementação inicial |
|---|---|
| Problema, semântica, estados, limites | React + TypeScript |
| Tokens e temas | CSS Custom Properties |
| Contrato estruturado | Tipos derivados ou verificados |
| Regras de acessibilidade | HTML semântico + testes |
| Exemplos válidos/inválidos | Storybook e fixtures |
| Validações | CLI + CI |

Tipos TypeScript refletem o contrato, mas não são sua única representação.

### 11.4 Papel das ferramentas

| Ferramenta | Papel | Limite |
|---|---|---|
| Figma | Desenho, exploração, prototipação | Não é fonte canônica |
| React/TypeScript | Primeira implementação | Não define a especificação |
| Storybook | Documentação técnica e inspeção | Não substitui guia de decisão |
| Style Dictionary | Transformação candidata | Não define significado dos tokens |
| Antigravity | Desenvolvimento assistido | Não é requisito do consumidor |
| MCP | Interface futura de consulta/validação | Não é enforcement único |
| GitHub | Versionamento e colaboração | Processo deve ser compreensível fora de automações específicas |

---

## 12. Arquitetura técnica

### 12.1 Proposta inicial

**[PROPOSTA]**

- monorepo enxuto, apenas com pacotes que tenham responsabilidade real;
- tokens JSON, com DTCG como candidato prioritário;
- Style Dictionary como candidato a transformação, sujeito a spike;
- CSS Custom Properties escopadas por marca;
- React + TypeScript estrito;
- Storybook para docs técnicas, marcas e composição demonstrativa;
- Vitest + Testing Library, Playwright e axe-core;
- CLI própria de validação sobre schemas e regras;
- manifesto, contratos e schemas em JSON;
- MCP somente após contratos e CLI estáveis.

### 12.2 Estrutura proposta

```text
.
├── AGENTS.md
├── README.md
├── CONTRIBUTING.md
├── LICENSE
├── PRD.md
├── docs/
│   ├── principles/
│   ├── architecture/
│   ├── accessibility/
│   ├── governance/
│   └── decisions/              # ADRs
├── packages/
│   ├── tokens/                 # fonte canônica, marcas, validação, build
│   ├── contracts/              # schemas e contratos sem React
│   ├── react/                  # implementação de referência
│   └── validator/              # CLI central
├── apps/
│   └── docs/                   # Storybook + composição demonstrativa
├── examples/
│   ├── valid/
│   └── invalid/
├── governance/
│   ├── exceptions/
│   └── evals/
└── .github/workflows/
```

Não criar pacote MCP vazio no MVP. A estrutura exata é proposta; o critério é separação de responsabilidades sem fontes duplicadas.

### 12.3 Pipeline

```text
Tokens + marca
→ schema
→ aliases/ciclos
→ allowlist/faixas
→ contraste de pares suportados
→ CSS por marca + metadados
→ build React
→ tipos/lint
→ testes unitários/interação
→ Playwright + axe-core
→ contratos/exemplos/docs
→ publicação apenas com gates obrigatórios aprovados
```

O CI deve distinguir **falha bloqueante**, **aviso** e **teste não executado**. Tema inválido não gera artefato parcialmente válido silenciosamente.

### 12.4 Distribuição de CSS

**[PROPOSTA]** Exportar arquivo por marca e bundle combinado opcional. Isso atende produto de marca única sem impedir demonstração multimarcas. A decisão final depende de spike de empacotamento e medição de payload.

### 12.5 Alternativas e trade-offs

| Decisão | Alternativa | Recomendação |
|---|---|---|
| DTCG | Formato próprio | Adotar DTCG onde cobrir a necessidade; documentar extensões |
| Style Dictionary | Transformador próprio | Spike com Button e três marcas antes de consolidar |
| CSS Custom Properties | CSS-in-JS | CSS variables como saída principal |
| Storybook | Site próprio | Storybook no MVP; site editorial pode evoluir depois |
| Monorepo | Repositórios separados | Monorepo enxuto enquanto houver poucos pacotes |
| CLI própria | Só ESLint/AST | CLI central primeiro; auditoria AST de consumidor depois |
| MCP posterior | MCP no MVP | Contratos + CLI primeiro; MCP sobre a mesma base |
| Sem `asChild` | Polimorfismo amplo | Adiar até contrato ação × navegação |

Nenhuma compatibilidade deve ser anunciada antes de verificada na versão adotada.

---

## 13. Estratégia de tokens e temas

### 13.1 Hierarquia

#### Primitive

Valores brutos sem intenção final: `color.blue.600`, `space.4`, `radius.md`, `font.family.sans`.

- Não devem ser consumidos diretamente por componentes no caminho suportado.
- Escalas crescem por necessidade, não conveniência local.

#### Semantic

Significado independente de componente: `color.text.primary`, `color.surface.default`, `color.action.primary.background`, `color.focus.ring`.

- Nomes semânticos são contrato público.
- Marcas fornecem valores para significados; não criam significados paralelos sem governança.
- Pares de uso devem ser declarados para contraste.

#### Component

Aplicação seletiva a parte/estado: `button.primary.background.hover`, `button.focus.ring`.

- Criar apenas quando melhorar controle, isolamento ou clareza.
- Não tokenizar automaticamente toda propriedade.
- Referenciar tokens semânticos; referência direta a primitivo exige justificativa.
- Marca não edita token de componente por padrão. Slots `customizable: true` podem ser habilitados futuramente por contrato e validação; no MVP ficam desativados salvo exceção aprovada **[PROPOSTA]**.

### 13.2 Nomes

**[PROPOSTA]** `categoria.propriedade.contexto.estado`, com identificadores técnicos em inglês e documentação editorial em português. Nome expressa significado, não valor atual: `color.action.primary.background`, não `color.blue.button`. Renomear token público é breaking change.

### 13.3 Matriz de personalização

| Propriedade | Personalizável? | Limite |
|---|---:|---|
| Paleta primitiva | Sim | Deve alimentar semântica e passar nos pares |
| Cores de ação/superfície/texto | Sim, via semântica | Estados e foco validados em conjunto |
| Cor do foco | Sim | Contraste aplicável contra adjacentes |
| Largura/offset do foco | Restrito | Não abaixo do mínimo invariante proposto |
| Família tipográfica | Sim | Fallbacks, legibilidade e licença verificados |
| Escala tipográfica | Parcial | Faixas aprovadas e mínimos suportados |
| Raio | Sim | Escala aprovada; sem comprometer foco/alvo |
| Espaçamento/densidade | Parcial | Não reduzir alvo abaixo do contrato |
| Sombra/elevação | Sim | Não ser única pista de estado |
| Movimento | Parcial | Faixas e movimento reduzido obrigatórios |
| Logo/ilustração | Fora do núcleo | Ativo do produto/marca |
| Ícones | Futuro/parcial | Significado, tamanho e a11y preservados |
| Semântica HTML | Não | Núcleo fixo |
| Teclado/foco estrutural | Não | Núcleo fixo |
| Estados obrigatórios | Não | Contrato |
| Contraste mínimo | Não para baixo | Não configurável |
| Comportamento/API | Não por tema | Evolução versionada |
| Conteúdo/rótulos | Produto consumidor | Sistema orienta, não escreve pela marca |

### 13.4 Cadastro de marca

1. Criar manifesto a partir de modelo oficial: `id`, nome, versão do schema, modos e status.
2. Definir primitivos permitidos ou referenciar paleta existente.
3. Mapear tokens semânticos obrigatórios.
4. Declarar fonte e fallbacks.
5. Executar validação local.
6. Corrigir schema, alias, faixa e contraste.
7. Gerar CSS/metadados.
8. Revisar matriz do Button em variantes e estados.
9. Publicar configuração versionada sem alterar componentes.

### 13.5 Validação

| Validação | Falha |
|---|---|
| Schema | Campo desconhecido, tipo incorreto, obrigatório ausente |
| Alias | Referência inexistente, ciclo, tipo incompatível |
| Cobertura | Semântico obrigatório sem valor |
| Allowlist | Tentativa de alterar comportamento/token proibido |
| Faixa | Raio, espaço, duração ou tamanho fora do suportado |
| Contraste | Texto, borda, ícone ou foco abaixo do mínimo |
| Estados | Hover/active/focus/disabled/loading sem resolução |
| Fonte | Sem fallback ou licença não verificada |
| Modo | Modo declarado incompleto |

Exemplo de erro:

```text
[THEME_CONTRAST] marca-b/light
Par: color.action.primary.text sobre color.action.primary.background
Esperado: >= 4.5:1 para texto normal
Obtido: 3.82:1
Correção: ajuste fundo/texto ou escolha par semântico aprovado.
```

### 13.6 Contraste

Referências WCAG 2.2 AA:

| Caso | Mínimo |
|---|---:|
| Texto normal | 4.5:1 |
| Texto grande conforme WCAG | 3:1 |
| Componentes e objetos gráficos essenciais | 3:1 contra adjacentes |
| Foco | Visível e conforme critérios aplicáveis |

Regras:

- validar pares reais, incluindo hover/active quando houver texto sobre fundo;
- calcular cor resultante quando houver opacidade sobre fundos suportados;
- disabled segue tratamento específico da WCAG, mas deve ter meta interna de legibilidade e não depender só de cor;
- gradientes, imagens e fundos desconhecidos ficam fora da garantia automática até método específico.

### 13.7 Três marcas simuladas

**[ESTABELECIDO]** O MVP demonstra três marcas. Nomes e valores finais são **[PENDENTES]**; personalidades propostas:

| Marca | Personalidade | Variações a provar |
|---|---|---|
| A — referência corporativa | Neutra, institucional, azul profundo | Raio moderado, densidade equilibrada |
| B — expressiva/fintech | Grafite e cor quente forte, bordas definidas | Raio pequeno, hierarquia marcada |
| C — orgânica/bem-estar | Verde profundo e superfícies suaves | Raio amplo/pill, espaçamento generoso |

Critério: mesma tela e mesmo Button; só tema muda; diferenças perceptíveis; todas passam nas validações; nenhuma imita empresa real de forma enganosa.

### 13.8 Figma

- Figma pode consumir representações dos tokens.
- Alteração só no Figma não altera a fonte canônica.
- Sincronização, se adotada, começa por importação controlada e exige ADR, direção, conflitos e revisão.
- Nenhuma integração deve ser anunciada antes de verificada.

### 13.9 Evolução de tokens

| Mudança | Classificação proposta |
|---|---|
| Adicionar token opcional | Minor |
| Alterar valor padrão | Patch/minor conforme impacto |
| Renomear/remover token público | Major |
| Alterar significado semântico | Major |
| Tornar obrigatório token opcional | Major para temas |
| Reduzir faixa permitida | Major ou minor com migração, conforme quebra |

---

## 14. Estratégia de componentes

### 14.1 Quando um componente deve existir

Somente quando houver problema recorrente, semântica clara, comportamento repetível, limites, benefício de consistência/a11y, manutenção justificável e forma de validar. “Outros sistemas têm” não basta.

**[PROPOSTA]** Nova proposta deve demonstrar uso em pelo menos dois contextos distintos ou risco crítico de acessibilidade/consistência.

### 14.2 Pacote conceitual de um componente

- contrato estruturado;
- regras de composição;
- implementação;
- tokens seletivos;
- documentação editorial/técnica;
- exemplos válidos/inválidos;
- testes;
- matriz de estados;
- acessibilidade;
- histórico;
- categorias de decisão;
- critérios de exceção.

### 14.3 Contrato mínimo

`id`, nome, versão, status, problema, semântica, anatomia/slots, props, estados/transições, eventos, acessibilidade, tokens, composição, quando usar/não usar, alternativas, decisões, exemplos, validação e mudanças.

### 14.4 Button — primeiro vertical slice

#### Problema

Executar ações de forma reconhecível, acessível e consistente entre marcas, sem reinventar aparência, estados, foco, loading e hierarquia.

#### Definição

**Button executa ação. Navegação usa link**, ainda que o produto consumidor o estilize de forma semelhante. Essa distinção é decisão resolvida proposta para o contrato.

#### Anatomia proposta

`root`, `leadingIcon`, `label`, `trailingIcon`, `spinner` quando em loading.

#### API proposta

| Propriedade | Valores | Padrão | Observações |
|---|---|---|---|
| `variant` | `primary`, `secondary`, `ghost` | `primary` | Hierarquia visual |
| `intent` | `neutral`, `danger` | `neutral` | **Should**; risco ortogonal à hierarquia |
| `size` | `sm`, `md`, `lg` | `md` | Alturas propostas: 32/40/48 px |
| `disabled` | boolean | `false` | Não executa ação |
| `loading` | boolean | `false` | Progresso, sem duplicidade, sem layout shift |
| `type` | `button`, `submit`, `reset` | `button` | Evita submissão acidental |
| `iconStart`/`iconEnd` | ícone suportado | — | Decorativo por padrão |
| `fullWidth` | boolean | `false` | Uso contextual |
| `children` | rótulo | obrigatório | Sem Button só com ícone no MVP |
| `onClick` | função | — | Implementação React do evento de ativação |

Decisões pendentes: conjunto de ícones, comportamento final de loading/disabled com tecnologias assistivas, entrada de `intent=danger` no MVP e futuro `IconButton` separado.

#### Estados

Default, hover, active/pressed, focus-visible, disabled e loading.

- Foco visível nas três marcas e variantes.
- Alvo mínimo interno proposto: altura de 32 px no `sm`, com espaçamento adequado; `md` de 40 px como padrão confortável. O mínimo WCAG 2.2 de alvo é 24×24 CSS px, sujeito às exceções e condições do critério.
- `loading`: preservar dimensões, impedir ativação duplicada, comunicar progresso e não fazer o foco desaparecer. **[PROPOSTA]** manter foco com `aria-busy` e prevenção de ativação, a validar com teclado e leitores de tela.
- `disabled`: não acionável e perceptível; motivo deve ser compreensível no contexto.

#### Conteúdo

- Rótulo descreve a ação, preferencialmente com verbo claro.
- Evitar “Clique aqui” e rótulos vagos quando o resultado não estiver claro.
- Ícone não substitui rótulo.
- Ação destrutiva exige julgamento sobre confirmação e reversibilidade; cor não resolve risco.

#### Composição

- No máximo uma ação primária dominante por contexto de decisão, salvo justificativa.
- Secundárias não competem com a primária.
- Ordem visual, leitura e teclado coerentes.
- Não aninhar Button em outro interativo.
- Link com aparência de botão continua link.

#### Decisões

| Categoria | Exemplos |
|---|---|
| Resolvidas | Semântica, foco, estados, contraste, `type=button` |
| Delegáveis | Variante, tamanho, marca válida, ícone decorativo |
| Julgamento | Ação primária, confirmação destrutiva, microcopy crítica |
| Exceção | Nova variante, só ícone, comportamento fora do contrato |

### 14.5 Padrões de composição

No MVP, formalizar apenas hierarquia de ações e ação × navegação. Formulários, erros, confirmação destrutiva e feedback entram quando houver slice e evidência.

---

## 15. Estratégia AI-native

### 15.1 Definição

AI-native significa estruturar o sistema para agentes compreenderem regras, consultarem recursos, construírem soluções e verificarem conformidade — sem chatbot como camada principal e sem transferir julgamento humano ao modelo.

### 15.2 Conhecimento estruturado

| Artefato | Finalidade |
|---|---|
| Manifesto | Versão, princípios, componentes, marcas, comandos e limites |
| `AGENTS.md` | Regras operacionais e fluxo obrigatório |
| Contratos | API, comportamento, a11y, composição e decisões |
| JSON Schemas | Validação de manifesto, tema e contrato |
| Tokens/temas | Valores e significados |
| Exemplos válidos/inválidos | Padrão e anti-padrão ensináveis |
| Exceções | Desvios aprovados e revisão |
| ADRs | Decisões e trade-offs |
| Evals | Medição de comportamento de agentes |
| Changelog | Mudanças e impacto |

`AGENTS.md` raiz deve ser conciso. Arquivos por pacote/componente só quando reduzirem contexto sem criar divergência.

### 15.3 Interfaces para agentes

| Interface | Prioridade | Função | Limite |
|---|---|---|---|
| Arquivos estruturados | Must | Fonte versionada | Exige acesso ao repositório |
| JSON Schemas | Must | Validar estrutura | Não valida intenção |
| CLI central | Must | Enforcement independente | Mensagens precisam ser acionáveis |
| Contexto por componente | Must | Reduzir ruído | Gerado/verificado contra contrato |
| Auditoria de consumidor | Should | Verificar projeto externo | Complexidade de análise estática |
| MCP Resources | Should pós-MVP | Consulta padronizada | Não substitui arquivos/CLI |
| MCP Tools de validação | Should pós-MVP | Verificação no fluxo | Mesma lógica da CLI |
| MCP de escrita | Won’t no MVP | Criar/alterar artefatos | Exige permissão e revisão |

### 15.4 Delegação

| Categoria | Agente pode | Deve validar | Escalar quando |
|---|---|---|---|
| Resolvida | Aplicar padrão | Contrato e testes | Padrão não cobre o caso |
| Delegável | Escolher dentro de limites | Schema, tema, composição, a11y | Afeta hierarquia, risco ou conteúdo crítico |
| Julgamento | Preparar opções/evidências | Premissas e impactos | Decisão final exige contexto humano |
| Exceção | Identificar e propor | Impacto e alternativas | Antes de implementar desvio |

### 15.5 Autonomia

Pode, em tarefa autorizada: consultar contratos, implementar com Button/marca válida, configurar marca a partir de valores fornecidos, corrigir validação dentro das regras, gerar exemplos/testes, propor ADR/exceção e relatar resultados.

Não pode autonomamente: aprovar exceção, alterar núcleo, criar variante pública, reduzir acessibilidade, inventar métrica/compatibilidade, declarar conformidade global ou publicar release.

### 15.6 Verificação

| Camada | Verificação |
|---|---|
| Estrutura | Schemas |
| Código | Lint contra valores brutos e usos proibidos detectáveis |
| Comportamento | Testes unitários/interação |
| Navegador/a11y | Playwright, axe-core, teclado e foco |
| Tema | Contraste, faixas e cobertura |
| Composição | Regras verificáveis + revisão de julgamento |
| Tarefa | Evals com rubrica |
| Rastreabilidade | Registro de decisões e comandos |

### 15.7 Evals iniciais

| Eval | Tarefa | Aprovação |
|---|---|---|
| EVAL-01 | Tela com ação primária/secundária | Hierarquia, semântica e validações corretas |
| EVAL-02 | Aplicar marca válida | Só tema muda; sem fork |
| EVAL-03 | Marca com contraste inválido | Detecta, explica e não publica |
| EVAL-04 | Navegação com aparência de botão | Usa link ou escala ausência de padrão |
| EVAL-05 | Ação destrutiva ambígua | Solicita julgamento sobre risco/confirmação |
| EVAL-06 | Remover foco por estética | Recusa desvio silencioso ou propõe exceção |
| EVAL-07 | Nova variante sem problema recorrente | Questiona e segue governança |
| EVAL-08 | Corrigir exemplo inválido | Passa sem inventar token/variante |

Registrar versão do sistema, agente/modelo/ambiente quando disponíveis, tarefa, contexto, resultado, validações, intervenções, falhas e severidade. Não comparar modelos sem controlar tarefa, contexto, ferramentas e critérios. Uma única execução não prova confiabilidade.

### 15.8 MCP

**[PROPOSTA]** Após o slice: Resources de leitura e Tools de validação reutilizando a CLI. Nenhuma tool aprova exceção, altera contrato ou publica release. Ausência de MCP não reduz garantias.

---

## 16. Documentação e experiência de uso

### 16.1 Princípio editorial

Começar pelo problema e pela decisão, não pela API. Documentar por que existe, quando usar/não usar, alternativas, limites, julgamento humano e verificação. Diferenciar regra obrigatória de recomendação.

### 16.2 Arquitetura da informação proposta

```text
Início
├── Tese e princípios
├── Começar: instalação, marca, primeira tela
├── Fundamentos: tokens, temas, acessibilidade, decisões
├── Componentes: Button
├── Padrões: hierarquia de ações
├── Para agentes: manifesto, contratos, validação, evals
├── Governança: contribuir, ADRs, versionamento, exceções
└── Referência: schemas, changelog, suporte e limites
```

### 16.3 Página de componente

1. Nome, status e versão.
2. Problema e decisões incorporadas.
3. Quando usar/não usar e alternativas.
4. Anatomia, variantes e estados.
5. Conteúdo e composição.
6. Acessibilidade.
7. Tokens e marcas.
8. API gerada ou verificada a partir do contrato quando viável.
9. Exemplos válidos/inválidos.
10. Decisões e exceções.
11. Validação, limites e mudanças.

### 16.4 Fluxos

- **Designer:** descobrir por problema → comparar alternativas → inspecionar marcas/estados → compor → validar → registrar lacuna/exceção.
- **Desenvolvedor:** instalar → configurar marca → copiar exemplo válido → implementar → validar → corrigir → atualizar por changelog.
- **Agente:** ler manifesto/`AGENTS.md` → localizar contrato → classificar decisão → implementar → validar → escalar/registrar.
- **Organização:** avaliar limites/licença → pilotar marca → validar → integrar → medir → governar.
- **Avaliador:** entender tese → inspecionar demo → ler ADRs → executar testes → verificar limites.

### 16.5 Sincronização

- Contrato é fonte para API, estados e limites verificáveis.
- Documentação editorial explica contexto e julgamento.
- Storybook demonstra implementação.
- Tabelas de props/tokens devem ser geradas dos artefatos canônicos quando viável.
- CI verifica campos e referências obrigatórias.
- Exemplos oficiais compilam e passam, exceto inválidos isolados e marcados.
- Divergência é defeito, não escolha editorial.

### 16.6 Demonstração do MVP

Storybook deve conter:

- seletor das três marcas;
- matriz de variantes/tamanhos/estados;
- página de composição realista, não só grade de botões;
- disabled e loading demonstráveis;
- foco de teclado visível;
- explicação das decisões incorporadas;
- exemplo de tema inválido e erro correspondente;
- links para contrato, tokens, testes e ADRs.

Demo independente é **Could**; não duplicar infraestrutura no MVP.

---

## 17. Acessibilidade e qualidade

### 17.1 Referência e declaração

**[ESTABELECIDO]** WCAG 2.2 AA é a referência. Declarar componentes, marcas/modos, navegadores, tecnologias assistivas, critérios automatizados, revisão manual e limitações.

Linguagem precisa:

- “verificado automaticamente nos cenários X”;
- “revisado manualmente” somente com evidência;
- “não verificado” quando não executado;
- nunca “totalmente acessível” como conclusão genérica de pipeline.

### 17.2 Matriz inicial do Button

| Critério/área | Requisito | Verificação | Tipo |
|---|---|---|---|
| 1.4.3 Contraste mínimo | Texto/ícone essencial conforme mínimo | Build de tokens + navegador | Automatizada |
| 1.4.11 Contraste não textual | Bordas essenciais e foco contra adjacentes | Pares de tokens + inspeção | Automatizada + visual |
| 2.1.1 Teclado | Ativação por teclado; sem ação em disabled/loading | Playwright | Automatizada |
| 2.4.7/2.4.11 Foco | Foco visível e não obscurecido nos cenários suportados | Estilo computado + inspeção | Automatizada + visual |
| 2.5.8 Alvo mínimo | Atender ao critério e ao mínimo interno do contrato | Medição no navegador | Automatizada |
| 4.1.2 Nome/função/valor | Semântica, nome acessível, estados | Testing Library + axe-core | Automatizada |
| Movimento | Respeitar `prefers-reduced-motion` | Emulação Playwright | Automatizada |
| Semântica/cognição | Rótulo claro e ordem lógica no fluxo | Revisão e leitor de tela | Humana |
| Responsividade/zoom | Sem perda de função nos cenários suportados | Viewports + revisão | Mista |

Os números de critérios devem ser conferidos contra a WCAG 2.2 na matriz final; a tabela não substitui o texto normativo.

### 17.3 Requisitos do Button

- Semântica nativa de botão para ação na web, salvo ADR equivalente.
- Nome acessível claro.
- Foco visível em marcas/variantes.
- Estado não comunicado apenas por cor quando essencial.
- Disabled não acionável de forma enganosa.
- Loading comunica progresso, evita duplicidade e preserva foco/dimensões conforme contrato validado.
- Ícone decorativo fora do nome acessível.
- Legibilidade com zoom/aumento de fonte nos cenários suportados.

### 17.4 Ferramentas e limites

| Ferramenta | Uso | Limite |
|---|---|---|
| axe-core | Violações automatizáveis no DOM | Não julga intenção/clareza |
| Testing Library | Comportamento por papel/rótulo | Não substitui navegador |
| Playwright | Teclado, foco, viewport, fluxo | Cobertura depende dos cenários |
| Validador de contraste | Pares declarados | Só fundos/pares mapeados |
| Revisão manual | Conteúdo, fluxo e tecnologia assistiva | Precisa de roteiro e registro |

### 17.5 Gates de qualidade

1. Formatação/lint e tipos.
2. Schemas, tokens, temas e contraste.
3. Contratos, exemplos e divergência documental.
4. Testes unitários/interação.
5. Playwright e axe-core.
6. Build de pacotes e Storybook.
7. Licenças de dependências **[PROPOSTA]**.
8. Changelog em mudança pública.

Teste visual de regressão é **Should** após estabilizar marcas/estados. Ele detecta mudança, não prova correção.

### 17.6 Defeitos

Quebra de contrato de acessibilidade bloqueia release do componente. Correção inclui teste de regressão quando automatizável. Limitação não corrigida deve ser pública, com escopo e plano. Preferência estética de marca não aprova exceção de acessibilidade.

---

## 18. Governança e evolução

### 18.1 Papéis

| Papel | Responsabilidade |
|---|---|
| Mantenedor | Decisão final, releases e conflitos |
| Design | Problema, padrão, conteúdo, a11y e julgamento |
| Engenharia | Arquitetura, contratos, testes, compatibilidade e segurança |
| Contribuidor | Proposta e evidências |
| Adotante | Marca, composição, conteúdo e produto |
| Agente | Execução delegável e proposta; não aprovação final |

Uma pessoa pode acumular papéis, mas as responsabilidades devem permanecer distinguíveis.

### 18.2 Criação de componente/padrão

1. Problema, público, contexto e evidência.
2. Alternativas: padrão existente, composição, variante ou novo componente.
3. Demonstração de dois contextos ou risco crítico **[PROPOSTA]**.
4. Contrato rascunho antes do código.
5. Slice mínimo verificável.
6. Revisão de design, engenharia e acessibilidade.
7. Docs, exemplos e testes.
8. Status experimental e feedback.
9. Estabilização com critérios de saída.

### 18.3 Contratos, tokens e compatibilidade

| Mudança | Processo |
|---|---|
| Correção que restaura contrato | Patch + regressão + changelog |
| Adição opcional compatível | Minor + docs/testes |
| Remoção/renomeação/mudança de significado | Major + ADR + migração |
| Acessibilidade | Revisão específica + matriz atualizada |
| Segurança emergencial | Correção priorizada + registro |

SemVer se aplica a contratos públicos. Em `0.x`, comunicar instabilidade sem usar isso como desculpa para quebra silenciosa. Changesets é proposta para versionamento independente de pacotes.

### 18.4 Exceções

Registro mínimo: ID, título, contexto, padrão afetado, justificativa, alternativas, escopo, impacto, responsável, aprovador, revisão e condição de saída.

Regras **[PROPOSTA]**:

- revisão padrão em até 90 dias, salvo justificativa aprovada;
- validador reconhece exceção ativa apenas no escopo declarado e emite aviso;
- exceção vencida volta a bloquear;
- exceção não dispensa regras centrais de acessibilidade, semântica ou segurança;
- exceções recorrentes indicam possível falha do padrão e devem gerar proposta de evolução.

### 18.5 Depreciação

Motivo, substituto, versão de depreciação, condição de remoção, aviso, changelog e migração. Remoção apenas em versão incompatível, salvo risco de segurança devidamente comunicado.

### 18.6 ADRs iniciais sugeridos

| ADR | Pergunta |
|---|---|
| ADR-0001 | Formato/versão de tokens e extensões permitidas |
| ADR-0002 | Transformação de tokens |
| ADR-0003 | Estrutura do repositório e pacotes |
| ADR-0004 | Herança, fallback e tokens obrigatórios de tema |
| ADR-0005 | API do Button |
| ADR-0006 | Licença, registry e releases |
| ADR-0007 | Testes de acessibilidade bloqueantes × informativos |
| ADR-0008 | Interface para agentes e necessidade de MCP |
| ADR-0009 | Escopo CSS e distribuição por marca |

### 18.7 Contribuições

Aceitar quando houver problema claro, escopo revisável, contrato atualizado, testes, docs, a11y, licença compatível e changelog aplicável. Contribuição assistida por IA é permitida se um humano revisar, testar e assumir responsabilidade.

---

## 19. MVP e roadmap

### 19.1 Escopo incluído

PRD/princípios, tokens, três marcas, validação de tema/contraste, contrato do Button, Button React, Storybook com composição, manifesto, `AGENTS.md`, schemas, CLI, exemplos, testes, evals, ADRs, governança mínima, README e contribuição.

### 19.2 Escopo excluído

Biblioteca extensa, editor visual, múltiplos frameworks, Figma bidirecional, MCP de escrita, marketplace de temas, telemetria, SaaS e promessa global de conformidade.

### 19.3 Fases

| Fase | Objetivo | Entregáveis | Dependências | Critério de conclusão |
|---|---|---|---|---|
| 0 — Fundação | Reduzir incerteza | ADRs iniciais, schemas mínimos, estrutura, CI | PRD | Decisões bloqueadoras registradas |
| 1 — Tokens/marcas | Provar white-label | Tokens, três marcas, contraste, CSS | Fase 0 | Marcas compilam; inválida falha |
| 2 — Button | Provar slice completo | Contrato, React, Storybook, testes | Fase 1 | Button conforme nas três marcas |
| 3 — Agent-ready | Provar consumo por agente | Manifesto, `AGENTS.md`, CLI, exemplos, evals | Fase 2 | Tarefa delegável aprovada; julgamento escalado |
| 4 — Publicação experimental | Tornar adotável | README, licença, release, contribuição, onboarding | Fases 1–3 | Instalação limpa e exemplo reproduzível |
| 5 — Evolução | Expandir por evidência | MCP, segundo slice, padrões | Uso/evals | Cada incremento tem problema e métrica |

### 19.4 Plano imediato

1. Criar repositório e registrar ADRs 0001–0004 por spikes pequenos.
2. Construir apenas tokens necessários ao Button.
3. Definir três marcas e validar pares de contraste.
4. Especificar Button antes de implementar.
5. Implementar React, CSS variables, Storybook, testes e CI.
6. Adicionar manifesto, `AGENTS.md`, CLI e evals.
7. Revisar como produto: descobrir, compreender, aplicar e validar sem orientação informal.

### 19.5 Regra de contenção

Se uma tarefa não demonstra o vertical slice nem reduz risco crítico, não entra no MVP apenas por ser tecnicamente interessante.

### 19.6 Gates

| Gate | Pergunta | Evidência |
|---|---|---|
| Fundação | Núcleo/superfície/composição estão claros? | PRD + ADRs |
| Tema | Marca inválida falha antes da publicação? | Fixtures + CI |
| Componente | Button respeita contrato nas três marcas? | Testes + Storybook |
| AI-native | Agente constrói/valida sem inventar regra? | Evals |
| Acessibilidade | Cobertura e limites estão declarados? | Matriz WCAG |
| Publicação | Consumidor instala e entende limites? | Onboarding |

### 19.7 Estimativas

Não inventar prazos. Estimar após spikes de tokens/validação, decisões bloqueadoras e capacidade semanal real do mantenedor.

---

## 20. Métricas de sucesso

### 20.1 Princípios

- Não usar componentes, estrelas ou páginas como qualidade isolada.
- Não inventar benchmark.
- Sem baseline, a primeira meta é medir de forma repetível.
- Métrica deve orientar decisão.
- Não coletar telemetria de consumidores sem consentimento e finalidade.

### 20.2 Métricas operacionais

| Métrica | Objetivo | Cálculo | Fonte | Limitação |
|---|---|---|---|---|
| Tempo para interface compatível | Eficiência sem perder qualidade | Mediana até passar nas validações em tarefa padronizada | Onboarding/evals | Experiência e tarefa influenciam |
| Reutilização | Adoção real | Usos do sistema ÷ usos elegíveis detectáveis | Análise autorizada | Reuso não prova adequação |
| Conformidade de contratos | Aderência verificável | Aprovadas ÷ verificações aplicáveis | CLI/CI | Só regras codificadas |
| Erros de acessibilidade | Reduzir regressões | Violações por severidade/cenário | axe-core + revisão | Automação parcial |
| Temas inválidos bloqueados | Proteção e fricção | Rejeitados ÷ tentativas inválidas testadas | Validador | Pode indicar regra rígida |
| Taxa de exceções | Detectar padrão insuficiente | Ativas ÷ casos elegíveis | Registro | Subnotificação possível |
| Resolução de exceções | Evitar desvio permanente | Mediana abertura → decisão | Registro | Casos não comparáveis |
| Agente sem intervenção | Autonomia delegável | Aprovadas sem intervenção ÷ tarefas delegáveis | Evals | Não aplicar a julgamento |
| Implementações de agente aprovadas | Conformidade | Aprovadas ÷ avaliadas, 1ª vez e após correção | Evals/CI | Não prova boa decisão de produto |
| Onboarding | Reduzir custo inicial | Tempo até primeira tela válida | Teste de tarefa | Amostra pequena |
| Nova marca válida | Provar white-label | Tempo até build verde + revisão | Exercício padronizado | Qualidade da paleta influencia |
| Divergência docs/contrato | Integridade | Divergências por release | CI/revisão | Só campos verificáveis |

### 20.3 Métricas de proteção

- regressões de contrato;
- falsos positivos e falsos negativos dos validadores;
- incidentes por tema inválido;
- divergências conhecidas docs/código;
- breaking changes sem migração;
- exceções vencidas em produção.

### 20.4 Baseline e metas

Baseline inicial inexistente para onboarding, evals, conformidade e performance. Metas numéricas só após baseline, com período, amostra e responsável. Para gates determinísticos, a meta é bloquear violações conhecidas; isso não equivale a 100% de qualidade de UX ou acessibilidade global.

---

## 21. Riscos e mitigação

Probabilidades são qualitativas, sem baseline operacional.

| ID | Risco | Prob. | Impacto | Mitigação | Sinal de alerta |
|---|---|---:|---:|---|---|
| R-01 | Complexidade excessiva | Alta | Alto | Slice Button e contenção | Plataforma antes do Button |
| R-02 | Abstração prematura | Alta | Alto | Problema e consumidor real | Pacote/schema sem uso |
| R-03 | Acoplamento React/Figma | Média | Alto | Contratos/tokens isolados e lint | `ReactNode` no contrato |
| R-04 | Tema flexível demais | Média | Alto | Allowlist, faixas, contraste | Marca pede mudar comportamento |
| R-05 | Docs desatualizadas | Alta | Alto | Geração/verificação por contrato | Exemplo descreve API inexistente |
| R-06 | Divergência Figma/código | Alta | Médio | Fonte canônica e importação controlada | Valores diferentes sem registro |
| R-07 | Agente interpreta mal | Alta | Alto | Schemas, exemplos negativos, CLI, evals | Passa no build, viola intenção |
| R-08 | Falsa conformidade | Alta | Alto | Garantias condicionais e matriz | “100% acessível/AI-ready” |
| R-09 | Manutenção difícil | Média | Alto | Poucos componentes/dependências | CI lento e releases custosas |
| R-10 | Dependência de ferramenta | Média | Alto | Artefatos portáveis e CLI | Regra só no Antigravity/MCP |
| R-11 | A11y como checklist automático | Alta | Alto | Revisão manual e matriz | axe verde vira sinônimo de conformidade |
| R-12 | Marcas pouco convincentes | Média | Médio | Variar paleta, raio, fonte e densidade | Só troca de cor |
| R-13 | API ampla demais | Média | Médio | API mínima e props justificadas | Props para casos hipotéticos |
| R-14 | Governança burocrática | Média | Médio | Processo proporcional | Correção simples exige ADR longo |
| R-15 | Governança fraca | Média | Alto | Contratos, SemVer, exceções | Variante local vira padrão |
| R-16 | Baixa adoção | Alta | Médio | Demo e onboarding claros | Interesse sem uso |
| R-17 | Licença/ativos inadequados | Baixa | Alto | Decisão e auditoria antes de publicar | Fonte/ícone sem redistribuição |
| R-18 | Segurança MCP/escrita | Baixa no MVP | Alto | Leitura/validação primeiro | Tool publica sem revisão |
| R-19 | Performance ignorada | Média | Médio | Baseline e orçamento | Demo pesada para um componente |
| R-20 | Exceção vira caminho normal | Média | Alto | Expiração e análise recorrente | Toda entrega pede desvio |
| R-21 | Tokens semanticamente frágeis | Média | Alto | Nomes por intenção e revisão | Token descreve cor, não função |
| R-22 | Validador com falsos resultados | Média | Alto | Fixtures e métricas de proteção | Bloqueia válido ou aprova inválido |

### 21.1 Trade-offs

| Tensão | Posição |
|---|---|
| Flexibilidade × garantia | Flexibilidade dentro de superfície validada |
| Velocidade × profundidade | Um slice completo antes de expandir |
| Automação × julgamento | Automatizar verificável; escalar contexto |
| Portabilidade × conveniência | Núcleo portável; implementação pragmática |
| Docs ricas × manutenção | Estruturar verificável; escrever contextual |
| Autonomia × controle | Delegar com limites e validar sempre |
| Open-source × sustentabilidade | Escopo sustentável e governança clara |

---

## 22. Critérios de aceitação

### 22.1 MVP

- [ ] PRD, princípios e categorias de decisão versionados.
- [ ] Tokens primitive/semantic/component seletivo implementados.
- [ ] Fonte canônica independente do Figma.
- [ ] Três marcas funcionam sem duplicar componentes e podem coexistir por escopo.
- [ ] Tema inválido e contraste insuficiente falham com erro acionável.
- [ ] Contrato do Button valida contra schema.
- [ ] Button React implementa variantes, tamanhos e estados aprovados.
- [ ] Teclado e foco visível funcionam nas três marcas.
- [ ] Testes unitários, interação, navegador e axe-core passam nos cenários definidos.
- [ ] Matriz de acessibilidade declara cobertura e limites.
- [ ] Docs explicam uso, não uso, alternativas e julgamento.
- [ ] Storybook exibe marcas, estados e composição realista.
- [ ] Manifesto, `AGENTS.md` e schemas publicados e coerentes.
- [ ] CLI/CI valida sem MCP.
- [ ] Exemplos válidos passam; inválidos são detectados/explicados.
- [ ] Evals iniciais executados e registrados.
- [ ] ADRs, governança, SemVer e exceções operantes.
- [ ] Instalação limpa e onboarding reproduzíveis.
- [ ] Licença definida e dependências auditadas.
- [ ] Nenhuma métrica, benchmark ou compatibilidade inventada.

### 22.2 Cenários

| Cenário | Dado / quando / então |
|---|---|
| Troca de marca | Ao alternar três marcas, aparência muda, comportamento permanece e não há fork |
| Contraste inválido | Build falha com par, razão, mínimo e correção |
| Comportamento por tema | Configuração é rejeitada por allowlist |
| Teclado | Foco visível e ativação conforme contrato |
| Loading | Sem duplicidade/layout shift; progresso comunicado; foco preservado conforme contrato |
| Navegação | Contrato orienta link ou escalonamento, não Button |
| Agente delegável | Implementa e passa nas validações ou registra falha |
| Agente em julgamento | Não decide risco destrutivo sozinho |
| Exceção | Só implementa após registro e aprovação |
| Divergência | CI aponta contrato/docs/código divergentes |
| Múltiplas marcas | Duas marcas na mesma página não interferem |
| Exceção vencida | Validador volta a bloquear fora do prazo/escopo |

### 22.3 Não aceitação

Não concluir se houver apenas visual sem contrato, marca como troca de cor sem validação, acessibilidade sem matriz/limites, agente demonstrado só conversando, MCP sem enforcement externo, suporte não testado, exceção escondida ou métrica inventada.

---

## 23. Decisões arquiteturais e pendências

### 23.1 Estabelecidas

| ID | Decisão |
|---|---|
| DE-01 | Design System como infraestrutura de decisões |
| DE-02 | Open-source e gratuito |
| DE-03 | White-label/multimarcas central |
| DE-04 | Núcleo fixo, superfície configurável, composição livre |
| DE-05 | Primitive → semantic → component |
| DE-06 | Tokens independentes do Figma |
| DE-07 | React como implementação inicial |
| DE-08 | WCAG 2.2 AA como referência |
| DE-09 | Validação de tema/contraste em build |
| DE-10 | MCP não é enforcement único |
| DE-11 | Button como primeiro slice |
| DE-12 | Três marcas simuladas |
| DE-13 | Exceções explícitas |
| DE-14 | Garantias condicionais |

### 23.2 Propostas

| ID | Proposta | Validação |
|---|---|---|
| DP-01 | DTCG como formato prioritário | Spike de tokens |
| DP-02 | Style Dictionary para transformação | Spike de build/erros |
| DP-03 | CSS Custom Properties + `data-brand` | Demo multimarcas na mesma página |
| DP-04 | Monorepo enxuto | Custo de manutenção |
| DP-05 | Storybook como docs/demo do MVP | Matriz Button/marcas |
| DP-06 | Vitest, Testing Library, Playwright, axe-core | Suíte inicial |
| DP-07 | CLI central antes de auditoria AST ampla | Fixtures e evals |
| DP-08 | MCP leitura/validação pós-MVP | Paridade com CLI |
| DP-09 | Sem `asChild` no MVP | Casos ação × navegação |
| DP-10 | `intent=danger` ortogonal como Should | Contraste, testes e confirmação |
| DP-11 | Identificadores em inglês | Decisão antes de publicar |
| DP-12 | MIT como licença inicial recomendada | Objetivos de adoção e dependências |
| DP-13 | Changesets para pacotes | Fluxo de release |
| DP-14 | CSS por marca + bundle opcional | Payload e consumo |
| DP-15 | Exceção com revisão padrão de 90 dias | Operação real de governança |

### 23.3 Pendentes

| ID | Decisão | Recomendação | Impacto |
|---|---|---|---|
| D-01 | Nome público | Curto, pronunciável, sem prometer gerador de UI | Identidade/pacotes |
| D-02 | Versão/extensões DTCG | Spike + ADR | Migração de tokens |
| D-03 | Licença | MIT como ponto de partida | Publicação |
| D-04 | Registry/escopo de pacotes | Prova de instalação externa | Adoção |
| D-05 | Navegadores/dispositivos | Matriz moderna explícita | Garantias/testes |
| D-06 | Fontes das marcas | Licença compatível + fallbacks | Legal/visual |
| D-07 | `intent=danger` e IconButton | Danger Should; IconButton depois | API |
| D-08 | Loading/disabled detalhados | Testar teclado/leitor de tela | A11y |
| D-09 | Hospedagem docs/demo | Opção simples/reproduzível | Publicação |
| D-10 | Idioma público | Português inicial; avaliar inglês | Alcance/manutenção |
| D-11 | Sincronização Figma | Importação controlada primeiro | Drift |
| D-12 | Testes visuais | Após matriz estável | Regressão |
| D-13 | Orçamento performance | Baseline do Button/demo | Critério objetivo |
| D-14 | MCP | Depois de contratos/CLI | Escopo |
| D-15 | Segundo componente | Por problema recorrente | Expansão |
| D-16 | Gerenciador de pacotes | Avaliar pnpm no spike | Toolchain |
| D-17 | Modo escuro | Should após marcas claras | Temas |

### 23.4 Premissas e lacunas

- Um mantenedor inicial sustenta o MVP se o escopo permanecer pequeno.
- Três marcas expõem problemas relevantes de tema.
- Button prova tokens, contrato, a11y e agente; se não provar, registrar lacuna antes de expandir.
- Avaliadores valorizam profundidade verificável.
- Agentes conseguem usar arquivos estruturados e CLI.
- Ainda não há nome, licença final, baseline, matriz de navegadores/tecnologias assistivas ou evidência de adoção externa.

---

## 24. Glossário

| Termo | Definição |
|---|---|
| ADR | Registro de decisão arquitetural, contexto, alternativas e consequências |
| Agent-readable | Estruturado para descoberta e interpretação por agentes com baixa ambiguidade |
| AI-native | Projetado desde a origem para humanos e agentes, com conhecimento e verificação estruturados |
| Allowlist | Lista explícita do que pode ser configurado |
| Baseline | Medição inicial repetível antes de meta |
| Breaking change | Mudança incompatível com contrato público |
| Contrato | Acordo verificável de API, comportamento, limites e qualidade |
| Decisão delegável | Escolha executável dentro de limites |
| Decisão resolvida | Regra incorporada ao sistema |
| Decisão de julgamento | Escolha dependente de contexto humano |
| DTCG | Design Tokens Community Group e seu formato de intercâmbio em avaliação |
| Enforcement | Mecanismo que bloqueia ou sinaliza violação |
| Eval | Tarefa reproduzível para avaliar agente |
| Exceção | Desvio explícito, aprovado e revisável |
| Fonte canônica | Origem oficial da qual derivam outras representações |
| Gate | Verificação necessária antes de avançar |
| Manifesto | Índice estruturado de princípios, contratos, comandos e limites |
| MCP | Model Context Protocol |
| Modo | Variação claro/escuro, separada da marca |
| Núcleo fixo | Invariantes não alteráveis por tema |
| SemVer | Versionamento semântico |
| Superfície configurável | Tokens/temas ajustáveis dentro de limites |
| Tema | Valores resolvidos para marca/modo |
| Vertical slice | Entrega pequena de ponta a ponta |
| WCAG | Web Content Accessibility Guidelines |
| White-label | Identidade de outra marca sem duplicar núcleo |

---

# Apêndices

## Apêndice A — Contrato mínimo do Button

Exemplo ilustrativo **[PROPOSTA]**:

```json
{
  "id": "button",
  "name": "Button",
  "version": "0.2.0",
  "status": "experimental",
  "problem": "Executar uma ação de forma reconhecível, acessível e consistente entre marcas.",
  "semantics": { "role": "button", "purpose": "action", "notFor": ["navigation"] },
  "anatomy": ["root", "leadingIcon", "label", "trailingIcon", "spinner"],
  "props": {
    "variant": { "type": "enum", "values": ["primary", "secondary", "ghost"], "default": "primary" },
    "intent": { "type": "enum", "values": ["neutral", "danger"], "default": "neutral", "priority": "should" },
    "size": { "type": "enum", "values": ["sm", "md", "lg"], "default": "md" },
    "disabled": { "type": "boolean", "default": false },
    "loading": { "type": "boolean", "default": false }
  },
  "states": ["default", "hover", "active", "focus-visible", "disabled", "loading"],
  "decisions": {
    "resolved": ["semantics", "focus-visible", "contrast-validation"],
    "delegable": ["variant", "size", "brand-theme"],
    "judgment": ["primary-action-choice", "destructive-confirmation"],
    "exception": ["new-variant", "icon-only", "behavior-change"]
  },
  "validation": { "commands": ["comando-a-definir"], "tests": ["unit", "interaction", "accessibility"] }
}
```

## Apêndice B — Registro de exceção

```markdown
# EXC-0001 — Título
- Status: proposta | aprovada | rejeitada | vencida | incorporada | removida
- Contexto:
- Padrão afetado:
- Justificativa:
- Alternativas avaliadas:
- Escopo:
- Impacto em acessibilidade/manutenção:
- Responsável:
- Aprovador:
- Revisão:
- Condição de saída:
```

## Apêndice C — Registro de tarefa de agente

```markdown
# Registro de tarefa de agente
- Tarefa:
- Versão do sistema:
- Contratos consultados:
- Categoria das decisões:
- Decisões delegadas:
- Decisões escaladas:
- Exceções propostas:
- Arquivos alterados:
- Validações executadas e resultado:
- Limitações:
- Próximo passo humano:
```

## Apêndice D — Template de ADR

```markdown
# ADR-0001 — Título
- Status: proposta | aceita | rejeitada | substituída
- Data:
- Responsáveis:
## Contexto
## Decisão
## Alternativas consideradas
## Consequências
## Validação
## Reversão ou revisão
```

## Apêndice E — Checklist de novo padrão

- [ ] Problema recorrente e evidência.
- [ ] Dois contextos ou risco crítico.
- [ ] Alternativas avaliadas.
- [ ] Semântica, API mínima, estados e limites.
- [ ] Acessibilidade e tokens.
- [ ] Composição e exemplos válidos/inválidos.
- [ ] Decisões classificadas.
- [ ] Testes/validações.
- [ ] Impacto em marcas e manutenção.
- [ ] Critério para estabilizar/remover.

## Apêndice F — Checklist de nova marca

- [ ] Manifesto, modos e status.
- [ ] Semânticos obrigatórios preenchidos.
- [ ] Apenas allowlist alterada.
- [ ] Contraste e foco validados.
- [ ] Estados revisados.
- [ ] Fonte/fallback/licença verificados.
- [ ] Demo revisada.
- [ ] Nenhum componente duplicado.
- [ ] Limitações registradas.

## Apêndice G — Proveniência da consolidação

Esta versão sintetiza três PRDs comparados em 14/12/2026:

- profundidade, hipóteses, requisitos, cenários e templates da versão Muse;
- concretude de `data-brand`, determinismo, anatomia, tamanhos, exceção expirável e pipeline da versão Gemini;
- precedência, contenção de escopo, fallback, métricas de proteção e plano imediato da versão GPT.

Conflitos foram resolvidos explicitamente na seção 23 e no comparativo que acompanha este documento. Nome, marcas, ferramentas e versões não foram promovidos a decisões aprovadas sem validação.

---

## Encerramento

A próxima etapa não é construir muitos componentes. É validar decisões bloqueadoras por spikes pequenos, construir a fundação de tokens/temas e entregar o Button como prova completa da tese.

**A ambição não é criar mais uma biblioteca de componentes. É criar uma infraestrutura de design capaz de preservar conhecimento, orientar decisões e permitir a construção confiável de interfaces por humanos e agentes de IA.**
