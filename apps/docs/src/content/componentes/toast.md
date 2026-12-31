---
titulo: "Toast"
resumo: "Feedback temporário de resultado — sucesso, aviso, erro ou informação — anunciado sem roubar o foco."
status: "experimental"
anatomia:
  - "text — resultado e, quando houver, próximo passo"
  - "dismiss — botão de dispensar com nome acessível próprio"
variantes:
  - "success — confirmação de conclusão"
  - "warning — atenção sem bloqueio"
  - "error — falha que pede ação ou nova tentativa"
  - "info — informação neutra"
tamanhos:
  - "único — largura máxima de leitura"
estados:
  - "visível — anunciado por role=status ou role=alert no erro"
  - "dispensado — removido pelo usuário, sem sumir sozinho"
  - "hover no dispensar — sublinhado, alvo mínimo de 44px"
acessibilidade:
  - "role=status para sucesso/aviso/info; role=alert só para erro"
  - "Nunca rouba o foco; anúncio é pela região aria-live"
  - "Dispensar com nome próprio: Dispensar aviso de erro"
tokens:
  - "component.toast.success.background"
  - "component.toast.success.text"
  - "component.toast.success.border"
  - "component.toast.error.background"
  - "component.toast.error.text"
  - "component.toast.error.border"
  - "component.toast.warning.background"
  - "component.toast.warning.text"
  - "component.toast.warning.border"
  - "component.toast.info.background"
  - "component.toast.info.text"
  - "component.toast.info.border"
  - "component.toast.radius"
quandoUsar:
  - "Confirmar o resultado de uma ação: salvou, enviou, excluiu, com anúncio sem roubar o foco"
  - "Avisar um erro recuperável ligado ao que a pessoa acabou de fazer"
  - "Dar retorno temporário que não exige resposta para a tarefa continuar"
quandoNaoUsar:
  - "Para erro de campo que precisa ficar visível até corrigir — use Input com erro em texto"
  - "Para decisão que exige resposta antes de continuar — use Dialog"
  - "Para aviso permanente da página, que não pode sumir — use Callout"
relacionados:
  - "callout — quando o aviso faz parte do conteúdo e fica na página"
  - "dialog — quando a pessoa precisa decidir antes de seguir"
  - "progress — quando a tarefa ainda está em andamento, sem resultado"
faca:
  - "Diga o resultado e o próximo passo em uma frase"
  - "Erro persiste até dispensar; sucesso pode ser breve"
  - "Um toast por evento, sem pilha de ruído"
naoFaca:
  - "Não use Toast para erro de campo — erro mora junto do campo"
  - "Não coloque ação essencial só dentro do toast"
  - "Não sinalize o tipo só pela cor; o texto nomeia o resultado"
---

## Anatomia

Texto do resultado e botão de dispensar. O toast anuncia; ele não decide
nada pela pessoa nem guarda a única cópia de uma informação essencial.

## Variantes

Success, warning, error e info — cada uma com fundo, texto e borda próprios
em contraste validado, e o tipo nomeado no texto, não só na cor.

## Estados

Visível até ser dispensado. Nesta fase nada some sozinho: tempo de leitura
varia, e erro que desaparece vira mistério.

## Acessibilidade

Região `aria-live` educada para status e `role=alert` para erro. O foco
nunca é roubado; dispensar é ação do usuário com nome acessível próprio e
alvo de 44px, sem inflar a altura do aviso.

## Tokens

Pares de feedback da marca por variante, com raio de superfície.

## Faça / Não faça

Faça o feedback fechar o ciclo da ação. Não use toast como lixeira de mensagens do sistema.
