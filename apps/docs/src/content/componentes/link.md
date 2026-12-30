---
titulo: "Link"
resumo: "Navegação em texto, sublinhada e reconhecível sem depender de cor."
status: "experimental"
anatomia:
  - "texto — destino nomeado pelo próprio texto"
  - "ícone externo opcional — reforço, nunca o único sinal"
variantes:
  - "padrão — sublinhado sempre visível"
  - "externo — seta ↗ e aviso no nome acessível quando abre fora"
  - "pendente — WikiLink sem destino ainda, pontilhado e não clicável"
tamanhos:
  - "único — acompanha o texto vizinho"
estados:
  - "default"
  - "hover — fundo suave, sublinhado permanece"
  - "focus-visible — anel de 3px"
  - "visitado — sem depender só de cor para se distinguir"
acessibilidade:
  - "Texto diz o destino: nada de clique aqui"
  - "Externo avisa no nome acessível quando muda de contexto"
  - "Pendente não é link: sem href, sem foco, com explicação"
tokens:
  - "component.link.text"
  - "component.link.hoverBackground"
  - "component.link.pendingText"
  - "component.link.pendingBorder"
quandoUsar:
  - "Navegar para outra página, seção ou âncora, reconhecível sem depender de cor"
  - "Referenciar fonte, documento ou destino dentro da prosa"
  - "Ação secundária de ir ver, voltar ou abrir detalhe sem peso de botão"
quandoNaoUsar:
  - "Para executar uma ação na página, como salvar ou excluir — use Button"
  - "Para voltar um nível na hierarquia — use Breadcrumb"
  - "Para item de navegação lateral com estado atual — use Sidebar"
relacionados:
  - "button — quando o clique executa, não navega"
  - "breadcrumb — quando o destino é um ancestral da página atual"
  - "pagination — quando os destinos são anterior e próximo de uma listagem"
faca:
  - "Nomeie o destino no texto"
  - "Mantenha o sublinhado em prosa"
  - "Use link para navegar e Button para agir"
naoFaca:
  - "Não use link para executar ação"
  - "Não esconda link só com cor"
  - "Não finja destino em WikiLink pendente"
---

## Anatomia

Navegação em texto, sublinhada e reconhecível sem depender de cor. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

padrão — sublinhado sempre visível; externo — seta ↗ e aviso no nome acessível quando abre fora; pendente — WikiLink sem destino ainda, pontilhado e não clicável.

## Estados

default; hover — fundo suave, sublinhado permanece; focus-visible — anel de 3px; visitado — sem depender só de cor para se distinguir.

## Acessibilidade

Texto diz o destino: nada de clique aqui Externo avisa no nome acessível quando muda de contexto Pendente não é link: sem href, sem foco, com explicação. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Nomeie o destino no texto Mantenha o sublinhado em prosa Use link para navegar e Button para agir. Não use link para executar ação Não esconda link só com cor Não finja destino em WikiLink pendente Quando não usar: Ação na página é Button; status é Badge; categoria é Tag.
