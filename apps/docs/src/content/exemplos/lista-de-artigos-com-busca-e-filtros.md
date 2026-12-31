---
titulo: "Lista de artigos com busca e filtros por tema"
resumo: "Quando serve: índice editorial em que a pessoa procura um artigo por termo ou tema. O que demonstra: SearchField rotulado, Tags de filtro com estado pressionado e ListRows navegáveis com contagem de resultados em texto."
ordem: "5"
componentes:
  - search-field
  - tag
  - list-row
---

```html
<section class="ds-stack" aria-labelledby="artigos-titulo">
  <h2 id="artigos-titulo">Artigos</h2>
  <form class="ds-search-field" role="search" style="width:100%">
    <label class="ds-search-field__label" for="artigos-busca">Buscar artigos</label>
    <div class="ds-search-field__control">
      <input class="ds-search-field__input" id="artigos-busca" name="busca" type="search" placeholder="Ex.: carga cognitiva" autocomplete="off" />
    </div>
  </form>
  <div class="ds-cluster" role="group" aria-label="Filtrar por tema">
    <button class="ds-tag" type="button" aria-pressed="false" data-ds-toggle>Todos os temas</button>
    <button class="ds-tag" type="button" aria-pressed="true" data-ds-toggle>Psicologia Cognitiva</button>
    <button class="ds-tag" type="button" aria-pressed="false" data-ds-toggle>Design Systems</button>
    <button class="ds-tag" type="button" aria-pressed="false" data-ds-toggle>Pesquisa com usuários</button>
    <button class="ds-tag" type="button" aria-pressed="false" data-ds-toggle>Acessibilidade</button>
  </div>
  <p aria-live="polite">4 artigos em Psicologia Cognitiva</p>
  <div style="width:100%">
    <a class="ds-list-row" href="/artigos/carga-cognitiva-em-formularios/">
      <span class="ds-list-row__number">01</span>
      <span>
        <h3 class="ds-list-row__title">Carga cognitiva em formulários longos</h3>
        <p class="ds-list-row__description">Por que agrupar campos e revelar etapas reduz abandono sem esconder o que falta.</p>
      </span>
      <span class="ds-list-row__meta">12 de novembro de 2026 · 8 min de leitura</span>
    </a>
    <a class="ds-list-row" href="/artigos/memoria-de-trabalho-e-navegacao/">
      <span class="ds-list-row__number">02</span>
      <span>
        <h3 class="ds-list-row__title">Memória de trabalho e navegação</h3>
        <p class="ds-list-row__description">O custo de obrigar a pessoa a lembrar de uma tela para decidir na seguinte.</p>
      </span>
      <span class="ds-list-row__meta">28 de outubro de 2026 · 6 min de leitura</span>
    </a>
    <a class="ds-list-row" href="/artigos/lei-de-hick-e-escolhas/">
      <span class="ds-list-row__number">03</span>
      <span>
        <h3 class="ds-list-row__title">Lei de Hick: menos opções, decisão mais rápida</h3>
        <p class="ds-list-row__description">Quando cortar alternativas ajuda — e quando só transfere a dúvida para outro lugar.</p>
      </span>
      <span class="ds-list-row__meta">9 de outubro de 2026 · 5 min de leitura</span>
    </a>
    <a class="ds-list-row" href="/artigos/vies-de-confirmacao-em-testes/">
      <span class="ds-list-row__number">04</span>
      <span>
        <h3 class="ds-list-row__title">Viés de confirmação em testes de usabilidade</h3>
        <p class="ds-list-row__description">Como o roteiro da sessão pode empurrar o participante para a resposta que você espera.</p>
      </span>
      <span class="ds-list-row__meta">22 de setembro de 2026 · 10 min de leitura</span>
    </a>
  </div>
</section>
```
