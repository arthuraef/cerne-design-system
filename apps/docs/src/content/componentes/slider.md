---
titulo: "Slider"
resumo: "Valor contínuo ou em passos, com leitura ao vivo em texto."
status: "experimental"
anatomia:
  - "rótulo nomeando o valor"
  - "trilho com preenchimento"
  - "polegar arrastável e focável"
  - "readout — valor atual em texto"
  - "bounds — mínimo e máximo visíveis sob o trilho (__min/__max)"
variantes:
  - "contínuo — qualquer valor no intervalo"
  - "em passos — incrementos declarados"
  - "com readout formatado — unidade e consequência"
tamanhos:
  - "único — trilho de largura total do campo"
estados:
  - "default"
  - "hover no polegar"
  - "focus-visible — anel ao redor do campo"
  - "disabled com motivo"
acessibilidade:
  - "Input range nativo: setas ajustam, Home/End vão aos extremos"
  - "Valor anunciado com unidade (React: formatOptions) e visível no readout"
  - "Alvo de 44px de altura; limites visíveis, fora da leitura (aria-hidden)"
  - "Rótulo e unidade sempre presentes"
tokens:
  - "component.slider.track"
  - "component.slider.fill"
  - "component.slider.thumbBackground"
  - "component.slider.thumbBorder"
  - "component.slider.thumbHoverBackground"
  - "component.slider.label"
  - "component.slider.readout"
  - "component.slider.radius"
quandoUsar:
  - "Ajustar um valor contínuo ou em passos vendo o efeito: volume, preço máximo, intensidade"
  - "Quando a posição relativa na faixa importa mais que o número exato"
  - "Filtrar por faixa com leitura ao vivo do valor em texto"
quandoNaoUsar:
  - "Para valor exato que a pessoa já sabe, como quantidade ou preço preciso — use Input"
  - "Para escolher entre poucas opções nomeadas — use Radio"
  - "Para avaliar de 1 a 5 — use Rating"
relacionados:
  - "input — quando a precisão do número manda"
  - "rating — quando a escala é avaliação com estrelas"
  - "progress — quando o valor é andamento de tarefa, não ajuste da pessoa"
faca:
  - "Mostre o valor e a consequência ao arrastar, com unidade"
  - "Use passos que façam sentido para a decisão, não precisão falsa"
  - "Mínimo e máximo visíveis sob a trilha, como o contrato declara"
naoFaca:
  - "Não use Slider para valor exato digitável sem campo ao lado"
  - "Não esconda mínimo, máximo e unidade"
  - "Não anuncie só o número: a unidade faz parte do valor"
---

## Anatomia

Valor contínuo ou em passos, com leitura ao vivo em texto. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

contínuo — qualquer valor no intervalo; em passos — incrementos declarados; com readout formatado — unidade e consequência.

## Estados

default; hover no polegar; focus-visible com anel ao redor do campo; disabled com motivo. O preenchimento do trilho acompanha o valor também no Chrome/Safari (variável `--ds-slider-percent` mantida por `initSliders`). O campo tem 44px de altura clicável e mínimo/máximo visíveis sob o trilho (`.ds-slider__bounds` com `__min`/`__max`, `aria-hidden` porque o slider já anuncia os extremos). No alto contraste do Windows (`forced-colors`), preenchimento e polegar usam cores de sistema.

## Acessibilidade

Input range nativo: setas ajustam, Home/End vão aos extremos. Valor anunciado com unidade e visível no readout; rótulo e unidade sempre presentes. No React, `formatValue` só formata a tela — a unidade anunciada vem de `formatOptions` (ex.: `{ style: 'unit', unit: 'percent' }` anuncia "50%", não "50"). Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Mostre o valor e a consequência ao arrastar Use passos que façam sentido para a decisão. Não use Slider para valor exato digitável sem campo ao lado Não esconda mínimo, máximo e unidade Quando não usar: Escolha fechada é Select ou Radio; quantidade exata é Input numérico.
