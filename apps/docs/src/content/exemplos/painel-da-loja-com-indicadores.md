---
titulo: "Painel da loja com indicadores e carregamento"
resumo: "Quando serve: visão rápida do dia numa loja, com a meta do mês e uma lista ainda carregando. O que demonstra: linha de stats com valores que fecham entre si, card com progress rotulado e skeleton anunciado por status, sem fingir conteúdo."
ordem: "10"
componentes:
  - stat
  - card
  - progress
  - skeleton
---

```html
<section class="ds-stack" style="width:100%">
  <h2>Painel da loja — hoje</h2>
  <div class="ds-stat-row">
    <div class="ds-stat"><span class="ds-stat__value">48</span><span class="ds-stat__label">pedidos fechados hoje</span></div>
    <div class="ds-stat"><span class="ds-stat__value">R$ 7.680,00</span><span class="ds-stat__label">receita do dia, já com descontos</span></div>
    <div class="ds-stat"><span class="ds-stat__value">R$ 160,00</span><span class="ds-stat__label">ticket médio por pedido hoje</span></div>
  </div>
  <article class="ds-card">
    <h3 class="ds-card__title">Meta de receita do mês</h3>
    <p class="ds-card__text">R$ 153.600,00 de R$ 192.000,00 — faltam R$ 38.400,00, com 9 dias restantes no mês.</p>
    <div class="ds-progress" style="width:100%">
      <div class="ds-progress__head">
        <label class="ds-progress__label" for="painel-meta-mes">Progresso da meta de receita do mês</label>
        <span class="ds-progress__value">80%</span>
      </div>
      <progress class="ds-progress__bar" id="painel-meta-mes" value="80" max="100">80% — R$ 153.600,00 de R$ 192.000,00</progress>
    </div>
  </article>
  <h3>Pedidos recentes</h3>
  <p class="ds-visually-hidden" role="status">Carregando pedidos recentes…</p>
  <div class="ds-skeleton-group" aria-hidden="true">
    <span class="ds-skeleton ds-skeleton--title"></span>
    <span class="ds-skeleton ds-skeleton--text"></span>
    <span class="ds-skeleton ds-skeleton--text"></span>
    <span class="ds-skeleton ds-skeleton--block"></span>
  </div>
</section>
```
