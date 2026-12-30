---
titulo: "Checkout com resumo do pedido ao lado"
resumo: "Quando serve: compra em etapas em que a pessoa decide o pagamento sem perder o total de vista. O que demonstra: preset de painel de apoio com stepper, radio de pagamento e cupom no principal; a única ação primária fica no resumo, junto do total, para pagar vendo o valor final."
ordem: "8"
componentes:
  - stepper
  - radio
  - input
  - card
  - description-list
  - button
---

```html
<form class="ds-screen ds-screen--support" style="width:100%">
  <div class="ds-screen__main">
    <h2>Pagamento</h2>
    <ol class="ds-stepper ds-stepper--vertical" style="width:100%" aria-label="Etapas da compra">
      <li class="ds-stepper__step ds-stepper__step--completed">
        <span class="ds-stepper__marker">✓</span>
        <span class="ds-stepper__body"><span class="ds-stepper__label">Carrinho <span class="ds-visually-hidden">(concluída)</span></span><span class="ds-stepper__description">2 itens conferidos</span></span>
      </li>
      <li class="ds-stepper__step ds-stepper__step--current" aria-current="step">
        <span class="ds-stepper__marker">2</span>
        <span class="ds-stepper__body"><span class="ds-stepper__label">Pagamento</span><span class="ds-stepper__description">Forma de pagar e cupom</span></span>
      </li>
      <li class="ds-stepper__step">
        <span class="ds-stepper__marker">3</span>
        <span class="ds-stepper__body"><span class="ds-stepper__label">Revisão</span><span class="ds-stepper__description">Confira antes de concluir</span></span>
      </li>
    </ol>
    <fieldset class="ds-radio-group" aria-describedby="checkout-pagamento-help">
      <legend class="ds-radio-group__legend">Como quer pagar?</legend>
      <p class="ds-radio-group__help" id="checkout-pagamento-help">Você pode trocar a forma de pagamento até a revisão, sem refazer o pedido.</p>
      <div class="ds-radio">
        <input class="ds-radio__circle" id="checkout-pagamento-pix" type="radio" name="checkout-pagamento" value="pix" checked aria-describedby="checkout-pagamento-pix-help" />
        <label class="ds-radio__label" for="checkout-pagamento-pix">Pix</label>
        <span class="ds-radio__help" id="checkout-pagamento-pix-help">Aprovação na hora; o código aparece na revisão.</span>
      </div>
      <div class="ds-radio">
        <input class="ds-radio__circle" id="checkout-pagamento-cartao" type="radio" name="checkout-pagamento" value="cartao" aria-describedby="checkout-pagamento-cartao-help" />
        <label class="ds-radio__label" for="checkout-pagamento-cartao">Cartão de crédito</label>
        <span class="ds-radio__help" id="checkout-pagamento-cartao-help">Em até 3 vezes sem juros; os dados entram na revisão.</span>
      </div>
      <div class="ds-radio">
        <input class="ds-radio__circle" id="checkout-pagamento-boleto" type="radio" name="checkout-pagamento" value="boleto" aria-describedby="checkout-pagamento-boleto-help" />
        <label class="ds-radio__label" for="checkout-pagamento-boleto">Boleto</label>
        <span class="ds-radio__help" id="checkout-pagamento-boleto-help">Vence em 2 dias úteis; o envio espera a confirmação.</span>
      </div>
    </fieldset>
    <div class="ds-field ds-field--input">
      <label class="ds-field__label" for="checkout-cupom">Cupom de desconto</label>
      <p class="ds-field__help" id="checkout-cupom-help">BEMVINDO10 dá 10% sobre os itens e já está aplicado ao resumo.</p>
      <input class="ds-input" id="checkout-cupom" name="cupom" type="text" value="BEMVINDO10" autocomplete="off" aria-describedby="checkout-cupom-help" />
    </div>
    <button class="ds-button ds-button--secondary" type="button">Aplicar cupom</button>
  </div>
  <aside class="ds-screen__support" aria-label="Resumo do pedido">
    <article class="ds-card">
      <h3 class="ds-card__title">Resumo do pedido</h3>
      <p class="ds-card__text">Mochila urbana (R$ 189,90) e garrafa térmica de 750 ml (R$ 79,90), entrega em 3 a 5 dias úteis.</p>
      <dl class="ds-description-list" style="width:100%">
        <div class="ds-description-list__item">
          <dt class="ds-description-list__term">Subtotal (2 itens)</dt>
          <dd class="ds-description-list__value">R$ 269,80</dd>
        </div>
        <div class="ds-description-list__item">
          <dt class="ds-description-list__term">Frete</dt>
          <dd class="ds-description-list__value">R$ 24,90</dd>
        </div>
        <div class="ds-description-list__item">
          <dt class="ds-description-list__term">Desconto do cupom</dt>
          <dd class="ds-description-list__value">−R$ 26,98</dd>
        </div>
        <div class="ds-description-list__item">
          <dt class="ds-description-list__term">Total</dt>
          <dd class="ds-description-list__value">R$ 267,72</dd>
        </div>
      </dl>
      <div class="ds-card__actions">
        <button class="ds-button ds-button--primary" type="submit">Pagar agora</button>
      </div>
      <p class="ds-card__text">Nada é cobrado nesta etapa: a cobrança acontece só depois da revisão.</p>
    </article>
  </aside>
</form>
```
