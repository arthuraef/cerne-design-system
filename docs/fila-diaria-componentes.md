# Fila diária de componentes do Cerne

Rotina pedida por Arthur em 23/12/2026: todos os dias às 8h30 (America/Recife), atualizar 2 a 5 componentes — variantes novas e correções. Cada item feito sai da fila com data; itens novos entram no fim. Publicar no main com CI verde e avisar Arthur no chat com resumo do dia.

## Correções (prioridade)
- [ ] Slider React: unidade fora do valor anunciado (expor `formatOptions` ao React Aria; tela mostra "50%", leitor anuncia "50")
- [ ] Switch/Slider: alvo abaixo dos 44px da casa (Switch ≈40px sem ajuda; Slider input 32px) e help do Switch dentro do nome acessível (virar `aria-describedby`)
- [ ] Slider: preview sem mínimo/máximo visíveis, contra o próprio contrato (classes `__min/__max` ou suavizar o texto)
- [ ] Pagination: variante "voltar ao índice" declarada sem classe/prop; setas do React são glifos, core usa Lucide
- [ ] Switch/Slider (sistema): sem bloco `forced-colors` — trilho/polegar podem colapsar no alto contraste do Windows

## Feitos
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
