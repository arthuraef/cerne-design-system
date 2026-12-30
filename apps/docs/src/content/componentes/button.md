---
titulo: "Button"
resumo: "Executa uma ação. Navegação usa link — mesmo quando o link recebe aparência semelhante."
status: "experimental"
anatomia:
  - "root — o elemento interativo nativo (button)"
  - "leadingIcon — ícone opcional antes do rótulo, decorativo"
  - "label — rótulo textual obrigatório; sem Button somente com ícone no MVP"
  - "trailingIcon — ícone opcional depois do rótulo, decorativo"
  - "spinner — indicador durante loading, decorativo, com aria-busy no botão"
variantes:
  - "primary — hierarquia máxima; no máximo uma ação primária dominante por contexto de decisão"
  - "secondary — ação alternativa com borda essencial visível"
  - "ghost — ação de baixa ênfase, sem fundo"
  - "danger — ação destrutiva com papel próprio; nomeia a consequência no rótulo"
  - "loading — aria-busy com spinner, largura estável, sem ativação duplicada"
tamanhos:
  - "sm — altura mínima de 32px (a validar com conteúdo real)"
  - "md — altura mínima de 40px, padrão"
  - "lg — altura mínima de 48px"
estados:
  - "default"
  - "hover — fundo escurece/clareia um degrau via token dedicado, em todas as variantes"
  - "pressed — clique/toque segurando (:active, data-pressed no React), um degrau além do hover, em todas as variantes; disabled/loading não respondem"
  - "focus-visible — anel de foco de 3px com token validado em contraste"
  - "disabled — não executa ação, cursor not-allowed"
  - "loading — aria-busy=true, spinner com motion token, foco preservado, clique bloqueado sem disabled"
  - "danger hover — fundo destrutivo escurece via token dedicado"
acessibilidade:
  - "Semântica nativa de botão; foco visível nunca removido"
  - "Rótulo obrigatório: ícone não substitui texto e, decorativo, fica fora do nome acessível"
  - "Contraste de texto, borda essencial e foco validado no build de tokens, nos pares declarados"
  - "Não aninhar Button em outro elemento interativo"
  - "Referência WCAG 2.2 AA nos pares e cenários declarados — sem garantia global de conformidade"
tokens:
  - "component.button.primary.background"
  - "component.button.primary.backgroundHover"
  - "component.button.primary.backgroundPressed"
  - "component.button.primary.text"
  - "component.button.secondary.background"
  - "component.button.secondary.backgroundHover"
  - "component.button.secondary.backgroundPressed"
  - "component.button.secondary.text"
  - "component.button.secondary.border"
  - "component.button.ghost.text"
  - "component.button.ghost.backgroundHover"
  - "component.button.ghost.backgroundPressed"
  - "component.button.danger.background"
  - "component.button.danger.backgroundHover"
  - "component.button.danger.backgroundPressed"
  - "component.button.danger.text"
  - "component.button.disabled.background"
  - "component.button.disabled.text"
  - "component.button.radius"
  - "color.focus.ring"
  - "color.focus.inverse"
  - "color.text.onColor"
  - "component.button.minHeight"
  - "component.button.paddingInline"
  - "font.family.base"
quandoUsar:
  - "Executar a ação principal de um contexto: salvar, enviar, confirmar, continuar"
  - "Disparar uma ação destrutiva nomeando a consequência no rótulo, com confirmação quando irreversível"
  - "Enviar um formulário ou avançar num fluxo, com estado de loading enquanto processa"
quandoNaoUsar:
  - "Para ir a outra página ou seção — navegação usa Link, mesmo com aparência de botão"
  - "Para uma ação só de ícone em barra de ferramentas — use IconButton, que tem alvo e nome próprios"
  - "Para ligar e desligar algo com efeito imediato — use Switch"
relacionados:
  - "link — quando o destino muda de página ou âncora, não executa ação"
  - "icon-button — quando o espaço é de ferramenta e o ícone é inequívoco"
  - "menu — quando há várias ações secundárias para agrupar atrás de um gatilho"
faca:
  - "Use primary para a ação principal do contexto e secondary/ghost para as demais"
  - "Escreva rótulos como verbos claros: Continuar, Voltar, Cancelar"
  - "Deixe a marca escolher valores pelos tokens; comportamento e semântica não mudam por marca"
naoFaca:
  - "Não use Button para navegar — navegação usa link"
  - "Não use danger para ação reversível comum; perigo banalizado deixa de sinalizar"
  - "Não troque o rótulo durante loading a ponto de mudar a largura e perder o contexto"
  - "Não remova o anel de foco nem reduza o alvo abaixo dos tamanhos declarados"
---

## Anatomia

O Button é um componente de ação com anatomia limitada e sem polimorfismo amplo
(ADR-0005, proposta aguardando aprovação). O preview acima renderiza o
HTML/CSS real, com os tokens gerados por marca e modo.

## Variantes

`primary`, `secondary` e `ghost` expressam hierarquia visual. `danger`
expressa consequência destrutiva com papel semântico próprio
(`color.action.danger.*`) — e continua exigindo rótulo com o verbo da
consequência e, quando irreversível, confirmação no Dialog. Cor sozinha
não resolve risco. `loading` é estado, não variante de hierarquia.

## Tamanhos

`sm`, `md` (padrão) e `lg`, com alturas mínimas de 32, 40 e 48px. Os valores
são propostos e precisam ser validados com conteúdo real, zoom e as três marcas.

## Estados

Default, hover, pressed, focus-visible, disabled, danger e loading estão
implementados. Loading usa `aria-busy="true"` e spinner decorativo, mantém
o rótulo e a largura, bloqueia ativação duplicada sem `disabled` — o foco
não desaparece. Em movimento reduzido o spinner para de girar e o texto
continua dizendo o estado.

## Acessibilidade

A referência é WCAG 2.2, nível AA, nos pares e cenários declarados. O build de
tokens bloqueia marca com contraste insuficiente nos pares suportados; isso não
é uma garantia global de conformidade de produtos consumidores.

## Tokens

O Button consome tokens de componente (MVP-104), que referenciam tokens
semânticos da marca com justificativa registrada — nunca valores brutos.
A marca escolhe os valores semânticos dentro da superfície configurável;
semântica, comportamento e acessibilidade são do núcleo fixo.

## Faça / Não faça

Button executa ação; navegação usa link. No máximo uma ação primária dominante
por contexto de decisão, salvo justificativa registrada.
