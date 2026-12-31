---
titulo: "Accordion"
resumo: "Seções que abrem e fecham com disclosure nativo, um ou vários por vez."
status: "experimental"
anatomia:
  - "item — details nativo agrupando título e painel"
  - "summary — título clicável com chevron Lucide decorativo"
  - "panel — conteúdo revelado, com estrutura de headings correta"
variantes:
  - "vários abertos — padrão, cada item independente"
  - "um por vez — data-ds-accordion=single fecha os irmãos ao abrir"
tamanhos:
  - "único — largura total do contêiner, título com alvo generoso"
estados:
  - "fechado — chevron apontando para baixo"
  - "aberto — chevron girado com motion token"
  - "hover — fundo ghost suave no título, raio concêntrico ao item"
  - "focus-visible — anel de foco no summary"
acessibilidade:
  - "details/summary nativos: estado expandido anunciado pela plataforma, sem JS para o básico"
  - "Enter e Espaço alternam pelo summary nativo"
  - "Chevron é decorativo (aria-hidden); o título nomeia a seção"
  - "Título dentro de heading quando a página pede hierarquia"
tokens:
  - "component.accordion.background"
  - "component.accordion.border"
  - "component.accordion.title"
  - "component.accordion.text"
  - "component.accordion.icon"
  - "component.accordion.hoverBackground"
  - "component.accordion.radius"
quandoUsar:
  - "Seções de conteúdo que abrem e fecham no fluxo da página: perguntas frequentes, detalhes, especificações"
  - "Quando a pessoa lê uma seção por vez e as outras podem esperar recolhidas"
  - "Organizar texto longo sem esconder tudo atrás de navegação"
quandoNaoUsar:
  - "Para alternar painéis pares do mesmo objeto com uma seção ativa — use Tabs"
  - "Para hierarquia navegável de pastas e nós — use TreeView"
  - "Para esconder navegação lateral por seções do produto — use Sidebar"
relacionados:
  - "tabs — quando os painéis são pares e só um aparece por vez"
  - "tree-view — quando a estrutura é hierárquica e selecionável"
  - "description-list — quando o conteúdo é pares termo/valor, sem abrir e fechar"
faca:
  - "Escreva títulos que resumem o conteúdo escondido"
  - "Use um por vez só quando comparar seções não importa"
  - "Deixe aberto o item que a maioria procura"
naoFaca:
  - "Não esconda conteúdo essencial que todo mundo precisa ler"
  - "Não use Accordion como navegação principal — isso é menu ou Tabs"
  - "Não aninhe Accordion dentro de Accordion"
---

## Anatomia

Cada item é um `details` com `summary` e painel. A escolha pelo nativo é
deliberada: estado expandido, teclado e anúncio vêm da plataforma, e o
conteúdo continua acessível sem JavaScript.

## Variantes

Vários abertos por padrão. Um por vez é opt-in declarativo
(`data-ds-accordion="single"`) para perguntas frequentes longas.

## Estados

Aberto gira o chevron com token de motion; movimento reduzido desliga a
transição. Hover pinta o título com fundo ghost suave, acompanhando o raio
do item (aberto, a base do título encosta no painel sem raio). Foco visível
no summary inteiro.

## Acessibilidade

Sem `aria-expanded` manual para dessincronizar: quem anuncia é o elemento
nativo. Headings do exemplo respeitam a hierarquia da página.

## Tokens

Fundo, borda, título, texto, ícone e raio são tokens de componente.

## Faça / Não faça

Faça o título valer a abertura. Conteúdo que todos leem não se esconde;
troca de contexto é Tabs, não Accordion.
