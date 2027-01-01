---
titulo: "DatePicker"
resumo: "Escolher uma data digitando dd/mm/aaaa ou pelo calendário em pt-BR."
status: "experimental"
anatomia:
  - "label — rótulo com formato esperado"
  - "input — texto dd/mm/aaaa editável"
  - "toggle — botão que abre o calendário"
  - "calendar — grade de dias do mês"
  - "error — data inválida em texto associado"
variantes:
  - "única — uma data por campo; período pede dois campos"
tamanhos:
  - "único — altura de campo pela densidade; dia com alvo de 44px exato"
estados:
  - "fechado"
  - "aberto — calendário com foco no dia atual ou escolhido"
  - "hoje — aria-current=date e contorno"
  - "selecionado — aria-selected na célula"
  - "invalid — formato ou fora do intervalo, em texto"
  - "disabled — campo indisponível no vocabulário dos campos"
  - "hover do selecionado — fundo primário de hover, número continua legível"
acessibilidade:
  - "Setas movem por dia/semana; Home/End vão às pontas da semana; PageUp/PageDown trocam o mês (Shift: ano); Esc fecha e devolve o foco"
  - "Digitar continua possível: calendário é ajuda, não prisão"
  - "Mês e ano anunciados; cada dia nomeado por extenso"
tokens:
  - "component.datePicker.background"
  - "component.datePicker.text"
  - "component.datePicker.label"
  - "component.datePicker.help"
  - "component.datePicker.border"
  - "component.datePicker.borderError"
  - "component.datePicker.errorText"
  - "component.datePicker.calendarBackground"
  - "component.datePicker.calendarBorder"
  - "component.datePicker.dayText"
  - "component.datePicker.dayHoverBackground"
  - "component.datePicker.daySelectedBackground"
  - "component.datePicker.daySelectedText"
  - "component.datePicker.daySelectedHoverBackground"
  - "component.datePicker.disabled.background"
  - "component.datePicker.disabled.text"
  - "component.datePicker.dayTodayBorder"
  - "component.datePicker.dayOutsideText"
  - "component.datePicker.weekdayText"
  - "component.datePicker.radius"
  - "component.datePicker.panelRadius"
  - "component.datePicker.minHeight"
quandoUsar:
  - "Escolher uma data digitando dd/mm/aaaa ou pelo calendário em pt-BR"
  - "Agendamento, vencimento e período onde o dia da semana importa"
  - "Quando ver o mês ajuda a decidir, sem impedir digitar direto"
quandoNaoUsar:
  - "Para texto livre que por acaso é data parcial, como ano — use Input"
  - "Para escolher entre poucas datas prontas — use Radio ou Select"
  - "Para período em trajetória de leitura — use Timeline"
relacionados:
  - "input — quando o dado é curto e sem calendário"
  - "select — quando as datas são opções fechadas"
  - "autocomplete — quando a lista longa é de nomes, não de dias"
faca:
  - "Aceite digitação e calendário no mesmo campo"
  - "Declare min/max quando o domínio tem limite"
  - "Mostre o formato na ajuda: dd/mm/aaaa"
naoFaca:
  - "Não force calendário para data conhecida de cor, como nascimento antigo sem digitação"
  - "Não use DatePicker para horário — outro contrato"
  - "Não aceite data impossível em silêncio: erro em texto"
---

## Anatomia

Campo de texto `dd/mm/aaaa` com botão de calendário. A grade é `role=grid`, dias são botões nomeados por extenso e hoje leva `aria-current="date"`.

## Variantes

Uma data por campo. Período são dois DatePickers com validação cruzada do consumidor.

## Estados

Aberto, fechado, hoje, selecionado, inválido e fora do intervalo (desabilitado). Data impossível digitada marca `aria-invalid`.

## Acessibilidade

Teclado completo na grade, foco devolvido ao fechar e digitação sempre disponível. Sem JS, o campo de texto continua utilizável. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Família dos campos mais papéis de dia: hover, selecionado, hoje e fora do mês. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça digitar ser tão fácil quanto clicar. Não esconda o formato esperado.
