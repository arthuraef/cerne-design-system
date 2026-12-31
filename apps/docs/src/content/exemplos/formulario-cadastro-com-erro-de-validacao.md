---
titulo: "Formulário de cadastro com erro de validação"
resumo: "Quando serve: cadastro enviado com campos inválidos, sem perder o que já foi preenchido. O que demonstra: erro em texto junto de cada campo, ligado por aria-describedby, com o campo válido preservado."
ordem: "1"
componentes:
  - input
  - checkbox
  - button
  - link
---

```html
<div class="ds-stack">
  <h2>Criar conta</h2>
  <form class="ds-stack" novalidate>
  <div class="ds-field ds-field--input">
    <label class="ds-field__label" for="ex-cadastro-nome">Nome completo</label>
    <p class="ds-field__help" id="ex-cadastro-nome-help">Como aparece no seu documento.</p>
    <input class="ds-input" id="ex-cadastro-nome" name="nome" type="text" autocomplete="name" value="Marina Costa" aria-describedby="ex-cadastro-nome-help" />
  </div>
  <div class="ds-field ds-field--input">
    <label class="ds-field__label" for="ex-cadastro-email">E-mail</label>
    <p class="ds-field__help" id="ex-cadastro-email-help">Usamos para avisos da conta e recuperação de senha.</p>
    <input class="ds-input" id="ex-cadastro-email" name="email" type="email" autocomplete="email" value="marina@exemplo" aria-invalid="true" aria-describedby="ex-cadastro-email-help ex-cadastro-email-error" />
    <p class="ds-field__error" id="ex-cadastro-email-error">Informe um e-mail completo, como nome@exemplo.com.</p>
  </div>
  <div class="ds-field ds-field--input">
    <label class="ds-field__label" for="ex-cadastro-senha">Senha</label>
    <p class="ds-field__help" id="ex-cadastro-senha-help">Pelo menos 8 caracteres, com letras e números.</p>
    <input class="ds-input" id="ex-cadastro-senha" name="senha" type="password" autocomplete="new-password" value="abc123" aria-invalid="true" aria-describedby="ex-cadastro-senha-help ex-cadastro-senha-error" />
    <p class="ds-field__error" id="ex-cadastro-senha-error">A senha precisa ter pelo menos 8 caracteres.</p>
  </div>
  <label class="ds-checkbox" for="ex-cadastro-termos">
    <input class="ds-checkbox__box" id="ex-cadastro-termos" type="checkbox" name="termos" aria-invalid="true" aria-describedby="ex-cadastro-termos-error" />
    <span><span class="ds-checkbox__label">Li e aceito os termos de uso</span></span>
  </label>
  <p class="ds-field__error" id="ex-cadastro-termos-error">Aceite os termos de uso para criar a conta.</p>
  <button class="ds-button ds-button--primary" type="submit">Criar conta</button>
  <p>Já tem uma conta? <a class="ds-link" href="#">Entrar</a></p>
</form>
</div>
```
