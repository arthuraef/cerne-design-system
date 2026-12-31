---
titulo: "Configurações de notificação com efeito imediato"
resumo: "Quando serve: preferências que valem na hora, sem botão de salvar. O que demonstra: switches ligado, desligado e desabilitado com motivo, divider separando o idioma e toast confirmando a mudança."
ordem: "9"
componentes:
  - switch
  - divider
  - select
  - toast
---

```html
<section class="ds-stack" style="width:100%">
  <h2>Notificações</h2>
  <p>Cada mudança vale na hora, sem precisar salvar. O aviso de confirmação aparece no fim da tela.</p>
  <div class="ds-switch">
    <input class="ds-switch__track" id="notificacoes-pedidos" type="checkbox" role="switch" name="pedidos-email" checked aria-describedby="notificacoes-pedidos-help" />
    <label class="ds-switch__label" for="notificacoes-pedidos">Atualizações do pedido por e-mail</label>
    <span class="ds-switch__help" id="notificacoes-pedidos-help">Envio, saída para entrega e entrega confirmada.</span>
  </div>
  <div class="ds-switch">
    <input class="ds-switch__track" id="notificacoes-promocoes" type="checkbox" role="switch" name="promocoes" aria-describedby="notificacoes-promocoes-help" />
    <label class="ds-switch__label" for="notificacoes-promocoes">Promoções e novidades</label>
    <span class="ds-switch__help" id="notificacoes-promocoes-help">No máximo um e-mail por semana, só com ofertas da sua lista.</span>
  </div>
  <div class="ds-switch">
    <input class="ds-switch__track" id="notificacoes-sms" type="checkbox" role="switch" name="alertas-sms" disabled aria-describedby="notificacoes-sms-help" />
    <label class="ds-switch__label" for="notificacoes-sms">Alertas por SMS</label>
    <span class="ds-switch__help" id="notificacoes-sms-help">Indisponível: nenhum celular confirmado na conta. Confirme um número para ativar.</span>
  </div>
  <hr class="ds-divider" />
  <div class="ds-field ds-field--select">
    <label class="ds-field__label" for="notificacoes-idioma">Idioma dos avisos</label>
    <p class="ds-field__help" id="notificacoes-idioma-help">Vale para os próximos e-mails e mensagens, a partir de agora.</p>
    <select class="ds-select" id="notificacoes-idioma" name="idioma" aria-describedby="notificacoes-idioma-help">
      <option value="pt-BR" selected>Português (Brasil)</option>
      <option value="en">English</option>
      <option value="es">Español</option>
    </select>
  </div>
  <div class="ds-toast-region" aria-live="polite">
    <div class="ds-toast ds-toast--success" role="status">
      <p class="ds-toast__text"><strong>Pronto.</strong> Atualizações do pedido por e-mail ativadas — já está valendo, sem salvar.</p>
      <button class="ds-toast__dismiss" type="button" data-ds-toast-dismiss aria-label="Dispensar aviso de sucesso">Fechar</button>
    </div>
  </div>
</section>
```

```tsx
import { useState } from 'react';
import { CerneDivider, CerneSelect, CerneSwitch, CerneToast, CerneToastRegion } from '@cerne/react';

export function ConfiguracoesDeNotificacao() {
  const [avisoVisivel, setAvisoVisivel] = useState(true);

  return (
    <section>
      <h2>Notificações</h2>
      <p>Cada mudança vale na hora, sem precisar salvar. O aviso de confirmação aparece no fim da tela.</p>
      <CerneSwitch
        defaultSelected
        help="Envio, saída para entrega e entrega confirmada."
        onChange={() => setAvisoVisivel(true)}
      >
        Atualizações do pedido por e-mail
      </CerneSwitch>
      <CerneSwitch help="No máximo um e-mail por semana, só com ofertas da sua lista.">
        Promoções e novidades
      </CerneSwitch>
      <CerneSwitch
        isDisabled
        help="Indisponível: nenhum celular confirmado na conta. Confirme um número para ativar."
      >
        Alertas por SMS
      </CerneSwitch>
      <CerneDivider />
      <CerneSelect
        label="Idioma dos avisos"
        name="idioma"
        defaultValue="pt-BR"
        help="Vale para os próximos e-mails e mensagens, a partir de agora."
        options={[
          { value: 'pt-BR', label: 'Português (Brasil)' },
          { value: 'en', label: 'English' },
          { value: 'es', label: 'Español' },
        ]}
      />
      <CerneToastRegion>
        {avisoVisivel ? (
          <CerneToast
            variant="success"
            title="Pronto."
            text="Atualizações do pedido por e-mail ativadas — já está valendo, sem salvar."
            onDismiss={() => setAvisoVisivel(false)}
          />
        ) : null}
      </CerneToastRegion>
    </section>
  );
}
```
