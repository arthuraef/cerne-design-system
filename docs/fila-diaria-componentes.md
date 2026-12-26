# Fila diária de componentes do Cerne

Rotina pedida por Arthur em 23/12/2026: todos os dias às 8h30 (America/Recife), atualizar 2 a 5 componentes — variantes novas e correções. Cada item feito sai da fila com data; itens novos entram no fim. Publicar no main com CI verde e avisar Arthur no chat com resumo do dia.

## Correções (prioridade)
- (nenhuma pendente em 24/12/2026)


## Padrões de layout como dado (aprovado por Arthur em 25/12/2026)
Referência: material 3.23 (md3.io) — scaffold como sistema de layout dirigido por dados.
- [ ] Presets de tela declarados como dado no manifesto (lista-detalhe, painel de apoio, tela dividida, painel único): intenção no núcleo, realização escolhível pela marca, consumível por agente
- [ ] Componentes adaptativos por contexto: decisão modal vira tela cheia no compacto; seleção abre folha no celular e menu no desktop

## Rampas por luminosidade percebida (aprovado por Arthur em 25/12/2026)
Referência: reel designmotionhq sobre escala de cinzas (OKLCH, fundir degraus redundantes).
- [ ] Auditar rampas primitivas por luminosidade OKLCH, fundir degraus a menos de 3 pontos percebidos, declarar no contrato distância percebida mínima para degrau novo — sem abandonar o alvo de contraste já documentado

## Feitos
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
