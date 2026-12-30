---
titulo: "Divider"
resumo: "Linha que separa grupos sem virar estrutura."
status: "experimental"
anatomia:
  - "linha horizontal semântica hr ou borda de seção"
variantes:
  - "suave — entre grupos vizinhos"
  - "forte — fecha página ou abre seção maior"
tamanhos:
  - "único — largura do contêiner"
estados:
  - "estático"
acessibilidade:
  - "hr é separador para leitor de tela; borda decorativa usa aria-hidden quando redundante"
  - "Estrutura vem de headings, não da linha"
tokens:
  - "component.divider.line"
quandoUsar:
  - "Separar grupos de conteúdo ou de ações sem criar uma nova seção"
  - "Marcar respiro entre blocos pares dentro de Card, Menu ou página"
  - "Dividir itens de uma lista quando o espaçamento sozinho não basta"
quandoNaoUsar:
  - "Para separar seções com título e estrutura própria — use cabeçalho com Card ou Accordion"
  - "Para destacar um aviso no meio da prosa — use Callout"
  - "Para separar colunas de dados — a estrutura é Table, não linha decorativa"
relacionados:
  - "card — quando o grupo precisa de superfície e fronteira próprias"
  - "accordion — quando as partes abrem e fecham"
  - "callout — quando a interrupção tem intenção e texto"
faca:
  - "Use com respiro generoso ao redor: o espaço separa, a linha só confirma"
  - "Prefira espaço a linha quando o grupo já se separa pelo título"
  - "Um Divider por fronteira de assunto, na largura do conteúdo que ele separa"
naoFaca:
  - "Não empilhe divisores nem cerque cada item com linhas"
  - "Não use linha para fingir hierarquia sem heading"
  - "Não use Divider como borda de card ou de campo — borda é token do componente"
---

## Anatomia

Linha que separa grupos sem virar estrutura. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

suave — entre grupos vizinhos; forte — fecha página ou abre seção maior.

## Estados

estático.

## Acessibilidade

hr é separador para leitor de tela; borda decorativa usa aria-hidden quando redundante Estrutura vem de headings, não da linha. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Use com respiro generoso ao redor Prefira espaço a linha quando o grupo já se separa. Não empilhe divisores Não use linha para fingir hierarquia sem heading Quando não usar: Agrupamento com título é seção; separação de registros é ListRow ou Table.
