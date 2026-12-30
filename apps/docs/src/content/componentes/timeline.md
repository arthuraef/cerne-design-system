---
titulo: "Timeline"
resumo: "Trajetória em ordem: período, etapa e descrição."
status: "experimental"
anatomia:
  - "linha com marcadores"
  - "período de cada etapa"
  - "título da etapa"
  - "descrição curta"
variantes:
  - "carreira — período, cargo e empresa"
  - "projeto — marcos em ordem"
tamanhos:
  - "único — coluna de leitura, período ao lado ou acima"
estados:
  - "estático"
acessibilidade:
  - "Lista ordenada: a ordem é informação"
  - "Período em texto, não só posição na linha"
tokens:
  - "component.timeline.line"
  - "component.timeline.marker"
  - "component.timeline.period"
  - "component.timeline.title"
  - "component.timeline.text"
quandoUsar:
  - "Trajetória em ordem com período, etapa e descrição: carreira, histórico, marcos"
  - "Sequência de acontecimentos onde o tempo é o fio condutor"
  - "Evolução de um projeto ou processo já ocorrido, para leitura"
quandoNaoUsar:
  - "Para fluxo de etapas que a pessoa ainda vai cumprir — use Stepper"
  - "Para lista editorial sem eixo de tempo — use ListRow"
  - "Para pares termo/valor de ficha — use DescriptionList"
relacionados:
  - "stepper — quando as etapas são tarefa em andamento"
  - "list-row — quando a sequência é de leitura, não de tempo"
  - "description-list — quando não há ordem temporal"
faca:
  - "Períodos consistentes e comparáveis, na mesma unidade"
  - "Descrição com o que mudou em cada etapa, não só o cargo ou o nome"
  - "Ordem cronológica declarada: mais recente primeiro ou por último, sem misturar"
naoFaca:
  - "Não use Timeline para lista sem ordem temporal"
  - "Não esconda datas em tooltip"
  - "Não deixe buraco de anos sem marcar a pausa quando ela importa"
---

## Anatomia

Trajetória em ordem: período, etapa e descrição. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

carreira — período, cargo e empresa; projeto — marcos em ordem.

## Estados

estático.

## Acessibilidade

Lista ordenada: a ordem é informação Período em texto, não só posição na linha. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Períodos consistentes e comparáveis Descrição com o que mudou em cada etapa. Não use Timeline para lista sem ordem temporal Não esconda datas em tooltip Quando não usar: Etapas de processo clicáveis são Tabs ou Accordion; trajetória é Timeline.
