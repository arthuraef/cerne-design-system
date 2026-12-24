# Decisões diante de auditoria externa (designsystems.surf, 24/12/2026)

A auditoria mapeou os tokens do Cerne para uma taxonomia canônica própria
(`on-color`, `info.strong`, `focus.inverse`, `plane.elevated`,
`category.5` etc. — nomes que não existem nas fontes) e preencheu lacunas
com valores derivados. Cada achado foi verificado contra o par real antes
de qualquer mudança. O que era real foi corrigido e entrou no gate do
build (`CONTRAST_PAIRS` e gates estruturais em
`packages/tokens/scripts/build.mjs`); o que é escolha consciente fica
registrado aqui, sem mudança de valor.

## Corrigido (achado real)

- **Texto/ícone sobre preenchimento forte**: faltava o papel. Criado
  `color.text.onColor` — branco no claro/alto contraste, tinta escura
  (`#171410`) no escuro, onde os preenchimentos fortes são claros
  (modelo Material: `onError` escuro sobre `error` claro no dark).
  A auditoria presumiu branco também no escuro (2,93:1 sobre o azul de
  info); com o papel definido, o par real é 6,25:1. Gate: onColor sobre
  as quatro bordas de feedback, ação primária e perigo, mínimo 4,5:1
  (7:1 no alto contraste).
- **Foco sobre superfície invertida/primária**: criado
  `color.focus.inverse` (branco no claro, tinta no escuro), gate ≥3:1
  sobre `surface.inverse` e `action.primary.background`, utilitário
  `ds-focus-inverse`.
- **Borda de seleção**: criado `color.border.selected` (= papel de ação
  primária), gate ≥3:1 sobre superfície e superfície elevada; o
  indicador de Tabs consome esse token.
- **Pesos de borda sem degrau**: não havia tokens — larguras soltas no
  CSS. Criados `border.width.hairline/subtle/standard/strong/emphasis`
  (0,5/1/1,5/2/3px), consumidos por todo o núcleo, com gate de ordem.
- **Camadas escuras das demos não subiam**: em Demo Terracota/Floresta
  (dark), `layer.02` era mais escura que `surface.raised`. Valores novos
  tingidos da marca (`terracota.700/600`, `floresta.700/600`) e gate:
  no escuro, superfície < camada 01 < 02 < 03 em luminosidade.
- **Gráfico sem categorias**: não havia paleta categórica. Criadas
  `color.chart.category.01–08` por modo, gate ≥3:1 sobre a superfície
  (4,5:1 no alto contraste) e ΔE OKLab entre 05 e 08 ≥0,10
  (antes, na taxonomia da auditoria, 0,064).

## Decisão mantida (não é erro)

- **Rampas primitivas por contraste alvo, não por luminosidade
  monotônica.** Passos como `amber.700`, `floresta.400`-equivalentes
  parecem "fora de ordem" porque cada passo foi escolhido pelo papel que
  cumpre (texto, borda, fundo) com contraste validado, não por uma
  escada perceptual uniforme. Quem consome usa o token semântico, não o
  passo primitivo; reordenar a rampa quebraria os pares validados sem
  ganho de uso.
- **Densidade por alvo de toque, não por degrau de escala.** Os valores
  `density.*` (confortável/compacto) foram desenhados para manter alvo
  mínimo utilizável (Button 40px, campo 44px, busca 48px no confortável)
  e apertar sem cair abaixo do operável em ponteiro. Descer exatamente
  um degrau de uma escala genérica produziria alvos menores que o
  mínimo que o sistema promete.
- **Hairline de 0,5px intencional.** `border.width.hairline` (divisor
  padrão) é sub-pixel de propósito: em tela retina desenha a linha fina
  que Carbon e Spectrum também usam; em tela comum arredonda para 1px,
  perdendo leveza, não estrutura — nenhuma informação depende do
  divisor. Quem precisa de linha garantida usa `subtle` (1px).

## Segunda rodada (24/12/2026, mesma auditoria)

- **Borda negativa a 2,97:1**: o valor apontado (`#E07868`) é o
  primitivo `color.feedbackDark.errorBorder`, usado só nos modos
  escuros, onde o par real `color.feedback.error.border` × superfície
  já passava (5,46–6,17:1) e estava declarado no gate. A ferramenta
  avaliou o valor escuro sobre canvas claro. Mesmo assim o primitivo foi
  aprofundado para `#D9654F`, que passa ≥3:1 também sobre canvas claro
  (3,34:1 sobre `surface.default` claro) mantendo o escuro com margem
  (5,18:1 sobre a superfície escura da marca-mãe). Pares novos no gate:
  borda de cada intenção de feedback sobre `surface.raised` e sobre o
  próprio fundo suave.
- **AI readiness NAMED (2/4)**: os tokens semânticos tinham nome/papel,
  mas não explicação de uso. Todos os tokens de marca (51 papéis × 7
  arquivos), fundação (65), densidade compacta (9) e primitivos (109)
  ganharam `$description` em pt-BR — quando usar, quando não e como
  difere do vizinho parecido. Gate novo no build
  (`validateDescriptions`): token semântico/fundação/densidade sem
  descrição falha a compilação. Manifesto, llms.txt, exportação Penpot
  e página de tokens dos docs carregam as descrições.
