---
titulo: "Switch"
resumo: "Interruptor liga/desliga com efeito imediato, sem botão de salvar."
status: "experimental"
anatomia:
  - "track — input nativo type=checkbox com role=switch, estilizado como trilho"
  - "thumb — polegar que se move entre desligado e ligado"
  - "label — o que liga, em palavras"
  - "help — consequência imediata, fora do rótulo e ligada por aria-describedby"
variantes:
  - "único — um efeito imediato por interruptor"
  - "com ajuda — quando o efeito não é óbvio pelo rótulo"
tamanhos:
  - "único — trilho de 52×32px, alvo total de no mínimo 44px de altura"
estados:
  - "off — trilho neutro, polegar à esquerda"
  - "on — trilho no papel de ação, polegar à direita"
  - "hover — trilho ligado segue o hover da ação; desligado reforça a borda"
  - "focus-visible — anel de foco de 3px"
  - "disabled — indisponível com motivo em texto"
acessibilidade:
  - "role=switch anuncia ligado/desligado; Espaço alterna"
  - "Rótulo nomeia o efeito, nunca só Ligado/Desligado solto"
  - "Posição do polegar e cor juntas: estado não depende só de cor"
  - "Motion do polegar por token, desligado em movimento reduzido"
  - "Nome acessível é só o rótulo; a ajuda é descrição (aria-describedby)"
  - "Alto contraste do Windows (forced-colors) com cores de sistema"
tokens:
  - "component.switch.track.background"
  - "component.switch.track.border"
  - "component.switch.thumb.background"
  - "component.switch.checked.background"
  - "component.switch.checked.thumb"
  - "component.switch.checked.hoverBackground"
  - "component.switch.label"
  - "component.switch.help"
  - "component.switch.radius"
quandoUsar:
  - "Ligar e desligar uma preferência com efeito imediato: notificações, modo escuro, sincronização"
  - "Configuração que vale na hora, sem botão de salvar nem envio de formulário"
  - "Alternar um estado binário do sistema que a pessoa pode reverter no mesmo toque"
quandoNaoUsar:
  - "Para opção de formulário que só vale ao enviar — use Checkbox"
  - "Para escolher entre duas opções nomeadas com conteúdo próprio — use Radio ou Tabs"
  - "Para executar uma ação pontual, como salvar agora — use Button"
relacionados:
  - "checkbox — quando a marcação entra num envio posterior"
  - "tabs — quando cada lado mostra um painel diferente"
  - "button — quando é ação, não estado permanente"
faca:
  - "Use só quando o efeito acontece na hora, sem confirmar"
  - "Escreva o rótulo como o recurso: Notificações por e-mail"
  - "Mostre a consequência na ajuda quando ela não é reversível de imediato"
naoFaca:
  - "Não use Switch se precisa salvar ou confirmar — isso é Checkbox"
  - "Não use Switch para escolha entre opções — isso é Radio ou Select"
  - "Não dependa da cor do trilho para dizer o estado"
---

## Anatomia

Trilho e polegar sobre um checkbox nativo com `role=switch`, rótulo do
recurso e ajuda com a consequência imediata. A ajuda fica fora do
`<label>` e ligada ao input por `aria-describedby`: dentro do rótulo ela
entraria no nome acessível.

## Variantes

Uma só forma: o que muda é ter ou não ajuda. Interruptores vizinhos são
independentes; agrupar visualmente não cria grupo de escolha.

## Estados

Off é neutro com polegar à esquerda; on usa o papel de ação com polegar à
direita. Hover reforça o trilho sem trocar o estado. Disabled apaga o conjunto inteiro (trilho, rótulo e ajuda) e exige motivo em texto.

## Acessibilidade

Leitor de tela anuncia interruptor ligado ou desligado, com o nome sendo
só o rótulo e a ajuda como descrição. Teclado e foco são do input nativo;
o movimento respeita `prefers-reduced-motion`. O alvo tem no mínimo 44px
de altura mesmo sem ajuda, e no `forced-colors` trilho e polegar usam
cores de sistema (ligado em `Highlight`).

## Tokens

Trilho, polegar, rótulo e ajuda vêm de tokens de componente; o estado
ligado herda a identidade de ação da marca.

## Faça / Não faça

Faça o efeito ser imediato e reversível pelo mesmo gesto. Se a pessoa
precisa confirmar ou salvar, não é Switch: é Checkbox com ação de salvar.
