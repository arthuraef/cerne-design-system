# Referências do Cerne — o que roubar de cada design system

Pesquisa de dezembro de 2026, a pedido do mantenedor. Critério: cada referência
entra pelo que faz de melhor de forma verificável, com a prática concreta que o
Cerne deve adotar e a armadilha que deve evitar. Nada aqui é decisão aprovada —
decisões continuam nos ADRs; este documento alimenta os ADRs.

## As quatro referências principais

### Apple — Human Interface Guidelines (Liquid Glass)

Estado atual: em junho de 2025 a Apple apresentou o Liquid Glass, material
translúcido que unifica iOS, iPadOS, macOS, watchOS e tvOS numa linguagem só,
com controles flutuando sobre o conteúdo. A recepção expôs o custo: legibilidade
sofreu sobre fundos movimentados e a Apple iterou com opções de maior opacidade
e contraste nas versões seguintes.

- **Melhor nisso:** princípios como lei. Clareza, deferência ao conteúdo e
  profundidade hierárquica atravessam décadas e plataformas; a HIG diz *por quê*
  antes de dizer *como*, e cada regra tem exceção nomeada.
- **Roubar:** (1) escrever os princípios do Cerne como regras testáveis com
  exceção explícita — o formato que um agente consegue aplicar sem o autor na
  sala; (2) cor semântica que se adapta a contexto (claro/escuro, contraste
  aumentado, transparência reduzida) em vez de valor fixo; (3) alvo de toque e
  tipografia dinâmica como contrato, não recomendação.
- **Não copiar:** material como identidade. Liquid Glass só funciona com
  hardware, renderização em tempo real e controle total da plataforma. Num DS
  white-label web, translucidez decorativa é custo de acessibilidade sem o
  benefício. Também não copiar o modelo fechado: a HIG não publica tokens nem
  código — o Cerne é o oposto disso.

### Google — Material Design 3 e Material 3 Expressive

Estado atual: o M3 Expressive (anunciado em maio de 2025) expandiu o Material 3
sem quebrá-lo: movimento por física de molas (springs) com dois esquemas
(standard/expressive), biblioteca de formas com morphing, tipografia com
variantes enfatizadas e novos componentes (button groups, split buttons, FAB
menu, loading indicator). A arquitetura de tokens segue em três camadas —
referência, sistema e componente — com papéis de cor gerados pelo espaço HCT,
que garante contraste por construção.

- **Melhor nisso:** token como sistema de papéis. `primary`/`on-primary`/
  `surface` formam pares cuja legibilidade é garantida pela matemática da cor,
  não pela revisão manual. E evolução sem ruptura: Expressive é um registro
  a mais sobre a mesma base, temas antigos continuam válidos.
- **Roubar:** (1) pares de papel com contraste garantido por construção — o
  spike do Cerne já valida contraste no build; o passo seguinte é gerar a
  paleta de marca de forma que o par nunca nasça inválido; (2) movimento como
  token físico (damping/stiffness) com dois registros, calmo e expressivo,
  em vez de duração+easing soltos; (3) compatibilidade como regra de evolução:
  versão nova adiciona registro, não invalida tema existente.
- **Não copiar:** a estética. Forma orgânica, cor vibrante e morphing são a
  identidade do Android/Pixel; num DS white-label isso vira a marca do Google
  dentro do produto do cliente. Também não copiar a escala de componentes —
  Material resolve o catálogo inteiro de um sistema operacional.

### IBM — Carbon

Estado atual: open-source (Apache 2.0), React e web components, quatro temas
(White, Gray 10, Gray 90, Gray 100), tokens de cor organizados em grupos de
papel (background, layer, field, border, text, link, icon, support, focus,
skeleton) e modelo de camadas para profundidade. Em 2026 o Carbon também
passou a oferecer servidor MCP oficial (com login IBMid) e skill para agentes,
e adicionou suporte ao formato de tokens do W3C.

- **Melhor nisso:** governança aberta e acessibilidade embutida no token.
  Componente só está "pronto" com uso, estilo, código e acessibilidade
  documentados; os temas já nascem mirando WCAG AA; contribuição externa é
  bem-vinda e o processo é público.
- **Roubar:** (1) a definição de pronto em quatro partes (uso/estilo/código/
  acessibilidade) como gate da página — o schema do Cerne já exige os campos,
  falta o gate de processo; (2) grupos de token por papel com modelo de
  camadas (layer sobre background) para superfícies aninhadas de marcas
  diferentes; (3) deprecação versionada: nada some de uma versão para outra
  sem aviso e caminho de migração.
- **Não copiar:** a escala corporativa. Carbon atende milhares de telas
  enterprise com time dedicado; importar o catálogo e a burocracia inteiros
  sufocaria um projeto de uma pessoa. E o MCP atrás de login: contexto para
  agente atrás de conta é o contrário do diferencial do Cerne.

### Adobe — Spectrum 2

Estado atual: o Spectrum 2 (anunciado em dezembro de 2023, em rollout desde
2024) cobre mais de 100 aplicativos Adobe, com tokens em três camadas (global,
semântico, componente) publicados em JSON, React Spectrum aberto (Apache 2.0)
sobre o React Aria, e uma especificação pública de "design data" — modelo
legível por máquina para tokens, modos, manifestos de plataforma e validação,
incluindo vocabulário de acessibilidade por componente. Há servidor MCP
oficial para o React Spectrum.

- **Melhor nisso:** hierarquia de atenção e acessibilidade como primitivas.
  O Spectrum 2 trata atenção como recurso escasso (cor de destaque reservada
  para o momento de maior ação) e o React Aria resolve teclado, foco e ARIA
  como biblioteca reutilizável — muita gente usa o Aria sem usar o Spectrum.
- **Roubar:** (1) hierarquia de atenção como princípio escrito do Cerne:
  destaque é orçamento, não decoração; (2) separar a camada de comportamento
  acessível (primitivas headless) da camada visual — o componente do Cerne
  consome comportamento testado, não reinventa foco e teclado; (3) a ideia de
  especificação de dados de design legível por máquina, com vocabulário de
  acessibilidade no contrato do componente (papel, intenções de teclado,
  comportamento de foco, critérios WCAG) — é exatamente o formato de página de componente
  levado a schema.
- **Não copiar:** a identidade de ferramenta criativa nem a densidade de
  aplicativo profissional como padrão único; e não assumir que escala de
  100 produtos justifica complexidade no MVP.

## Os mais influentes além dos quatro

### Atlassian Design System — o melhor em nomenclatura e contexto para agentes

Tokens com gramática de três partes (fundação, propriedade, modificador —
`color.icon.success`): lê-se o nome e sabe-se o uso, em temas claro, escuro e
alto contraste. Em 2026 a Atlassian descreveu um servidor MCP oficial, um
`DESIGN.md` público (manifesto token-first para gerar UI na marca em qualquer
ferramenta) e publicou evals comparando MCP, skills e DESIGN.md como contexto
para agentes — MCP+skills cobriram muito mais do sistema com menos tokens que
o arquivo único.

- **Roubar:** a gramática de nome de token como fórmula pública e previsível
  (um agente deve adivinhar o token certo sem buscar); e o hábito de medir
  com evals qual formato de contexto funciona, em vez de opinar.
- **Não copiar:** o fechamento. Licença restrita a add-ons Atlassian e
  contribuição só interna — estudar, não construir em cima.

### Shopify Polaris — o melhor em conteúdo e tokens semânticos enxutos

Tokens semânticos por fórmula (elemento-papel-variante-estado, ex.
`--p-color-bg-surface-hover`), componentes de componente raros (a maioria
consome semântico), escala de espaçamento em centenas (`space-400` = 1rem,
deixa espaço para inserir degraus sem renomear) e as diretrizes de escrita
mais citadas do mercado. A skill de agente do Polaris manda o modelo
desconfiar do próprio conhecimento e exige busca na documentação + validação
antes de responder.

- **Roubar:** (1) semântico como camada principal e componente só quando há
  decisão real; (2) escala em centenas; (3) guia de escrita (voz, gramática,
  linguagem inclusiva) como parte do sistema, não apêndice; (4) a regra para
  agentes: não confiar na memória do modelo, buscar e validar.
- **Não copiar:** os pressupostos de e-commerce/admin da Shopify nem a
  licença restrita ao ecossistema.

### GOV.UK Design System — o melhor em governança por evidência

Critérios públicos de contribuição em duas etapas: na proposta, ser útil
(evidência de que muitos serviços precisam) e único (não replicar o que
existe); antes de publicar, ser usável (testado com amostra representativa,
incluindo pessoas com deficiência), consistente e versátil (navegadores,
tecnologias assistivas, dispositivos). Qualidade definida como evidência, e
evidência definida antes.

- **Roubar:** os cinco critérios como gate de entrada de componente/padrão no
  Cerne, adaptados à escala de um mantenedor: sem evidência de uso repetido,
  não vira componente do núcleo — fica local ou experimental rotulado.
- **Não copiar:** o ritmo e o aparato de serviço público; e a estética é
  deliberadamente neutra para governo, não modelo visual.

### Radix / shadcn/ui — o modelo open-source que venceu a distribuição

Primitivas headless (comportamento e acessibilidade sem estilo) + distribuição
por cópia: a CLI copia o código-fonte do componente para o repositório de
quem usa, que passa a ser dono dele. Em 2026 o shadcn/ui oferece bases
intercambiáveis (Base UI como padrão, Radix e React Aria como opções) e
ferramentas para agentes (MCP, skill com evals). O custo do modelo: sem
atualização automática — correção upstream não chega sozinha à cópia.

- **Roubar:** (1) a separação comportamento/visual como arquitetura;
  (2) a lição de distribuição: código que o adotante possui e lê vence
  caixa-preta em `node_modules` para adoção — o Cerne pode oferecer os dois
  caminhos (pacote versionado e fonte copiável) quando publicar;
  (3) registro (registry) como formato: catálogo legível por máquina do que
  existe, que a CLI e o agente consomem.
- **Não copiar:** cópia sem caminho de atualização como único modelo — para
  um DS multimarcas com contratos, divergência silenciosa entre cópias é o
  drift que o auditor do Cerne existe para impedir. E não amarrar o sistema
  a um framework de CSS utilitário.

### Microsoft Fluent 2 — o mais orientado a tokens entre os grandes

Duas camadas (global e alias) com regra simples: componente consome alias,
nunca global. Temas claro, escuro, alto contraste e de marca só remapeando
alias; o mesmo token semântico resolve para valores apropriados por
plataforma. Acessibilidade como linha de base do sistema de tokens.

- **Roubar:** a regra de duas camadas como disciplina (o Cerne tem três; a
  lição é a proibição clara, não o número) e alto contraste como tema de
  primeira classe, não adaptação posterior.
- **Não copiar:** a profundidade de plataforma Windows/M365 e o fato de o
  ferramental de agentes ser forte para quem constrói o sistema e quase
  invisível para quem consome.

### Vercel Geist e Linear — a referência estética do minimalismo premium

Não são sistemas públicos completos como os acima; são a linguagem visual que
definiu o padrão "quiet luxury" de produto técnico: base monocromática, um
único acento funcional, tipografia precisa com teto de peso, espaçamento
generoso, teclado primeiro (command palette como interface). Combina com a
preferência estética já registrada do mantenedor.

- **Roubar:** disciplina de acento único (cor só onde há significado),
  hierarquia por peso/espaçamento em vez de cor, e mono para dados/identificadores.
- **Não copiar:** tratar estética de marketing de devtool como sistema:
  faltam tokens públicos completos, governança e acessibilidade documentada
  no nível dos outros — é referência de gosto, não de arquitetura.

Salesforce Lightning fica de fora da lista principal: influente em CRM
enterprise e pioneiro em tokens, mas amarrado à plataforma Salesforce; em 2026
trocou o servidor MCP por skills. Vale como leitura histórica, não como modelo.

## Comparação por dimensão

| Dimensão | Quem faz melhor | Leitura para o Cerne |
|---|---|---|
| Tokens | Material (papéis com contraste por construção), Atlassian (gramática de nome), Polaris (semântico enxuto) | Papéis pareados + nome previsível + semântico como camada principal. Formato: a especificação do W3C Design Tokens Community Group chegou à primeira versão estável (2025.10) em outubro de 2025, com theming/multimarcas e suporte em Style Dictionary, Figma e Tokens Studio — o ADR-0001 deve ser relido com esse fato novo. |
| Acessibilidade | Adobe/React Aria (primitivas), Carbon (gate de pronto), GOV.UK (evidência com usuários), Fluent (alto contraste como tema) | Comportamento acessível como camada separada e testada; acessibilidade no contrato do componente; tema de alto contraste desde o início. |
| Governança e contribuição | GOV.UK (critérios por evidência), Carbon (aberto, deprecação versionada) | Critérios públicos de entrada + deprecação sem quebra silenciosa. Atlassian/Polaris ensinam o contrário: dizer claramente o que não se aceita também é governança. |
| Documentação | Polaris (escrita), Carbon (uso/estilo/código/a11y), Apple (princípio antes da regra) | Página com as quatro partes + guia de escrita curto + princípios testáveis. |
| Prontidão para agentes de IA | Atlassian (MCP + DESIGN.md + evals publicados), Adobe (spec de dados legível por máquina + MCP), Carbon/Ant/shadcn (MCP oficial), Polaris (skill que exige busca+validação) | Ver seção abaixo. |

## Prontidão para agentes: onde o Cerne ganha ou perde

Em 2026, servidor MCP oficial virou item de checklist: a maioria dos sistemas
públicos estudados oferece um, vários oferecem skills de agente e arquivos de
contexto (`llms.txt`, `DESIGN.md`, `AGENTS.md`). Ou seja, "ter MCP" não é mais
diferencial — é o piso. O que ainda diferencia, pelo que as referências mostram:

1. **Contrato verificável, não só contexto.** Quase todos entregam contexto
   para o agente ler; poucos entregam uma ferramenta de *checagem* que o
   agente roda para provar que o que gerou está dentro do sistema (token fora
   do sistema, contraste, seção obrigatória). O auditor de drift do Cerne já é
   esse embrião — expô-lo como ferramenta MCP/CLI é o diferencial defensável.
2. **Evals publicados.** Atlassian e shadcn medem publicamente se o contexto
   funciona. Um DS AI-native que publica "agente com nosso contexto acerta X,
   sem contexto acerta Y" prova a tese em vez de afirmá-la.
3. **Fonte única gerando todas as superfícies.** Docs humanas, `llms.txt`,
   registry, MCP e skills gerados dos mesmos arquivos canônicos (tokens +
   páginas com schema) — é a arquitetura que o Cerne já tem via Grimoar.
   Quem mantém cada superfície à mão diverge.
4. **Sem login.** Carbon exige IBMid para o MCP; Atlassian mantém skills
   privadas. Contexto público e sem conta é vantagem de adoção para um
   projeto open-source.
5. **Regra de desconfiança.** A skill do Polaris ("não confie no seu
   conhecimento treinado; busque e valide") é o padrão de instrução que o
   Cerne deve embutir nas suas skills/AGENTS.md para consumidores.

Apple e Google são os menos prontos para agentes externos (HIG e Material não
oferecem MCP oficial nas comparações de 2026) — coerente com plataformas
fechadas, e é o espaço que um DS aberto e AI-native ocupa.

## Matriz de decisões: modelo principal por área do Cerne

| Área do Cerne | Modelo principal | Por quê | Apoio secundário |
|---|---|---|---|
| Tokens | Material 3 | Papéis pareados com contraste por construção; evolução sem ruptura | Atlassian (gramática de nome), Polaris (escala e semântico enxuto), DTCG 2025.10 (formato — reler ADR-0001) |
| Componentes | Adobe (React Aria/Spectrum) | Comportamento acessível como primitivas separadas do visual | Radix/shadcn (distribuição e registry), Carbon (definição de pronto) |
| Documentação | Polaris + Carbon | Escrita como sistema; página em uso/estilo/código/acessibilidade | Apple (princípio antes da regra) |
| Governança | GOV.UK | Critérios de entrada por evidência, públicos e em duas etapas | Carbon (deprecação versionada, abertura) |
| Acessibilidade | Adobe + GOV.UK | Primitivas testadas + evidência com usuários com deficiência | Fluent (alto contraste como tema), Material (contraste por construção) |
| AI-native | Atlassian (método) + Cerne (tese) | Evals publicados e contexto medido; diferencial do Cerne é contrato verificável (auditor como ferramenta), não só contexto | Adobe (spec de dados legível por máquina), Polaris (regra de desconfiança) |
| Estética | Geist/Linear como gosto, Apple como princípio | Minimalismo premium já é preferência do mantenedor; princípio testável vem da HIG | Spectrum 2 (hierarquia de atenção) |

## Fontes

- Apple, anúncio do novo design (Liquid Glass), junho de 2025:
  https://www.apple.com/newsroom/2025/06/apple-introduces-a-delightful-and-elegant-new-software-design/
- Adobe, anúncio do Spectrum 2, dezembro de 2023:
  https://blog.adobe.com/en/publish/2023/12/12/adobe-unveils-spectrum-2-design-system-reimagining-user-experience-over-100-adobe-applications
- Adobe, especificação de dados de design do Spectrum (rascunho público):
  https://opensource.adobe.com/spectrum-design-data/spec/
- W3C Design Tokens Community Group, primeira versão estável 2025.10,
  outubro de 2025:
  https://www.w3.org/community/design-tokens/2025/10/28/design-tokens-specification-reaches-first-stable-version/
- Comparativo de sistemas públicos lido em novembro de 2026 (tokens, licença,
  contribuição, MCP da Atlassian, Spectrum 2):
  https://sketchfocus.com/design-systems/design-system-examples/
- Servidores MCP oficiais por sistema, novembro de 2026:
  https://bestaidesignsystems.com/design-system-mcp-server/
- Como escolher um DS para agentes, novembro de 2026:
  https://bestaidesignsystems.com/how-to-choose-a-design-system-for-ai-agents/
- Estado da IA em design systems (MCP, skills, DESIGN.md, evals):
  https://state-of-ai-in-design-systems.netlify.app/insights
- DESIGN.md vs MCP, com os evals publicados pela Atlassian:
  https://www.md-design.io/learn/design-md-vs-mcp
- shadcn/ui vs Radix, modelo de distribuição por cópia:
  https://vercel.com/i/shadcn-vs-radix
- Modelos de contribuição (GOV.UK, Atlassian, Primer):
  https://fisyco.com/blog/design-system-contribution-model
