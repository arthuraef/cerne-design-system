---
titulo: "IconButton"
resumo: "Ação só com ícone, sempre com nome acessível e alvo de 44px."
status: "experimental"
anatomia:
  - "ícone Lucide decorativo"
  - "rótulo acessível obrigatório via aria-label"
variantes:
  - "fantasma — sem borda, para barras de ferramentas"
  - "com borda — quando precisa se destacar da superfície"
  - "toggle — aria-pressed para tema, favorito e afins"
  - "link — mesma forma navegando, com href"
tamanhos:
  - "sm — 36px em barras densas"
  - "md — 44px, padrão e alvo mínimo confortável"
estados:
  - "default"
  - "hover"
  - "pressionado — aria-pressed=true com fundo de ação"
  - "focus-visible"
  - "disabled com motivo — sem hover, cursor de indisponível"
acessibilidade:
  - "aria-label nomeia a ação, não o desenho do ícone"
  - "Toggle anuncia pressionado ou não"
  - "Alvo de 44px no tamanho padrão"
tokens:
  - "component.iconButton.text"
  - "component.iconButton.hoverBackground"
  - "component.iconButton.pressedBackground"
  - "component.iconButton.pressedText"
  - "component.iconButton.border"
  - "component.iconButton.radius"
quandoUsar:
  - "Ação de ferramenta só com ícone inequívoco: fechar, editar, mais opções, voltar"
  - "Barra de ações densa onde o rótulo textual não cabe, com nome acessível e alvo de 44px"
  - "Gatilho de Menu ou de fechar Dialog e Drawer"
quandoNaoUsar:
  - "Para a ação principal do contexto, que precisa de verbo visível — use Button"
  - "Para navegar a outra página — use Link, com texto do destino"
  - "Para ligar e desligar um estado permanente — use Switch"
relacionados:
  - "button — quando a ação merece rótulo visível"
  - "menu — quando o ícone abre uma lista de ações"
  - "link — quando o destino muda de página"
faca:
  - "Use ícones conhecidos: fechar, buscar, tema"
  - "Mantenha tooltip ou texto perto quando o ícone é ambíguo"
  - "Agrupe ações relacionadas na mesma barra"
naoFaca:
  - "Não use ícone inventado sem rótulo visível perto"
  - "Não esconda ação destrutiva só num ícone"
  - "Não reduza o alvo abaixo de 36px"
---

## Anatomia

Ação só com ícone, sempre com nome acessível e alvo de 44px. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

fantasma — sem borda, para barras de ferramentas; com borda — quando precisa se destacar da superfície; toggle — aria-pressed para tema, favorito e afins; link — mesma forma navegando, com href.

## Estados

default; hover só no habilitado; pressionado — aria-pressed=true com fundo de ação; focus-visible; disabled com motivo, sem responder ao hover.

## Acessibilidade

aria-label nomeia a ação, não o desenho do ícone Toggle anuncia pressionado ou não Alvo de 44px no tamanho padrão. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use ícones conhecidos: fechar, buscar, tema Mantenha tooltip ou texto perto quando o ícone é ambíguo Agrupe ações relacionadas na mesma barra. Não use ícone inventado sem rótulo visível perto Não esconda ação destrutiva só num ícone Não reduza o alvo abaixo de 36px Quando não usar: Ação com texto é Button; navegação com texto é Link; escolha de opções é Menu.
