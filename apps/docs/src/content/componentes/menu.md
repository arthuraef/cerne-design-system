---
titulo: "Menu"
resumo: "Lista de ações ou opções que abre de um botão e fecha com Esc."
status: "experimental"
anatomia:
  - "botão com aria-haspopup e aria-expanded"
  - "lista flutuante de itens"
  - "marca de selecionado quando é escolha"
variantes:
  - "ações — executar e fechar"
  - "escolha — menuitemradio com selecionado marcado"
  - "idioma — código, nome e marca no ativo"
  - "adaptativo (ds-menu--adaptive) — mesma seleção; no compacto (<640px) abre como folha na base da tela"
tamanhos:
  - "único — largura mínima de leitura"
estados:
  - "fechado"
  - "aberto — foco no item selecionado ou primeiro"
  - "item sob teclado/cursor"
  - "item pressionado — um degrau além do hover"
  - "item desabilitado — texto apagado, sem hover, fora das setas"
  - "compacto adaptativo — folha com título visível e itens de 48px"
acessibilidade:
  - "Setas percorrem pulando itens desabilitados; Esc fecha e devolve o foco"
  - "Clique fora fecha"
  - "Selecionado anunciado com aria-checked"
tokens:
  - "component.menu.background"
  - "component.menu.border"
  - "component.menu.itemText"
  - "component.menu.itemHoverBackground"
  - "component.menu.itemSelectedText"
  - "component.menu.itemDisabledText"
  - "component.menu.itemPressedBackground"
  - "component.menu.radius"
quandoUsar:
  - "Agrupar ações secundárias atrás de um gatilho: editar, duplicar, arquivar, excluir"
  - "Lista de opções que abre de um botão e fecha com Esc, sem sair do contexto"
  - "Ações de um item de lista ou cartão que não cabem todas visíveis"
quandoNaoUsar:
  - "Para escolher um valor de formulário — use Select"
  - "Para navegar entre áreas do produto — use Sidebar ou Header"
  - "Para decisão modal com consequência — use Dialog"
relacionados:
  - "select — quando a escolha preenche um campo"
  - "dialog — quando a ação pede confirmação com consequência"
  - "icon-button — o gatilho típico do menu de mais opções"
faca:
  - "Use para poucas ações relacionadas ao botão que abre"
  - "Nomeie o botão pelo contexto: Idioma, Opções do projeto"
  - "Ordene por frequência de uso e separe a ação destrutiva no fim"
naoFaca:
  - "Não esconda navegação principal em menu"
  - "Não use Menu para formulário — isso é Select"
  - "Não deixe o Menu aberto ao navegar ou ao perder o foco"
---

## Anatomia

Lista de ações ou opções que abre de um botão e fecha com Esc. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

ações — executar e fechar; escolha — menuitemradio com selecionado marcado; idioma — código, nome e marca no ativo. Adaptativo por contexto (`ds-menu--adaptive`, React `adaptive`): no desktop a seleção abre como menu ancorado ao botão; no compacto (abaixo de 640px), como folha ancorada na base da tela, com título e alvo de toque de 48px. Mesmo DOM, mesmo teclado, mesmo `aria-checked`. Escolha em formulário é o Select, com painel próprio do Cerne e folha na base no compacto.

## Estados

fechado; aberto — foco no item selecionado ou primeiro habilitado; item sob teclado/cursor; item pressionado; item desabilitado, que as setas pulam e o clique ignora. Item com alvo mínimo de 44px.

## Acessibilidade

Setas percorrem pulando desabilitados, Esc fecha e devolve o foco Clique fora fecha Selecionado anunciado com aria-checked. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use para poucas ações relacionadas ao botão Nomeie o botão pelo contexto: Idioma, Opções. Não esconda navegação principal em menu Não use Menu para formulário — isso é Select Quando não usar: Escolha em formulário é Select; alternar painel é Tabs; ação direta é Button.

Na folha ancorada na base, os cantos inferiores seguem a curva da tela; os superiores usam o raio da marca (contrato de cantos da tela nos fundamentos).
