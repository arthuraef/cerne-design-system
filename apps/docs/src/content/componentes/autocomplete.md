---
titulo: "Autocomplete"
resumo: "Campo de texto com sugestões filtráveis, para listas longas demais para Select."
status: "experimental"
anatomia:
  - "label — rótulo visível obrigatório"
  - "input — role=combobox com aria-expanded e aria-controls"
  - "listbox — sugestões role=listbox/option"
  - "empty — nenhuma sugestão, em texto"
  - "status — contagem anunciada em região viva"
  - "error — mensagem em texto associada"
variantes:
  - "filtro local — opções já na página, filtradas ao digitar"
  - "valor livre — aceita texto fora da lista quando o domínio permite"
tamanhos:
  - "único — altura de campo pela densidade"
estados:
  - "fechado"
  - "aberto — sugestões visíveis e opção ativa destacada"
  - "sem resultados — estado vazio explicado"
  - "invalid — aria-invalid com mensagem"
  - "disabled — indisponível com motivo próximo"
acessibilidade:
  - "Setas percorrem sem sair do campo (aria-activedescendant); Enter escolhe; Esc fecha; Tab fecha e segue"
  - "Filtro ignora acentos e caixa; contagem anunciada sem roubar foco"
  - "Opção escolhida marcada com aria-selected, nunca só cor"
tokens:
  - "component.autocomplete.background"
  - "component.autocomplete.text"
  - "component.autocomplete.label"
  - "component.autocomplete.help"
  - "component.autocomplete.border"
  - "component.autocomplete.borderError"
  - "component.autocomplete.errorText"
  - "component.autocomplete.listBackground"
  - "component.autocomplete.listBorder"
  - "component.autocomplete.optionText"
  - "component.autocomplete.optionActiveBackground"
  - "component.autocomplete.optionSelectedText"
  - "component.autocomplete.emptyText"
  - "component.autocomplete.radius"
  - "component.autocomplete.panelRadius"
  - "component.autocomplete.minHeight"
  - "component.autocomplete.paddingInline"
quandoUsar:
  - "Escolher um valor numa lista longa demais para Select, filtrando ao digitar"
  - "Cidade, pessoa, produto ou categoria com muitas opções conhecidas"
  - "Quando a pessoa sabe o começo do nome e a sugestão completa"
quandoNaoUsar:
  - "Para lista curta de opções fechadas — use Select ou Radio"
  - "Para busca que filtra a página sem preencher campo — use SearchField"
  - "Para texto livre sem lista de valores — use Input"
relacionados:
  - "select — quando as opções cabem numa lista recolhida"
  - "search-field — quando digitar busca, não escolhe valor"
  - "date-picker — quando o valor é uma data com calendário"
faca:
  - "Mostre sugestões a partir do segundo caractere, com o trecho digitado destacado"
  - "Mostre o estado vazio com orientação, não lista em branco"
  - "Pré-preencha o valor atual quando ele existe e deixe limpar em um toque"
naoFaca:
  - "Não use para poucas opções fechadas — isso é Select ou Radio"
  - "Não esconda ação destrutiva numa sugestão"
  - "Não exija escolher da lista se o domínio aceita valor livre"
---

## Anatomia

Combobox do padrão ARIA: foco fica no input, a opção ativa é apontada por `aria-activedescendant` e a lista abre com `aria-expanded`. O filtro local normaliza acentos (digitar “sao” acha “São Paulo”).

## Variantes

Uma variante só neste núcleo: filtro sobre opções presentes na página. Busca remota é responsabilidade do consumidor, que troca as opções e mantém o mesmo contrato de teclado.

## Estados

Aberto, fechado, sem resultados, inválido e desabilitado. Enter só escolhe com lista aberta; Esc fecha sem apagar o texto.

## Acessibilidade

Teclado completo sem sair do campo, contagem em região viva educada e seleção anunciada. Sem JS, o campo continua um input de texto utilizável. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Família dos campos: fundo, borda, erro e densidade espelham Input/Select; lista e opção ativa têm papéis próprios. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça a lista caber na intenção de quem digita. Não transforme Autocomplete em menu de ações.

## Raio do painel

O campo segue o raio de controle da marca (`component.autocomplete.radius`) — numa marca pill, o campo é pill. O painel de sugestões é superfície e usa `component.autocomplete.panelRadius` (`radius.surface`): painel nunca herda o raio de controle, senão vira elipse e corta as opções nas bordas. A mesma regra vale para Menu, calendário do DatePicker e contêiner da TreeView. O destaque da opção ativa usa `color.action.secondary` da marca ativa, em claro e escuro.
