---
titulo: "Drawer"
resumo: "Painel lateral modal para detalhe ou tarefa curta sem sair da página."
status: "experimental"
anatomia:
  - "dialog — elemento dialog nativo lateral"
  - "head — título e botão fechar nomeado"
  - "body — conteúdo do painel"
  - "actions — ações no fim do painel"
variantes:
  - "direita — padrão, detalhe e edição"
  - "esquerda — navegação e filtros"
tamanhos:
  - "largura fixa de painel; altura total da janela"
estados:
  - "aberto — modal com véu e foco preso"
  - "fechado — fora da ordem de foco"
acessibilidade:
  - "Dialog nativo: Esc fecha, foco preso e retorno de foco da plataforma"
  - "Título nomeia o painel via aria-labelledby"
  - "Clique no véu fecha; fechar é botão nomeado"
tokens:
  - "component.drawer.background"
  - "component.drawer.border"
  - "component.drawer.title"
  - "component.drawer.text"
  - "component.drawer.overlay"
  - "component.drawer.closeIcon"
  - "component.drawer.radius"
quandoUsar:
  - "Painel lateral modal para detalhe ou tarefa curta sem sair da página: filtros, ficha, edição rápida"
  - "Conteúdo que a pessoa consulta ao lado do contexto e fecha para voltar"
  - "Em telas compactas, a realização que a marca pode preferir ao Dialog centrado"
quandoNaoUsar:
  - "Para decisão única que bloqueia a página — use Dialog"
  - "Para navegação permanente por seções — use Sidebar"
  - "Para formulário longo ou fluxo completo — isso é página, com Stepper se houver etapas"
relacionados:
  - "dialog — quando a interrupção é decisão modal"
  - "sidebar — quando o painel é navegação fixa do produto"
  - "menu — quando são só ações rápidas de um item"
faca:
  - "Use para detalhe da linha ou item selecionado"
  - "Nomeie o painel pelo conteúdo, não “Painel”"
  - "Devolva o foco a quem abriu ao fechar"
naoFaca:
  - "Não use Drawer para fluxo longo de várias etapas — página ou Stepper"
  - "Não empilhe drawer sobre drawer"
  - "Não esconda a única saída sem botão fechar visível"
---

## Anatomia

É um `<dialog>` ancorado na lateral: herda Esc, foco preso e retorno de foco do Dialog, com entrada animada que some em movimento reduzido.

## Variantes

Direita para detalhe/edição, esquerda para navegação/filtros.

## Estados

Aberto modal e fechado. Clique no véu fecha como no Dialog.

## Acessibilidade

Semântica de dialog nomeado; conteúdo longo rola dentro do painel, não na página atrás. Meta WCAG 2.2 AA nos pares declarados; sem garantia global além dos cenários verificados.

## Tokens

Fundo elevado, véu de overlay e título principal; raio só nas bordas internas. Tokens de componente sobre semânticos, com justificativa registrada e contraste validado no build nas três marcas, claro e escuro (e alto contraste da mãe).

## Faça / Não faça

Faça o painel ser uma visita curta. Não transforme em página escondida.

O lado encostado na borda segue a curva da tela; o lado livre usa o raio da marca (contrato de cantos da tela nos fundamentos).
