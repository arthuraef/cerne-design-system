# @cerne/react — camada React local (não publicada)

Camada React do Cerne sobre **React Aria Components** (Apache 2.0):
o Aria resolve o comportamento acessível, o Cerne continua dono do visual
(classes `ds-*` e tokens `--ds-*` do núcleo CSS/HTML).

## Estado

Spike de 19/12/2026 (Dialog e Menu) expandido no mesmo dia, por ordem do
mantenedor, para 16 componentes seguindo os contratos em
`apps/docs/src/content/componentes/`. Pacote `private: true`; publicar é
decisão separada.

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
| `CerneSelect` | **select nativo** | o verbete proíbe dropdown customizado |
| `CerneSlider` | Aria Slider | readout com unidade |
| `CerneCheckbox` | Aria Checkbox | ajuda, indeterminado |
| `CerneRadioGroup` | Aria RadioGroup | grupo nomeado, erro no grupo |
| `CerneSwitch` | Aria Switch | efeito imediato |
| `CerneSearchField` | Aria SearchField | limpar devolve o foco |
| `CerneInput` | Aria TextField | rótulo, ajuda, erro em texto |
| `CerneTextarea` | Aria TextField | contador só com limite real |

Fora por enquanto: CommandPalette e Table (difíceis no Aria — ListBox/Grid
ou componente próprio) e os presentacionais restantes (Card, Avatar,
Accordion etc.), que são só vestir `ds-*` quando houver uso.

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

- `aria-haspopup="true"` no Menu (o verbete diz `"menu"`; ambos válidos).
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

## Verificação

```bash
npm install
npm test   # tsc (build + tipos) e testes de render/comportamento em jsdom
```

Os testes provam render, classes `ds-*`, estados ARIA e interações
principais (Tabs por seta, loading bloqueado, toggle, remover Tag, erro
associado, contador, readout). Não provam: leitor de tela real, navegador
real, SSR do modal.
