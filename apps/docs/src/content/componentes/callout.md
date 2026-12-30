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
quandoUsar:
  - "Destacar aviso, dica ou citação que interrompe a prosa com intenção"
  - "Alertar sobre consequência antes da ação, dentro do fluxo de leitura"
  - "Dar contexto importante que não pode passar batido, sem bloquear a página"
quandoNaoUsar:
  - "Para retorno temporário de uma ação já feita — use Toast"
  - "Para decisão que bloqueia até responder — use Dialog"
  - "Para tela sem conteúdo com próximo passo — use EmptyState"
relacionados:
  - "toast — quando o aviso é temporário e nasce de uma ação"
  - "dialog — quando a pessoa precisa decidir para continuar"
  - "badge — quando o sinal cabe num status curto junto ao item"
faca:
  - "Destaque só o que muda a decisão, um Callout por assunto"
  - "Escreva o título como conclusão, não como Atenção genérico"
  - "Coloque o Callout antes do conteúdo que ele qualifica, não depois"
naoFaca:
  - "Não transforme a página numa parede de destaques"
  - "Não esconda erro de formulário em Callout longe do campo"
  - "Não repita no Callout o texto que já está no corpo da página"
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
