# Componentes do Cerne

HTML/CSS acessível + comportamento sem dependências — o **núcleo** do Cerne.
Decisão do mantenedor (18/12/2026): CSS/HTML como núcleo, React por cima
depois, sem reescrever o contrato. Licença MIT.

- `src/cerne.css` — visual dos 39 componentes (Button, Input, Select,
  Checkbox, Card, Dialog, Tabs, Toast, Radio, Switch, Textarea, Badge,
  Avatar, Accordion, Breadcrumb, Table, Link, IconButton, Tag, Kbd, Divider,
  Callout, CodeBlock, Figure, Slider, EmptyState, Pagination, Menu,
  SearchField, CommandPalette, Header, Footer, Sidebar, ListRow, SkipLink,
  MediaCard, Stat, Timeline, DescriptionList) e da fundação de prosa/eyebrow,
  consumindo tokens semânticos/de
  componente (`--ds-*`, gerados por Style Dictionary em
  `packages/tokens/dist/themes.css`). Cor, raio, fonte, motion e ícone
  brutos são proibidos e verificados por teste/auditor. Ícones Lucide via
  classe `ds-icon` (decorativo: `aria-hidden`; só-ícone: `aria-label`).
- `src/fonts.css` — @font-face self-hosted das fontes próprias propostas
  (Sora/Gabarito/Chivo Mono, OFL; arquivos em `assets/fonts/`).
- `src/cerne.js` — comportamento que o HTML nativo não entrega: teclado
  das Tabs (setas/Home/End, roving tabindex), Dialog via `showModal`, Toast,
  contador do Textarea, Accordion de abertura única, Table ordenável, Avatar
  com fallback, Button loading sem clique, Menu, CommandPalette (⌘K, filtros,
  setas), copiar com feedback, readout do Slider e limpar busca. Marcação
  declarativa via atributos `data-ds-*` documentados na documentação.

Cada componente tem página e preview vivo no site (`apps/docs`).
Contratos experimentais (0.1.0);
nenhuma garantia global de acessibilidade deve ser inferida.
