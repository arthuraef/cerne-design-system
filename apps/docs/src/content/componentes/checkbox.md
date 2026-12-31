---
titulo: "Checkbox"
resumo: "Escolha binária independente, com rótulo inteiro clicável e ajuda opcional."
status: "experimental"
anatomia:
  - "box — input nativo type=checkbox estilizado"
  - "label — texto da escolha, clicável junto da caixa"
  - "help — consequência da escolha, fora do rótulo e ligada por aria-describedby"
variantes:
  - "única — uma decisão binária"
  - "grupo — várias escolhas independentes sob um título comum"
tamanhos:
  - "único — caixa de 24px, alvo total mínimo de 44px mesmo sem ajuda"
estados:
  - "unchecked"
  - "checked — fundo no papel de ação com marca de verificação"
  - "focus-visible — anel de foco de 3px"
  - "hover — contorno no papel de ação; marcada escurece um degrau"
  - "disabled — conjunto inteiro esmaecido, com motivo em texto"
acessibilidade:
  - "Input nativo: Espaço alterna, estado anunciado pela plataforma"
  - "Rótulo descreve o que acontece ao marcar, não o mecanismo"
  - "Indeterminado só para grupo parcialmente marcado, com aria-checked=mixed"
  - "Nome acessível é só o rótulo; a ajuda é descrição (aria-describedby)"
tokens:
  - "component.checkbox.box.background"
  - "component.checkbox.box.border"
  - "component.checkbox.checked.background"
  - "component.checkbox.checked.mark"
  - "component.checkbox.checked.hoverBackground"
  - "component.checkbox.label"
  - "component.checkbox.help"
  - "component.checkbox.radius"
quandoUsar:
  - "Marcar ou desmarcar uma opção independente: aceitar termos, lembrar de mim, incluir item"
  - "Selecionar vários itens de uma lista, cada um por si, sem excluir os outros"
  - "Confirmar uma condição antes de enviar, com o rótulo inteiro clicável"
quandoNaoUsar:
  - "Para escolha única entre opções que se excluem — use Radio"
  - "Para ligar e desligar algo com efeito imediato, sem salvar — use Switch"
  - "Para avaliar com nota de 1 a 5 — use Rating"
relacionados:
  - "switch — quando o efeito é imediato e não espera o envio do formulário"
  - "radio — quando só uma opção pode estar marcada por vez"
  - "tag — quando o filtro é uma cápsula removível, não um campo de formulário"
faca:
  - "Escreva o rótulo como afirmação: Receber novidades por e-mail"
  - "Use ajuda para a consequência: frequência, custo, reversibilidade"
  - "Agrupe escolhas relacionadas sob um título visível"
naoFaca:
  - "Não use Checkbox para ação imediata liga/desliga — isso é switch"
  - "Não pré-marque consentimento"
  - "Não use negação dupla no rótulo"
---

## Anatomia

Caixa nativa, rótulo e ajuda opcional. O rótulo inteiro é a área clicável —
alvo pequeno é decisão de exclusão, não de estética. A ajuda fica fora do
`<label>` e ligada ao input por `aria-describedby`: dentro do rótulo ela
entraria no nome acessível.

## Variantes

Única para decisão isolada; grupo para escolhas independentes do mesmo tema,
com título comum e, quando fizer sentido, estado indeterminado no pai.

## Estados

Checked usa o papel de ação da marca com a marca de verificação em contraste
validado; o hover segue o mesmo desenho do Switch (contorno na ação quando
desmarcada, um degrau mais escuro quando marcada). Disabled apaga o conjunto
inteiro — caixa, rótulo e ajuda — e exige motivo em texto próximo.

## Acessibilidade

Semântica e teclado são do input nativo; o Cerne estiliza sem remover foco
nem esconder o estado de tecnologias assistivas. O nome anunciado é só o
rótulo; a ajuda chega como descrição, depois do estado.

## Tokens

Tokens de componente sobre semânticos; a caixa marcada herda a identidade
de ação da marca.

## Faça / Não faça

Faça marcar ser reversível e óbvio. Não esconda consentimento em pré-marcação.
