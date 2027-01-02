# Fila diária de componentes do Cerne

Rotina pedida por Arthur em 23/12/2026: todos os dias às 8h30 (America/Recife), atualizar 2 a 5 componentes — variantes novas e correções. Cada item feito sai da fila com data; itens novos entram no fim. Publicar no main com CI verde e avisar Arthur no chat com resumo do dia. Ao fim da rodada, gerar a revisão visual agrupada (`npm run revisao-visual`, depois do `test:changed` verde) e incluir o link `/revisao/` no reporte para aprovação olhando.

## Correções (prioridade)
_(fila vazia em 02/01/2027 — próxima rodada audita componentes ainda não revisados nesta rotina)_

## Feitos
- [x] 02/01/2027 Tabelas mobile first (ordem do Arthur): apresentação em tabela empilha como bloco rótulo/valor no compacto — docs (tokens/fundamentos/governança/componentes/markdown), núcleo `ds-table` e React; regra permanente no AGENTS.md e em Fundamentos; gate visual em 390px claro/escuro; DataGrid exceção declarada (ferramenta, rolagem contida)
- [x] 02/01/2027 Menu: item disabled no núcleo (token `itemDisabledText`, sem hover, setas/clique pulam; React alinhado no mesmo token) e pressed auditado/corrigido (`itemPressedBackground`, núcleo + `data-pressed`); item com alvo de 44px; 2 tokens novos (417 no total)
- [x] 02/01/2027 TreeView: linha com alvo de 44px (era ~37px) e raio concêntrico via `--ds-nested-radius` publicado pelo painel
- [x] 02/01/2027 IconButton/Header/Sidebar: hover não pinta mais disabled (núcleo, CodeBlock e React `data-disabled`); marca e link do Header e item da Sidebar com alvo de 44px
- [x] 01/01/2027 Breadcrumb: hover ghost + alvo de 44px sem inflar a trilha (margem negativa, medido: link 44px, trilha 26px) — auditoria: sem hover, alvo só da linha de texto
- [x] 01/01/2027 Tag: hover do filtro ativo legível (antes o hover claro apagava o texto claro), disabled sem hover, alvo de 44px na interativa e no remover sem inflar a cápsula; estática segue compacta
- [x] 01/01/2027 DatePicker: dia com 44px exato (era 41,6px), hover do dia selecionado legível (núcleo + React), campo disabled, cabeçalho de semana sem quebrar e mês em pt-BR sem "De" maiúsculo
- [x] 01/01/2027 Rating: hover só no editável habilitado (pintava disabled e somente leitura), estrela com alvo de 44px; React preenchia invertido (nota 3 acendia 5,4,3) e o hover não tinha prévia — corrigidos
- [x] 01/01/2027 Select: disabled declarado no verbete e ausente no código — tokens `select.disabled.*` + CSS no vocabulário do Input (8 tokens novos, 408 no total)
- [x] 31/12/2026 Checkbox/Radio: hover nos dois estados (tokens novos `checked.hoverBackground`/`checked.hoverBorder`), disabled apaga o conjunto, alvo de 44px sem ajuda (núcleo + React `data-hovered`)
- [x] 31/12/2026 Tabs: hover (texto; fundo ghost no segmentado não ativo), disabled esmaecido (núcleo + `data-disabled` do Aria) e alvo de 44px nas duas apresentações (auditoria: sem hover/disabled, segmentado abaixo de 44px)
- [x] 31/12/2026 Toast: dispensar com alvo de 44px sem inflar o aviso (margem negativa no respiro) e hover sublinhado (auditoria: alvo ~28px, sem hover)
- [x] 31/12/2026 Accordion: hover no título com fundo ghost e raio concêntrico ao item, base reta quando aberto (auditoria: summary sem hover)
- [x] 30/12/2026 Cantos concêntricos: regra nos fundamentos (raio interno = contêiner − respiro, piso zero), contêineres publicam `--ds-nested-radius` (Card, Dialog, Drawer, Figure, Menu, Autocomplete, CommandPalette), item/opção/mídia consomem, MediaCard encostado recorta pelo overflow, teste renderizado medindo raio/respiro
- [x] 30/12/2026 Checkbox/Radio: ajuda fora do rótulo como descrição (`aria-describedby` no núcleo; CheckboxField/RadioField no React), previews/padrões/marca/exemplos corrigidos, verificador ganha `HELP_IN_ACCESSIBLE_NAME`
- [x] 29/12/2026 Slider React: `formatOptions` exposto ao React Aria (unidade no valor anunciado; readout padrão usa o mesmo formato)
- [x] 29/12/2026 Switch/Slider: alvo de 44px (Switch sem ajuda e campo do Slider, núcleo + React) e ajuda do Switch fora do nome acessível (`aria-describedby`; React via SwitchField/SwitchButton)
- [x] 29/12/2026 Slider: mínimo/máximo visíveis sob o trilho (`__bounds/__min/__max`, `aria-hidden`) no preview, no cartão e no React
- [x] 29/12/2026 Pagination: variante voltar ao índice (`--index`, borda tracejada; React prop `index` só nas pontas) e setas Lucide no React
- [x] 29/12/2026 Switch/Slider: bloco `forced-colors` com cores de sistema (núcleo + React)
- [x] 28/12/2026 Rampas primitivas por luminosidade OKLCH: 7 pares vizinhos a <3 pontos afastados (mesmo matiz/croma; fundir apagaria hover≠pressed e superfície≠camada), gate `[RAMP_STEP]` no build cobrando ≥3 pontos para degrau novo, contraste intacto (docs/paleta-gerada.md)
- [x] 28/12/2026 Slider: preenchimento do trilho também no WebKit (`--ds-slider-percent` via `initSliders`), polegar 24px igual nos motores, hover, grab/grabbing, `box-sizing` próprio
- [x] 28/12/2026 Switch: hover (ligado segue hover da ação), disabled apaga o conjunto e tira o cursor de clique, `box-sizing` próprio
- [x] 28/12/2026 Pagination: estado pressed, spacer sem linha fantasma no mobile, `rel=prev/next` (core + React)
- [x] 27/12/2026 Presets de tela como dado no manifesto (`presetsDeTela`: painel único, lista-detalhe, painel de apoio, tela dividida — regiões/faixas/limites da marca; CLI `cerne presets`, llms/contexto, classes `ds-screen*`, React `CerneScreen`)
- [x] 27/12/2026 Adaptativos por contexto (`adaptativosPorContexto`): Dialog `ds-dialog--adaptive` vira tela cheia no compacto; Menu `ds-menu--adaptive` abre folha na base no celular e menu no desktop (core + React `adaptive`)
- [x] 26/12/2026 Input telefone: máscara BR progressiva, fixo/celular, DDI 55 colado descartado (core `data-ds-format` + React `format`)
- [x] 26/12/2026 Input moeda: dígitos viram centavos, R$ 1.234,56, vazio fica vazio, cru decimal em `data-ds-raw-value`
- [x] 26/12/2026 Input documento: CPF até 11 dígitos, CNPJ 12–14 pelo tamanho; máscara não valida dígito verificador (declarado)
- [x] 26/12/2026 Footer com e sem logo: `ds-footer__brand/__logo/__tagline`, sem logo segue o padrão; hover de link que faltava
- [x] 26/12/2026 Footer sitemap: colunas nomeadas + linha de crédito, empilha ≤720px (core + React `logo`/`columns`)
- [x] 25/12/2026 Input filled: rótulo dentro do box, ajuda/erro fora, foco engrossa a borda da caixa (core + React `variant`)
- [x] 25/12/2026 Input underlined: linha apenas embaixo, foco engrossa a linha na cor do anel (core + React `variant`)
- [x] 25/12/2026 Input label-left: rótulo à esquerda, ajuda/erro sob o campo, empilha ≤480px (core + React `variant`)
- [x] 24/12/2026 MediaCard: hover legível em todas as variantes (featured com hover próprio, overlay sem troca de fundo, borda de seleção)
- [x] 24/12/2026 Avatar: exemplo com foto (retrato ilustrado) + fallback de iniciais no núcleo e no React
- [x] 24/12/2026 Button: estado pressed em todas as variantes (+ hover que faltava em secondary/ghost), tokens semânticos novos com contraste validado
- [x] 24/12/2026 SearchField: um único limpar (só com termo, X nativo suprimido) e um anel de foco só
