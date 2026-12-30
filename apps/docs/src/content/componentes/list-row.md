---
titulo: "ListRow"
resumo: "Linha editorial clicável: número, título, descrição e metadado."
status: "experimental"
anatomia:
  - "número ou índice opcional"
  - "título do registro"
  - "descrição curta"
  - "metadado e seta de destino"
variantes:
  - "domínio — número, nome e contagem"
  - "índice — título e domínio"
  - "vazia — sem link, com motivo em texto"
tamanhos:
  - "único — largura total da lista"
estados:
  - "hover"
  - "focus-visible"
  - "vazia/desabilitada — sem interação"
acessibilidade:
  - "Linha inteira é um link só, com nome do título"
  - "Vazia não é link nem recebe foco"
  - "Seta é decorativa"
tokens:
  - "component.listRow.border"
  - "component.listRow.number"
  - "component.listRow.title"
  - "component.listRow.description"
  - "component.listRow.meta"
  - "component.listRow.hoverBackground"
  - "component.listRow.arrow"
  - "component.listRow.paddingBlock"
quandoUsar:
  - "Linha editorial clicável em lista de leitura: número, título, descrição e metadado"
  - "Índice de artigos, cases ou capítulos em sequência"
  - "Itens pares que se comparam pelo título e pelo metadado, sem grade de dados"
quandoNaoUsar:
  - "Para dados tabulares comparáveis por coluna — use Table"
  - "Para item com mídia liderando e cartão inteiro clicável — use MediaCard"
  - "Para trajetória com período e etapa — use Timeline"
relacionados:
  - "table — quando a comparação é por colunas de dados"
  - "media-card — quando a imagem manda no item"
  - "timeline — quando a ordem é temporal com períodos"
faca:
  - "Título que se sustenta fora da lista, sem depender do vizinho"
  - "Metadado que ajuda a escolher: contagem, ano, domínio"
  - "Alvo de toque na linha inteira, com o destino nomeado no título"
naoFaca:
  - "Não coloque botões dentro da linha clicável"
  - "Não finja destino em linha vazia: sem página, sem seta"
  - "Não esconda o metadado decisivo atrás de truncamento sem acesso ao inteiro"
---

## Anatomia

Linha editorial clicável: número, título, descrição e metadado. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

domínio — número, nome e contagem; índice — título e domínio; vazia — sem link, com motivo em texto.

## Estados

hover; focus-visible; vazia/desabilitada — sem interação.

## Acessibilidade

Linha inteira é um link só, com nome do título Vazia não é link nem recebe foco Seta é decorativa. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Título que se sustenta fora da lista Metadado que ajuda a escolher: contagem, ano, domínio. Não coloque botões dentro da linha clicável Não finja destino em linha vazia Quando não usar: Dados comparáveis em colunas são Table; cartão com imagem é MediaCard.
