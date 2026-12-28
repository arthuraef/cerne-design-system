---
titulo: "Slider"
resumo: "Valor contínuo ou em passos, com leitura ao vivo em texto."
status: "experimental"
anatomia:
  - "rótulo nomeando o valor"
  - "trilho com preenchimento"
  - "polegar arrastável e focável"
  - "readout — valor atual em texto"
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
  - "Valor anunciado pela plataforma e visível no readout"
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
faca:
  - "Mostre o valor e a consequência ao arrastar"
  - "Use passos que façam sentido para a decisão"
naoFaca:
  - "Não use Slider para valor exato digitável sem campo ao lado"
  - "Não esconda mínimo, máximo e unidade"
---

## Anatomia

Valor contínuo ou em passos, com leitura ao vivo em texto. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

contínuo — qualquer valor no intervalo; em passos — incrementos declarados; com readout formatado — unidade e consequência.

## Estados

default; hover no polegar; focus-visible com anel ao redor do campo; disabled com motivo. O preenchimento do trilho acompanha o valor também no Chrome/Safari (variável `--ds-slider-percent` mantida por `initSliders`).

## Acessibilidade

Input range nativo: setas ajustam, Home/End vão aos extremos Valor anunciado pela plataforma e visível no readout Rótulo e unidade sempre presentes. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Mostre o valor e a consequência ao arrastar Use passos que façam sentido para a decisão. Não use Slider para valor exato digitável sem campo ao lado Não esconda mínimo, máximo e unidade Quando não usar: Escolha fechada é Select ou Radio; quantidade exata é Input numérico.
