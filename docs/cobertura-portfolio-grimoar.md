# Cobertura — portfólio arthuraef.com + Design Grimoar

Ordem do mantenedor em 18/12/2026, 21:48 -03 (“crie mais 8 componentes e/ou
variações”) ampliada às 21:50 -03 (“quantidade suficiente para abranger todos
os componentes do meu portfolio e grimoar”). Critério de conclusão:
**cobertura**, não contagem inflada. Cada elemento de interface dos dois sites
tem equivalente no Cerne como **componente**, **variação**, **padrão** ou
**fundação**; **exceção** só para conteúdo/arte específica de um site, com os
primitivos dela existentes no sistema.

Fontes auditadas somente em leitura, sem alterar nenhum dos dois projetos:
portfólio pelo clone local `~/workspace/portfolio-quickwins/repo`
(`templates/`, `templates/partials/`, `assets/design-system.css`,
`assets/portfolio-core.js`, `src/markdown.mjs`, `content/`, páginas geradas),
conferido ao vivo em home, Sobre, Artigos, case TFSports e 404 — o site ao
vivo confere com o clone e nenhum elemento extra foi encontrado. Grimoar pelo
código em `~/workspace/grimoar/repo/docs/src` (components, layouts, pages,
styles) + scripts públicos de i18n/busca. Código morto sem markup e conteúdo
em JSON que não renderiza não foram contados como elemento.

Resultado: **39 componentes** (8 iniciais + 8 da primeira ordem + 23 de
cobertura), **266 tokens de componente**, **7 padrões** e fundação de
prosa/eyebrow. Button ganhou as variações **danger** e **loading**.

## Design Grimoar — 58 elementos

| Elemento | Equivalente no Cerne | Classe | Estado |
|---|---|---|---|
| Sidebar fixa com rolagem própria | Sidebar | componente | criado agora |
| Botão de busca da sidebar com ⌘K | SearchField (gatilho) + Kbd | variação | criado agora |
| Item de navegação da sidebar (ativo/hover/ellipsis) | Sidebar item com `aria-current` | variação | criado agora |
| Título de seção/domínio na sidebar | Sidebar section title | variação | criado agora |
| “Em curadoria...” na sidebar | Sidebar empty / EmptyState | variação | criado agora |
| Header fixo com blur, uma linha no mobile | Header | componente | criado agora |
| Logo-link do Grimoar | Header brand (primitivo); marca é do site | exceção | exceção declarada |
| Breadcrumbs do verbete no header | Breadcrumb | componente | criado agora |
| Botão/ícone de busca no header | IconButton / SearchField gatilho | variação | criado agora |
| Toggle de tema claro/escuro | IconButton com `aria-pressed` | variação | criado agora |
| Botão de idioma (bandeira/PT-BR) | Menu (gatilho) | variação | criado agora |
| Dropdown de idioma | Menu | componente | criado agora |
| Opção de idioma com check | Menu item `menuitemradio` | variação | criado agora |
| Footer com tagline e link | Footer | componente | criado agora |
| Atalhos ⌘K/Esc/↑↓/↵ | Kbd | componente | criado agora |
| Kicker/eyebrow editorial | `ds-eyebrow` | fundação | criado agora |
| H1 pôster “DESIGN GRIMOAR®” | tipografia display (primitivo); composição é do site | exceção | exceção declarada |
| Manifesto serifado da home | padrão Hero com busca | padrão | criado agora |
| Busca hero (gatilho) | SearchField gatilho da CommandPalette | variação | criado agora |
| Pills de busca rápida | Tag de ação | variação | criado agora |
| Rótulo lateral de seção | `ds-eyebrow` + layout do padrão Índice | fundação | criado agora |
| Título e descrição de seção | prosa/display | fundação | criado agora |
| Linha editorial clicável (domínios e A–Z) | ListRow | componente | criado agora |
| Linha editorial vazia/desabilitada | ListRow vazia (não é link) | variação | criado agora |
| Verbete em destaque invertido | MediaCard featured (rotação diária é regra do site) | variação | criado agora |
| Cabeçalho de verbete (kicker/título/divisória) | padrão Cabeçalho de verbete e de case | padrão | criado agora |
| Resumo “EM ESSÊNCIA” | padrão Cabeçalho + Callout | padrão | criado agora |
| Figura interativa (container) | Figure | componente | criado agora |
| Slider da curva de Hick + leitura ao vivo | Slider com readout (a curva em si é conteúdo do verbete) | componente | criado agora |
| Legenda de figura | Figure caption | variação | criado agora |
| Bloco “Mencionado em (n)” | padrão de lista com ListRow | padrão | criado agora |
| Item de backlink | ListRow | variação | criado agora |
| Anterior/próximo verbete | Pagination | componente | criado agora |
| H1 do corpo sem numeração | prosa/display | fundação | criado agora |
| H2/H3 do verbete | `ds-prose` | fundação | criado agora |
| Parágrafo com strong/em | `ds-prose` | fundação | criado agora |
| Listas com marcadores | `ds-prose` | fundação | criado agora |
| Link inline na prosa | Link | componente | criado agora |
| WikiLink resolvido | Link | variação | criado agora |
| WikiLink pendente pontilhado | Link pending (span, não link) | variação | criado agora |
| Blockquote (latente no CSS) | Callout/Blockquote | variação | criado agora |
| Código inline | `ds-prose code` | fundação | criado agora |
| Bloco de código/diagrama ASCII | CodeBlock | componente | criado agora |
| Tabela markdown responsiva | Table | componente | criado agora |
| Imagem markdown (latente) | Figure / `ds-prose img` | fundação | criado agora |
| `hr` oculto por decisão editorial | Divider existe; ocultar é decisão do site | exceção | exceção declarada |
| Chip de tag (latente, filtros Pagefind) | Tag | componente | criado agora |
| Backdrop da busca | CommandPalette (dialog/backdrop) | variação | criado agora |
| Command palette ⌘K/Esc, fullscreen no mobile | CommandPalette | componente | criado agora |
| Campo de busca com debounce/foco | SearchField | componente | criado agora |
| Filtros facetados em pills | Tag filtro com `aria-pressed` | variação | criado agora |
| Botão Filtros mobile + badge de contagem | CommandPalette + Tag + Badge | padrão | criado agora |
| Fechar × no mobile | IconButton rotulado | variação | criado agora |
| Item de resultado de busca selecionável | CommandPalette result | variação | criado agora |
| Badge de categoria/contagem | Badge | componente | criado agora |
| Realce `mark` nos resultados | `ds-prose mark` / highlight da palette | fundação | criado agora |
| Estados inicial/carregando/sem resultado/erro | EmptyState + estados da CommandPalette | componente | criado agora |
| Rodapé da palette com dicas de teclado | CommandPalette foot + Kbd | padrão | criado agora |

## Portfólio arthuraef.com — 62 elementos

| Elemento | Equivalente no Cerne | Classe | Estado |
|---|---|---|---|
| Skip link | SkipLink | componente | criado agora |
| App shell em duas colunas + container | padrão Header + Sidebar | padrão | criado agora |
| Sidebar desktop fixa | Sidebar | componente | criado agora |
| Wordmark em texto, sem logo gráfico | Header/Sidebar brand (primitivo); marca é do site | exceção | exceção declarada |
| Link de nav da sidebar com indicador | Sidebar item com `aria-current` | variação | criado agora |
| Header mobile fixo com blur | Header | componente | criado agora |
| Link de nav mobile | Header link com `aria-current` | variação | criado agora |
| Footer com ano automático | Footer | componente | criado agora |
| Favicon | símbolo/brand (primitivo); marca é do site | exceção | exceção declarada |
| Ícone de linha com deslocamento no hover | Lucide por token + motion | fundação | já existia |
| Link com sublinhado progressivo | Link | variação | criado agora |
| Text-link de ação externo/download | Link external/download | variação | criado agora |
| Botão copiar e-mail com feedback | Button/IconButton com `data-ds-copy` | variação | criado agora |
| Anel de foco visível | anel de foco por token | fundação | já existia |
| Texto só para leitor de tela | `ds-visually-hidden` | fundação | criado agora |
| Reveal on scroll | tokens de motion (primitivo); coreografia é do site | exceção | exceção declarada |
| Transição de página/FLIP da capa | tokens de motion (primitivo); coreografia é do site | exceção | exceção declarada |
| Título display com máscara animada | tipografia display (primitivo); animação é do site | exceção | exceção declarada |
| Hero intro sem kicker/CTA sólido | padrão Hero | padrão | criado agora |
| Linha de ações profissionais no mobile | padrão Hero + Link/Button | padrão | criado agora |
| Card de case inteiro clicável | MediaCard | componente | criado agora |
| Mídia do card 16:9 | MediaCard media | variação | criado agora |
| Caption sobreposta com gradiente/blur | MediaCard overlay | variação | criado agora |
| Eyebrow empresa · ano | `ds-eyebrow` / MediaCard eyebrow | fundação | criado agora |
| Título do card | MediaCard title | variação | criado agora |
| Tags em texto corrido, não chips | MediaCard tags-text (Tag só quando filtra/age) | variação | criado agora |
| Cabeçalho de página título + lead | padrão Cabeçalho | padrão | criado agora |
| Linha de artigo thumb + conteúdo | MediaCard horizontal / ListRow com mídia | variação | criado agora |
| Thumb quadrada de artigo | MediaCard media | variação | criado agora |
| Título de artigo externo | Link external | variação | criado agora |
| Resumo de artigo | MediaCard text / prosa | variação | criado agora |
| Back link com seta | Link / Breadcrumb | variação | criado agora |
| Header do case título + subtítulo | padrão Cabeçalho de verbete e de case | padrão | criado agora |
| Metadados `dl` rótulo/valor | DescriptionList | componente | criado agora |
| Link de protótipo (só template) | Link external | variação | criado agora |
| Figura de capa do case | Figure | componente | criado agora |
| Legenda de figura/capa | Figure caption | variação | criado agora |
| Resumo Problema/Atuação/Resultado | padrão com Card/Callout em grade | padrão | criado agora |
| Bloco com heading lateral | padrão de seção + prosa | padrão | criado agora |
| Prose rich-text | `ds-prose` | fundação | criado agora |
| Listas rich-text com marcador | `ds-prose` | fundação | criado agora |
| Blockquote rich-text (suporte sem ocorrência) | Callout/Blockquote | variação | criado agora |
| Formatação inline rich-text | `ds-prose` (link/strong/em/code/hr) | fundação | criado agora |
| Par Problema → Decisão | padrão com Callout/Card | padrão | criado agora |
| Galeria de figuras com legenda | Figure + grade de figuras | componente | criado agora |
| Linha de resultado mudança → métrica + nota | ListRow/Stat quando é número de destaque | variação | criado agora |
| Lista de aprendizados (só template) | `ds-prose` (lista) | fundação | criado agora |
| Quote de destaque + autor (só template) | Callout/Blockquote | variação | criado agora |
| Card próximo case | Pagination / MediaCard | variação | criado agora |
| Retrato quadrado com parallax | Figure (parallax é coreografia do site) | componente | criado agora |
| Bio em parágrafos | `ds-prose` | fundação | criado agora |
| Accordion de experiência nativo | Accordion | componente | criado agora |
| Trigger empresa/cargo/período/ícone | Accordion summary | variação | criado agora |
| Painel de detalhe da experiência | Accordion panel + prosa | variação | criado agora |
| Bloco de formação | Timeline / DescriptionList | variação | criado agora |
| Ghost 404 decorativo gigante | eyebrow/Button (primitivos); arte é do site | exceção | exceção declarada |
| Eyebrow `[ Erro 404 ]` | `ds-eyebrow` | fundação | criado agora |
| Botão pill primário da 404 | Button primary | variação | criado agora |
| Botão pill ghost da 404 | Button secondary/ghost | variação | criado agora |
| Nota da 404 com divisor e link do Grimoar | padrão Página 404 + Callout/Divider | padrão | criado agora |
| Link de e-mail `mailto:` | Link | variação | criado agora |
| Página de redirect com fallback | Link de fallback (primitivo); redirect é do site | exceção | exceção declarada |

## Não criado de propósito

- **SegmentedControl**: idioma é Menu e tema é IconButton toggle nos dois
  sites; nenhum elemento auditado pede controle segmentado.
- **Tooltip customizado**: só existe `title` nativo no WikiLink pendente,
  coberto pela variação Link pending com explicação em texto.
- **Progress/Skeleton**: nenhum elemento auditado nos dois sites os usa;
  estados de busca são EmptyState/texto, sem fingir carregamento.
- **Card de case e card de artigo** são variantes de **MediaCard** porque o
  contrato é o mesmo: mídia opcional, eyebrow, título como entregável,
  texto/tags e um único destino. **Destaque do Grimoar** é a variante
  featured invertida do mesmo contrato.
