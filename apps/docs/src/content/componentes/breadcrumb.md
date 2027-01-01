---
titulo: "Breadcrumb"
resumo: "Caminho de ancestrais até a página atual, que não é link."
status: "experimental"
anatomia:
  - "nav — região rotulada como trilha de navegação"
  - "list — lista ordenada dos ancestrais"
  - "link — ancestral navegável"
  - "separator — chevron decorativo, fora do leitor de tela"
  - "current — página atual com aria-current=page e sem link"
variantes:
  - "padrão — ancestrais + página atual"
  - "longo — título atual truncado visualmente, nome completo acessível"
tamanhos:
  - "único — texto de interface alinhado ao conteúdo"
estados:
  - "ancestral — link com hover, foco visível e alvo de 44px sem inflar a trilha"
  - "atual — destaque tipográfico, sem interação"
acessibilidade:
  - "nav com aria-label nomeando a trilha"
  - "Lista ordenada comunica a hierarquia, não só a posição visual"
  - "Separador com aria-hidden; aria-current=page no item atual"
  - "Truncamento visual não corta o nome acessível da página atual"
tokens:
  - "component.breadcrumb.link"
  - "component.breadcrumb.current"
  - "component.breadcrumb.separator"
  - "component.breadcrumb.linkHoverBackground"
quandoUsar:
  - "Mostrar o caminho de ancestrais até a página atual numa hierarquia profunda"
  - "Permitir voltar a um nível acima sem depender do botão voltar do navegador"
  - "Situar a pessoa em catálogo, documentação ou área com vários níveis"
quandoNaoUsar:
  - "Para navegar entre as áreas principais do produto — use Header ou Sidebar"
  - "Para paginar resultados em sequência — use Pagination"
  - "Para mostrar onde a pessoa está num fluxo de etapas — use Stepper"
relacionados:
  - "sidebar — quando a navegação é por seções do produto"
  - "pagination — quando o deslocamento é entre páginas de resultados"
  - "stepper — quando a posição é numa sequência de tarefas"
faca:
  - "Mostre a hierarquia real do produto, não o histórico da pessoa"
  - "Mantenha o título atual igual ao título da página"
  - "Use em estruturas profundas, a partir de três níveis"
naoFaca:
  - "Não torne a página atual um link para ela mesma"
  - "Não use Breadcrumb como menu principal ou paginação"
  - "Não invente ancestral que não existe na hierarquia"
---

## Anatomia

`nav` rotulada, lista ordenada, links ancestrais, separador decorativo e
página atual destacada sem link.

## Variantes

Padrão e longo: no longo, o título atual trunca visualmente com reticências
mas o nome acessível continua completo.

## Estados

Ancestral é link com foco visível; atual é texto com `aria-current="page"`.
Link no item atual é defeito e o verificador reprova.

## Acessibilidade

Leitor de tela ouve trilha, lista e página atual — sem separadores lidos
em voz alta e sem link redundante para a própria página.

## Tokens

Link, atual e separador são tokens de componente sobre semânticos.

## Faça / Não faça

Faça a trilha espelhar a hierarquia real. Voltar um passo é link de voltar;
menu principal é navegação, não Breadcrumb.
