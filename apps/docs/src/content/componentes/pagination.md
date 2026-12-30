---
titulo: "Pagination"
resumo: "Anterior e próximo como destinos nomeados, não setas soltas."
status: "experimental"
anatomia:
  - "link anterior com direção e título"
  - "link próximo com direção e título"
variantes:
  - "anterior/próximo — leitura sequencial"
  - "voltar ao índice — nas pontas da sequência (ds-pagination__link--index; React: prop index)"
tamanhos:
  - "único — dois cartões lado a lado, empilham no mobile"
estados:
  - "default"
  - "hover"
  - "pressed — um degrau além do hover"
  - "focus-visible"
  - "ausente — ponta da sequência vira voltar ao índice"
acessibilidade:
  - "Direção e título no nome do link"
  - "Ordem no DOM é anterior depois próximo"
  - "Não é paginação numerada de tabela"
tokens:
  - "component.pagination.background"
  - "component.pagination.border"
  - "component.pagination.direction"
  - "component.pagination.title"
  - "component.pagination.hoverBackground"
  - "component.pagination.pressedBackground"
  - "component.pagination.radius"
quandoUsar:
  - "Navegar entre páginas de uma listagem longa com anterior e próximo nomeados"
  - "Resultados de busca, catálogo ou arquivo divididos em páginas estáveis"
  - "Quando a posição na sequência ajuda a retomar de onde parou"
quandoNaoUsar:
  - "Para carregar mais itens na mesma lista sem trocar de página — use Button de carregar mais"
  - "Para voltar um nível na hierarquia — use Breadcrumb"
  - "Para grade de dados com seleção e ordenação — use DataGrid, que pagina por dentro"
relacionados:
  - "data-grid — quando paginar faz parte de trabalhar os dados"
  - "breadcrumb — quando o caminho é hierárquico, não sequencial"
  - "stepper — quando as páginas são etapas de um fluxo"
faca:
  - "Nomeie o destino, não só Anterior: título da página vizinha"
  - "Mantenha a sequência previsível, com a posição atual marcada"
  - "rel prev/next nos links para leitor de tela e buscador saberem a ordem"
naoFaca:
  - "Não use seta sem título acessível"
  - "Não esconda o fim da sequência: última página alcançável e nomeada"
  - "Não reinicie a contagem ao filtrar sem avisar que voltou à primeira página"
---

## Anatomia

Anterior e próximo como destinos nomeados, não setas soltas. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

anterior/próximo — leitura sequencial; voltar ao índice — nas pontas da sequência, ocupando o lado que falta, com borda tracejada e fundo transparente para dizer "sair da sequência". No React é a prop `index` (só aparece numa ponta) e as setas são Lucide, iguais às do núcleo.

## Estados

default; hover; pressed; focus-visible; ausente — ponta da sequência vira voltar ao índice.

## Acessibilidade

Direção e título no nome do link Ordem no DOM é anterior depois próximo Não é paginação numerada de tabela. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Nomeie o destino, não só Anterior Mantenha a sequência previsível. Não use seta sem título Não esconda o fim da sequência Quando não usar: Trilha de ancestrais é Breadcrumb; páginas numeradas de dados pedem outro padrão.
