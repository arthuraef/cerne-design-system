---
titulo: "Input"
resumo: "Campo de texto de uma linha com rótulo visível, ajuda e erro em texto — nunca só cor."
status: "experimental"
anatomia:
  - "label — rótulo visível obrigatório, ligado por for/id"
  - "help — texto de ajuda opcional, ligado por aria-describedby"
  - "control — input nativo com type e autocomplete corretos"
  - "error — mensagem de erro em texto, ligada por aria-describedby"
variantes:
  - "texto — type=text para valores livres"
  - "e-mail — type=email com autocomplete=email"
  - "outros types nativos (tel, url, search) quando o dado pede"
  - "filled — rótulo pequeno dentro do box, valor abaixo dele, ajuda e erro fora da caixa (ds-field--filled)"
  - "underlined — sem caixa, linha apenas embaixo do valor (ds-field--underlined)"
  - "label-left — rótulo à esquerda do campo, empilha em tela estreita (ds-field--label-left)"
tamanhos:
  - "único — altura mínima de 44px, alvo confortável para toque"
estados:
  - "default"
  - "focus-visible — anel de foco de 3px"
  - "invalid — aria-invalid=true, borda de erro e mensagem em texto"
  - "disabled — não editável, fora da ordem de tabulação"
acessibilidade:
  - "Rótulo sempre visível; placeholder nunca substitui rótulo"
  - "Erro descrito em texto e associado por aria-describedby"
  - "autocomplete correto para o dado pedido"
  - "Contraste de texto, borda essencial e foco validado no build de tokens"
  - "No filled o foco engrossa a borda da caixa inteira na cor do anel; no underlined o foco engrossa a linha na cor do anel"
  - "Uma variante de layout por formulário — misturar quebra a varredura visual"
tokens:
  - "component.input.background"
  - "component.input.text"
  - "component.input.label"
  - "component.input.help"
  - "component.input.border"
  - "component.input.borderError"
  - "component.input.errorText"
  - "component.input.disabled.background"
  - "component.input.disabled.text"
  - "component.input.radius"
  - "component.input.minHeight"
  - "component.input.paddingBlock"
  - "component.input.paddingInline"
faca:
  - "Escreva o rótulo como o nome do dado: E-mail, Nome completo"
  - "Diga o formato esperado na ajuda, antes do erro acontecer"
  - "Na mensagem de erro, diga como corrigir, não só que errou"
naoFaca:
  - "Não use placeholder como rótulo — ele some ao digitar"
  - "Não sinalize erro só com cor"
  - "Não desabilite campo sem explicar por quê em texto próximo"
---

## Anatomia

Rótulo, ajuda opcional, controle nativo e erro opcional — nessa ordem, sempre.
A ajuda vem antes do campo para ser lida antes da digitação; o erro vem depois,
perto de onde a correção acontece.

## Variantes

O `type` segue o dado: `email` ganha teclado e validação da plataforma,
`tel` ganha teclado numérico.

Layout é escolha do formulário, não do dado — três variantes sobre o mesmo
DOM e o mesmo contrato, somando a classe ao `ds-field--input` (no React,
`variant`): `filled` põe o rótulo pequeno dentro do box, com o valor logo
abaixo e ajuda/erro fora da caixa; `underlined` tira a caixa e deixa só a
linha embaixo do valor; `label-left` põe o rótulo à esquerda do campo, com
ajuda/erro alinhados sob o campo, empilhando em tela estreita (≤480px).
Uma variante por formulário: misturar layouts no mesmo formulário quebra a
varredura. As variantes valem para o Input; Select e Textarea seguem o
layout padrão.

## Estados

Invalid combina três sinais: `aria-invalid`, borda de erro e mensagem em texto
associada. Disabled remove o campo da tabulação e não envia valor — se o valor
importa, mostre-o como texto, não como campo desabilitado.

## Acessibilidade

Referência WCAG 2.2 AA nos pares declarados. O nome acessível vem do rótulo;
ajuda e erro entram na descrição via `aria-describedby`.

## Tokens

Consome apenas tokens de componente, que referenciam semânticos da marca.
Nenhum valor bruto de cor ou raio no CSS do componente.

## Faça / Não faça

Faça o erro ser corrigível sem adivinhação. Não peça dado que o sistema já tem.
