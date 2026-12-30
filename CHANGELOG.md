# Changelog

Formato inspirado em Keep a Changelog; versionamento SemVer. Em `0.x`,
mudanças incompatíveis podem ocorrer entre minors — sempre registradas aqui.

## [Não lançado]

### Adicionado
- Cantos da tela (30/12/2026): contrato de adaptação ao raio do canto do
  aparelho — canto encostado segue a curva da tela, canto livre mantém o
  raio da marca, respiro subtrai (concêntrico até a borda). Resolução em
  três degraus com origem registrada: declarado pelo hospedeiro
  (`--ds-screen-radius`), aproximado pelos safe-area insets
  (`screen.cornerRadius.approximation` 40px / `radius.screenFallback` da
  marca) ou desconhecido = zero; a web não expõe o raio exato. Marca
  desliga com `cantosDaTela: fixo`; utilitários `ds-edge-*`; Header,
  Footer, Sidebar, Drawer, folha do Menu, Dialog e CommandPalette em
  tela cheia consomem.
- Auditoria externa (designsystems.surf, 24/12/2026): papéis
  `color.text.onColor`, `color.focus.inverse` e `color.border.selected`
  com pares no gate de contraste; pesos de borda `border.width.*`
  (hairline 0,5px a emphasis 3px) consumidos pelo núcleo; categorias de
  gráfico `color.chart.category.01–08` por modo com gate de contraste e
  ΔE; camadas escuras das demos corrigidas para clarear ao subir, com
  gate estrutural. Decisões mantidas registradas em
  `docs/decisoes-auditoria-externa.md`.
- Fundação de layout (24/12/2026): 26 tokens `layout.*` — breakpoints
  640/768/1024/1280/1536, container 1180 (narrow 1080, wide 1440) com
  gutters 16/24/32, grade 4/8/12, larguras de superfície (dialog
  24/30/42rem, drawer, sidebar, menu, campo, leitura, header).
  Utilitários `ds-container`/`ds-grid`, variantes `ds-dialog--small/large`;
  componentes consomem os tokens em vez de larguras soltas.
- 9 componentes novos no núcleo CSS/HTML (expansão de 19/12/2026, ordem do
  mantenedor): Autocomplete/Combobox (filtro sem acento, teclado completo,
  aria-activedescendant), Skeleton, Progress (determinado/indeterminado),
  Stepper, DataGrid (ordenação, seleção e paginação sobre a Table),
  DatePicker (calendário pt-BR acessível, digitação dd/mm/aaaa), Rating,
  TreeView e Drawer. Total: **48 componentes, 368 tokens de componente**.
  Cada um com página, preview vivo, tokens justificados, regras novas no
  verificador e evals de uso incorreto (eval-20/21).
- Ícones Lucide novos: star, calendar, chevron-left.

## [0.1.0] — 2026-12-18 (experimental, ainda não publicado)

Primeira versão pronta para publicar, com as 15 decisões do mantenedor
implementadas localmente. Publicação aguarda ordem explícita dele.

### Adicionado
- 39 componentes experimentais em HTML/CSS + JS: os 8 iniciais (Button,
  Input, Select, Checkbox, Card, Dialog, Tabs, Toast), mais Radio, Switch,
  Textarea, Badge, Avatar, Accordion, Breadcrumb e Table (com Button danger
  e loading), mais a expansão de cobertura do portfólio e do Design Grimoar
  (Link, IconButton, Tag, Kbd, Divider, Callout, CodeBlock, Figure, Slider,
  EmptyState, Pagination, Menu, SearchField, CommandPalette, Header, Footer,
  Sidebar, ListRow, SkipLink, MediaCard, Stat, Timeline, DescriptionList) e
  fundação de prosa/eyebrow. 7 padrões de composição. Matriz em
  `docs/cobertura-portfolio-grimoar.md`.
- Tokens DTCG 2025.10 como fonte canônica, Style Dictionary 5.8.1 como
  transformador, gates de cobertura/contraste AA/justificativa.
- Cerne como marca-mãe + Demo Terracota + Demo Floresta, claro e escuro
  oficiais (`data-brand` + `data-mode`, `prefers-color-scheme` por padrão).
  IDs antigos `brand-a/b/c` removidos (mapeamento no manifesto).
- Tipografia própria proposta (Fraunces, Hanken Grotesk, IBM Plex Mono —
  OFL, self-hosted), ícones Lucide (ISC), motion por tokens com
  `prefers-reduced-motion`.
- Símbolo do Cerne em SVG (anéis de crescimento + núcleo) e favicon.
- Interface para agentes: manifesto, `llms.txt`, CLI verificadora, MCP
  local, evals determinísticas, exceções com expiração, auditor de drift.
- Licença MIT, README pt-BR + EN, CI do GitHub Actions preparado/ativado
  localmente, teste de consumo fora do monorepo.

### Limites conhecidos
- Sem pacote React (camada futura sobre o núcleo CSS/HTML), sem Storybook.
- Acessibilidade AA garantida nos pares declarados; sem axe em navegador
  nem revisão manual com tecnologia assistiva neste ambiente.
- MCP não testado num cliente real; ponte Elyx não validada (instalação
  no Mac pendente). Fontes e símbolo são propostas visuais para aprovação.
