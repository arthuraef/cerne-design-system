---
titulo: "DescriptionList"
resumo: "Pares termo/valor para metadados: empresa, ano, papel, status e contexto."
status: "experimental"
anatomia:
  - "lista de descrição semântica (dl)"
  - "item agrupando termo e valor"
  - "termo curto em dt"
  - "valor em dd, podendo conter link ou Badge"
variantes:
  - "grade — pares lado a lado no cabeçalho de case ou artigo"
  - "superfície — grade sobre superfície elevada"
  - "empilhada — uma coluna em largura estreita"
tamanhos:
  - "único — responde à largura do contêiner"
estados:
  - "estático"
acessibilidade:
  - "Usa dl/dt/dd: a relação termo/valor é estrutura, não só alinhamento"
  - "Termo e valor lidos juntos, na ordem do documento"
  - "Não depende de cor: termo também é texto curto e nomeia o valor"
tokens:
  - "component.descriptionList.term"
  - "component.descriptionList.value"
  - "component.descriptionList.border"
  - "component.descriptionList.background"
quandoUsar:
  - "Pares termo/valor para metadados de um item: empresa, ano, papel, status"
  - "Ficha de detalhe onde cada dado tem nome e valor curtos"
  - "Resumo de contexto ao lado do conteúdo principal"
quandoNaoUsar:
  - "Para comparar vários itens por colunas — use Table"
  - "Para número único em destaque — use Stat"
  - "Para seções de texto que abrem e fecham — use Accordion"
relacionados:
  - "table — quando há vários itens para comparar"
  - "stat — quando um número merece palco"
  - "badge — quando o status precisa aparecer junto ao título"
faca:
  - "Use para metadados de cabeçalho e ficha técnica curta, termo e valor na mesma linha de leitura"
  - "Termos consistentes e comparáveis entre itens: mesma ordem, mesmos nomes"
  - "Valor ausente vira travessão ou Não informado, nunca some sem deixar rastro"
naoFaca:
  - "Não use para métrica de destaque — isso é Stat"
  - "Não use para dado tabular comparável em linhas e colunas — isso é Table"
  - "Não misture ação editável na lista: editar é formulário, com Input e Button"
---

## Anatomia

Pares termo/valor para metadados: empresa, ano, papel, status e contexto.
Anatomia completa no frontmatter acima; o preview renderiza o HTML/CSS real
nas três marcas, claro e escuro.

## Variantes

grade — pares lado a lado no cabeçalho de case ou artigo; superfície — grade
sobre superfície elevada; empilhada — uma coluna em largura estreita.

## Estados

estático.

## Acessibilidade

Usa `dl`/`dt`/`dd`: a relação termo/valor é estrutura, não só alinhamento.
Termo e valor são lidos juntos, na ordem do documento, e o significado não
depende de cor. Meta WCAG 2.2 AA nos pares declarados; sem garantia global
além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use para metadados de cabeçalho e ficha técnica curta, com termos consistentes.
Não use para métrica de destaque (Stat) nem para dado tabular comparável em
linhas e colunas (Table). Quando não usar: trajetória temporal é Timeline;
registro clicável em índice é ListRow.
