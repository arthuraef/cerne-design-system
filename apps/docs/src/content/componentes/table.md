---
titulo: "Table"
resumo: "Dados tabulares mobile first: caption, escopo, ordenação real e, no compacto, linha de lista enxuta — título, metadado à direita e os demais agrupados."
status: "experimental"
anatomia:
  - "wrap — contêiner focável; no compacto a linha empilha, sem rolagem lateral"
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
  - "compacto — linha de lista enxuta, cabeçalho ordenável vira controles"
acessibilidade:
  - "caption nomeia a tabela; th com scope liga célula a coluna e linha"
  - "Ordenação é botão real no cabeçalho; aria-sort anuncia a direção"
  - "Números alinhados à direita com algarismos tabulares"
  - "No compacto, rótulo de cada célula vem do cabeçalho (data-label); cabeçalho sem ordenação fica para tecnologia assistiva"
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
  - "Não esprema colunas no mobile nem esconda colunas essenciais sem alternativa — empilhe"
---

## Anatomia

Contêiner focável, `caption`, cabeçalhos com `scope`, células alinhadas por
tipo e estado vazio dentro da própria tabela. Tabela é mobile first: no
compacto cada linha vira uma linha de lista enxuta: primeira célula como
título à esquerda, o metadado principal à direita na mesma linha e os
demais agrupados em duas colunas logo abaixo. Rótulo de coluna não se
repete em caixa alta por linha — quando o valor é ambíguo, o rótulo vai
inline e secundário ("Tokens 13"); badge se explica sozinho. A associação
cabeçalho/célula continua na semântica da tabela para tecnologia
assistiva. O cabeçalho ordenável continua visível como controles de
ordenação. Uma só superfície com borda: nada de caixa dentro de caixa.

## Variantes

Densidade compacta, padrão e confortável; zebra opcional; cabeçalho
ordenável com botão real que ordena as linhas do exemplo.

## Estados

`aria-sort` marca coluna e direção; vazio explica e orienta; no compacto a linha empilha
como bloco legível, sem rolagem lateral e sem coluna espremida.

## Acessibilidade

Estrutura vem do HTML: caption, scope e aria-sort. Tabela sem caption ou
sem scope é defeito e o verificador reprova.

## Tokens

Fundo, cabeçalho, texto, grade, zebra, hover e vazio são tokens de
componente validados claro e escuro.

## Faça / Não faça

Faça cada célula ser encontrada pela coluna e pela linha. Grade de cards é
Card em lista; layout é CSS, não Table.
