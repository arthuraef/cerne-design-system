---
titulo: "Header"
resumo: "Barra superior com marca, navegação e ações globais."
status: "experimental"
anatomia:
  - "marca — símbolo e nome ligando ao início"
  - "navegação principal com página atual"
  - "ações — busca, tema, idioma"
variantes:
  - "padrão — marca, nav e ações"
  - "compacto mobile — marca e ícones numa linha"
tamanhos:
  - "único — largura total, altura de barra"
estados:
  - "link atual com aria-current"
  - "hover e foco visíveis nos links"
  - "marca e links com alvo mínimo de 44px"
acessibilidade:
  - "nav rotulada como principal"
  - "Página atual com aria-current, não só cor"
  - "Ações só-ícone com nome acessível"
  - "Marca e links de navegação com alvo mínimo de 44px"
tokens:
  - "component.header.background"
  - "component.header.border"
  - "component.header.text"
  - "component.header.linkText"
  - "component.header.linkCurrent"
  - "radius.screenFallback"
quandoUsar:
  - "Barra superior com marca, navegação principal e ações globais do produto ou site"
  - "Ponto de entrada consistente em todas as páginas, com busca e conta"
  - "Identidade e destinos de primeiro nível sempre ao alcance"
quandoNaoUsar:
  - "Para navegação lateral por muitas seções de um produto — use Sidebar"
  - "Para o fecho da página com sitemap e crédito — use Footer"
  - "Para voltar um nível na hierarquia — use Breadcrumb"
relacionados:
  - "sidebar — quando as seções são muitas e laterais"
  - "footer — quando é o encerramento, não a entrada"
  - "skip-link — o atalho que pula esta barra até o conteúdo"
faca:
  - "Mantenha poucos destinos principais, nomeados pelo destino"
  - "Deixe a marca sempre levar ao início, com nome acessível"
  - "Mostre onde a pessoa está: item atual marcado, não só colorido"
naoFaca:
  - "Não transforme o header em menu de tudo"
  - "Não esconda a navegação sem alternativa no mobile"
  - "Não mude a ordem dos destinos entre páginas"
---

## Anatomia

Barra superior com marca, navegação e ações globais. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

padrão — marca, nav e ações; compacto mobile — marca e ícones numa linha.

## Estados

link atual com aria-current; hover e foco visíveis nos links; marca e links com alvo mínimo de 44px sem inflar a barra.

## Acessibilidade

nav rotulada como principal Página atual com aria-current, não só cor Ações só-ícone com nome acessível. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Mantenha poucos destinos principais Deixe a marca sempre levar ao início. Não transforme o header em menu de tudo Não esconda a navegação sem alternativa no mobile Quando não usar: Navegação lateral profunda é Sidebar; trilha é Breadcrumb.

Encostado no topo da tela, os cantos superiores seguem a curva do aparelho (contrato de cantos da tela nos fundamentos); os inferiores são livres. O respiro superior soma o safe-area inset.
