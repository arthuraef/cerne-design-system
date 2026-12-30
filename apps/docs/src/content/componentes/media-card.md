---
titulo: "MediaCard"
resumo: "Cartão com mídia para case, artigo ou destaque, inteiro clicável."
status: "experimental"
anatomia:
  - "mídia — imagem ou símbolo em proporção fixa"
  - "eyebrow — empresa, ano ou categoria"
  - "título — o entregável ou assunto"
  - "resumo curto"
  - "tags opcionais"
variantes:
  - "case — mídia, eyebrow, título e tags"
  - "artigo — horizontal, mídia ao lado"
  - "destaque — invertido, interrompe a lista"
  - "overlay — caption sobre a mídia, tags em texto corrido"
tamanhos:
  - "grade — cartão vertical"
  - "horizontal — lista de artigos"
estados:
  - "hover — fundo suave e borda de seleção; destaque invertido tem hover próprio com texto legível; overlay não troca o fundo"
  - "focus-visible no cartão inteiro"
acessibilidade:
  - "Um link só por cartão, nomeado pelo título"
  - "Imagem com alt útil ou decorativa quando o título já diz"
  - "Tags dentro não são links separados"
tokens:
  - "component.mediaCard.background"
  - "component.mediaCard.backgroundHover"
  - "component.mediaCard.borderHover"
  - "component.mediaCard.border"
  - "component.mediaCard.eyebrow"
  - "component.mediaCard.title"
  - "component.mediaCard.text"
  - "component.mediaCard.featuredBackground"
  - "component.mediaCard.featuredBackgroundHover"
  - "component.mediaCard.featuredText"
  - "component.mediaCard.radius"
quandoUsar:
  - "Cartão com mídia para case, artigo ou destaque, inteiro clicável"
  - "Grade de itens onde a imagem é o principal critério de escolha"
  - "Portfólio, catálogo editorial e coleções visuais"
quandoNaoUsar:
  - "Para agrupar conteúdo com ações próprias dentro — use Card, onde quem age são os controles"
  - "Para lista de leitura sem mídia dominante — use ListRow"
  - "Para imagem editorial com legenda dentro de texto — use Figure"
relacionados:
  - "card — quando há controles internos e o cartão não é um destino só"
  - "list-row — quando a lista é textual e sequencial"
  - "figure — quando a mídia ilustra o texto, sem ser destino"
faca:
  - "Título como entregável, não como nome da empresa"
  - "Eyebrow com contexto: empresa e ano"
  - "Resumo que ajuda a decidir o clique"
naoFaca:
  - "Não aninhe links e botões no cartão clicável"
  - "Não encha o cartão de métricas e selos: um dado de prova basta"
  - "Não use imagem decorativa que promete conteúdo que a página não entrega"
---

## Anatomia

Cartão com mídia para case, artigo ou destaque, inteiro clicável. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

case — mídia, eyebrow, título e tags; artigo — horizontal, mídia ao lado; destaque — invertido, interrompe a lista; overlay — caption sobre a mídia com gradiente, tags em texto corrido quando não são filtro.

## Estados

hover com texto legível em todas as variantes (o destaque invertido não apaga no hover); focus-visible no cartão inteiro.

## Acessibilidade

Um link só por cartão, nomeado pelo título Imagem com alt útil ou decorativa quando o título já diz Tags dentro não são links separados. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Título como entregável, não como nome da empresa Eyebrow com contexto: empresa e ano Resumo que ajuda a decidir o clique. Não aninhe links e botões no cartão clicável Não encha o cartão de métricas e selos Quando não usar: Agrupamento sem mídia é Card; identidade é Avatar; linha de índice é ListRow.
