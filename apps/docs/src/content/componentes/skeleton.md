---
titulo: "Skeleton"
resumo: "Reserva o espaço do conteúdo que está carregando, sem fingir que ele chegou."
status: "experimental"
anatomia:
  - "bloco — forma do conteúdo esperado (texto, título, círculo, bloco)"
  - "grupo — conjunto que imita o layout final"
  - "status — anúncio único de carregamento fora do bloco"
variantes:
  - "text — linha de texto"
  - "title — título mais alto e curto"
  - "circle — avatar e marcadores"
  - "block — mídia ou cartão"
tamanhos:
  - "larguras pelo layout consumidor; alturas fixas por variante"
estados:
  - "carregando — shimmer animado"
  - "reduzido — sem animação com prefers-reduced-motion"
acessibilidade:
  - "Bloco é aria-hidden: leitor de tela ouve um único “Carregando…” em role=status"
  - "Nunca é focável nem clicável"
  - "Animação some com movimento reduzido"
tokens:
  - "component.skeleton.background"
  - "component.skeleton.highlight"
  - "component.skeleton.radius"
  - "component.skeleton.radiusCircle"
quandoUsar:
  - "Reservar o espaço do conteúdo que está carregando, na forma que ele terá"
  - "Carregamento de lista, cartão ou página onde o layout já é conhecido"
  - "Evitar salto de layout enquanto os dados não chegam"
quandoNaoUsar:
  - "Para tarefa com andamento mensurável ou espera sem forma conhecida — use Progress"
  - "Para vazio definitivo sem conteúdo — use EmptyState"
  - "Para retorno de ação concluída — use Toast"
relacionados:
  - "progress — quando importa quanto já foi ou que está em curso"
  - "empty-state — quando não há conteúdo e nem está vindo"
  - "card — a forma que o esqueleto costuma antecipar"
faca:
  - "Reserve o espaço real para a página não pular quando o conteúdo chegar"
  - "Combine com texto de status nomeando o que carrega"
  - "Troque pelo conteúdo assim que ele existir"
naoFaca:
  - "Não use Skeleton para espera curta e previsível — mostre direto"
  - "Não deixe skeleton eterno sem erro nem saída"
  - "Não imite texto legível falso dentro do bloco"
---

## Anatomia

Formas que reservam o layout: linha, título, círculo e bloco, agrupáveis para imitar cartão ou lista.

## Variantes

Quatro formas; largura é do layout consumidor, altura é do contrato.

## Estados

Só existe carregando. Com `prefers-reduced-motion`, o shimmer para e o bloco fica estático.

## Acessibilidade

O bloco é decorativo (`aria-hidden`); quem anuncia é um `role=status` com texto. Skeleton focável é defeito e o verificador reprova. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Dois tons de camada: base e brilho um nível acima, validados claro e escuro. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça o esqueleto ter o tamanho do conteúdo. Não use como enfeite de página vazia.
