---
titulo: "Dialog"
resumo: "Decisão modal sobre o contexto, com o elemento dialog nativo: Esc, foco preso e retorno de foco."
status: "experimental"
anatomia:
  - "title — a decisão em forma de pergunta ou afirmação"
  - "text — consequência e reversibilidade"
  - "actions — cancelar e confirmar, nessa ordem de leitura"
variantes:
  - "confirmação — decisão com consequência, incluindo destrutiva"
  - "informativo — conteúdo que exige atenção antes de continuar"
  - "adaptativo (ds-dialog--adaptive) — mesma decisão; no compacto (<640px) vira tela cheia com ações empilhadas"
tamanhos:
  - "único — largura máxima de leitura, margem segura em telas pequenas"
estados:
  - "fechado"
  - "aberto modal — showModal, fundo isolado pelo overlay"
  - "fechamento por Esc, cancelar ou confirmar, com foco de volta à origem"
  - "compacto adaptativo — tela cheia, ações no fim da tela, sem margem de overlay"
acessibilidade:
  - "aria-labelledby no título e aria-describedby na consequência"
  - "Foco inicial na ação segura em confirmação destrutiva"
  - "Esc sempre fecha sem executar a ação destrutiva"
tokens:
  - "component.dialog.background"
  - "component.dialog.title"
  - "component.dialog.text"
  - "component.dialog.border"
  - "component.dialog.overlay"
  - "component.dialog.radius"
quandoUsar:
  - "Uma decisão única que precisa bloquear o resto da página até ser tomada: excluir, descartar, confirmar"
  - "Tarefa curta e autocontida que não merece página própria, como confirmar com um campo"
  - "Atenção obrigatória antes de continuar, com consequência e reversibilidade nomeadas"
quandoNaoUsar:
  - "Para conteúdo que a pessoa consulta ao lado da página, entrando e saindo — use Drawer"
  - "Para formulário longo ou fluxo com várias etapas — isso é página, não Dialog; use Stepper na página"
  - "Para avisar o resultado de uma ação já feita — use Toast, sem roubar o foco"
relacionados:
  - "drawer — quando o conteúdo acompanha a página em vez de bloqueá-la"
  - "toast — quando é só o retorno de algo que já aconteceu"
  - "menu — quando é escolher uma ação de uma lista, sem decisão modal"
faca:
  - "Nomeie a consequência no texto: o que some, o que fica, se volta"
  - "Botões com o verbo da decisão: Excluir, Manter projeto"
  - "Foco inicial na ação segura quando a confirmação é destrutiva"
naoFaca:
  - "Não feche o Dialog ao clicar fora quando há decisão pendente — Esc e cancelar são as saídas"
  - "Não empilhe dialog sobre dialog"
  - "Não rotule confirmar como OK ou Sim"
---

## Anatomia

Título, consequência e ações. O elemento `dialog` nativo com `showModal`
entrega overlay, Esc, foco preso e retorno de foco sem JavaScript de foco
feito à mão — comportamento da plataforma, não reinventado.

## Variantes

Confirmação, para decisão com consequência; informativo, para atenção
obrigatória. Formulário longo não é variante de dialog.

Adaptativo por contexto (`ds-dialog--adaptive`, React `adaptive`): a
intenção não muda com a tela — no compacto (abaixo de 640px) a realização
vira tela cheia, com as ações empilhadas no fim; nas demais faixas é o
dialog centrado. Esc, foco preso, foco inicial na ação segura e retorno
de foco valem em qualquer faixa.

## Estados

Aberto é modal de verdade: o fundo não recebe clique nem foco. Fechar por
Esc equivale a cancelar, nunca a confirmar.

## Acessibilidade

Título e descrição associados por ARIA. Em ação destrutiva, o foco inicial
fica na opção segura.

## Tokens

Superfície elevada, overlay e raio de superfície da marca.

## Faça / Não faça

Faça a interrupção valer a pena. Não use dialog como gaveta de conteúdo comum.

Na realização em tela cheia, os quatro cantos seguem a curva da tela e a superfície filha segue concêntrica a ela (contrato de cantos da tela nos fundamentos).
