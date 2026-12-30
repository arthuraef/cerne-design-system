---
titulo: "Kbd"
resumo: "Tecla ou atalho em chip mono, para ensinar o caminho rápido."
status: "experimental"
anatomia:
  - "símbolo da tecla ou combinação"
variantes:
  - "tecla única — Esc, ↵"
  - "combinação — ⌘K, Ctrl+K"
  - "sequência — ↑↓ com separador em texto"
tamanhos:
  - "único — acompanha o texto vizinho"
estados:
  - "estático — Kbd não é botão"
acessibilidade:
  - "Atalho também escrito em palavras quando é essencial"
  - "Não é focável nem clicável"
  - "Some em telas de toque quando o atalho não existe"
tokens:
  - "component.kbd.background"
  - "component.kbd.text"
  - "component.kbd.border"
  - "component.kbd.radius"
quandoUsar:
  - "Ensinar um atalho de teclado junto à ação: buscar, salvar, abrir a paleta"
  - "Documentar teclas em ajuda, dica de SearchField ou CommandPalette"
  - "Mostrar a tecla exata quando o caminho rápido faz parte do uso"
quandoNaoUsar:
  - "Para categoria ou filtro tocável — use Tag"
  - "Para status em palavras — use Badge"
  - "Para código executável ou comando de terminal — use CodeBlock"
relacionados:
  - "tag — quando a cápsula classifica ou filtra conteúdo"
  - "code-block — quando o texto mono é código para copiar"
  - "command-palette — quando o atalho abre a busca global"
faca:
  - "Mostre junto da ação que ele acelera"
  - "Use o símbolo da plataforma da pessoa"
  - "Mantenha a ação possível sem teclado"
naoFaca:
  - "Não esconda função só atrás de atalho"
  - "Não use Kbd como botão"
  - "Não invente atalho que o produto não tem"
---

## Anatomia

Tecla ou atalho em chip mono, para ensinar o caminho rápido. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

tecla única — Esc, ↵; combinação — ⌘K, Ctrl+K; sequência — ↑↓ com separador em texto.

## Estados

estático — Kbd não é botão.

## Acessibilidade

Atalho também escrito em palavras quando é essencial Não é focável nem clicável Some em telas de toque quando o atalho não existe. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Mostre junto da ação que ele acelera Use o símbolo da plataforma da pessoa Mantenha a ação possível sem teclado. Não esconda função só atrás de atalho Não use Kbd como botão Não invente atalho que o produto não tem Quando não usar: Ação clicável é Button ou IconButton; dica de campo é ajuda do SearchField.
