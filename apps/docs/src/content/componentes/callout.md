---
titulo: "Callout"
resumo: "Destaque ou citação que interrompe a prosa com intenção."
status: "experimental"
anatomia:
  - "título opcional nomeando o destaque"
  - "texto do destaque ou citação"
  - "fonte opcional na citação"
variantes:
  - "info — contexto que ajuda a decidir"
  - "aviso — risco ou prazo que pede atenção"
  - "citação — blockquote com barra e fonte"
tamanhos:
  - "único — largura de leitura"
estados:
  - "estático — Callout não dispensa nem fecha"
acessibilidade:
  - "Título diz a intenção sem depender da cor"
  - "Citação usa blockquote e footer para a fonte"
  - "Aviso urgente que exige ação é Toast ou Dialog, não Callout"
tokens:
  - "component.callout.background"
  - "component.callout.text"
  - "component.callout.border"
  - "component.callout.warningBackground"
  - "component.callout.warningText"
  - "component.callout.warningBorder"
  - "component.callout.quoteBorder"
  - "component.callout.quoteText"
  - "component.callout.radius"
faca:
  - "Destaque só o que muda a decisão"
  - "Escreva o título como conclusão, não como Atenção genérico"
naoFaca:
  - "Não transforme a página numa parede de destaques"
  - "Não esconda erro de formulário em Callout longe do campo"
---

## Anatomia

Destaque ou citação que interrompe a prosa com intenção. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

info — contexto que ajuda a decidir; aviso — risco ou prazo que pede atenção; citação — blockquote com barra e fonte.

## Estados

estático — Callout não dispensa nem fecha.

## Acessibilidade

Título diz a intenção sem depender da cor Citação usa blockquote e footer para a fonte Aviso urgente que exige ação é Toast ou Dialog, não Callout. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Destaque só o que muda a decisão Escreva o título como conclusão, não como Atenção genérico. Não transforme a página numa parede de destaques Não esconda erro de formulário em Callout longe do campo Quando não usar: Feedback temporário é Toast; confirmação é Dialog; status curto é Badge.
