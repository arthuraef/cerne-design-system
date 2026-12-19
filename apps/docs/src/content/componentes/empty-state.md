---
titulo: "EmptyState"
resumo: "Vazio explicado, com próximo passo — nunca tela em branco."
status: "experimental"
anatomia:
  - "ícone decorativo opcional"
  - "título dizendo o que falta"
  - "texto com o próximo passo"
  - "ação opcional para sair do vazio"
variantes:
  - "primeiro uso — ainda não há nada, convide a criar"
  - "sem resultado — busca ou filtro sem retorno, ofereça limpar"
  - "erro de carga — falhou, ofereça tentar de novo"
tamanhos:
  - "único — área central generosa"
estados:
  - "estático com ação opcional"
acessibilidade:
  - "Título e texto em palavras; ícone é decorativo"
  - "Ação de saída é Button ou link nomeado"
  - "Não rouba foco ao aparecer"
tokens:
  - "component.emptyState.background"
  - "component.emptyState.border"
  - "component.emptyState.title"
  - "component.emptyState.text"
  - "component.emptyState.icon"
  - "component.emptyState.radius"
faca:
  - "Diga por que está vazio e o que fazer"
  - "Diferencie primeiro uso de busca sem resultado"
naoFaca:
  - "Não mostre tabela ou lista fantasma"
  - "Não culpe a pessoa pelo vazio"
---

## Anatomia

Vazio explicado, com próximo passo — nunca tela em branco. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

primeiro uso — ainda não há nada, convide a criar; sem resultado — busca ou filtro sem retorno, ofereça limpar; erro de carga — falhou, ofereça tentar de novo.

## Estados

estático com ação opcional.

## Acessibilidade

Título e texto em palavras; ícone é decorativo Ação de saída é Button ou link nomeado Não rouba foco ao aparecer. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Diga por que está vazio e o que fazer Diferencie primeiro uso de busca sem resultado. Não mostre tabela ou lista fantasma Não culpe a pessoa pelo vazio Quando não usar: Erro temporário é Toast; status de registro é Badge.
