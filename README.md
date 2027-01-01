<p align="center"><img src="assets/brand/cerne-symbol.svg" width="72" alt="Símbolo do Cerne: anéis de crescimento em volta de um núcleo"></p>

# Cerne — Design System AI-native

> **Cerne: o núcleo vivo da madeira.** Infraestrutura de decisões e contratos
> verificáveis para humanos e agentes de IA — não apenas uma biblioteca de
> componentes.

**0.1.0 experimental · licença MIT · ainda não publicado** (pacote pronto
localmente; publicar exige ordem explícita do mantenedor).
English: [README.en.md](README.en.md)

## Por que este projeto existe

Sou Arthur Adolpho Elias Ferreira, Senior Product Designer (design desde
2005, UX/Product desde 2013). O Cerne é, nesta ordem: **(1) prova pública**
do meu trabalho em Design Systems, Design Engineering e desenvolvimento
assistido por IA, e **(2) um design system open-source** utilizável.

O que ele demonstra, verificável em minutos:

- **Decisões codificadas, não só desenhadas** — 15 decisões de fundação
  respondidas e implementadas, registradas em ADRs aceitos
  ([docs/decisoes-pendentes.md](docs/decisoes-pendentes.md),
  [docs/decisions/](docs/decisions/README.md)).
- **Tokens como contrato** — fonte canônica **DTCG 2025.10**, transformada
  por **Style Dictionary**, com gates próprios: cobertura semântica,
  contraste **WCAG 2.2 AA** nos pares declarados (claro e escuro) e token
  de componente só com justificativa. Marca inválida não compila.
- **White-label real** — Cerne como marca-mãe + 2 temas de demonstração
  (Demo Terracota, Demo Floresta), claro/escuro oficiais, mesma marcação.
- **AI-native verificável** — manifesto legível por máquina, `llms.txt`,
  CLI que fiscaliza código consumidor, MCP local e evals determinísticas.
  Um agente não precisa adivinhar: consulta, constrói e **prova**.
- **Governança com dentes** — auditor de drift (doc ↔ código ↔ tokens ↔
  manifesto), exceções com expiração, CI que falha em qualquer divergência.

## Verifique você mesmo

Requer Node ≥ 22.11.

```bash
npm ci && npm --prefix apps/docs ci
npm run ci        # tokens, site, testes, evals, CLI, consumo externo, auditor
npm run cerne -- components
npm run cerne -- verify examples/cabecalho-de-artigo/index.html
npm run cerne -- context --component button   # contexto para colar num agente
npm run mcp       # servidor MCP local (stdio, leitura/validação)
```

## Consumir de outro projeto (agente)

```bash
npx skills add arthuraef/cerne-design-system --skill cerne-consumidor
npx -y --package=github:arthuraef/cerne-design-system cerne-mcp   # MCP da versão publicada
npx -y --package=github:arthuraef/cerne-design-system cerne atualidade
```

O contexto publicado (manifesto e llms.txt gerados das fontes a cada
deploy) vive junto das docs:
https://arthuraef.github.io/cerne-design-system/agentes/

Site de documentação local: `npm --prefix apps/docs run dev` (ou `build` +
`preview`). Exemplo consumidor fora do site:
[examples/cabecalho-de-artigo/](examples/cabecalho-de-artigo/index.html).

## O que tem dentro

- **48 componentes** experimentais em HTML/CSS + JS sem dependências — dos
  8 iniciais (Button, Input, Select, Checkbox, Card, Dialog, Tabs, Toast) à
  expansão de cobertura do portfólio e do Design Grimoar (Radio, Switch,
  Textarea, Badge, Avatar, Accordion, Breadcrumb, Table, Link, IconButton,
  Tag, Kbd, Divider, Callout, CodeBlock, Figure, Slider, EmptyState,
  Pagination, Menu, SearchField, CommandPalette, Header, Footer, Sidebar,
  ListRow, SkipLink, MediaCard, Stat, Timeline, DescriptionList) e os 9 de
  19/12/2026 (Autocomplete, Skeleton, Progress, Stepper, DataGrid,
  DatePicker, Rating, TreeView, Drawer), cada um com
  página (anatomia, variantes, estados, acessibilidade, tokens, faça/não
  faça) e preview vivo por marca/modo. Matriz de cobertura em
  [docs/cobertura-portfolio-grimoar.md](docs/cobertura-portfolio-grimoar.md).
  React é camada futura sobre este núcleo, ainda não construída.
- **Tokens em 3 camadas** — primitivos, semânticos (marca + fundação:
  tipografia, motion, ícones) e 408 tokens de componente justificados.
- **Identidade própria** — fontes Sora / Gabarito (brasileira) / Chivo Mono
  (OFL, self-hosted; proposta visual), ícones Lucide (ISC), motion por
  tokens com `prefers-reduced-motion`, símbolo em SVG monocromático.
- **7 padrões** compostos dos componentes reais (formulário com validação,
  confirmação destrutiva, lista de dados, hero com busca, cabeçalho de
  artigo/case, página 404 e índice editorial).

## Como consumir (artefatos)

```html
<link rel="stylesheet" href="packages/tokens/dist/themes.css">
<link rel="stylesheet" href="packages/components/src/fonts.css">
<link rel="stylesheet" href="packages/components/src/cerne.css">
<body data-brand="cerne"><!-- data-mode="dark" força o escuro; sem ele, vale o sistema -->
  <button class="ds-button ds-button--primary" type="button">Agir</button>
</body>
```

Button executa ação; navegação usa link. Componente consome token
semântico/de componente, nunca valor bruto — a CLI verifica.

## Limites honestos

- Não publicado e não instalável como biblioteca pública ainda.
- Sem React/Storybook; acessibilidade AA garantida nos pares declarados,
  sem axe em navegador nem revisão manual com tecnologia assistiva aqui.
- MCP testado com o SDK oficial via stdio ([docs/mcp.md](docs/mcp.md));
  clientes específicos (Claude Code, Cursor) ainda não executados.
  Ponte Elyx preparatória, não validada.
- Evals medem o verificador, não um modelo. Nenhuma métrica é inventada.

## Documentos

[PRD](PRD.md) · [Decisões](docs/decisoes-pendentes.md) ·
[ADRs](docs/decisions/README.md) · [Acessibilidade](docs/acessibilidade.md) ·
[Licenças de terceiros](docs/licencas.md) · [Publicação](docs/publicacao.md) ·
[Backlog](docs/backlog-mvp.md) · [Referências](docs/referencias.md) ·
[MCP](docs/mcp.md) · [Skill do consumidor](skills/cerne-consumidor/SKILL.md) ·
[AGENTS.md](AGENTS.md)

Licença: [MIT](LICENSE) © 2026 Arthur Adolpho Elias Ferreira.
Fontes SIL OFL 1.1 e ícones Lucide ISC — ver [docs/licencas.md](docs/licencas.md).
