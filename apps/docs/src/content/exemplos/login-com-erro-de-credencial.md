---
titulo: "Login com erro de credencial e recuperação de senha"
resumo: "Quando serve: tentativa de entrada recusada sem revelar qual dado falhou. O que demonstra: Callout nomeando o problema, e-mail preservado e recuperação de senha como link ao lado do campo."
ordem: "2"
componentes:
  - callout
  - input
  - checkbox
  - button
  - link
---

```html
<div class="ds-stack">
  <h2>Entrar na sua conta</h2>
  <form class="ds-stack" novalidate>
  <aside class="ds-callout ds-callout--warning">
    <p class="ds-callout__title">E-mail ou senha incorretos</p>
    <p>Confira os dados e tente de novo. Se não lembrar a senha, recupere o acesso pelo link “Esqueci minha senha”.</p>
  </aside>
  <div class="ds-field ds-field--input">
    <label class="ds-field__label" for="ex-login-email">E-mail</label>
    <input class="ds-input" id="ex-login-email" name="email" type="email" autocomplete="email" value="marina@exemplo.com" />
  </div>
  <div class="ds-field ds-field--input">
    <label class="ds-field__label" for="ex-login-senha">Senha</label>
    <input class="ds-input" id="ex-login-senha" name="senha" type="password" autocomplete="current-password" />
  </div>
  <div class="ds-checkbox">
    <input class="ds-checkbox__box" id="ex-login-manter" type="checkbox" name="manter-conectado" aria-describedby="ex-login-manter-help" />
    <label class="ds-checkbox__label" for="ex-login-manter">Manter conectado</label>
    <span class="ds-checkbox__help" id="ex-login-manter-help">Evite em computadores compartilhados.</span>
  </div>
  <p><a class="ds-link" href="#">Esqueci minha senha</a></p>
  <button class="ds-button ds-button--primary" type="submit">Entrar</button>
</form>
</div>
```

```tsx
import {
  CerneButton,
  CerneCallout,
  CerneCheckbox,
  CerneInput,
  CerneLink,
} from '@cerne/react';

export function LoginComErroDeCredencial() {
  return (
    <form noValidate onSubmit={(event) => event.preventDefault()}>
      <h2>Entrar na sua conta</h2>
      <CerneCallout variant="warning" title="E-mail ou senha incorretos">
        <p>
          Confira os dados e tente de novo. Se não lembrar a senha, recupere o
          acesso pelo link “Esqueci minha senha”.
        </p>
      </CerneCallout>
      <CerneInput
        label="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        defaultValue="marina@exemplo.com"
      />
      <CerneInput
        label="Senha"
        name="senha"
        type="password"
        autoComplete="current-password"
      />
      <CerneCheckbox help="Evite em computadores compartilhados.">
        Manter conectado
      </CerneCheckbox>
      <p>
        <CerneLink href="#">Esqueci minha senha</CerneLink>
      </p>
      <CerneButton variant="primary" type="submit">
        Entrar
      </CerneButton>
    </form>
  );
}
```
