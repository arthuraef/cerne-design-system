---
titulo: "Tag"
resumo: "Categoria ou filtro em cápsula; diferente de Badge, pode ser interativa."
status: "experimental"
anatomia:
  - "rótulo da categoria"
  - "ícone de remover opcional na variante removível"
variantes:
  - "estática — categoria de um registro"
  - "link — leva à lista da categoria"
  - "filtro — botão com aria-pressed"
  - "removível — com ação de remover nomeada"
tamanhos:
  - "único — cápsula compacta"
estados:
  - "default"
  - "hover nas variantes interativas"
  - "selecionada — filtro ativo com aria-pressed=true"
  - "focus-visible"
  - "disabled — filtro indisponível esmaecido, sem hover"
  - "alvo — interativa com 44px; estática segue compacta; remover com 44px sem inflar a cápsula"
acessibilidade:
  - "Filtro anuncia pressionado; estática não recebe foco"
  - "Remover tem nome acessível com a categoria"
  - "Selecionada não depende só de cor: aria-pressed diz o estado"
tokens:
  - "component.tag.background"
  - "component.tag.text"
  - "component.tag.border"
  - "component.tag.selectedBackground"
  - "component.tag.selectedText"
  - "component.tag.hoverBackground"
  - "component.tag.selectedHoverBackground"
  - "component.tag.radius"
quandoUsar:
  - "Categoria, filtro ou tema em cápsula, que pode ser tocada, selecionada ou removida"
  - "Mostrar filtros ativos que a pessoa pode desfazer um a um"
  - "Etiquetar itens por assunto em listas e buscas"
quandoNaoUsar:
  - "Para status não clicável de um item — use Badge"
  - "Para marcar opções num formulário com envio — use Checkbox"
  - "Para atalho de teclado em chip mono — use Kbd"
relacionados:
  - "badge — quando é só status, sem interação"
  - "checkbox — quando a escolha entra num formulário"
  - "kbd — quando o chip ensina uma tecla, não uma categoria"
faca:
  - "Use para categoria, tema e filtro"
  - "Mantenha vocabulário curto e consistente"
  - "Mostre filtros ativos e como limpar"
naoFaca:
  - "Não use Tag para status — isso é Badge"
  - "Não transforme toda palavra em Tag"
  - "Não esconda filtro ativo sem indicação"
---

## Anatomia

Categoria ou filtro em cápsula; diferente de Badge, pode ser interativa. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

estática — categoria de um registro; link — leva à lista da categoria; filtro — botão com aria-pressed; removível — com ação de remover nomeada.

## Estados

default; hover nas variantes interativas; selecionada — filtro ativo com aria-pressed=true; focus-visible.

## Acessibilidade

Filtro anuncia pressionado; estática não recebe foco Remover tem nome acessível com a categoria Selecionada não depende só de cor: aria-pressed diz o estado. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use para categoria, tema e filtro Mantenha vocabulário curto e consistente Mostre filtros ativos e como limpar. Não use Tag para status — isso é Badge Não transforme toda palavra em Tag Não esconda filtro ativo sem indicação Quando não usar: Status é Badge; ação é Button; escolha única em formulário é Radio.
