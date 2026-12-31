---
titulo: "Estado vazio de busca sem resultados com saída"
resumo: "Quando serve: busca ou filtro que não encontra nada no catálogo. O que demonstra: termo preservado no campo com botão limpar e EmptyState explicando o vazio com duas saídas, limpar filtros ou ver tudo."
ordem: "4"
componentes:
  - search-field
  - empty-state
  - button
  - link
---

```html
<div class="ds-stack">
  <h2>Produtos da loja</h2>
<form class="ds-search-field" role="search" style="width:100%">
  <label class="ds-search-field__label" for="ex-busca-termo">Buscar produtos</label>
  <div class="ds-search-field__control">
    <input class="ds-search-field__input" id="ex-busca-termo" name="busca" type="search" placeholder="Ex.: camiseta de linho" autocomplete="off" value="camiseta de linho azul" />
    <button class="ds-button ds-button--ghost ds-button--sm" type="button" data-ds-search-clear="ex-busca-termo">Limpar</button>
  </div>
</form>
<div class="ds-empty-state" style="width:100%">
  <h3 class="ds-empty-state__title">Nenhum produto para “camiseta de linho azul”</h3>
  <p class="ds-empty-state__text">Nada no catálogo combina com esse termo e os filtros atuais. Limpe os filtros para ampliar a busca ou veja o catálogo completo.</p>
  <button class="ds-button ds-button--primary" type="button">Limpar filtros</button>
  <a class="ds-link" href="#">Ver todos os produtos</a>
</div>
</div>
```
