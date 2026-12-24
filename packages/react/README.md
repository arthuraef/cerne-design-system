# @cerne/react — camada React local (não publicada)

Camada React do Cerne sobre **React Aria Components** (Apache 2.0):
o Aria resolve o comportamento acessível, o Cerne continua dono do visual
(classes `ds-*` e tokens `--ds-*` do núcleo CSS/HTML).

## Estado

Spike de 19/12/2026 (Dialog e Menu) expandido no mesmo dia, por ordem do
mantenedor, até a **cobertura total do núcleo: 48/48 componentes** seguindo
os contratos em `apps/docs/src/content/componentes/`. Pacote
`private: true`; publicar é decisão separada.

| Componente | Base | Contrato |
|---|---|---|
| `CerneDialog` | Aria Modal | confirmação, foco na ação segura |
| `CerneMenu` | Aria Menu | ações ou escolha/idioma |
| `CerneButton` | Aria Button | primary/secondary/ghost/danger, sm/md/lg, loading |
| `CerneIconButton` | Aria Button/ToggleButton/Link | nome obrigatório, toggle, link |
| `CerneLink` | Aria Link | externo avisa; pendente não é link |
| `CerneBadge` | texto | status em palavras, nunca clicável |
| `CerneTag` | ToggleButton/Link/texto | estática, link, filtro, removível |
| `CerneTabs` | Aria Tabs | setas/Home/End, roving tabindex |
| `CerneSelect` | **select nativo** | o contrato proíbe dropdown customizado |
| `CerneSlider` | Aria Slider | readout com unidade |
| `CerneCheckbox` | Aria Checkbox | ajuda, indeterminado |
| `CerneRadioGroup` | Aria RadioGroup | grupo nomeado, erro no grupo |
| `CerneSwitch` | Aria Switch | efeito imediato |
| `CerneSearchField` | Aria SearchField | limpar devolve o foco |
| `CerneInput` | Aria TextField | rótulo, ajuda, erro em texto |
| `CerneTextarea` | Aria TextField | contador só com limite real |
| `CerneAutocomplete` | Aria ComboBox | filtro sem acento/caixa, valor livre opcional, vazio explicado |
| `CerneSkeleton` | presentacional | bloco aria-hidden, status único |
| `CerneProgress` | Aria ProgressBar | determinado/indeterminado, valor em texto |
| `CerneStepper` | lista ordenada (sem Aria) | aria-current=step, concluída em texto |
| `CerneDataGrid` | Aria Table + paginação do núcleo | seleção, ordenação, página em texto |
| `CerneDatePicker` | Aria DatePicker/Calendar pt-BR | segmentos dd/mm/aaaa digitáveis |
| `CerneRating` | Aria RadioGroup | radios "N estrelas"; leitura é imagem nomeada |
| `CerneTreeView` | Aria Tree | expandir/selecionar, typeahead |
| `CerneDrawer` | Aria Modal lateral | véu fecha, título nomeia, foco preso |

| `CerneCard` | presentacional | agrupa, nunca clicável no todo |
| `CerneAvatar` / `CerneAvatarGroup` | presentacional | foto/iniciais, presença em texto, excedente nomeado |
| `CerneAccordion` | **details nativo** | contrato pede disclosure nativo; single fecha irmãos |
| `CerneBreadcrumb` | nav/ol nativos | atual sem link, aria-current=page |
| `CerneTable` | **table nativa** | caption, scope, aria-sort, rolagem focável |
| `CerneCallout` | aside/blockquote | citação com fonte em footer |
| `CerneCodeBlock` | pre/code | copiar anuncia em região viva |
| `CerneFigure` / `CerneFigureGallery` | figure/figcaption | legenda diz o que olhar |
| `CerneEmptyState` | presentacional | vazio explicado, ação de saída |
| `CernePagination` | nav de links | anterior/próximo nomeados |
| `CerneKbd` | kbd nativo | estático, nunca focável |
| `CerneDivider` | hr nativo | ou decorativo aria-hidden |
| `CerneHeader` | header/nav | marca ao início, atual anunciado |
| `CerneFooter` | footer/nav | tagline e links nomeados |
| `CerneSidebar` | nav por seções | atual anunciado, vazio explicado |
| `CerneListRow` | link ou div vazia | vazia não é link |
| `CerneSkipLink` | link | primeiro focável, destino main |
| `CerneMediaCard` | link único | case/artigo/destaque/overlay |
| `CerneStat` / `CerneStatRow` | presentacional | valor e rótulo juntos |
| `CerneTimeline` | lista ordenada | período em texto |
| `CerneDescriptionList` | dl/dt/dd | termo/valor semânticos |
| `CerneToast` / `CerneToastRegion` | **role nativo** | alert só no erro; Toast do Aria é UNSTABLE |
| `CerneCommandPalette` | Aria Modal+SearchField+ListBox | filtro sem acento, vazio explicado |

**Cobertura: 48/48.** Nenhum componente do núcleo ficou fora. As exceções
são de base, não de cobertura: onde o contrato exige semântica nativa
(Accordion details, Table, Select) ou a primitiva do Aria é instável
(Toast UNSTABLE), o React usa o HTML nativo vestindo `ds-*` — mesma
decisão já registrada para Select/Stepper.

## Uso

```tsx
import { CerneButton, CerneDialog, CerneMenu } from '@cerne/react';
// ordem de CSS: tokens -> componentes do núcleo -> adaptação React
import '@cerne/tokens/themes.css';
import '@cerne/components/cerne.css';
import '@cerne/react/react.css';
```

Exemplo em `example/App.tsx` (precisa de bundler para rodar no navegador;
o comportamento é provado pelos testes em jsdom).

## Atritos conhecidos com o Aria

- `aria-haspopup="true"` no Menu (o contrato diz `"menu"`; ambos válidos).
- Loading do Button é `isPending` do Aria (`data-pending`, foco mantido,
  ativação bloqueada); o `aria-busy` do contrato não atravessa o Aria.
- RadioGroup do Aria é `div[role=radiogroup]` + Label, não
  `fieldset/legend` do núcleo HTML; nome/descrição equivalentes.
- Checkbox/Radio/Switch escondem o input nativo e marcam estado com
  `data-selected` na raiz — `react.css` veste a caixa visual com os
  mesmos tokens do `:checked` do núcleo.
- Slider do Aria não é `input range` visível: trilho/polegar próprios
  vestidos em `react.css`; o input range existe oculto para a plataforma.
- Modal em portal não renderiza em SSR.
- Progress do Aria é `div[role=progressbar]`, não o `<progress>` nativo
  do núcleo; rótulo/valor em texto preservados.
- Tree do Aria renderiza `role=treegrid` e exige botão chevron próprio
  para expandir; o núcleo usa `role=tree`.
- DataGrid: edição de célula não existe no Aria nem no contrato —
  seleção/ordenação/paginação apenas. Stepper não tem primitiva Aria:
  lista ordenada do núcleo.
- DatePicker expõe `DateValue` do @internationalized/date ao consumidor.
- Accordion/Table/Toast/Select usam semântica nativa por contrato (ou
  API instável no Aria); o comportamento é o da plataforma, testado em
  jsdom nos limites dela.

## Verificação

```bash
npm install
npm test   # tsc (build + tipos) e testes de render/comportamento em jsdom
```

Os testes provam render, classes `ds-*`, estados ARIA e interações
principais (Tabs por seta, loading bloqueado, toggle, remover Tag, erro
associado, contador, readout). Não provam: leitor de tela real, navegador
real, SSR do modal.
