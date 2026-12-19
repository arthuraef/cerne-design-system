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
  - "seção vazia — Em curadoria, sem link falso"
acessibilidade:
  - "nav rotulada; item atual anunciado"
  - "Some no mobile só com alternativa de navegação"
  - "Título de seção não é link disfarçado"
tokens:
  - "component.sidebar.background"
  - "component.sidebar.border"
  - "component.sidebar.sectionTitle"
  - "component.sidebar.itemText"
  - "component.sidebar.itemHoverBackground"
  - "component.sidebar.itemCurrentText"
  - "component.sidebar.emptyText"
faca:
  - "Agrupe por domínio ou capítulo real"
  - "Mostre onde a pessoa está"
naoFaca:
  - "Não use Sidebar para três links — isso é Header"
  - "Não deixe seção vazia sem explicação"
---

## Anatomia

Navegação lateral por seções, com item atual e vazio explicado. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

editorial — seções numeradas ou nomeadas; com busca — gatilho da CommandPalette no topo.

## Estados

item atual com aria-current; hover; seção vazia — Em curadoria, sem link falso.

## Acessibilidade

nav rotulada; item atual anunciado Some no mobile só com alternativa de navegação Título de seção não é link disfarçado. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Agrupe por domínio ou capítulo real Mostre onde a pessoa está. Não use Sidebar para três links — isso é Header Não deixe seção vazia sem explicação Quando não usar: Poucos destinos são Header; trilha é Breadcrumb.
