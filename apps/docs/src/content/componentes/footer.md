---
titulo: "Footer"
resumo: "Fecho da página: sem logo, com logo ou sitemap em colunas, sempre com crédito."
status: "experimental"
anatomia:
  - "marca opcional — logo + nome, tagline sob ela (ds-footer__brand)"
  - "colunas de sitemap opcionais, cada uma navegação nomeada pelo título"
  - "linha de baixo — crédito e links legais, separada por linha"
  - "linha superior que fecha a página"
variantes:
  - "sem logo — tagline e links numa linha"
  - "com logo — marca à esquerda, tagline sob ela, links à direita"
  - "sitemap — marca + colunas de links + linha de crédito (ds-footer--sitemap)"
  - "com sociais — IconButtons nomeados"
tamanhos:
  - "único — largura total"
estados:
  - "links com hover e foco visíveis"
acessibilidade:
  - "Links nomeiam o destino; sociais nomeiam a rede"
  - "Não repete a navegação principal inteira sem necessidade"
  - "Cada coluna do sitemap é um nav com aria-label igual ao título visível"
  - "Logo que leva ao início tem nome acessível; símbolo decorativo fica aria-hidden"
tokens:
  - "component.footer.background"
  - "component.footer.border"
  - "component.footer.text"
  - "component.footer.linkText"
quandoUsar:
  - "Fechar a página com crédito, links institucionais e sitemap em colunas quando houver"
  - "Repetir destinos secundários e contato no fim da leitura"
  - "Assinar a página com ou sem logo, sem competir com o conteúdo"
quandoNaoUsar:
  - "Para navegação principal e ações globais — use Header"
  - "Para ações do contexto atual no fim de um formulário — use Button na página"
  - "Para metadados de um item específico — use DescriptionList"
relacionados:
  - "header — quando é entrada e navegação principal"
  - "description-list — quando os pares termo/valor são de um item"
  - "link — os destinos do rodapé são navegação em texto"
faca:
  - "Feche com o essencial: quem fez, onde mais encontrar, como falar"
  - "Mantenha links secundários aqui, não no header"
  - "Agrupe os links por assunto com título de coluna, como no sitemap"
naoFaca:
  - "Não esconda contato ou licença só no rodapé sem outro caminho"
  - "Não repita a navegação principal inteira no rodapé"
  - "Não coloque ação principal da página só no Footer"
---

## Anatomia

Fecho da página em três tamanhos, conforme o site: sem logo, com logo ou
sitemap. Anatomia completa no frontmatter acima; o preview renderiza o
HTML/CSS real nas três marcas, claro e escuro.

## Variantes

Sem logo: tagline e links numa linha — site pequeno, página única. Com
logo (`ds-footer__brand` + `ds-footer__logo`): marca à esquerda com a
tagline sob ela, links à direita. Sitemap (`ds-footer--sitemap`): marca,
colunas de links agrupadas por assunto (`ds-footer__columns`, cada coluna
um `nav` nomeado pelo título) e linha de baixo (`ds-footer__bottom`) com
crédito e links legais; as colunas quebram para menos colunas e empilham
em tela estreita (≤720px). No React: `logo`, `logoHref` e `columns`.
Com sociais: IconButtons nomeados, em qualquer variante.

## Estados

links com hover e foco visíveis.

## Acessibilidade

Links nomeiam o destino; sociais nomeiam a rede Não repete a navegação principal inteira sem necessidade. Meta WCAG 2.2 AA nos pares declarados; sem garantia
global além dos cenários verificados.

## Tokens

Tokens de componente sobre semânticos, com justificativa registrada e
contraste validado no build nas três marcas, claro e escuro.

## Faça / Não faça

Feche com o essencial: quem fez, onde mais encontrar Mantenha links secundários aqui, não no header. Não esconda contato ou licença só no rodapé sem outro caminho Quando não usar: Ação principal da página fica no conteúdo, não no Footer.

Encostado na base da tela, os cantos inferiores seguem a curva do aparelho (contrato de cantos da tela nos fundamentos); os superiores são livres. O respiro inferior soma o safe-area inset.
