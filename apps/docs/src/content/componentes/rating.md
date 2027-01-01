---
titulo: "Rating"
resumo: "Avaliar de 1 a 5 com radios reais e valor em texto."
status: "experimental"
anatomia:
  - "legend — pergunta da avaliação"
  - "stars — radios 1 a 5 com estrela"
  - "value — valor em texto ao lado"
variantes:
  - "editável — radios com hover e teclado nativos"
  - "somente leitura — role=img com valor nomeado"
tamanhos:
  - "único — estrela na escala de ícone grande"
estados:
  - "vazio — sem avaliação"
  - "preenchido — até a estrela escolhida"
  - "hover — prévia sob cursor só no editável habilitado; disabled e somente leitura não pintam"
  - "alvo — estrela editável com 44px de toque, ícone segue 24px"
  - "disabled — indisponível com motivo"
acessibilidade:
  - "Radio de verdade: setas mudam, leitor anuncia “3 de 5” pelo rótulo de cada opção"
  - "Valor em texto acompanha as estrelas"
  - "Somente leitura é imagem nomeada, sem foco"
tokens:
  - "component.rating.starEmpty"
  - "component.rating.starFilled"
  - "component.rating.starHover"
  - "component.rating.label"
  - "component.rating.value"
  - "component.rating.size"
  - "component.rating.radius"
quandoUsar:
  - "Avaliar de 1 a 5 com radios reais e valor em texto: satisfação, qualidade, dificuldade"
  - "Coletar nota graduada onde a escala visual ajuda a responder"
  - "Mostrar avaliação média junto a item, com o número em texto"
quandoNaoUsar:
  - "Para escolha única entre opções nomeadas — use Radio"
  - "Para valor contínuo ajustável, como volume — use Slider"
  - "Para status qualitativo curto — use Badge"
relacionados:
  - "radio — quando as opções têm nome próprio, não grau"
  - "slider — quando a escala é contínua e sem estrelas"
  - "stat — quando a média vira número de destaque"
faca:
  - "Pergunte com legenda clara: “Como foi o atendimento?”"
  - "Mostre o valor em texto depois de escolher"
  - "Use somente leitura para média já calculada"
naoFaca:
  - "Não use Rating para importância ou prioridade sem escala nomeada"
  - "Não exija meia estrela sem contrato próprio"
  - "Não esconda que a avaliação foi registrada"
---

## Anatomia

Fieldset com radios 1–5 vestidos de estrela; a ordem visual usa `row-reverse` para o preenchimento seguir o radio marcado. Somente leitura vira imagem nomeada.

## Variantes

Editável para avaliar, somente leitura para exibir média ou nota dada.

## Estados

Vazio, preenchido, hover e desabilitado. O valor em texto atualiza ao escolher.

## Acessibilidade

Comportamento de grupo de radios da plataforma; cada opção nomeada “1 estrela” a “5 estrelas”. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Estrela vazia com contorno essencial, cheia em âmbar e hover mais escuro; forma muda junto com a cor. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça a escala ser óbvia na legenda. Não transforme estrela em botão solto sem grupo.
