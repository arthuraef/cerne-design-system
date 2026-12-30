---
titulo: "Confirmação destrutiva para excluir projeto"
resumo: "Quando serve: ação irreversível pedida a partir do item que será apagado. O que demonstra: Dialog nomeando a consequência, foco inicial na ação segura, confirmação danger com o verbo da consequência e região de toast para o resultado."
ordem: "3"
componentes:
  - card
  - dialog
  - button
  - toast
---

```html
<article class="ds-card">
  <h2 class="ds-card__title">Projeto Atlas — site institucional</h2>
  <p class="ds-card__text">Última edição em dezembro de 2026. Excluir remove arquivos, versões e o histórico de comentários de toda a equipe.</p>
  <div class="ds-card__actions">
    <button class="ds-button ds-button--secondary" type="button" data-ds-dialog-open="ex-excluir-dialog">Excluir projeto</button>
  </div>
</article>
<dialog class="ds-dialog" id="ex-excluir-dialog" aria-labelledby="ex-excluir-title" aria-describedby="ex-excluir-text">
  <h2 class="ds-dialog__title" id="ex-excluir-title">Excluir o Projeto Atlas?</h2>
  <p class="ds-dialog__text" id="ex-excluir-text">Os arquivos, as versões e o histórico de comentários serão removidos permanentemente e a equipe perde o acesso na hora. Esta ação não pode ser desfeita.</p>
  <div class="ds-dialog__actions">
    <button class="ds-button ds-button--secondary" type="button" data-ds-dialog-close autofocus>Manter projeto</button>
    <button class="ds-button ds-button--danger" type="button" id="ex-excluir-confirmar" data-ds-dialog-close>Excluir permanentemente</button>
  </div>
</dialog>
<div class="ds-toast-region" aria-live="polite" id="ex-excluir-feedback"></div>
```
