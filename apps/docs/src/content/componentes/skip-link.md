---
titulo: "SkipLink"
resumo: "Atalho de teclado que pula a navegação e vai ao conteúdo."
status: "experimental"
anatomia:
  - "link para o conteúdo principal"
variantes:
  - "único — aparece ao receber foco"
tamanhos:
  - "único — canto superior ao focar"
estados:
  - "oculto até o foco"
  - "visível e focado — primeiro Tab da página"
acessibilidade:
  - "Primeiro elemento focável, destino é o main"
  - "Texto diz para onde pula"
tokens:
  - "component.skipLink.background"
  - "component.skipLink.text"
  - "component.skipLink.radius"
quandoUsar:
  - "Atalho de teclado no início da página que pula a navegação e vai ao conteúdo"
  - "Toda página com Header ou Sidebar repetidos antes do conteúdo principal"
  - "Primeiro foco da página, visível ao receber foco por teclado"
quandoNaoUsar:
  - "Para navegar entre páginas ou seções visíveis — use Link ou Sidebar"
  - "Para voltar um nível na hierarquia — use Breadcrumb"
  - "Para atalho de comando dentro do produto — use CommandPalette"
relacionados:
  - "header — a barra que este atalho permite pular"
  - "link — quando o destino é navegação comum, visível"
  - "breadcrumb — quando o caminho é hierárquico"
faca:
  - "Coloque em toda página com navegação repetida, como primeiro foco"
  - "Garanta que o destino recebe foco ou é alcançável pelo teclado"
  - "Texto nomeia o destino: Ir para o conteúdo, Ir para a busca"
naoFaca:
  - "Não esconda com display none — ele precisa aparecer no foco"
  - "Não aponte para âncora inexistente"
  - "Não deixe o SkipLink visível o tempo todo disputando com o header"
---

## Anatomia

Atalho de teclado que pula a navegação e vai ao conteúdo. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

único — aparece ao receber foco.

## Estados

oculto até o foco; visível e focado — primeiro Tab da página.

## Acessibilidade

Primeiro elemento focável, destino é o main Texto diz para onde pula. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Coloque em toda página com navegação repetida Garanta que o destino recebe foco ou é alcançável. Não esconda com display none Não aponte para âncora inexistente Quando não usar: Navegação é Header ou Sidebar; SkipLink só acelera o teclado.
