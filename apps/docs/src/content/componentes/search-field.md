---
titulo: "SearchField"
resumo: "Busca com ícone, limpar e dica de atalho, ou gatilho que abre a paleta."
status: "experimental"
anatomia:
  - "rótulo visível ou acessível"
  - "ícone de busca decorativo"
  - "input type=search"
  - "limpar opcional"
  - "dica de atalho opcional em Kbd"
variantes:
  - "campo — digita e filtra ou envia"
  - "gatilho — parece campo, abre a CommandPalette"
  - "hero — grande, na abertura da página"
tamanhos:
  - "único — altura confortável de toque"
estados:
  - "default"
  - "foco — um anel só: no contêiner quando o input tem foco, no botão limpar quando ele tem foco, no contêiner do gatilho quando o gatilho tem foco"
  - "com termo — um único limpar visível (o X nativo do type=search é suprimido); sem termo, nenhum limpar"
acessibilidade:
  - "Rótulo nomeia o que se busca"
  - "Limpar devolve o foco ao campo"
  - "Gatilho é botão de verdade, com Enter e Espaço"
tokens:
  - "component.searchField.background"
  - "component.searchField.text"
  - "component.searchField.icon"
  - "component.searchField.border"
  - "component.searchField.hint"
  - "component.searchField.radius"
  - "component.searchField.minHeight"
quandoUsar:
  - "Buscar dentro da página ou da lista atual, com limpar e dica de atalho"
  - "Filtrar itens enquanto digita, quando o resultado aparece na mesma tela"
  - "Gatilho que abre a CommandPalette para busca global"
quandoNaoUsar:
  - "Para busca global de comandos e destinos do produto — use CommandPalette"
  - "Para escolher um item de lista longa com sugestões — use Autocomplete"
  - "Para coletar um dado de formulário — use Input"
relacionados:
  - "command-palette — quando a busca atravessa o produto inteiro"
  - "autocomplete — quando digitar escolhe um valor para o campo"
  - "input — quando o texto é dado, não consulta"
faca:
  - "Diga o escopo no rótulo: Buscar artigos, Buscar cases"
  - "Mantenha o termo visível ao voltar dos resultados"
  - "Limpar aparece só com termo digitado e devolve o foco ao campo"
naoFaca:
  - "Não use placeholder como único rótulo"
  - "Não finja campo que não aceita digitação sem ser botão"
  - "Não apague o termo ao mostrar resultado vazio"
---

## Anatomia

Busca com ícone, limpar e dica de atalho, ou gatilho que abre a paleta. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

campo — digita e filtra ou envia; gatilho — parece campo, abre a CommandPalette; hero — grande, na abertura da página.

## Estados

default; focus-within — anel no contêiner; com termo — limpar visível.

## Acessibilidade

Rótulo nomeia o que se busca Limpar devolve o foco ao campo Gatilho é botão de verdade, com Enter e Espaço. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Diga o escopo: Buscar artigos, Buscar cases Mantenha o termo visível ao voltar dos resultados. Não use placeholder como único rótulo Não finja campo que não aceita digitação sem ser botão Quando não usar: Busca global com resultados é CommandPalette; filtro de lista é Tag.
