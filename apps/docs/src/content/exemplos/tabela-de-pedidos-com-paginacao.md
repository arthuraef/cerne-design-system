---
titulo: "Tabela de pedidos com status e paginação"
resumo: "Quando serve: lista operacional de pedidos em que status e valor precisam ser comparados linha a linha. O que demonstra: Table com caption e escopos, Badges de status em palavras e Pagination com destinos nomeados."
ordem: "7"
componentes:
  - table
  - badge
  - pagination
---

```html
<section class="ds-stack" aria-labelledby="pedidos-titulo">
  <h2 id="pedidos-titulo">Pedidos recentes</h2>
  <div class="ds-table-wrap" tabindex="0" role="region" aria-label="Pedidos recentes, tabela rolável" style="width:100%">
    <table class="ds-table ds-table--zebra">
      <caption>Pedidos de 22 a 29 de dezembro de 2026, página 2 de 6</caption>
      <thead>
        <tr>
          <th scope="col">Pedido</th>
          <th scope="col">Cliente</th>
          <th scope="col">Data</th>
          <th scope="col" class="ds-table__numeric">Valor</th>
          <th scope="col">Status</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Nº 10482</th>
          <td>Marina Costa</td>
          <td><time datetime="2026-12-29">29 de dezembro de 2026</time></td>
          <td class="ds-table__numeric">R$ 349,90</td>
          <td><span class="ds-badge ds-badge--success"><span class="ds-badge__dot" aria-hidden="true"></span>Pago</span></td>
        </tr>
        <tr>
          <th scope="row">Nº 10481</th>
          <td>Rafael Almeida</td>
          <td><time datetime="2026-12-28">28 de dezembro de 2026</time></td>
          <td class="ds-table__numeric">R$ 1.129,00</td>
          <td><span class="ds-badge ds-badge--info"><span class="ds-badge__dot" aria-hidden="true"></span>Enviado</span></td>
        </tr>
        <tr>
          <th scope="row">Nº 10479</th>
          <td>Juliana Ferreira</td>
          <td><time datetime="2026-12-27">27 de dezembro de 2026</time></td>
          <td class="ds-table__numeric">R$ 89,90</td>
          <td><span class="ds-badge ds-badge--warning"><span class="ds-badge__dot" aria-hidden="true"></span>Aguardando pagamento</span></td>
        </tr>
        <tr>
          <th scope="row">Nº 10476</th>
          <td>Carlos Eduardo Santos</td>
          <td><time datetime="2026-12-24">24 de dezembro de 2026</time></td>
          <td class="ds-table__numeric">R$ 559,80</td>
          <td><span class="ds-badge ds-badge--info"><span class="ds-badge__dot" aria-hidden="true"></span>Enviado</span></td>
        </tr>
        <tr>
          <th scope="row">Nº 10472</th>
          <td>Ana Beatriz Lima</td>
          <td><time datetime="2026-12-22">22 de dezembro de 2026</time></td>
          <td class="ds-table__numeric">R$ 219,90</td>
          <td><span class="ds-badge ds-badge--success"><span class="ds-badge__dot" aria-hidden="true"></span>Pago</span></td>
        </tr>
      </tbody>
    </table>
  </div>
  <nav class="ds-pagination" aria-label="Paginação de pedidos" style="width:100%">
    <a class="ds-pagination__link" href="/pedidos/?pagina=1" rel="prev">
      <span class="ds-pagination__direction">Anterior</span>
      <span class="ds-pagination__title">Pedidos mais recentes</span>
    </a>
    <a class="ds-pagination__link ds-pagination__link--next" href="/pedidos/?pagina=3" rel="next">
      <span class="ds-pagination__direction">Próximo</span>
      <span class="ds-pagination__title">Pedidos mais antigos</span>
    </a>
  </nav>
</section>
```
