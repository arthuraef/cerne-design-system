---
titulo: "Stepper"
resumo: "Mostra onde a pessoa está num fluxo de etapas nomeadas."
status: "experimental"
anatomia:
  - "lista ordenada — ol com as etapas na ordem"
  - "marker — número ou marca de concluída"
  - "label — nome da etapa"
  - "description — detalhe opcional da etapa"
  - "connector — linha entre etapas"
variantes:
  - "horizontal — fluxo curto em largura ampla"
  - "vertical — fluxo longo ou coluna estreita"
tamanhos:
  - "único — marcador circular fixo"
estados:
  - "concluída — marca de sucesso e texto oculto “concluída”"
  - "atual — aria-current=step e marcador primário"
  - "futura — marcador neutro"
acessibilidade:
  - "aria-current=step marca a etapa atual; ordem vem do ol"
  - "Concluída é anunciada em texto, não só pela marca"
  - "Stepper informa; navegar entre etapas é Button ou link separado"
tokens:
  - "component.stepper.markerBackground"
  - "component.stepper.markerBorder"
  - "component.stepper.markerText"
  - "component.stepper.currentBackground"
  - "component.stepper.currentText"
  - "component.stepper.completedBackground"
  - "component.stepper.completedText"
  - "component.stepper.connector"
  - "component.stepper.label"
  - "component.stepper.description"
  - "component.stepper.radius"
quandoUsar:
  - "Mostrar onde a pessoa está num fluxo de etapas nomeadas: cadastro, checkout, envio"
  - "Quando voltar a uma etapa anterior precisa ser possível e visível"
  - "Processo longo dividido em partes com ordem e conclusão por etapa"
quandoNaoUsar:
  - "Para trajetória já ocorrida, de leitura — use Timeline"
  - "Para alternar painéis pares sem ordem — use Tabs"
  - "Para percentual de uma tarefa única — use Progress"
relacionados:
  - "timeline — quando a sequência é histórico, não tarefa"
  - "tabs — quando as partes não têm ordem nem conclusão"
  - "pagination — quando as páginas são resultados, não etapas"
faca:
  - "Nomeie etapas pelo resultado: “Pagamento”, não “Passo 2”"
  - "Mantenha poucas etapas visíveis; agrupe o resto"
  - "Descreva a atual quando ela pede decisão"
naoFaca:
  - "Não use Stepper para abas de conteúdo — isso é Tabs"
  - "Não torne a etapa clicável sem destino real"
  - "Não esconda etapa obrigatória fora da lista"
---

## Anatomia

Lista ordenada de etapas com marcador, nome e descrição opcional, ligadas por conector.

## Variantes

Horizontal para fluxos curtos, vertical para longos. No mobile horizontal, a descrição some e o nome fica.

## Estados

Concluída, atual e futura. A atual leva `aria-current="step"`; a concluída anuncia em texto oculto.

## Acessibilidade

Estrutura de lista ordenada e estado em texto. O Stepper não navega: ações de voltar/avançar são Button. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Marcador atual primário, concluída em sucesso suave, futura neutra; conector discreto. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça cada etapa ter nome de resultado. Não use como decoração de formulário de página única.
