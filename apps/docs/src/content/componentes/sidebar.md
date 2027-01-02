---
titulo: "Sidebar"
resumo: "Navegação lateral por seções, com item atual e vazio explicado."
status: "experimental"
anatomia:
  - "busca opcional no topo"
  - "títulos de seção"
  - "itens com item atual marcado"
  - "vazio de seção em texto"
variantes:
  - "editorial — seções numeradas ou nomeadas"
  - "com busca — gatilho da CommandPalette no topo"
tamanhos:
  - "único — coluna fixa com rolagem própria"
estados:
  - "item atual com aria-current"
  - "hover"
  - "item com alvo mínimo de 44px"
  - "seção vazia — Em curadoria, sem link falso"
acessibilidade:
  - "nav rotulada; item atual anunciado"
  - "Some no mobile só com alternativa de navegação"
  - "Título de seção não é link disfarçado"
  - "Item de navegação com alvo mínimo de 44px"
tokens:
  - "component.sidebar.background"
  - "component.sidebar.border"
  - "component.sidebar.sectionTitle"
  - "component.sidebar.itemText"
  - "component.sidebar.itemHoverBackground"
  - "component.sidebar.itemCurrentText"
  - "component.sidebar.emptyText"
quandoUsar:
  - "Navegação lateral por seções de um produto, com item atual marcado"
  - "Área de trabalho com muitas seções pares que a pessoa alterna o dia todo"
  - "Estrutura visível de onde a pessoa está e para onde pode ir"
quandoNaoUsar:
  - "Para poucos destinos principais no topo — use Header"
  - "Para painéis do mesmo objeto sem trocar de área — use Tabs"
  - "Para detalhe que abre ao lado sem sair da página — use Drawer"
relacionados:
  - "header — quando a navegação é curta e fica no topo"
  - "tabs — quando a troca é de painel, não de área"
  - "drawer — quando o painel é temporário e modal"
faca:
  - "Agrupe por domínio ou capítulo real, com título de grupo"
  - "Mostre onde a pessoa está: item atual marcado e visível sem rolar"
  - "Ordem estável entre páginas, igual à ordem de leitura do conteúdo"
naoFaca:
  - "Não use Sidebar para três links — isso é Header"
  - "Não deixe seção vazia sem explicação"
  - "Não esconda a Sidebar no mobile sem botão que a abra"
---

## Anatomia

Navegação lateral por seções, com item atual e vazio explicado. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

editorial — seções numeradas ou nomeadas; com busca — gatilho da CommandPalette no topo.

## Estados

item atual com aria-current; hover; item com alvo mínimo de 44px; seção vazia — Em curadoria, sem link falso.

## Acessibilidade

nav rotulada; item atual anunciado Some no mobile só com alternativa de navegação Título de seção não é link disfarçado. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Agrupe por domínio ou capítulo real Mostre onde a pessoa está. Não use Sidebar para três links — isso é Header Não deixe seção vazia sem explicação Quando não usar: Poucos destinos são Header; trilha é Breadcrumb.

Coluna encostada à esquerda: os cantos esquerdos seguem a curva da tela (contrato de cantos da tela nos fundamentos).
