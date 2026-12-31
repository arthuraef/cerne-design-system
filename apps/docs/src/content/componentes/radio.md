---
titulo: "Radio"
resumo: "Escolha única entre opções visíveis, em grupo nomeado por fieldset e legend."
status: "experimental"
anatomia:
  - "fieldset — grupo com legend nomeando a pergunta"
  - "circle — input nativo type=radio estilizado"
  - "label — texto da opção, clicável junto do círculo"
  - "help — consequência da opção fora do rótulo, ligada por aria-describedby; ou do grupo"
  - "error — erro do grupo em texto, ligado por aria-describedby"
variantes:
  - "grupo vertical — padrão, opções empilhadas e comparáveis"
  - "com ajuda por opção — quando a consequência difere entre opções"
  - "com erro — grupo obrigatório sem escolha, erro no grupo e não em cada opção"
tamanhos:
  - "único — círculo de 24px, alvo total mínimo de 44px mesmo sem ajuda"
estados:
  - "unchecked"
  - "checked — contorno e ponto no papel de ação"
  - "focus-visible — anel de foco de 3px"
  - "hover — contorno no papel de ação; marcada escurece contorno e ponto"
  - "disabled — conjunto inteiro esmaecido, com motivo em texto"
acessibilidade:
  - "Inputs nativos com o mesmo name: setas movem e selecionam, Tab entra uma vez no grupo"
  - "fieldset/legend nomeiam a pergunta para leitor de tela e para todos"
  - "Erro do grupo associado por aria-describedby no fieldset, em texto"
  - "Rótulo inteiro clicável; alvo não é só o círculo"
  - "Nome acessível da opção é só o rótulo; a ajuda é descrição (aria-describedby)"
tokens:
  - "component.radio.box.background"
  - "component.radio.box.border"
  - "component.radio.checked.border"
  - "component.radio.checked.dot"
  - "component.radio.checked.hoverBorder"
  - "component.radio.label"
  - "component.radio.help"
  - "component.radio.errorText"
  - "component.radio.radius"
quandoUsar:
  - "Escolha única entre 2 a 5 opções que devem ficar todas visíveis para comparar"
  - "Pergunta de formulário onde ver as alternativas ajuda a decidir: plano, forma de entrega"
  - "Grupo nomeado por fieldset e legend, com ajuda opcional por opção"
quandoNaoUsar:
  - "Para lista longa de opções fechadas — use Select, que recolhe a lista"
  - "Para marcar vários itens independentes — use Checkbox"
  - "Para nota de 1 a 5 com estrelas — use Rating, que já é radio por baixo"
  - "Para alternar vistas ou painéis do mesmo contexto — use Tabs (abas ou segmentado, é o mesmo componente)"
relacionados:
  - "select — quando as opções são muitas e mostrar todas polui"
  - "checkbox — quando mais de uma opção pode estar marcada"
  - "rating — quando a escolha é uma avaliação graduada"
  - "tabs — quando cada opção mostra uma vista, não um valor de formulário"
faca:
  - "Escreva a legend como pergunta ou decisão: Como quer receber?"
  - "Opções com rótulo curto e consequência na ajuda, quando houver"
  - "Pré-selecione só quando houver padrão seguro e reversível"
naoFaca:
  - "Não use Radio para muitas opções ou lista longa — isso é Select"
  - "Não use Radio para escolhas independentes — isso é Checkbox"
  - "Não esconda opção atrás de Radio sem legend nomeando o grupo"
---

## Anatomia

Grupo em `fieldset` com `legend`, opções como inputs nativos com o mesmo
`name`, rótulo clicável e ajuda opcional por opção ou do grupo. A ajuda da
opção fica fora do `<label>` e ligada ao input por `aria-describedby`:
dentro do rótulo ela entraria no nome acessível da opção.

## Variantes

Vertical é o padrão porque opções empilhadas se comparam sem esforço.
Ajuda por opção entra quando a consequência muda de uma para outra.

## Estados

Checked usa contorno e ponto no papel de ação — forma e cor juntas; o hover
segue o desenho do Switch. Disabled apaga o conjunto inteiro — círculo,
rótulo e ajuda — e exige motivo em texto próximo, não só esmaecimento.

## Acessibilidade

O teclado é do navegador: setas percorrem o grupo e selecionam, Tab entra
uma vez. O erro pertence ao grupo e é descrito em texto; o nome de cada
opção é só o rótulo, com a ajuda como descrição.

## Tokens

Círculo, ponto, rótulo, ajuda e erro consomem tokens de componente sobre
semânticos validados nas três marcas, claro e escuro.

## Faça / Não faça

Faça a pergunta caber na legend. Não use Radio quando as opções não cabem
visíveis — muitas opções viram Select; escolhas independentes viram Checkbox.
