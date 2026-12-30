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
quandoUsar:
  - "Explicar um vazio com próximo passo: nenhum resultado, lista vazia, primeiro uso"
  - "Quando a busca ou o filtro não retorna nada e a pessoa precisa saber o que fazer"
  - "Estado inicial de uma área que ainda não tem conteúdo criado"
quandoNaoUsar:
  - "Para conteúdo carregando, ainda sem resposta — use Skeleton ou Progress"
  - "Para erro que impede o uso e pede decisão — use Dialog ou Callout com a causa"
  - "Para aviso dentro de conteúdo existente — use Callout"
relacionados:
  - "skeleton — quando o conteúdo está a caminho e o espaço já se reserva"
  - "callout — quando há conteúdo e o aviso é um destaque dentro dele"
  - "button — o próximo passo do vazio costuma ser uma ação primária"
faca:
  - "Diga por que está vazio e o que fazer, com a ação principal visível"
  - "Diferencie primeiro uso de busca sem resultado: o próximo passo muda"
  - "Mantenha busca e filtros visíveis para a pessoa ajustar sem voltar"
naoFaca:
  - "Não mostre tabela ou lista fantasma fingindo conteúdo"
  - "Não culpe a pessoa pelo vazio: nada de você ainda não cadastrou nada"
  - "Não deixe o vazio sem saída: sempre uma ação ou um caminho de volta"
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
