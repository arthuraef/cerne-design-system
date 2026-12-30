---
titulo: "Card"
resumo: "Agrupa conteúdo relacionado numa superfície elevada; quem age são os controles dentro dele."
status: "experimental"
anatomia:
  - "title — nome do agrupamento"
  - "text — descrição ou resumo do conteúdo"
  - "actions — ações do agrupamento, quando existem"
variantes:
  - "informativo — só leitura, sem ações"
  - "com ações — botões dentro do card executam as ações"
tamanhos:
  - "único — largura pelo contexto, padding fixo do núcleo"
estados:
  - "default"
  - "hover — apenas em controles internos, nunca no card inteiro"
acessibilidade:
  - "Card não é botão: sem clique no todo, sem nome acessível ambíguo"
  - "Título em nível de heading coerente com a página"
  - "Ações internas com rótulos que fazem sentido fora do contexto visual"
tokens:
  - "component.card.background"
  - "component.card.border"
  - "component.card.title"
  - "component.card.text"
  - "component.card.radius"
  - "color.layer.01"
  - "color.layer.02"
  - "color.layer.03"
quandoUsar:
  - "Agrupar conteúdo relacionado numa superfície: resumo, item de lista rica, bloco de painel"
  - "Dar fronteira visual a um conjunto que se lê como unidade, com ações dentro dele"
  - "Organizar painéis lado a lado onde cada um tem título, conteúdo e controles próprios"
quandoNaoUsar:
  - "Para um item clicável inteiro que leva a um case ou artigo com mídia — use MediaCard"
  - "Para uma linha de lista editorial com número e metadado — use ListRow"
  - "Para destacar um aviso ou citação no meio da prosa — use Callout"
relacionados:
  - "media-card — quando a mídia manda e o cartão inteiro é o destino"
  - "list-row — quando os itens formam uma lista de leitura em sequência"
  - "stat — quando o conteúdo é um número com rótulo, sem ações"
faca:
  - "Use para agrupar o que pertence ao mesmo assunto"
  - "Um assunto por card; o título diz qual"
  - "Ações com verbo claro dentro do card"
naoFaca:
  - "Não torne o card inteiro clicável"
  - "Não aninhe card dentro de card"
  - "Não use card para enfeitar texto solto sem agrupamento real"
---

## Anatomia

Título, texto e ações opcionais sobre superfície elevada. O card delimita
um assunto; ele não executa nada.

## Variantes

Informativo, para leitura; com ações, quando o agrupamento tem decisão
própria. A hierarquia das ações segue o contrato do Button.

## Estados

O card não tem hover nem foco — quem reage são os controles internos.
Se tudo dentro é clicável, provavelmente não é um card, é uma lista de links.

## Acessibilidade

Heading real no título e ações nomeadas de forma independente: "Abrir
relatório", não "Abrir" repetido em dez cards.

## Tokens

Superfície elevada, borda discreta e raio de superfície da marca.

## Faça / Não faça

Faça o agrupamento reduzir esforço de leitura. Não use card como moldura decorativa.
