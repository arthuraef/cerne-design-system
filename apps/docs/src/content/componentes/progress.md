---
titulo: "Progress"
resumo: "Mostra quanto de uma tarefa já foi, ou que ela está em andamento sem previsão."
status: "experimental"
anatomia:
  - "label — o que está progredindo, em texto"
  - "bar — elemento progress nativo"
  - "value — percentual ou fração em texto"
variantes:
  - "determinado — value/max conhecidos"
  - "indeterminado — sem value, animação de espera"
tamanhos:
  - "único — espessura pela escala de ícone pequeno"
estados:
  - "em andamento"
  - "concluído — valor cheio com texto de conclusão"
  - "indeterminado — sem previsão honesta"
acessibilidade:
  - "Elemento progress nativo anuncia valor, mínimo e máximo"
  - "Rótulo e valor em texto acompanham a barra, nunca só a forma"
  - "Animação indeterminada some com movimento reduzido"
tokens:
  - "component.progress.track"
  - "component.progress.fill"
  - "component.progress.label"
  - "component.progress.value"
  - "component.progress.radius"
  - "component.progress.height"
quandoUsar:
  - "Mostrar quanto de uma tarefa já foi: envio, importação, etapas concluídas"
  - "Indicar andamento sem previsão, quando não há percentual honesto"
  - "Acompanhar processo longo que a pessoa espera na mesma tela"
quandoNaoUsar:
  - "Para posição num fluxo de etapas nomeadas — use Stepper"
  - "Para espaço reservado de conteúdo carregando — use Skeleton"
  - "Para resultado final de uma ação — use Toast"
relacionados:
  - "stepper — quando o avanço é por etapas com nome"
  - "skeleton — quando o que falta é conteúdo, não tarefa"
  - "slider — quando o valor é ajustado pela pessoa, não pelo sistema"
faca:
  - "Nomeie a tarefa: “Enviando fotos”, não só a barra"
  - "Mostre percentual ou fração quando houver número real"
  - "Ao concluir, troque por confirmação em texto"
naoFaca:
  - "Não invente percentual para tarefa sem medida — use indeterminado"
  - "Não use Progress como medidor de nota ou capacidade — isso é Stat"
  - "Não deixe barra cheia sem dizer que terminou"
---

## Anatomia

Rótulo, barra nativa e valor em texto. Determinado quando há medida; indeterminado quando não há previsão honesta.

## Variantes

Duas variantes pelo atributo `value`: com valor, determinado; sem, indeterminado animado.

## Estados

Em andamento, concluído e indeterminado. Conclusão é texto, não só barra cheia.

## Acessibilidade

O `<progress>` nativo entrega role e valores à tecnologia assistiva; o Cerne garante rótulo, valor em texto e contraste do preenchimento. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Trilho discreto, preenchimento primário e valor em mono tabular. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça o número ser verdade. Não transforme espera em percentual inventado.
