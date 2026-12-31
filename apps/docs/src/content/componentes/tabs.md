---
titulo: "Tabs"
resumo: "Um componente, duas apresentações estéticas: abas com sublinhado ou segmentado em trilho. Mesmo contrato, mesma função — alternar painéis pares do mesmo contexto."
status: "experimental"
anatomia:
  - "tablist — conjunto de opções pares com rótulo do grupo"
  - "tab — opção com aria-selected e tabindex itinerante, nas duas apresentações"
  - "indicador — sublinhado deslizante nas abas; pílula deslizante no segmentado"
  - "trilho — só no segmentado: superfície recuada que agrupa as opções"
  - "panel — painel associado por aria-controls/aria-labelledby"
variantes:
  - "abas (padrão) — sublinhado sobre linha base; apresentação underline"
  - "segmentado — trilho com pílula no ativo; classe ds-tabs--segmented, variant segmented no React"
  - "a marca define a apresentação padrão no arquivo dela; a escolha local pode divergir"
tamanhos:
  - "único — alvo mínimo de 44px nas duas apresentações"
estados:
  - "selected — texto principal e indicador (sublinhado ou pílula) na opção ativa"
  - "unselected — texto secundário legível, sem indicador"
  - "hover — texto principal; no segmentado, fundo ghost suave no não ativo"
  - "focus-visible — anel de foco visível na opção focada, igual nas duas"
  - "disabled — opção esmaecida e fora da seleção, com motivo no painel ou texto próximo"
acessibilidade:
  - "Setas esquerda/direita movem e selecionam; Home/End vão aos extremos"
  - "Só a opção selecionada entra na ordem de Tab (roving tabindex)"
  - "Painel focável para leitura por teclado após a opção"
  - "Leitor de tela anuncia aba nas duas apresentações: o papel não muda com o desenho"
tokens:
  - "component.tabs.tab.text"
  - "component.tabs.tab.selectedText"
  - "component.tabs.tab.hoverBackground"
  - "component.tabs.indicator"
  - "component.tabs.border"
  - "component.tabs.track.background"
  - "component.tabs.track.radius"
  - "component.tabs.selected.background"
  - "component.tabs.panel.background"
  - "component.tabs.panel.text"
quandoUsar:
  - "Alternar painéis do mesmo contexto sem sair da página: visão geral, detalhes, histórico"
  - "Quando as seções são pares, poucas e a pessoa vai e volta entre elas"
  - "Alternância curta entre duas ou três vistas — apresentação segmentada costuma ler melhor"
quandoNaoUsar:
  - "Para navegar entre páginas ou áreas do produto — use Sidebar ou Header"
  - "Para seções longas de leitura que abrem e fecham no fluxo — use Accordion"
  - "Para etapas em ordem, onde voltar e avançar importa — use Stepper"
  - "Para escolher um valor de formulário que será enviado — use Radio"
relacionados:
  - "accordion — quando as seções vivem no fluxo da página e podem ficar abertas juntas"
  - "sidebar — quando a troca é de área do produto, não de painel"
  - "stepper — quando há ordem e progresso entre as partes"
  - "radio — quando a escolha é um valor de formulário, não uma vista"
faca:
  - "Use para visões alternativas do mesmo assunto, em qualquer apresentação"
  - "Rótulos curtos e paralelos: Uso, Estilo, Código"
  - "Mantenha uma apresentação por contexto; a marca define o padrão"
naoFaca:
  - "Não trate abas e segmentado como funções diferentes — é o mesmo componente"
  - "Não use Tabs como navegação principal do site"
  - "Não crie opção que executa ação em vez de mostrar painel"
---

## Anatomia

**Tabs e segmented control são o mesmo componente.** Os dois fazem a
mesma coisa: seleção única entre vistas pares do mesmo contexto, um
painel visível por vez. O que muda é só o desenho — abas com
sublinhado ou segmentado em trilho com pílula. Semântica, estados,
teclado e acessibilidade são um contrato só, o padrão ARIA de tabs
completo: `tablist`, `tab`, `tabpanel`, seleção e tabindex itinerante.

A marca escolhe a apresentação padrão no arquivo dela
(`realizacoes.navegacaoSecundaria`: `abas`, `segmentado` ou `chips`);
quem consome pode forçar a segmentada com a classe `ds-tabs--segmented`
no conjunto (React: `variant="segmented"`). Trocar a apresentação não
muda comportamento nenhum — é estética, como o estilo de campo.

## Variantes

Duas apresentações, um contrato. Quando cada desenho costuma funcionar
melhor é questão visual, não funcional:

- **Abas (sublinhado)** — respira melhor com muitas opções, rótulos
  longos e largura total da página; a linha base ancora o conjunto ao
  conteúdo abaixo. É o padrão do Cerne.
- **Segmentado (trilho)** — agrupa visualmente poucas opções curtas
  (duas a quatro) num bloco fechado; lê como um controle único e
  compacto, comum em alternância de período ou de modo de vista.

Aba que navega para outra página é link de navegação, não tab —
misturar os dois quebra a expectativa de teclado e de leitor de tela,
em qualquer apresentação.

## Abas × segmentado: o que muda

### Tokens

| Aspecto | Abas (sublinhado) | Segmentado (trilho) |
| --- | --- | --- |
| Superfície do conjunto | Transparente sobre a página | `component.tabs.track.background` (camada recuada) |
| Indicador do ativo | `component.tabs.indicator` — barra de 3px sob a opção | `component.tabs.selected.background` — pílula elevada sobre o trilho |
| Borda | `component.tabs.border` — linha base sob o conjunto | `component.tabs.border` — contorno do trilho e da pílula |
| Raio | Sem raio: canto reto sobre a linha | `component.tabs.track.radius`; pílula com raio concêntrico (trilho menos o respiro) |
| Espaçamento | Opções com respiro lateral, separadas por 4px | Trilho com respiro interno de 4px, opções separadas por 2px |
| Texto ativo | `component.tabs.tab.selectedText` | `component.tabs.tab.selectedText` (o mesmo) |
| Texto inativo | `component.tabs.tab.text` | `component.tabs.tab.text` (o mesmo) |
| Painel | `component.tabs.panel.background` / `.text` | Os mesmos, sem mudança |

Ou seja: o segmentado acrescenta três tokens de desenho (trilho,
raio do trilho, fundo do ativo) e reaproveita todos os outros. Nenhum
token de comportamento existe — porque o comportamento não muda.

### Motion

| Aspecto | Abas (sublinhado) | Segmentado (trilho) |
| --- | --- | --- |
| O que se move | A barra do sublinhado desliza até a opção ativa, ajustando a largura | A pílula desliza até a opção ativa, ajustando a largura |
| Duração e curva | `motion.duration.base` (200ms) com `motion.easing.standard` | Os mesmos tokens, sem ajuste |
| Texto | Cor ativa/inativa transiciona em `motion.duration.fast` | Idêntico |
| Sem JavaScript | Sublinhado estático na opção ativa | Pílula estática na opção ativa |
| Movimento reduzido | Indicador troca de lugar sem deslizar | Idêntico: `prefers-reduced-motion` sempre vence |

A marca ajusta o motion pelos tokens de fundação e pelo caráter
declarado no arquivo dela (discreto ou expressivo) — vale para as duas
apresentações ao mesmo tempo. Não há motion próprio do segmentado.

### Interação

| Aspecto | Abas | Segmentado |
| --- | --- | --- |
| Semântica | `tablist` / `tab` / `tabpanel`, `aria-selected` | Idêntica — leitor de tela anuncia aba |
| Teclado | Setas movem e selecionam, Home/End, Tab entra uma vez | Idêntico, tecla por tecla |
| Foco | Anel visível na opção focada, seleção acompanha o foco | Idêntico |
| Estados | Ativo, inativo, foco — mesmos nomes e regras | Idênticos |
| Seleção | Uma vista por vez, painel troca na hora | Idêntica |
| Área de toque | Mínimo de 44px de altura, largura do rótulo | Mínimo de 44px de altura dentro do trilho |
| Percepção | Seções de um documento, ancoradas ao conteúdo | Um controle fechado de alternância, mais "botão" |

A única diferença de interação é de percepção: o segmentado parece um
controle e as abas parecem seções. Quem usa com teclado ou leitor de
tela não encontra diferença nenhuma — e é assim de propósito.

## Estados

Selecionada combina texto principal e indicador; não selecionada
continua legível em texto secundário validado, inclusive sobre o
trilho do segmentado (par de contraste em gate). Foco e seleção andam
juntos pelas setas, nas duas apresentações.

## Acessibilidade

Teclado conforme o padrão ARIA: setas movem e selecionam, Home e End
vão aos extremos, Tab entra e sai do conjunto uma vez só. Em alto
contraste do Windows (`forced-colors`), a pílula do segmentado usa as
cores de sistema de seleção, como o sublinhado já fazia com a borda.

## Tokens

Indicador e trilho nos papéis da marca; textos em contraste validado.
Os três tokens exclusivos do segmentado estão na tabela acima — são
desenho, não comportamento.

## Faça / Não faça

Faça cada opção ser uma vista do mesmo assunto, na apresentação que a
marca definiu. Não crie um "segmented" separado com outro teclado,
outros papéis ou outra regra de seleção: no Cerne, isso é Tabs.
