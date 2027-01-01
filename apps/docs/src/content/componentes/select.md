---
titulo: "Select"
resumo: "Escolha de uma opção em lista fechada, com o select nativo da plataforma."
status: "experimental"
anatomia:
  - "label — rótulo visível obrigatório"
  - "help — ajuda opcional associada"
  - "control — select nativo com opções reais"
  - "error — mensagem em texto associada"
variantes:
  - "única — escolha de uma opção; múltipla seleção pede outro componente"
tamanhos:
  - "único — altura mínima de 44px"
estados:
  - "default"
  - "focus-visible — anel de foco de 3px"
  - "invalid — aria-invalid=true com mensagem em texto"
  - "disabled — indisponível, com motivo em texto próximo"
acessibilidade:
  - "Select nativo: teclado, busca por letra e leitor de tela da plataforma"
  - "Opção vazia inicial só quando não há padrão honesto"
  - "Erro em texto associado, nunca só cor"
tokens:
  - "component.select.background"
  - "component.select.text"
  - "component.select.label"
  - "component.select.help"
  - "component.select.border"
  - "component.select.borderError"
  - "component.select.errorText"
  - "component.select.disabled.background"
  - "component.select.disabled.text"
  - "component.select.radius"
  - "component.select.minHeight"
  - "component.select.paddingBlock"
  - "component.select.paddingInline"
quandoUsar:
  - "Escolher uma opção numa lista fechada e conhecida: estado, categoria, ordenação"
  - "Quando as opções são muitas para mostrar todas, mas poucas para digitar e filtrar"
  - "Em formulário denso, onde mostrar todas as opções ocuparia a tela"
quandoNaoUsar:
  - "Para 2 a 5 opções que a pessoa deve comparar de relance — use Radio, com tudo visível"
  - "Para lista longa que pede digitação para filtrar — use Autocomplete"
  - "Para ligar e desligar uma preferência — use Switch"
relacionados:
  - "radio — quando as opções são poucas e a comparação visual importa"
  - "autocomplete — quando a lista é longa e filtrar digitando é mais rápido"
  - "menu — quando a escolha dispara uma ação, não preenche um campo"
faca:
  - "Rótulo nomeia o dado; ajuda diz o critério de escolha, se houver"
  - "Ordene as opções pela lógica de quem escolhe, não do banco de dados"
  - "Pré-selecione o padrão mais comum quando ele existe"
naoFaca:
  - "Não use Select para duas ou três opções visíveis — Radio, ou Tabs na apresentação segmentada, comunica melhor"
  - "Não esconda ação destrutiva dentro de uma opção"
  - "Não recrie dropdown customizado sem necessidade comprovada"
---

## Anatomia

Rótulo, ajuda opcional, select nativo e erro opcional. A lista aberta é da
plataforma — o Cerne não redesenha o que o sistema operacional já resolve
com teclado e tecnologia assistiva.

## Variantes

Uma variante só: escolha única. Se a pessoa precisa marcar várias opções,
o componente é Checkbox em grupo, não um select múltiplo escondido.

## Estados

Invalid segue o mesmo contrato do Input: `aria-invalid`, borda e texto.
A opção vazia "Selecione" só existe quando nenhum padrão é honesto.

## Acessibilidade

O comportamento vem do elemento nativo. O trabalho do Cerne é rótulo,
ajuda, erro e contraste validados.

## Tokens

Tokens de componente sobre semânticos da marca, espelhando o Input para
campos parecerem uma família.

## Faça / Não faça

Faça a lista caber na cabeça de quem escolhe. Não transforme Select em menu de ações.
