---
titulo: "CodeBlock"
resumo: "Código ou diagrama em bloco invertido, com copiar opcional."
status: "experimental"
anatomia:
  - "barra com linguagem ou nome do arquivo"
  - "pre/code com quebra de linha, sem rolagem interna"
  - "botão copiar opcional com feedback"
variantes:
  - "com copiar — para comandos e trechos reutilizáveis"
  - "diagrama — ASCII centralizado, com descrição acessível"
  - "sem barra — trecho curto embutido na prosa"
tamanhos:
  - "único — largura de leitura, quebra de linha"
estados:
  - "default"
  - "copiado — feedback em texto, não só ícone"
acessibilidade:
  - "Código em pre/code; diagrama ASCII ganha descrição em texto"
  - "Copiar anuncia Copiado em região viva"
  - "Linha longa quebra dentro do bloco; nunca rolagem dentro da seção"
tokens:
  - "component.codeBlock.background"
  - "component.codeBlock.text"
  - "component.codeBlock.border"
  - "component.codeBlock.radius"
quandoUsar:
  - "Exibir código, comando ou diagrama em bloco invertido, com copiar opcional"
  - "Documentar exemplo de uso, instalação ou trecho de configuração"
  - "Mostrar saída de terminal ou JSON sem quebrar a leitura da página"
quandoNaoUsar:
  - "Para coletar texto longo da pessoa — use Textarea"
  - "Para atalho de teclado curto no meio da frase — use Kbd"
  - "Para número de resultado em destaque — use Stat"
relacionados:
  - "kbd — quando é uma tecla ou atalho curto"
  - "textarea — quando a pessoa escreve, não lê código"
  - "figure — quando o conteúdo é mídia com legenda"
faca:
  - "Nomeie a linguagem ou o arquivo"
  - "Mantenha linhas curtas quando der"
  - "Ofereça copiar para comando que a pessoa vai colar"
naoFaca:
  - "Não use imagem de código"
  - "Não dependa de cor de sintaxe para entender"
  - "Não esconda instrução essencial só no código"
---

## Anatomia

Código ou diagrama em bloco invertido, com copiar opcional. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

com copiar — para comandos e trechos reutilizáveis; diagrama — ASCII centralizado, com descrição acessível; sem barra — trecho curto embutido na prosa.

## Estados

default; copiado — feedback em texto, não só ícone.

## Acessibilidade

Código em pre/code; diagrama ASCII ganha descrição em texto Copiar anuncia Copiado em região viva Linha longa quebra dentro do bloco; nunca rolagem dentro da seção. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Nomeie a linguagem ou o arquivo Mantenha linhas curtas quando der Ofereça copiar para comando que a pessoa vai colar. Não use imagem de código Não dependa de cor de sintaxe para entender Não esconda instrução essencial só no código Quando não usar: Código dentro da frase é code da prosa; dado tabular é Table.
