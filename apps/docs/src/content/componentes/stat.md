---
titulo: "Stat"
resumo: "Número com rótulo, para resultado que merece destaque."
status: "experimental"
anatomia:
  - "valor em algarismos tabulares"
  - "rótulo dizendo o que o número mede"
variantes:
  - "único — valor e rótulo"
  - "fileira — métricas separadas por divisória"
tamanhos:
  - "único — valor em display"
estados:
  - "estático"
acessibilidade:
  - "Valor e rótulo lidos juntos, na ordem"
  - "Não depende de cor para significar bom ou ruim"
tokens:
  - "component.stat.value"
  - "component.stat.label"
  - "component.stat.border"
quandoUsar:
  - "Número com rótulo para resultado que merece destaque: total, taxa, crescimento"
  - "Resumo de painel com poucos indicadores pares"
  - "Fecho de case ou relatório com a métrica principal em evidência"
quandoNaoUsar:
  - "Para dados completos comparáveis — use Table ou DataGrid"
  - "Para status curto junto a um item — use Badge"
  - "Para andamento de uma tarefa em curso — use Progress"
relacionados:
  - "table — quando os números pedem comparação linha a linha"
  - "badge — quando o sinal é status, não métrica"
  - "description-list — quando são metadados de um item, sem destaque numérico"
faca:
  - "Use só número real e verificável, com a fonte alcançável"
  - "Rótulo completo: o que, em quanto tempo, em que base"
  - "Um Stat de destaque por bloco; os demais apoiam, não competem"
naoFaca:
  - "Não invente métrica para preencher o espaço"
  - "Não empilhe estatísticas sem hierarquia"
  - "Não arredonde a ponto de mudar a conclusão"
---

## Anatomia

Número com rótulo, para resultado que merece destaque. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

único — valor e rótulo; fileira — métricas separadas por divisória.

## Estados

estático.

## Acessibilidade

Valor e rótulo lidos juntos, na ordem Não depende de cor para significar bom ou ruim. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use só número real e verificável Rótulo completo: o que, em quanto tempo. Não invente métrica para preencher o espaço Não empilhe estatísticas sem hierarquia Quando não usar: Status é Badge; dado em grade é Table.
