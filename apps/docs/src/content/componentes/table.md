---
titulo: "Table"
resumo: "Dados tabulares com caption, escopo, ordenação real e rolagem responsiva."
status: "experimental"
anatomia:
  - "wrap — contêiner rolável focável em telas estreitas"
  - "caption — título da tabela, sempre presente"
  - "header — th com scope=col e botão de ordenação opcional"
  - "rowHeader — th com scope=row quando a linha tem nome"
  - "cell — td com alinhamento por tipo de dado"
  - "empty — estado vazio explicado dentro da tabela"
variantes:
  - "padrão — densidade regular"
  - "compacta — mais linhas por tela"
  - "confortável — leitura espaçada"
  - "zebra — linhas alternadas para seguir a leitura"
  - "ordenável — cabeçalho com botão e aria-sort"
tamanhos:
  - "densidades compacta, padrão e confortável por classe modificadora"
estados:
  - "ordenado crescente — aria-sort=ascending no cabeçalho"
  - "ordenado decrescente — aria-sort=descending"
  - "vazio — mensagem de estado vazio, sem tabela fantasma"
  - "rolagem horizontal — contêiner focável com foco visível"
acessibilidade:
  - "caption nomeia a tabela; th com scope liga célula a coluna e linha"
  - "Ordenação é botão real no cabeçalho; aria-sort anuncia a direção"
  - "Números alinhados à direita com algarismos tabulares"
  - "Contêiner rolável é focável e rotulado para teclado"
tokens:
  - "component.table.background"
  - "component.table.header.background"
  - "component.table.header.text"
  - "component.table.text"
  - "component.table.secondaryText"
  - "component.table.border"
  - "component.table.zebra.background"
  - "component.table.rowHover.background"
  - "component.table.sortIcon"
  - "component.table.emptyText"
  - "component.table.radius"
  - "component.table.cellPaddingBlock"
  - "component.table.cellPaddingInline"
quandoUsar:
  - "Dados tabulares para comparar linhas e colunas: preços, pedidos, registros"
  - "Quando cada célula ganha sentido pela linha e pela coluna, com caption e escopo"
  - "Listagem densa que pede ordenação real e leitura por varredura"
quandoNaoUsar:
  - "Para ordenar, selecionar linhas e paginar um conjunto grande — use DataGrid"
  - "Para pares termo/valor de um único item — use DescriptionList"
  - "Para lista editorial clicável de leitura — use ListRow"
relacionados:
  - "data-grid — quando a tabela vira ferramenta de trabalho com seleção e paginação"
  - "description-list — quando é a ficha de um item, não comparação entre vários"
  - "list-row — quando cada item é uma entrada de leitura, não uma linha de dados"
faca:
  - "Ordene pelo dado, com data-sort-value quando o texto formatado engana"
  - "Alinhe números à direita e texto à esquerda"
  - "Explique o vazio e o próximo passo dentro da tabela"
naoFaca:
  - "Não use Table para layout de página"
  - "Não ordene só visualmente sem aria-sort"
  - "Não esconda colunas essenciais no mobile sem alternativa"
---

## Anatomia

Contêiner rolável, `caption`, cabeçalhos com `scope`, células alinhadas por
tipo e estado vazio dentro da própria tabela.

## Variantes

Densidade compacta, padrão e confortável; zebra opcional; cabeçalho
ordenável com botão real que ordena as linhas do exemplo.

## Estados

`aria-sort` marca coluna e direção; vazio explica e orienta; rolagem
horizontal acontece no contêiner focável, não na página inteira.

## Acessibilidade

Estrutura vem do HTML: caption, scope e aria-sort. Tabela sem caption ou
sem scope é defeito e o verificador reprova.

## Tokens

Fundo, cabeçalho, texto, grade, zebra, hover e vazio são tokens de
componente validados claro e escuro.

## Faça / Não faça

Faça cada célula ser encontrada pela coluna e pela linha. Grade de cards é
Card em lista; layout é CSS, não Table.
