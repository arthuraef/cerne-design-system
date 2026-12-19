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
  - "component.select.radius"
  - "component.select.minHeight"
  - "component.select.paddingBlock"
  - "component.select.paddingInline"
faca:
  - "Use quando as opções são conhecidas e fechadas"
  - "Ordene as opções pela lógica de quem escolhe, não do banco de dados"
  - "Pré-selecione o padrão mais comum quando ele existe"
naoFaca:
  - "Não use Select para duas ou três opções visíveis — radio ou segmented comunica melhor"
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
