---
titulo: "DataGrid"
resumo: "Grade de dados sobre a Table: ordenar, selecionar linhas e paginar."
status: "experimental"
anatomia:
  - "toolbar — resumo de seleção e ações da grade"
  - "table — Table do Cerne com caption e scope"
  - "seleção — checkbox por linha e selecionar página"
  - "paginação — anterior/próxima e posição em texto"
variantes:
  - "padrão — seleção e paginação ligadas"
  - "somente leitura — sem seleção, só ordenar e paginar"
tamanhos:
  - "página configurável por data-page-size; densidades da Table"
estados:
  - "ordenado — aria-sort no cabeçalho"
  - "selecionado — checkbox marcado e linha destacada"
  - "página — posição anunciada em texto"
  - "vazio — estado vazio da Table"
acessibilidade:
  - "Caption, scope e aria-sort herdados da Table"
  - "Checkbox de seleção com nome da linha; selecionar página com estado indeterminado"
  - "Resumo de seleção e página em texto, região viva educada"
tokens:
  - "component.dataGrid.background"
  - "component.dataGrid.headerBackground"
  - "component.dataGrid.headerText"
  - "component.dataGrid.text"
  - "component.dataGrid.border"
  - "component.dataGrid.rowSelectedBackground"
  - "component.dataGrid.rowHoverBackground"
  - "component.dataGrid.toolbarText"
  - "component.dataGrid.paginationText"
  - "component.dataGrid.radius"
  - "component.dataGrid.cellPaddingBlock"
  - "component.dataGrid.cellPaddingInline"
quandoUsar:
  - "Grade de dados para trabalhar: ordenar, selecionar linhas e paginar conjuntos grandes"
  - "Gestão de registros onde a pessoa age sobre vários itens de uma vez"
  - "Tabela densa de produto administrativo com ações por linha e em lote"
quandoNaoUsar:
  - "Para leitura comparativa simples, sem seleção — use Table"
  - "Para lista editorial de leitura — use ListRow"
  - "Para ficha de um único item — use DescriptionList"
relacionados:
  - "table — quando é só apresentar e comparar"
  - "pagination — a navegação entre páginas que a grade embute"
  - "checkbox — a seleção de linhas usa marcação independente"
faca:
  - "Nomeie cada checkbox pela linha: “Selecionar Button”"
  - "Mostre quantos selecionados e em que página a pessoa está"
  - "Ordene pelo dado real, com data-sort-value quando preciso"
naoFaca:
  - "Não use DataGrid para poucos dados estáticos — Table basta"
  - "Não esconda seleção fora da página atual sem avisar"
  - "Não pagine sem dizer o total"
---

## Anatomia

Compõe a Table do Cerne com toolbar de seleção, checkboxes por linha e paginação anterior/próxima. Ordenação é a da Table.

## Variantes

Com seleção para agir sobre linhas; somente leitura para consultar. Tamanho de página é atributo do consumidor.

## Estados

Ordenado, selecionado, paginado e vazio. Selecionar página marca só a página visível e o resumo diz o total selecionado.

## Acessibilidade

Semântica de tabela preservada de propósito: nada de role=grid fingindo planilha. Seleção e página são anunciadas em texto. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Cabeçalho, linha selecionada, hover e paginação com papéis próprios sobre os da Table. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça a grade responder “quantos, quais, onde estou”. Não vire planilha editável sem contrato próprio.
