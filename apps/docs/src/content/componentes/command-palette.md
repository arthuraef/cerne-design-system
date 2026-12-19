---
titulo: "CommandPalette"
resumo: "Busca global em dialog: digitar, filtrar, navegar por teclado e abrir."
status: "experimental"
anatomia:
  - "dialog modal com overlay"
  - "SearchField no topo"
  - "filtros em Tag opcionais"
  - "resultados com título, trecho e realce"
  - "rodapé com dicas de teclado"
  - "estado vazio explicado"
variantes:
  - "busca — resultados de conteúdo"
  - "com filtros — categoria e tag combinam com o termo"
  - "tela cheia no mobile — sem dicas de teclado"
tamanhos:
  - "único — largura de leitura, altura limitada"
estados:
  - "fechada"
  - "aberta — foco no campo"
  - "resultado selecionado — aria-selected"
  - "sem resultado — EmptyState em texto"
acessibilidade:
  - "⌘K/Ctrl+K abre, Esc fecha, setas navegam, Enter abre"
  - "Resultado selecionado anunciado e visível"
  - "Realce do termo não é o único sinal do resultado"
tokens:
  - "component.commandPalette.background"
  - "component.commandPalette.border"
  - "component.commandPalette.overlay"
  - "component.commandPalette.resultText"
  - "component.commandPalette.resultSecondary"
  - "component.commandPalette.resultSelectedBackground"
  - "component.commandPalette.highlightBackground"
  - "component.commandPalette.highlightText"
  - "component.commandPalette.radius"
faca:
  - "Abra de qualquer lugar com o mesmo atalho"
  - "Mostre categoria e trecho para decidir sem abrir"
  - "Mantenha filtros ativos visíveis e limpáveis"
naoFaca:
  - "Não esconda busca essencial só no atalho"
  - "Não abra paleta sem devolver o foco ao fechar"
---

## Anatomia

Busca global em dialog: digitar, filtrar, navegar por teclado e abrir. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

busca — resultados de conteúdo; com filtros — categoria e tag combinam com o termo; tela cheia no mobile — sem dicas de teclado.

## Estados

fechada; aberta — foco no campo; resultado selecionado — aria-selected; sem resultado — EmptyState em texto.

## Acessibilidade

⌘K/Ctrl+K abre, Esc fecha, setas navegam, Enter abre Resultado selecionado anunciado e visível Realce do termo não é o único sinal do resultado. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Abra de qualquer lugar com o mesmo atalho Mostre categoria e trecho para decidir sem abrir Mantenha filtros ativos visíveis e limpáveis. Não esconda busca essencial só no atalho Não abra paleta sem devolver o foco ao fechar Quando não usar: Busca numa página é SearchField; confirmação é Dialog.
