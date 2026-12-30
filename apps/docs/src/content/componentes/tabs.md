---
titulo: "Tabs"
resumo: "Alterna painéis do mesmo contexto com o padrão ARIA de abas: setas, Home e End."
status: "experimental"
anatomia:
  - "tablist — conjunto de abas com rótulo do grupo"
  - "tab — aba com aria-selected e tabindex itinerante"
  - "panel — painel associado por aria-controls/aria-labelledby"
variantes:
  - "única — abas de mesmo nível, um painel visível por vez"
tamanhos:
  - "único — altura de alvo confortável, indicador de 3px"
estados:
  - "selected — texto principal e indicador no papel de ação"
  - "unselected — texto secundário legível"
  - "focus-visible — anel de foco visível na aba focada"
acessibilidade:
  - "Setas esquerda/direita movem e selecionam; Home/End vão aos extremos"
  - "Só a aba selecionada entra na ordem de Tab (roving tabindex)"
  - "Painel focável para leitura por teclado após a aba"
tokens:
  - "component.tabs.tab.text"
  - "component.tabs.tab.selectedText"
  - "component.tabs.indicator"
  - "component.tabs.border"
  - "component.tabs.panel.background"
  - "component.tabs.panel.text"
quandoUsar:
  - "Alternar painéis do mesmo contexto sem sair da página: visão geral, detalhes, histórico"
  - "Quando as seções são pares, poucas e a pessoa vai e volta entre elas"
  - "Organizar conteúdo denso de um mesmo objeto, com uma seção visível por vez"
quandoNaoUsar:
  - "Para navegar entre páginas ou áreas do produto — use Sidebar ou Header"
  - "Para seções longas de leitura que abrem e fecham no fluxo — use Accordion"
  - "Para etapas em ordem, onde voltar e avançar importa — use Stepper"
relacionados:
  - "accordion — quando as seções vivem no fluxo da página e podem ficar abertas juntas"
  - "sidebar — quando a troca é de área do produto, não de painel"
  - "stepper — quando há ordem e progresso entre as partes"
faca:
  - "Use para visões alternativas do mesmo assunto"
  - "Rótulos curtos e paralelos: Uso, Estilo, Código"
  - "Mantenha o painel focável e nomeado pela aba"
naoFaca:
  - "Não use Tabs como navegação principal do site"
  - "Não esconda conteúdo essencial que precisa ser comparado lado a lado"
  - "Não crie aba que executa ação em vez de mostrar painel"
---

## Anatomia

Lista de abas e painéis associados. É o padrão ARIA de tabs completo:
`tablist`, `tab`, `tabpanel`, seleção e tabindex itinerante.

## Variantes

Uma só. Aba que navega para outra página é link de navegação, não tab —
misturar os dois quebra a expectativa de teclado e de leitor de tela.

## Estados

Selecionada combina texto principal e indicador; não selecionada continua
legível em texto secundário validado. Foco e seleção andam juntos pelas setas.

## Acessibilidade

Teclado conforme o padrão ARIA: setas movem e selecionam, Home e End vão
aos extremos, Tab entra e sai do conjunto uma vez só.

## Tokens

Indicador no papel de ação da marca; textos em contraste validado.

## Faça / Não faça

Faça cada aba ser uma visão do mesmo assunto. Não use Tabs para esconder o que ninguém deve achar.
