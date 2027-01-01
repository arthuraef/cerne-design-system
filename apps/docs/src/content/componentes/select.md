---
titulo: "Select"
resumo: "Escolha de uma opção em lista fechada, com painel de opções próprio do Cerne."
status: "experimental"
anatomia:
  - "label — rótulo visível obrigatório"
  - "help — ajuda opcional associada"
  - "control — botão combobox que abre o painel de opções do Cerne"
  - "listbox — opções com check na escolhida; no celular, folha na base da tela"
  - "error — mensagem em texto associada"
variantes:
  - "única — escolha de uma opção; múltipla seleção pede outro componente"
tamanhos:
  - "único — altura mínima de 44px"
estados:
  - "default"
  - "focus-visible — anel de foco de 3px"
  - "invalid — aria-invalid=true com mensagem em texto"
  - "disabled — indisponível, com motivo em texto próximo"
acessibilidade:
  - "Painel próprio: setas, busca por letra, Enter escolhe, Esc fecha e devolve o foco"
  - "Combobox/listbox com aria-expanded, aria-activedescendant e aria-selected"
  - "Opção vazia inicial só quando não há padrão honesto"
  - "Erro em texto associado, nunca só cor"
tokens:
  - "component.select.background"
  - "component.select.text"
  - "component.select.label"
  - "component.select.help"
  - "component.select.border"
  - "component.select.borderError"
  - "component.select.errorText"
  - "component.select.disabled.background"
  - "component.select.disabled.text"
  - "component.select.listBackground"
  - "component.select.listBorder"
  - "component.select.optionText"
  - "component.select.optionActiveBackground"
  - "component.select.optionSelectedText"
  - "component.select.placeholderText"
  - "component.select.panelRadius"
  - "component.select.radius"
  - "component.select.minHeight"
  - "component.select.paddingBlock"
  - "component.select.paddingInline"
quandoUsar:
  - "Escolher uma opção numa lista fechada e conhecida: estado, categoria, ordenação"
  - "Quando as opções são muitas para mostrar todas, mas poucas para digitar e filtrar"
  - "Em formulário denso, onde mostrar todas as opções ocuparia a tela"
quandoNaoUsar:
  - "Para 2 a 5 opções que a pessoa deve comparar de relance — use Radio, com tudo visível"
  - "Para lista longa que pede digitação para filtrar — use Autocomplete"
  - "Para ligar e desligar uma preferência — use Switch"
relacionados:
  - "radio — quando as opções são poucas e a comparação visual importa"
  - "autocomplete — quando a lista é longa e filtrar digitando é mais rápido"
  - "menu — quando a escolha dispara uma ação, não preenche um campo"
faca:
  - "Rótulo nomeia o dado; ajuda diz o critério de escolha, se houver"
  - "Ordene as opções pela lógica de quem escolhe, não do banco de dados"
  - "Pré-selecione o padrão mais comum quando ele existe"
naoFaca:
  - "Não use Select para duas ou três opções visíveis — Radio, ou Tabs na apresentação segmentada, comunica melhor"
  - "Não esconda ação destrutiva dentro de uma opção"
  - "Não use o menu do sistema operacional — o painel é do Cerne, na marca e no tema"
---

## Anatomia

Rótulo, ajuda opcional, botão combobox, painel de opções e erro opcional.
A marcação continua sendo o `<select>` nativo — valor, formulário e
fallback sem JavaScript — mas quem abre é o painel do Cerne, não o menu
do sistema: mesma marca, mesmo tema, folha na base no celular.

## Variantes

Uma variante só: escolha única. Se a pessoa precisa marcar várias opções,
o componente é Checkbox em grupo, não um select múltiplo escondido.

## Estados

Invalid segue o mesmo contrato do Input: `aria-invalid`, borda e texto.
A opção vazia "Selecione" só existe quando nenhum padrão é honesto.

## Acessibilidade

Setas percorrem, Home/End vão às pontas, digitar busca por letra, Enter
escolhe, Esc fecha sem trocar e devolve o foco ao botão. Opção escolhida
leva check e `aria-selected`; opção indisponível é pulada pelo teclado.
Select é escolha em campo; Autocomplete é quando digitar filtra a lista;
Menu é quando a escolha dispara uma ação.

## Tokens

Tokens de componente sobre semânticos da marca, espelhando o Input para
campos parecerem uma família.

## Faça / Não faça

Faça a lista caber na cabeça de quem escolhe. Não transforme Select em menu de ações.
