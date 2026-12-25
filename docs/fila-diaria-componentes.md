# Fila diária de componentes do Cerne

Rotina pedida por Arthur em 23/12/2026: todos os dias às 8h30 (America/Recife), atualizar 2 a 5 componentes — variantes novas e correções. Cada item feito sai da fila com data; itens novos entram no fim. Publicar no main com CI verde e avisar Arthur no chat com resumo do dia.

## Correções (prioridade)
- (nenhuma pendente em 24/12/2026)

## Variantes de Input
- [ ] Telefone (máscara BR)
- [ ] Moeda (R$)
- [ ] Documento (CPF/CNPJ)

## Footer
- [ ] Com e sem logo
- [ ] Colunas de sitemap

## Feitos
- [x] 25/12/2026 Input filled: rótulo dentro do box, ajuda/erro fora, foco engrossa a borda da caixa (core + React `variant`)
- [x] 25/12/2026 Input underlined: linha apenas embaixo, foco engrossa a linha na cor do anel (core + React `variant`)
- [x] 25/12/2026 Input label-left: rótulo à esquerda, ajuda/erro sob o campo, empilha ≤480px (core + React `variant`)
- [x] 24/12/2026 MediaCard: hover legível em todas as variantes (featured com hover próprio, overlay sem troca de fundo, borda de seleção)
- [x] 24/12/2026 Avatar: exemplo com foto (retrato ilustrado) + fallback de iniciais no núcleo e no React
- [x] 24/12/2026 Button: estado pressed em todas as variantes (+ hover que faltava em secondary/ghost), tokens semânticos novos com contraste validado
- [x] 24/12/2026 SearchField: um único limpar (só com termo, X nativo suprimido) e um anel de foco só
