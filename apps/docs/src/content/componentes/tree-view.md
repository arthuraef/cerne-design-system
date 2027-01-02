---
titulo: "TreeView"
resumo: "Hierarquia navegável por teclado, com expandir e selecionar nós."
status: "experimental"
anatomia:
  - "tree — ul role=tree nomeada"
  - "item — li role=treeitem com aria-expanded/selected"
  - "row — linha focável do nó"
  - "toggle — chevron de expandir"
  - "group — filhos role=group indentados"
variantes:
  - "navegação — selecionar nó mostra conteúdo ao lado"
  - "seleção única — um nó selecionado por vez"
tamanhos:
  - "único — respiro de linha pela densidade de lista"
estados:
  - "expandido — filhos visíveis e chevron girado"
  - "recolhido — filhos ocultos"
  - "selecionado — aria-selected e destaque"
  - "linha sob cursor/teclado — hover e foco visíveis, alvo de 44px"
acessibilidade:
  - "Setas sobem/descem entre visíveis; direita expande ou entra; esquerda recolhe ou volta ao pai; Home/End às pontas; letra salta por typeahead"
  - "Um único ponto de Tab na árvore (roving tabindex)"
  - "Linha com alvo mínimo de 44px e raio concêntrico ao painel"
  - "Expandido e selecionado anunciados por aria, não só pelo chevron"
tokens:
  - "component.treeView.background"
  - "component.treeView.text"
  - "component.treeView.hoverBackground"
  - "component.treeView.selectedBackground"
  - "component.treeView.selectedText"
  - "component.treeView.toggleIcon"
  - "component.treeView.guideLine"
  - "component.treeView.radius"
  - "component.treeView.panelRadius"
  - "component.treeView.rowPaddingBlock"
quandoUsar:
  - "Hierarquia navegável por teclado, com expandir e selecionar nós: pastas, categorias, estrutura"
  - "Quando a relação pai e filho é o conteúdo e a pessoa explora níveis"
  - "Seleção dentro de uma árvore grande sem sair da página"
quandoNaoUsar:
  - "Para seções de texto que abrem e fecham sem seleção — use Accordion"
  - "Para navegação principal por áreas do produto — use Sidebar"
  - "Para caminho até a página atual — use Breadcrumb"
relacionados:
  - "accordion — quando abrir e fechar é leitura, não seleção hierárquica"
  - "sidebar — quando os níveis são áreas do produto"
  - "breadcrumb — quando só o caminho atual importa"
faca:
  - "Use para hierarquia real com mais de dois níveis"
  - "Nomeie a árvore pelo conteúdo: “Componentes por categoria”"
  - "Mantenha o caminho do selecionado expandido"
naoFaca:
  - "Não use TreeView para lista plana — ListRow ou Sidebar"
  - "Não esconda ação destrutiva num nó sem confirmação"
  - "Não abra tudo de uma vez em árvore grande"
---

## Anatomia

Árvore ARIA com roving tabindex: um Tab entra, setas navegam entre nós visíveis, direita/esquerda expandem e recolhem, letra faz typeahead.

## Variantes

Navegação e seleção única compartilham o mesmo contrato; múltipla seleção pede outro contrato.

## Estados

Expandido, recolhido e selecionado, sempre com estado aria correspondente. A linha tem alvo mínimo de 44px (o respiro de densidade sozinho dava ~37px) e raio concêntrico ao painel da árvore.

## Acessibilidade

Padrão treeview do ARIA Authoring Practices: foco na linha, estados anunciados e guia de indentação discreta. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Fundo, hover, selecionado, chevron e guia com papéis próprios; respiro segue densidade de lista. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça a hierarquia caber na cabeça de quem navega. Não vire menu disfarçado.
