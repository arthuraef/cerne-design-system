---
titulo: "Figure"
resumo: "Mídia com legenda que explica o que olhar."
status: "experimental"
anatomia:
  - "mídia — imagem, gráfico ou diagrama"
  - "legenda — figcaption dizendo o que a mídia prova"
  - "título opcional da figura"
variantes:
  - "imagem — foto ou captura com alt"
  - "gráfico — SVG com role=img e descrição"
  - "interativa — controles dentro da moldura, como Slider"
  - "galeria — grade de figuras relacionadas"
tamanhos:
  - "único — largura do contêiner, mídia responsiva"
estados:
  - "default"
  - "interativa — controles focáveis dentro da figura"
acessibilidade:
  - "Alt descreve a informação, não repete a legenda"
  - "Gráfico interativo anuncia valor por texto, não só pelo desenho"
  - "Legenda é figcaption ligada à figura"
  - "Séries de gráfico usam color.chart.category.01–08; cor nunca é o único canal — legenda e rótulo direto acompanham"
tokens:
  - "component.figure.background"
  - "component.figure.border"
  - "component.figure.caption"
  - "component.figure.radius"
  - "color.chart.category.01"
  - "color.chart.category.02"
  - "color.chart.category.03"
  - "color.chart.category.04"
  - "color.chart.category.05"
  - "color.chart.category.06"
  - "color.chart.category.07"
  - "color.chart.category.08"
quandoUsar:
  - "Mídia com legenda que explica o que olhar: foto, ilustração, captura, diagrama"
  - "Imagem editorial dentro de artigo ou case, com crédito quando houver"
  - "Comparar antes e depois com a legenda guiando a leitura"
quandoNaoUsar:
  - "Para identidade de pessoa ou equipe — use Avatar"
  - "Para cartão clicável liderado por mídia — use MediaCard"
  - "Para código ou diagrama em texto mono — use CodeBlock"
relacionados:
  - "media-card — quando a mídia é a porta de entrada de um item clicável"
  - "avatar — quando a imagem identifica quem é"
  - "card — quando o agrupamento não depende de mídia"
faca:
  - "Legende com a conclusão, não com o nome do arquivo"
  - "Dê alt útil ou vazio quando decorativa"
  - "Mantenha a proporção original; corte só com ponto focal declarado"
naoFaca:
  - "Não use figura como enfeite sem função na leitura"
  - "Não coloque texto essencial só dentro da imagem"
  - "Não estique a imagem até deformar pessoas ou diagramas"
---

## Anatomia

Mídia com legenda que explica o que olhar. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

imagem — foto ou captura com alt; gráfico — SVG com role=img e descrição; interativa — controles dentro da moldura, como Slider; galeria — grade de figuras relacionadas.

## Estados

default; interativa — controles focáveis dentro da figura.

## Acessibilidade

Alt descreve a informação, não repete a legenda Gráfico interativo anuncia valor por texto, não só pelo desenho Legenda é figcaption ligada à figura. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Legende com a conclusão, não com o nome do arquivo Dê alt útil ou vazio quando decorativa. Não use figura como enfeite sem função Não coloque texto essencial só dentro da imagem Quando não usar: Identidade de pessoa é Avatar; cartão clicável com mídia é MediaCard.
